export type TeamMember = {
  name: string;
  role?: string;
};

export const TEAM: readonly TeamMember[] = [
  { name: "Agus", role: "PM / Scrum Master, UI/UX, Marketing" },
  { name: "Daniel" },
  { name: "Joaquín", role: "QA" },
  { name: "Juan David", role: "DevOps, Marketing, Soporte IT, Data Analyst" },
  { name: "Juan Pablo", role: "Frontend, Backend" },
  { name: "Pedro", role: "Backend, Soporte IT" },
  { name: "Rocío" },
];
