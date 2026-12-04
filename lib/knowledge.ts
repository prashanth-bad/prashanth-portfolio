import { projects } from "@/data/projects";
import { researchData } from "@/data/researchData";
import { aboutData } from "@/data/aboutData";
import { aiLabData } from "@/data/aiLabData";
import { contactData } from "@/data/contactData";

export type KnowledgeChunk = {
  id: string;
  source: string;
  title: string;
  content: string;
};

export function createProjectChunks(): KnowledgeChunk[] {
  return projects.map((project) => ({
    id: `project-${project.slug}`,
    source: "projects",
    title: project.title,
    content: [
      `Project: ${project.title}`,
      `Category: ${project.category}`,
      "",
      "Description:",
      project.description,
      "",
      "Overview:",
      project.overview,
      "",
      "Problem:",
      project.problem,
      "",
      "Solution:",
      project.solution,
      ...(project.pipelineSummary ? ["", "Pipeline:", project.pipelineSummary] : []),
      "",
      "Technologies:",
      project.technologies
        .map(
          (technology) =>
            `${technology.name} (${technology.role}): ${technology.description} ${technology.whyUsed}`
        )
        .join("\n"),
    ].join("\n"),
  }));
}

export function createResearchChunks(): KnowledgeChunk[] {
  const paperChunks = researchData.papers.map((paper) => ({
    id: `research-${paper.id}`,
    source: "research",
    title: paper.title,
    content: [
      `Research Paper: ${paper.title}`,
      `Category: ${paper.category}`,
      `Status: ${paper.status}`,
      "",
      "Abstract:",
      paper.abstract,
      "",
      "Overview:",
      paper.overview,
      "",
      "Key Contributions:",
      paper.keyContributions.join("\n"),
      "",
      "Technologies:",
      paper.technologies.join(", "),
      "",
      "Methodology:",
      paper.methodology.join("\n"),
      "",
      "Architecture:",
      paper.architectureSummary,
    ].join("\n"),
  }));

  const focusChunk: KnowledgeChunk = {
    id: "research-focus-areas",
    source: "research",
    title: "Research Focus Areas & Methodology",
    content: [
      `Research Headline: ${researchData.headline}`,
      researchData.subheadline,
      "",
      "Research Focus Areas:",
      ...researchData.focusAreas.map(
        (area) =>
          `- ${area.title}: ${area.description} (Applications: ${area.applications.join(", ")})`
      ),
      "",
      "Research Methodology Pipeline:",
      ...researchData.methodologySteps.map(
        (step) => `${step.step}. ${step.title}: ${step.description}`
      ),
    ].join("\n"),
  };

  return [...paperChunks, focusChunk];
}

export function createAILabChunks(): KnowledgeChunk[] {
  const experimentChunks = aiLabData.experiments.map((experiment) => ({
    id: `ai-${experiment.id}`,
    source: "ai-lab",
    title: experiment.title,
    content: [
      `AI Lab Experiment: ${experiment.title}`,
      `Category: ${experiment.category}`,
      `Status: ${experiment.status}`,
      "",
      "Description:",
      experiment.description,
      "",
      "Technologies:",
      experiment.technologies.join(", "),
      "",
      "Key Features:",
      experiment.keyFeatures.join("\n"),
    ].join("\n"),
  }));

  const domainsChunk: KnowledgeChunk = {
    id: "ai-lab-domains",
    source: "ai-lab",
    title: "AI Lab Learning & Research Domains",
    content: [
      `AI Lab: ${aiLabData.headline}`,
      aiLabData.subheadline,
      "",
      "Focus Domains:",
      ...aiLabData.learningDomains.map(
        (domain) =>
          `- ${domain.title}: ${domain.description} (Key concepts: ${domain.keyConcepts.join(", ")})`
      ),
    ].join("\n"),
  };

  return [...experimentChunks, domainsChunk];
}

export function createAboutChunks(): KnowledgeChunk[] {
  const educationChunks = aboutData.education.map((item, index) => {
    const lines = [
      `Educational Qualification: ${item.degree}`,
      `Institution: ${item.institution}`,
      `Status: ${item.status}`,
    ];

    if ("period" in item && item.period) {
      lines.push(`Study Period: ${item.period}`);
    }
    if ("graduation" in item && item.graduation) {
      lines.push(`Expected Graduation: ${item.graduation}`);
    }
    if ("completionYear" in item && item.completionYear) {
      lines.push(`Completion Year: ${item.completionYear}`);
    }

    lines.push(`CGPA: ${item.cgpa}`);
    lines.push(`Focus Areas: ${item.focus}`);

    return {
      id: `about-education-${index + 1}`,
      source: "about",
      title: `Education - ${item.degree}`,
      content: lines.join("\n"),
    };
  });

  const educationSummaryChunk: KnowledgeChunk = {
    id: "about-education-summary",
    source: "about",
    title: "Complete Educational Qualifications",
    content: aboutData.education
      .map((item, index) => {
        const timing =
          "period" in item && item.period
            ? `Study Period: ${item.period}${
                "graduation" in item && item.graduation
                  ? `, Expected Graduation: ${item.graduation}`
                  : ""
              }`
            : `Completion Year: ${
                "completionYear" in item ? item.completionYear : ""
              }`;
        return `${index + 1}. ${item.degree} — ${item.institution} (${item.status}, ${timing}, CGPA: ${item.cgpa}). Focus Areas: ${item.focus}`;
      })
      .join("\n"),
  };

  const skillChunks = aboutData.skillCategories.map((category, index) => ({
    id: `about-skills-${index + 1}`,
    source: "about",
    title: `Technical Skills - ${category.title}`,
    content: `Skill Category: ${category.title}\nSkills: ${category.skills.join(", ")}`,
  }));

  const skillsOverviewChunk: KnowledgeChunk = {
    id: "about-skills-overview",
    source: "about",
    title: "Complete Technical Skills Matrix",
    content: aboutData.skillCategories
      .map((category) => `${category.title}: ${category.skills.join(", ")}`)
      .join("\n"),
  };

  return [
    {
      id: "about-profile",
      source: "about",
      title: "Personal Profile & Engineering Mindset",
      content: [
        `Name: Prashanth`,
        `Role: ${aboutData.headline}`,
        `Summary: ${aboutData.subheadline}`,
        "",
        "Introduction:",
        aboutData.introduction.join("\n\n"),
        "",
        "Career Interests:",
        ...aboutData.careerInterests.map((item) => `- ${item.title}: ${item.description}`),
        "",
        "Engineering Mindset:",
        ...aboutData.mindset.map(
          (item) => `- ${item.title} (${item.tag}): ${item.description}`
        ),
      ].join("\n"),
    },
    educationSummaryChunk,
    ...educationChunks,
    skillsOverviewChunk,
    ...skillChunks,
    {
      id: "about-contact",
      source: "contact",
      title: "Contact & Availability",
      content: [
        `Email: ${contactData.email}`,
        `GitHub: ${contactData.githubUrl}`,
        `LinkedIn: ${contactData.linkedinUrl}`,
        `Location: ${contactData.location}`,
        `Availability: ${contactData.availabilityStatus}`,
        `Timezone: ${contactData.preferredTimezone}`,
      ].join("\n"),
    },
  ];
}

export const knowledge = {
  projects,
  research: researchData,
  about: aboutData,
  aiLab: aiLabData,
  contact: contactData,
};

export function createKnowledgeBase(): KnowledgeChunk[] {
  return [
    ...createProjectChunks(),
    ...createResearchChunks(),
    ...createAILabChunks(),
    ...createAboutChunks(),
  ];
}
