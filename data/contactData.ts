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
  subheadline: "Whether you have questions about my IoT research projects, software engineering capabilities, or potential career opportunities, feel free to reach out.",
  
  email: "prashanth.engineering.dev@gmail.com",
  githubUrl: "https://github.com/prashanth-dev",
  linkedinUrl: "https://linkedin.com/in/prashanth-engineering",
  location: "India (IST / UTC+5:30)",

  cards: [
    {
      id: "email-card",
      title: "Direct Email",
      value: "prashanth.engineering.dev@gmail.com",
      subtext: "Best for direct inquiries, job opportunities & project details.",
      actionText: "Copy Email",
      actionType: "copy",
      icon: "Mail"
    },
    {
      id: "linkedin-card",
      title: "LinkedIn Profile",
      value: "linkedin.com/in/prashanth-engineering",
      subtext: "Professional network, engineering background & career updates.",
      actionText: "View Profile",
      actionType: "link",
      linkUrl: "https://linkedin.com/in/prashanth-engineering",
      icon: "Linkedin"
    },
    {
      id: "github-card",
      title: "GitHub Portfolio",
      value: "github.com/prashanth-dev",
      subtext: "Source code, microcontroller firmware & software repositories.",
      actionText: "Explore Repos",
      actionType: "link",
      linkUrl: "https://github.com/prashanth-dev",
      icon: "Github"
    }
  ] as ContactCard[],

  topicOptions: [
    "General Inquiry",
    "Job / Career Opportunity",
    "IoT / Engineering Collaboration",
    "Research Discussion",
    "Software Development Inquiry"
  ],

  availabilityStatus: "Open for IoT, Embedded Systems, Cloud & Software Engineering Opportunities",
  preferredTimezone: "IST (India Standard Time) — Available for global remote collaboration"
};
