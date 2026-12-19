import { chapter, interestGroups } from "./data";

export type LiveChapterStats = {
  students: string;
  karma: string;
  interestGroups: string;
  rank: string | null;
  monthlyRank: string | null;
  monthlyKarma: number | null;
  monthlyStudents: number | null;
  learningCircles: number | null;
  isLive: boolean;
  fetchedAt: string;
};

export type CampusStanding = {
  id: string;
  rank: number;
  code: string;
  title: string;
  totalKarma: number;
  students: number;
  isChn: boolean;
};

export type StudentStanding = {
  rank: number;
  overallRank?: number;
  muid: string;
  fullName: string;
  totalKarma: number;
  institution: string;
  profilePic: string | null;
};

export type MulearnLeaderboardData = {
  stats: LiveChapterStats;
  campusesOverall: CampusStanding[];
  campusesMonthly: CampusStanding[];
  chnStudentsOverall: StudentStanding[];
  chnStudentsMonthly: StudentStanding[];
  hasFullCampusRoster: boolean;
};

type RawCollegeEntry = {
  id: string;
  code: string;
  title: string;
  total_karma: number;
  total_students?: number;
  students?: number;
};

type RawStudentEntry = {
  muid: string;
  full_name: string;
  total_karma: number;
  institution: string;
  profile_pic?: string | null;
};

type RawDashboardCollege = {
  id: string;
  org: string;
  no_of_lc?: { lc_count?: number };
};

const CHN_PATTERN = /^college of engineering[ ,]+chengannur$/i;

function isChnCollege(code?: string, title?: string): boolean {
  return code ? code.trim().toUpperCase() === chapter.code : CHN_PATTERN.test(title?.trim() ?? "");
}

function formatKarmaCompact(karma: number): string {
  if (karma >= 1_000_000) {
    return `${(karma / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
  }
  if (karma >= 1_000) {
    return `${(karma / 1_000).toFixed(1).replace(/\.0$/, "")}K`;
  }
  return String(karma);
}

async function fetchJson<T>(url: string, headers?: HeadersInit): Promise<T | null> {
  try {
    const res = await fetch(url, {
      headers,
      signal: AbortSignal.timeout(3000),
      next: { revalidate: 300 },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

async function getCampusBoards() {
  const [collegeOverallRes, collegeMonthlyRes, dashboardCollegeRes] =
    await Promise.all([
      fetchJson<{ response?: RawCollegeEntry[] }>(
        "https://mulearn.org/api/v1/leaderboard/college/"
      ),
      fetchJson<{ response?: RawCollegeEntry[] }>(
        "https://mulearn.org/api/v1/leaderboard/college-monthly/"
      ),
      fetchJson<{ response?: { data?: RawDashboardCollege[] } }>(
        "https://mulearn.org/api/v1/dashboard/college/?search=COLLEGE+OF+ENGINEERING+CHENGANNUR"
      ),
    ]);

  // Keep the original board order. The public endpoint returns only the top campuses.
  function board(rows?: RawCollegeEntry[]): CampusStanding[] {
    if (!Array.isArray(rows)) return [];
    return rows.flatMap((entry, index) => {
      const students = entry?.total_students ?? entry?.students;
      if (!entry || typeof entry.code !== "string" || !Number.isSafeInteger(entry.total_karma) ||
          entry.total_karma < 0 || typeof students !== "number" || !Number.isSafeInteger(students) || students < 0) return [];
      return [{
        id: entry.id, rank: index + 1, code: entry.code, title: entry.title,
        totalKarma: entry.total_karma, students, isChn: isChnCollege(entry.code, entry.title),
      }];
    });
  }

  const campusesOverall = board(collegeOverallRes?.response);
  const campusesMonthly = board(collegeMonthlyRes?.response);
  const overall = campusesOverall.find(c => c.isChn);
  const monthly = campusesMonthly.find(c => c.isChn);
  const colleges = dashboardCollegeRes?.response?.data;
  const dashboard = Array.isArray(colleges) ? colleges.find(c => CHN_PATTERN.test(c?.org)) : undefined;
  const stats: LiveChapterStats = {
    students: overall ? String(overall.students) : chapter.stats.students,
    karma: overall ? formatKarmaCompact(overall.totalKarma) : chapter.stats.karma,
    interestGroups: String(interestGroups.length),
    rank: overall ? String(overall.rank) : null,
    monthlyRank: monthly ? String(monthly.rank) : null,
    monthlyKarma: monthly?.totalKarma ?? null,
    monthlyStudents: monthly?.students ?? null,
    learningCircles: dashboard?.no_of_lc?.lc_count ?? null,
    isLive: Boolean(overall),
    fetchedAt: new Date().toISOString(),
  };
  return { stats, campusesOverall, campusesMonthly };
}

export async function getLiveChapterStats(): Promise<LiveChapterStats> {
  return (await getCampusBoards()).stats;
}

export async function getMulearnData(): Promise<MulearnLeaderboardData> {
  const token = process.env.MULEARN_ACCESS_TOKEN;
  const authHeaders = token ? { Authorization: `Bearer ${token}` } : undefined;

  const [boards, studentsOverallRes, studentsMonthlyRes] = await Promise.all([
    getCampusBoards(),
    fetchJson<{ response?: RawStudentEntry[] }>(
      "https://mulearn.org/api/v1/leaderboard/students/"
    ),
    fetchJson<{ response?: RawStudentEntry[] }>(
      "https://mulearn.org/api/v1/leaderboard/students-monthly/"
    ),
  ]);
  const chnOverall = boards.campusesOverall.find(c => c.isChn);
  const rawStudentsOverall = Array.isArray(studentsOverallRes?.response) ? studentsOverallRes.response : [];
  const rawStudentsMonthly = Array.isArray(studentsMonthlyRes?.response) ? studentsMonthlyRes.response : [];

  // Optional authenticated full CHN roster when MULEARN_ACCESS_TOKEN is configured
  let fullRosterOverall: StudentStanding[] | null = null;
  if (token && chnOverall?.id) {
    const rosterRes = await fetchJson<{
      response?: {
        data?: Array<{
          muid?: string;
          fullname?: string;
          full_name?: string;
          karma?: number;
          total_karma?: number;
          profile_pic?: string | null;
        }>;
      };
    }>(
      `https://mulearn.org/api/v1/dashboard/campus/student-details/?org_id=${chnOverall.id}&perPage=20&pageIndex=1`,
      authHeaders
    );
    const rows = rosterRes?.response?.data;
    if (Array.isArray(rows) && rows.length > 0) {
      fullRosterOverall = rows
        .map((r, i) => ({
          rank: i + 1,
          muid: r.muid ?? "",
          fullName: r.full_name ?? r.fullname ?? "µLearner",
          totalKarma: r.total_karma ?? r.karma ?? 0,
          institution: "COLLEGE OF ENGINEERING CHENGANNUR",
          profilePic: r.profile_pic ?? null,
        }))
        .sort((a, b) => b.totalKarma - a.totalKarma)
        .map((r, i) => ({ ...r, rank: i + 1 }));
    }
  }

  const mapChnFromPublicBoard = (list: RawStudentEntry[]): StudentStanding[] =>
    list
      .map((s, idx) => ({ ...s, overallRank: idx + 1 }))
      .filter((s) => CHN_PATTERN.test(s.institution ?? ""))
      .map((s, idx) => ({
        rank: idx + 1,
        overallRank: s.overallRank,
        muid: s.muid,
        fullName: s.full_name,
        totalKarma: s.total_karma ?? 0,
        institution: s.institution,
        profilePic: s.profile_pic ?? null,
      }));

  const chnStudentsOverall = fullRosterOverall ?? mapChnFromPublicBoard(rawStudentsOverall);
  const chnStudentsMonthly = mapChnFromPublicBoard(rawStudentsMonthly);

  return {
    ...boards,
    chnStudentsOverall,
    chnStudentsMonthly,
    hasFullCampusRoster: Boolean(fullRosterOverall),
  };
}
