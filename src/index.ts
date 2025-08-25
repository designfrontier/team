export type TeamMember = {
  name: string;
  email: string;
  slackID: string;
  opsGenieID: string;
  jiraID: string;
  githubID: string;
};

export type TeamMemberParts = keyof TeamMember;

export const team: TeamMember[] = [
  {
    name: "Daniel Sellers",
    email: "daniel.sellers@voze.com",
    slackID: "D082NDQBRQC",
    opsGenieID: "daniel.sellers@voze.com",
    jiraID: "712020:a080350f-2dd5-4c29-af8a-f117f24fa91e",
    githubID: "designfrontier",
  },
  {
    name: "Daniel Reich",
    email: "daniel.reich@voze.com",
    slackID: "D08268379LP",
    opsGenieID: "daniel.reich@voze.com",
    jiraID: "",
    githubID: "",
  },
];

export const existsBySlack = (slackID: string): boolean => {
  return existsByKey(slackID, "slackID");
};

export const getBySlack = (slackID: string): TeamMember | undefined => {
  return getByKey(slackID, "slackID");
};

export const existsByGithub = (githubID: string): boolean => {
  return existsByKey(githubID, "githubID");
};

export const getByGithub = (githubID: string): TeamMember | undefined => {
  return getByKey(githubID, "githubID");
};

export const existsByOpsGenie = (opsGenieID: string): boolean => {
  return existsByKey(opsGenieID, "opsGenieID");
};

export const getByOpsGenie = (opsGenieID: string): TeamMember | undefined => {
  return getByKey(opsGenieID, "opsGenieID");
};

export const existsByEmail = (email: string): boolean => {
  return existsByKey(email, "email");
};

export const getByEmail = (email: string): TeamMember | undefined => {
  return getByKey(email, "email");
};

export const existsByJira = (jiraID: string): boolean => {
  return existsByKey(jiraID, "jiraID");
};

export const getByJira = (jiraID: string): TeamMember | undefined => {
  return getByKey(jiraID, "jiraID");
};

export const existsByKey = (id: string, key: TeamMemberParts): boolean => {
  return !!team.find((member) => member[key] === id);
};

export const getByKey = (
  id: string,
  key: TeamMemberParts
): TeamMember | undefined => {
  return team.find((member) => member[key] === id);
};
