export interface SalaryInfo {
  amount: string;
  source?: string;
  note?: string;
}

export interface OutlookInfo {
  rate: string;
  source?: string;
  detail?: string;
}

export interface CareerLevel {
  level: string;
  title: string;
  experienceYears: string;
  responsibilities: string[];
  skillsNeeded: string[];
  expectations: string;
  nextSteps: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Career {
  id: string;
  slug: string;
  title: string;
  category: string;
  summary: string;
  longDescription?: string;
  overview?: string;
  whatTheyDo?: string;
  responsibilities?: string[];
  averageSalary: string;
  salaryInfo?: SalaryInfo;
  growthRate: string;
  outlookInfo?: OutlookInfo;
  difficulty?: 'Beginner' | 'Intermediate' | 'Advanced';
  jobEnvironment?: string;
  remoteSuitability?: 'High' | 'Medium' | 'Low' | string;
  skillSlugs: string[]; // Key required skills
  technicalSkills?: string[];
  softSkills?: string[];
  tools?: string[];
  beginnerSkills?: string[];
  intermediateSkills?: string[];
  advancedSkills?: string[];
  educationRequirements?: string[];
  alternativeEntryPaths?: string[];
  experienceExpectations?: string;
  careerProgression?: CareerLevel[];
  roadmapSlug?: string;
  guideSlug?: string;
  relatedCareerSlugs?: string[];
  relatedSkillSlugs?: string[];
  relatedGuideSlugs?: string[];
  resourceIds?: string[];
  projectIds?: string[];
  faqs?: FAQItem[];
}

export interface SkillConcept {
  title: string;
  description: string;
}

export interface Skill {
  id: string;
  slug: string;
  name: string;
  category: string;
  description: string;
  detailedExplanation?: string;
  whyItMatters?: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  prerequisites?: string[];
  beginnerConcepts?: (string | SkillConcept)[];
  intermediateConcepts?: (string | SkillConcept)[];
  advancedConcepts?: (string | SkillConcept)[];
  tools?: string[];
  relatedSkillSlugs?: string[];
  relatedCareerSlugs: string[];
  careerSlugs?: string[];
  roadmapSlugs?: string[];
  projectIds?: string[];
  resourceIds?: string[];
  recommendedLearningSequence?: string[];
  commonMistakes?: string[];
  faqs?: FAQItem[];
  relatedGuideSlugs?: string[];
}

export interface RoadmapStep {
  stepNumber: number;
  title: string;
  description: string;
  skillSlugs: string[];
  topics?: string[];
  recommendedResources?: string[];
  projectIdea?: string;
}

export interface RoadmapStage {
  stageName: string;
  description?: string;
  steps: RoadmapStep[];
}

export interface Roadmap {
  id: string;
  slug: string;
  title: string;
  description: string;
  targetCareerSlug: string;
  estimatedTime: string;
  difficulty?: 'Beginner' | 'Intermediate' | 'Advanced';
  prerequisites?: string[];
  stages?: RoadmapStage[];
  steps: RoadmapStep[];
  projectIds?: string[];
  resourceIds?: string[];
  relatedGuideSlugs?: string[];
}

export interface GuideSection {
  heading: string;
  body: string;
}

export interface GuideAuthor {
  name: string;
  role: string;
  avatar?: string;
}

export interface Guide {
  reference: string;
  checkpoint: FAQItem;
  id: string;
  slug: string;
  title: string;
  summary: string;
  excerpt?: string;
  readTime: string;
  category: string;
  tags?: string[];
  author?: GuideAuthor | string;
  publishedAt: string;
  updatedAt?: string;
  sections: GuideSection[];
  relatedCareerSlugs?: string[];
  relatedSkillSlugs?: string[];
  relatedRoadmapSlugs?: string[];
  relatedGuideSlugs?: string[];
  relatedArticleSlugs?: string[];
  resourceIds?: string[];
  faqs?: FAQItem[];
}

export interface ArticleSection {
  heading: string;
  body: string;
  subsections?: { heading: string; body: string }[];
}

export interface Article {
  reference: string;
  checkpoint: FAQItem;
  id: string;
  slug: string;
  title: string;
  summary: string;
  excerpt?: string;
  readTime: string;
  category: string;
  tags?: string[];
  author?: GuideAuthor | string;
  publishedAt: string;
  updatedAt?: string;
  sections: ArticleSection[];
  relatedCareerSlugs?: string[];
  relatedSkillSlugs?: string[];
  relatedRoadmapSlugs?: string[];
  relatedGuideSlugs?: string[];
  relatedArticleSlugs?: string[];
  resourceIds?: string[];
  faqs?: FAQItem[];
}

export interface Resource {
  id: string;
  slug: string;
  title: string;
  url: string;
  provider: string;
  type: 'Official Documentation' | 'Free Course' | 'Tutorial' | 'Book' | 'Practice Platform' | 'Community' | 'Tool';
  description: string;
  skillSlugs: string[];
  careerSlugs?: string[];
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
  isFree: boolean;
  isOfficial?: boolean;
}

export interface ProjectIdea {
  id: string;
  slug: string;
  title: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  skillsPracticed: string[];
  technologies: string[];
  requirements: string[];
  learningOutcomes: string[];
  careerSlugs?: string[];
  roadmapSlugs?: string[];
}
