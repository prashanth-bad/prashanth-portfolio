export type ContactCard = {
  id: string;
  title: string;
  value: string;
  subtext: string;
  actionText: string;
  actionType: "copy" | "link";
  linkUrl?: string;
  icon: string;
};

export const contactData = {
  headline: "Let's Connect & Collaborate",
  subheadline:
    "Whether you have questions about my IoT research projects, software engineering capabilities, or potential career opportunities, feel free to reach out.",

  email: "gprasanth785@gmail.com",
  githubUrl: "https://github.com/prashanth-bad",
  linkedinUrl: "https://www.linkedin.com/in/prashanth-g123/",
  location: "India (IST / UTC+5:30)",

  cards: [
    {
      id: "email-card",
      title: "Direct Email",
      value: "gprasanth785@gmail.com",
      subtext: "Best for direct inquiries, job opportunities & project details.",
      actionText: "Copy Email",
      actionType: "copy",
      linkUrl: "mailto:gprasanth785@gmail.com",
      icon: "Mail",
    },
    {
      id: "linkedin-card",
      title: "LinkedIn Profile",
      value: "linkedin.com/in/prashanth-g123",
      subtext: "Professional network, engineering background & career updates.",
      actionText: "View Profile",
      actionType: "link",
      linkUrl: "https://www.linkedin.com/in/prashanth-g123/",
      icon: "Linkedin",
    },
    {
      id: "github-card",
      title: "GitHub Profile",
      value: "github.com/prashanth-bad",
      subtext: "Source code, microcontroller firmware & software repositories.",
      actionText: "Explore Repos",
      actionType: "link",
      linkUrl: "https://github.com/prashanth-bad",
      icon: "Github",
    },
  ] as ContactCard[],

  topicOptions: [
    "General Inquiry",
    "Job / Career Opportunity",
    "IoT / Engineering Collaboration",
    "Research Discussion",
    "Software Development Inquiry",
  ],

  availabilityStatus:
    "Open for IoT, Embedded Systems, Cloud & Software Engineering Opportunities",
  preferredTimezone:
    "IST (India Standard Time) — Available for global remote collaboration",
};
