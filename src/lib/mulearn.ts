import { chapter } from "./data";

export type LiveChapterStats = {
  students: string;
  karma: string;
  interestGroups: string;
  rank: string;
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

const CHN_PATTERN = /chengannur/i;

function isChnCollege(code?: string, title?: string): boolean {
  return code?.toUpperCase() === "CHN" || CHN_PATTERN.test(title ?? "");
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
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function getLiveChapterStats(): Promise<LiveChapterStats> {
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

  const rawCollegesOverall = collegeOverallRes?.response ?? [];
  const rawCollegesMonthly = collegeMonthlyRes?.response ?? [];

  const overallIdx = rawCollegesOverall.findIndex((c) =>
    isChnCollege(c.code, c.title)
  );
  const monthlyIdx = rawCollegesMonthly.findIndex((c) =>
    isChnCollege(c.code, c.title)
  );
  const chnOverall = overallIdx >= 0 ? rawCollegesOverall[overallIdx] : undefined;
  const chnMonthly = monthlyIdx >= 0 ? rawCollegesMonthly[monthlyIdx] : undefined;
  const chnDash = dashboardCollegeRes?.response?.data?.find((d) =>
    CHN_PATTERN.test(d.org)
  );

  return {
    students: chnOverall
      ? String(chnOverall.total_students ?? chnOverall.students ?? 0)
      : chapter.stats.students,
    karma: chnOverall
      ? formatKarmaCompact(chnOverall.total_karma ?? 0)
      : chapter.stats.karma,
    interestGroups: chapter.stats.interestGroups,
    rank: overallIdx >= 0 ? String(overallIdx + 1) : chapter.stats.rank,
    monthlyRank: monthlyIdx >= 0 ? String(monthlyIdx + 1) : null,
    monthlyKarma: chnMonthly ? (chnMonthly.total_karma ?? 0) : null,
    monthlyStudents: chnMonthly
      ? (chnMonthly.students ?? chnMonthly.total_students ?? 0)
      : null,
    learningCircles: chnDash?.no_of_lc?.lc_count ?? null,
    isLive: Boolean(chnOverall || rawCollegesOverall.length > 0),
    fetchedAt: new Date().toISOString(),
  };
}

export async function getMulearnData(): Promise<MulearnLeaderboardData> {
  const token = process.env.MULEARN_ACCESS_TOKEN;
  const authHeaders = token ? { Authorization: `Bearer ${token}` } : undefined;

  const [
    collegeOverallRes,
    collegeMonthlyRes,
    studentsOverallRes,
    studentsMonthlyRes,
    dashboardCollegeRes,
  ] = await Promise.all([
    fetchJson<{ response?: RawCollegeEntry[] }>(
      "https://mulearn.org/api/v1/leaderboard/college/"
    ),
    fetchJson<{ response?: RawCollegeEntry[] }>(
      "https://mulearn.org/api/v1/leaderboard/college-monthly/"
    ),
    fetchJson<{ response?: RawStudentEntry[] }>(
      "https://mulearn.org/api/v1/leaderboard/students/"
    ),
    fetchJson<{ response?: RawStudentEntry[] }>(
      "https://mulearn.org/api/v1/leaderboard/students-monthly/"
    ),
    fetchJson<{ response?: { data?: RawDashboardCollege[] } }>(
      "https://mulearn.org/api/v1/dashboard/college/?search=COLLEGE+OF+ENGINEERING+CHENGANNUR"
    ),
  ]);

  const rawCollegesOverall = collegeOverallRes?.response ?? [];
  const rawCollegesMonthly = collegeMonthlyRes?.response ?? [];
  const rawStudentsOverall = studentsOverallRes?.response ?? [];
  const rawStudentsMonthly = studentsMonthlyRes?.response ?? [];

  const campusesOverall: CampusStanding[] = rawCollegesOverall.map((c, i) => ({
    id: c.id,
    rank: i + 1,
    code: c.code,
    title: c.title,
    totalKarma: c.total_karma ?? 0,
    students: c.total_students ?? c.students ?? 0,
    isChn: isChnCollege(c.code, c.title),
  }));

  const campusesMonthly: CampusStanding[] = rawCollegesMonthly.map((c, i) => ({
    id: c.id,
    rank: i + 1,
    code: c.code,
    title: c.title,
    totalKarma: c.total_karma ?? 0,
    students: c.students ?? c.total_students ?? 0,
    isChn: isChnCollege(c.code, c.title),
  }));

  const chnOverall = campusesOverall.find((c) => c.isChn);
  const chnMonthly = campusesMonthly.find((c) => c.isChn);

  const chnDash = dashboardCollegeRes?.response?.data?.find((d) =>
    CHN_PATTERN.test(d.org)
  );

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

  const isLive = Boolean(chnOverall || campusesOverall.length > 0);

  return {
    stats: {
      students: chnOverall ? String(chnOverall.students) : chapter.stats.students,
      karma: chnOverall ? formatKarmaCompact(chnOverall.totalKarma) : chapter.stats.karma,
      interestGroups: chapter.stats.interestGroups,
      rank: chnOverall ? String(chnOverall.rank) : chapter.stats.rank,
      monthlyRank: chnMonthly ? String(chnMonthly.rank) : null,
      monthlyKarma: chnMonthly ? chnMonthly.totalKarma : null,
      monthlyStudents: chnMonthly ? chnMonthly.students : null,
      learningCircles: chnDash?.no_of_lc?.lc_count ?? null,
      isLive,
      fetchedAt: new Date().toISOString(),
    },
    campusesOverall,
    campusesMonthly,
    chnStudentsOverall,
    chnStudentsMonthly,
    hasFullCampusRoster: Boolean(fullRosterOverall),
  };
}
