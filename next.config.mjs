/** @type {import('next').NextConfig} */
const articleRedirects = [
  {
    "source": "/guides/how-to-choose-a-tech-career",
    "destination": "/articles/how-to-choose-a-tech-career",
    "permanent": true
  },
  {
    "source": "/guides/how-to-switch-careers-into-tech",
    "destination": "/articles/how-to-switch-careers-into-tech",
    "permanent": true
  },
  {
    "source": "/guides/how-long-does-it-take-to-become-job-ready",
    "destination": "/articles/how-long-does-it-take-to-become-job-ready",
    "permanent": true
  },
  {
    "source": "/guides/how-to-choose-your-first-programming-language",
    "destination": "/articles/how-to-choose-your-first-programming-language",
    "permanent": true
  },
  {
    "source": "/guides/bootcamp-vs-self-taught-vs-cs-degree",
    "destination": "/articles/bootcamp-vs-self-taught-vs-cs-degree",
    "permanent": true
  },
  {
    "source": "/guides/tech-career-roadmap-for-beginners",
    "destination": "/articles/tech-career-roadmap-for-beginners",
    "permanent": true
  },
  {
    "source": "/guides/remote-work-tech-careers",
    "destination": "/articles/remote-work-tech-careers",
    "permanent": true
  },
  {
    "source": "/guides/how-to-transition-from-non-tech-role",
    "destination": "/articles/how-to-transition-from-non-tech-role",
    "permanent": true
  },
  {
    "source": "/guides/high-paying-tech-careers-without-coding",
    "destination": "/articles/high-paying-tech-careers-without-coding",
    "permanent": true
  },
  {
    "source": "/guides/how-to-stay-relevant-in-ai-era",
    "destination": "/articles/how-to-stay-relevant-in-ai-era",
    "permanent": true
  },
  {
    "source": "/guides/junior-to-senior-developer-timeline",
    "destination": "/articles/junior-to-senior-developer-timeline",
    "permanent": true
  },
  {
    "source": "/guides/finding-tech-mentors-and-communities",
    "destination": "/articles/finding-tech-mentors-and-communities",
    "permanent": true
  },
  {
    "source": "/guides/evaluating-job-offers-in-tech",
    "destination": "/articles/evaluating-job-offers-in-tech",
    "permanent": true
  },
  {
    "source": "/guides/tech-contracting-vs-fulltime-employment",
    "destination": "/articles/tech-contracting-vs-fulltime-employment",
    "permanent": true
  },
  {
    "source": "/guides/frontend-developer-vs-backend-developer",
    "destination": "/articles/frontend-developer-vs-backend-developer",
    "permanent": true
  },
  {
    "source": "/guides/data-analyst-vs-data-scientist",
    "destination": "/articles/data-analyst-vs-data-scientist",
    "permanent": true
  },
  {
    "source": "/guides/software-engineer-vs-developer",
    "destination": "/articles/software-engineer-vs-developer",
    "permanent": true
  },
  {
    "source": "/guides/ux-designer-vs-product-designer",
    "destination": "/articles/ux-designer-vs-product-designer",
    "permanent": true
  },
  {
    "source": "/guides/software-engineer-vs-data-engineer",
    "destination": "/articles/software-engineer-vs-data-engineer",
    "permanent": true
  },
  {
    "source": "/guides/devops-engineer-vs-cloud-engineer",
    "destination": "/articles/devops-engineer-vs-cloud-engineer",
    "permanent": true
  },
  {
    "source": "/guides/product-manager-vs-project-manager",
    "destination": "/articles/product-manager-vs-project-manager",
    "permanent": true
  },
  {
    "source": "/guides/cybersecurity-analyst-vs-security-engineer",
    "destination": "/articles/cybersecurity-analyst-vs-security-engineer",
    "permanent": true
  },
  {
    "source": "/guides/data-engineer-vs-data-scientist",
    "destination": "/articles/data-engineer-vs-data-scientist",
    "permanent": true
  },
  {
    "source": "/guides/qa-engineer-vs-software-developer",
    "destination": "/articles/qa-engineer-vs-software-developer",
    "permanent": true
  },
  {
    "source": "/guides/solutions-architect-vs-devops-engineer",
    "destination": "/articles/solutions-architect-vs-devops-engineer",
    "permanent": true
  },
  {
    "source": "/guides/full-stack-vs-specialized-developer",
    "destination": "/articles/full-stack-vs-specialized-developer",
    "permanent": true
  },
  {
    "source": "/guides/systems-analyst-vs-business-analyst",
    "destination": "/articles/systems-analyst-vs-business-analyst",
    "permanent": true
  },
  {
    "source": "/guides/seo-specialist-vs-digital-marketer",
    "destination": "/articles/seo-specialist-vs-digital-marketer",
    "permanent": true
  },
  {
    "source": "/guides/mobile-developer-vs-web-developer",
    "destination": "/articles/mobile-developer-vs-web-developer",
    "permanent": true
  },
  {
    "source": "/guides/how-to-build-a-developer-portfolio",
    "destination": "/articles/how-to-build-a-developer-portfolio",
    "permanent": true
  },
  {
    "source": "/guides/how-to-prepare-for-a-technical-interview",
    "destination": "/articles/how-to-prepare-for-a-technical-interview",
    "permanent": true
  },
  {
    "source": "/guides/best-skills-to-learn-for-modern-careers",
    "destination": "/articles/best-skills-to-learn-for-modern-careers",
    "permanent": true
  },
  {
    "source": "/guides/best-projects-for-beginners",
    "destination": "/articles/best-projects-for-beginners",
    "permanent": true
  },
  {
    "source": "/guides/how-to-write-a-technical-resume",
    "destination": "/articles/how-to-write-a-technical-resume",
    "permanent": true
  },
  {
    "source": "/guides/how-to-demonstrate-skills-without-experience",
    "destination": "/articles/how-to-demonstrate-skills-without-experience",
    "permanent": true
  },
  {
    "source": "/guides/github-profile-optimization-guide",
    "destination": "/articles/github-profile-optimization-guide",
    "permanent": true
  },
  {
    "source": "/guides/system-design-interview-prep-guide",
    "destination": "/articles/system-design-interview-prep-guide",
    "permanent": true
  },
  {
    "source": "/guides/behavioral-interview-tips-for-tech",
    "destination": "/articles/behavioral-interview-tips-for-tech",
    "permanent": true
  },
  {
    "source": "/guides/how-to-contribute-to-open-source",
    "destination": "/articles/how-to-contribute-to-open-source",
    "permanent": true
  },
  {
    "source": "/guides/freelancing-as-a-new-developer",
    "destination": "/articles/freelancing-as-a-new-developer",
    "permanent": true
  },
  {
    "source": "/guides/coding-assessment-strategies",
    "destination": "/articles/coding-assessment-strategies",
    "permanent": true
  },
  {
    "source": "/guides/linkedin-profile-optimization-for-tech",
    "destination": "/articles/linkedin-profile-optimization-for-tech",
    "permanent": true
  },
  {
    "source": "/guides/how-to-cold-email-recruiters-effectively",
    "destination": "/articles/how-to-cold-email-recruiters-effectively",
    "permanent": true
  },
  {
    "source": "/guides/negotiating-your-first-tech-salary",
    "destination": "/articles/negotiating-your-first-tech-salary",
    "permanent": true
  },
  {
    "source": "/guides/accountant-to-data-analyst",
    "destination": "/articles/accountant-to-data-analyst",
    "permanent": true
  },
  {
    "source": "/guides/teacher-to-ux-designer",
    "destination": "/articles/teacher-to-ux-designer",
    "permanent": true
  },
  {
    "source": "/guides/sales-to-tech-account-manager",
    "destination": "/articles/sales-to-tech-account-manager",
    "permanent": true
  },
  {
    "source": "/guides/customer-support-to-qa-engineer",
    "destination": "/articles/customer-support-to-qa-engineer",
    "permanent": true
  },
  {
    "source": "/guides/marketing-to-product-marketing",
    "destination": "/articles/marketing-to-product-marketing",
    "permanent": true
  },
  {
    "source": "/guides/operations-to-business-analyst",
    "destination": "/articles/operations-to-business-analyst",
    "permanent": true
  },
  {
    "source": "/guides/graphic-designer-to-product-designer",
    "destination": "/articles/graphic-designer-to-product-designer",
    "permanent": true
  },
  {
    "source": "/guides/it-support-to-cloud-engineer",
    "destination": "/articles/it-support-to-cloud-engineer",
    "permanent": true
  },
  {
    "source": "/guides/sysadmin-to-devops-engineer",
    "destination": "/articles/sysadmin-to-devops-engineer",
    "permanent": true
  },
  {
    "source": "/guides/excel-analyst-to-data-analyst",
    "destination": "/articles/excel-analyst-to-data-analyst",
    "permanent": true
  },
  {
    "source": "/guides/frontend-system-design-interview",
    "destination": "/articles/frontend-system-design-interview",
    "permanent": true
  },
  {
    "source": "/guides/backend-system-design-interview",
    "destination": "/articles/backend-system-design-interview",
    "permanent": true
  },
  {
    "source": "/guides/sql-interview-questions-and-answers",
    "destination": "/articles/sql-interview-questions-and-answers",
    "permanent": true
  },
  {
    "source": "/guides/data-science-coding-interview",
    "destination": "/articles/data-science-coding-interview",
    "permanent": true
  },
  {
    "source": "/guides/devops-kubernetes-scenario-interview",
    "destination": "/articles/devops-kubernetes-scenario-interview",
    "permanent": true
  },
  {
    "source": "/guides/cybersecurity-incident-response-interview",
    "destination": "/articles/cybersecurity-incident-response-interview",
    "permanent": true
  },
  {
    "source": "/guides/cloud-engineer-interview-prep",
    "destination": "/articles/cloud-engineer-interview-prep",
    "permanent": true
  },
  {
    "source": "/guides/business-analyst-interview-prep",
    "destination": "/articles/business-analyst-interview-prep",
    "permanent": true
  },
  {
    "source": "/guides/ux-ui-design-interview-prep",
    "destination": "/articles/ux-ui-design-interview-prep",
    "permanent": true
  },
  {
    "source": "/guides/technical-writer-interview-prep",
    "destination": "/articles/technical-writer-interview-prep",
    "permanent": true
  },
  {
    "source": "/guides/sre-vs-devops",
    "destination": "/articles/sre-vs-devops",
    "permanent": true
  },
  {
    "source": "/guides/data-engineer-vs-dba",
    "destination": "/articles/data-engineer-vs-dba",
    "permanent": true
  },
  {
    "source": "/guides/ai-engineer-vs-ml-engineer",
    "destination": "/articles/ai-engineer-vs-ml-engineer",
    "permanent": true
  }
];

const nextConfig = {
  reactStrictMode: true,
  experimental: { cpus: 3 },
  async redirects() {
    return articleRedirects;
  },
};

export default nextConfig;
