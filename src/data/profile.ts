// Everything on the home and about pages comes from here.
// Carried over from the old Angular site (last updated 2022): review and update.

export const profile = {
  name: "Evan Parizot",
  title: "Senior Software Development Engineer",
  location: "Detroit, Michigan",
  photo: "/images/profile.jpg",
  // First paragraph on the home page.
  summary: "Currently doing software development at Amazon.",
  // First paragraph on the About page (original text from the old site, 2022).
  intro:
    "Originally from Houston, Texas, I currently reside in the Detroit, Michigan area. " +
    "I do software development at Amazon.",
  links: [
    { name: "GitHub", url: "https://github.com/evanparizot" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/evanparizot/" },
  ],
};

export type Job = {
  company: string;
  url: string;
  location: string;
  positions: string[]; // most recent first
};

export const experience: Job[] = [
  {
    company: "Amazon",
    url: "https://amazon.com",
    location: "Detroit, Michigan",
    positions: ["Software Development Engineer"],
  },
  {
    company: "Quicken Loans",
    url: "https://www.rocketmortgage.com/",
    location: "Detroit, Michigan",
    positions: ["Software Developer", "Software Quality Engineer"],
  },
  {
    company: "Cognizant",
    url: "https://www.cognizant.com/",
    location: "Detroit, Michigan",
    positions: ["Quality Engineer and Assurance Analyst"],
  },
];

export const education = [
  {
    school: "Texas A&M University",
    degree: "Bachelor's, Electrical Engineering",
    year: "2015",
  },
];

export const certifications = [
  { name: "AWS Certified Developer – Associate", issued: "2020" },
  { name: "AWS Certified Solutions Architect – Associate", issued: "2019" },
];
