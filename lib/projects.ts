export const projects = [
  {
    slug: "personal-portfolio",
    name: "Personal Portfolio",
    description:
      "A simple website introducing me and sharing the work I create while learning web development.",
  },
  {
    slug: "student-task-tracker",
    name: "Student Task Tracker",
    description:
      "A small task tracker concept for organizing school assignments and keeping track of deadlines.",
  },
  {
    slug: "local-food-guide",
    name: "Local Food Guide",
    description:
      "A guide concept for collecting and sharing places to eat around my community.",
  },
];

export type Project = (typeof projects)[number];
