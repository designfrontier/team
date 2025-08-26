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

  // List of all user's JIRA ids
  //   https://voze.atlassian.net/rest/api/2/user/search?query=.&maxResults=1000
  {
    name: "Austin Blaser",
    email: "austin.blaser@voze.com",
    slackID: "",
    opsGenieID: "",
    jiraID: "712020:92407016-92e1-471e-a95f-a8ef3de04878",
    githubID: "austin-voze",
  },
  {
    name: "Braden Scothern",
    email: "braden.scothern@voze.com",
    slackID: "",
    opsGenieID: "",
    jiraID: "712020:bdf4075c-dd3c-4cd5-a9d9-7ddba085a19c",
    githubID: "bscothern",
  },
  {
    name: "Daniel Reich",
    email: "daniel.reich@voze.com",
    slackID: "D08268379LP",
    opsGenieID: "daniel.reich@voze.com",
    jiraID: "712020:2dff6f09-7221-4789-870a-7fa3732eafb9",
    githubID: "daniel-reich",
  },
  {
    name: "Daniel Sellers",
    email: "daniel.sellers@voze.com",
    slackID: "D082NDQBRQC",
    opsGenieID: "daniel.sellers@voze.com",
    jiraID: "712020:a080350f-2dd5-4c29-af8a-f117f24fa91e",
    githubID: "designfrontier",
  },
  {
    name: "Jason Braegger",
    email: "jason.braegger@voze.com",
    slackID: "D0847CG1AAC",
    opsGenieID: "jason.braegger@voze.com",
    jiraID: "712020:8e1eb81c-2405-48c9-a933-36e748b14a9a",
    githubID: "com4",
  },
  {
    name: "McKay Michaelis",
    email: "mckay.michaelis@voze.com",
    slackID: "D095A9Q8X1V",
    opsGenieID: "mckaymichaelis-voze",
    jiraID: "712020:dad0dc4d-668a-4376-b0fa-b21c81187a3f",
    githubID: "mckaymichaelis-voze",
  },
  {
    name: "RJ Smith",
    email: "rj@voze.com",
    slackID: "",
    opsGenieID: "rj@voze.com",
    jiraID: "712020:8ed98935-fd27-469a-8482-d48aba56c1e3",
    githubID: "AreJay-Smith",
  },
  {
    name: "Scott Larsen",
    email: "scott.larson@voze.com",
    slackID: "",
    opsGenieID: "",
    jiraID: "712020:8439e043-a5b5-4e3b-aa78-177d8f75a3be",
    githubID: "lottscarson",
  },
  {
    name: "William Shupe",
    email: "william.shupe@voze.com",
    slackID: "",
    opsGenieID: "",
    jiraID: "712020:fcee6ae2-1bd2-4fb4-b8dd-28de17c7de91",
    githubID: "williamshupe",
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
