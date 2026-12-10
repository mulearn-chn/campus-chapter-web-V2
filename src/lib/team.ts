import { chapter, execomGroups, type ExecomMember } from "./data";

export type TeamGroupLabel =
  | "Chapter Leadership"
  | "Core Team Leads"
  | "Core Team"
  | "Interest Group Lead";

export type TeamMemberRecord = {
  member: ExecomMember;
  group: TeamGroupLabel;
  index: number;
  slug: string;
};

export function memberSlug(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const teamDirectory: TeamMemberRecord[] = [
  ...execomGroups.leadership.map((member, index) => ({
    member,
    group: "Chapter Leadership" as const,
    index,
    slug: memberSlug(member.name),
  })),
  ...execomGroups.leads.map((member, index) => ({
    member,
    group: "Core Team Leads" as const,
    index,
    slug: memberSlug(member.name),
  })),
  ...execomGroups.core.map((member, index) => ({
    member,
    group: "Core Team" as const,
    index,
    slug: memberSlug(member.name),
  })),
  ...execomGroups.igLeads.map((member, index) => ({
    member,
    group: "Interest Group Lead" as const,
    index,
    slug: memberSlug(member.name),
  })),
];

export function getTeamMemberBySlug(slug: string): TeamMemberRecord | undefined {
  return teamDirectory.find((entry) => entry.slug === slug);
}

export function getTeamMemberByName(name: string): TeamMemberRecord | undefined {
  return teamDirectory.find(
    (entry) => entry.member.name.toLowerCase() === name.toLowerCase()
  );
}

export function getTeamMemberNeighbors(slug: string): {
  previous: TeamMemberRecord;
  next: TeamMemberRecord;
} {
  const current = teamDirectory.findIndex((entry) => entry.slug === slug);
  const safeIndex = current === -1 ? 0 : current;
  const previous =
    teamDirectory[
      (safeIndex - 1 + teamDirectory.length) % teamDirectory.length
    ];
  const next = teamDirectory[(safeIndex + 1) % teamDirectory.length];
  return { previous, next };
}

function igDomain(role: string): string {
  const match = role.match(/^(.+?)\s+(?:Interest Group|IG)\s+Lead/i);
  return match ? match[1] : "their domain";
}

const ROLE_SUMMARIES: Array<[RegExp, string]> = [
  [
    /staff advisor/i,
    "Staff Advisor supporting µLearn CHN with institutional guidance, mentorship, and a steady bridge between the chapter and the college.",
  ],
  [
    /campus lead/i,
    "Campus Lead setting the direction for µLearn CHN — building the team, representing the chapter, and turning campus ambition into programs students actually show up for.",
  ],
  [
    /campus co-?lead/i,
    "Campus Co-Lead working alongside the lead on strategy, partnerships, and the day-to-day rhythm that keeps the chapter moving.",
  ],
  [
    /operation/i,
    "Operation Lead keeping every event, deadline, and moving part in sync across µLearn CHN.",
  ],
  [
    /technical/i,
    "Technical Lead steering the chapter's tech stack — mentoring builders, reviewing projects, and making sure ideas actually ship.",
  ],
  [
    /creative/i,
    "Creative Lead shaping how µLearn CHN looks and feels, from event identities to the stories the chapter tells.",
  ],
  [
    /media/i,
    "Media Lead capturing the chapter in motion and turning sessions, hackathons, and wins into stories worth sharing.",
  ],
  [
    /content/i,
    "Content Lead turning chapter activity into words — announcements, recaps, and the voice of µLearn CHN.",
  ],
];

export function getRoleSummary(
  member: ExecomMember,
  group: TeamGroupLabel
): string {
  if (member.bio) return member.bio;

  if (/interest group|ig lead/i.test(member.role)) {
    return `${member.role} leading peer-learning circles, hands-on sessions, and projects in ${igDomain(
      member.role
    )} at µLearn CHN.`;
  }

  for (const [pattern, summary] of ROLE_SUMMARIES) {
    if (pattern.test(member.role)) return summary;
  }

  if (group === "Chapter Leadership") {
    return `${member.role} guiding chapter strategy, mentorship, and student initiatives across µLearn CHN at ${chapter.name}.`;
  }
  if (group === "Core Team Leads") {
    return `${member.role} overseeing operations, execution, and team coordination for µLearn CHN events and programs.`;
  }
  if (group === "Interest Group Lead") {
    return `${member.role} driving peer-learning circles, hands-on sessions, and community projects within µLearn CHN.`;
  }
  return `${member.role} contributing to execution, design, content, and campus events for the µLearn CHN chapter.`;
}

export function getAvailability(member: ExecomMember): string {
  return (
    member.availability ||
    "Open to collaborate on peer learning circles, hackathons, and chapter initiatives."
  );
}

export function getRoleFocus(
  member: ExecomMember,
  group: TeamGroupLabel
): string {
  if (member.roleFocus) return member.roleFocus;

  if (/technical/i.test(member.role)) {
    return "Owns the technical direction of the chapter — tooling, project reviews, and helping members move from tutorials to things that actually run.";
  }
  if (/creative/i.test(member.role)) {
    return "Sets the visual language of µLearn CHN — event identities, campaign creatives, and the details that make the chapter feel premium.";
  }
  if (/media/i.test(member.role)) {
    return "Documents the chapter as it happens — photos, reels, edits, and the archive of moments that show what campus learning really looks like.";
  }
  if (/content/i.test(member.role)) {
    return "Writes the chapter's story — announcements, recaps, and copy that keeps students informed and makes the community feel alive.";
  }
  if (/operation/i.test(member.role)) {
    return "Keeps the machine running — schedules, logistics, volunteers, and follow-through so every session lands the way it was planned.";
  }
  if (/interest group|ig lead/i.test(member.role)) {
    return `Leads the ${igDomain(
      member.role
    )} track — setting the learning path, hosting sessions, and reviewing member projects with honest feedback.`;
  }
  if (group === "Chapter Leadership") {
    return "Shapes chapter strategy, represents µLearn CHN on campus, and mentors the team that turns plans into programs.";
  }
  return `${member.role} at µLearn ${chapter.code}.`;
}

const ROLE_FOCUS_POINTS: Array<[RegExp, string[]]> = [
  [
    /technical/i,
    [
      "Tech stack and developer tooling",
      "Project reviews and build support",
      "Mentoring student developers",
    ],
  ],
  [
    /creative/i,
    [
      "Visual identity and event design",
      "Campaign and social creatives",
      "Design feedback for the team",
    ],
  ],
  [
    /media/i,
    [
      "Photo and video coverage",
      "Editing and publishing",
      "Documenting chapter moments",
    ],
  ],
  [
    /content/i,
    [
      "Announcements and recaps",
      "Storytelling and chapter copy",
      "Editorial quality across channels",
    ],
  ],
  [
    /operation/i,
    [
      "Event logistics and planning",
      "Team coordination",
      "Process and follow-through",
    ],
  ],
  [
    /interest group|ig lead/i,
    [
      "Peer-led learning circles",
      "Hands-on sessions and project reviews",
      "Mentoring students within a domain",
    ],
  ],
];

const GROUP_FOCUS_POINTS: Record<TeamGroupLabel, string[]> = {
  "Chapter Leadership": [
    "Chapter strategy and long-term direction",
    "Mentorship across student initiatives",
    "Community partnerships and campus presence",
  ],
  "Core Team Leads": [
    "Operations and event execution",
    "Team coordination and quality",
    "Program planning across the chapter",
  ],
  "Core Team": [
    "Event execution and logistics",
    "Design, content, media, and outreach",
    "Day-to-day community support",
  ],
  "Interest Group Lead": [
    "Peer-led learning circles",
    "Hands-on sessions and project reviews",
    "Mentoring students within a domain",
  ],
};

export function getFocusPoints(
  member: ExecomMember,
  group: TeamGroupLabel
): string[] {
  for (const [pattern, points] of ROLE_FOCUS_POINTS) {
    if (pattern.test(member.role)) return points;
  }
  return GROUP_FOCUS_POINTS[group];
}
