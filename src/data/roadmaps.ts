import { Roadmap } from '../types';

export const roadmaps: Roadmap[] = [
  {
    "id": "r-frontend-developer",
    "slug": "frontend-developer-roadmap",
    "title": "Frontend Developer Learning Roadmap",
    "description": "A step-by-step visual curriculum from internet fundamentals and HTML/CSS markup to modern React, TypeScript, state management, and performance engineering.",
    "targetCareerSlug": "frontend-developer",
    "estimatedTime": "6 to 9 Months",
    "difficulty": "Beginner",
    "prerequisites": [
      "Basic computer literacy",
      "Problem-solving mindset"
    ],
    "steps": [
      {
        "stepNumber": 1,
        "title": "Internet & Browser Fundamentals",
        "description": "HTTP, DNS, client-server concepts.",
        "skillSlugs": [
          "html-css"
        ]
      },
      {
        "stepNumber": 2,
        "title": "HTML5 & Semantic Markup",
        "description": "Document structure and accessibility.",
        "skillSlugs": [
          "html-css"
        ]
      },
      {
        "stepNumber": 3,
        "title": "CSS3 Layouts (Flexbox & Grid)",
        "description": "Responsive layouts and styling.",
        "skillSlugs": [
          "html-css",
          "responsive-design"
        ]
      },
      {
        "stepNumber": 4,
        "title": "JavaScript Core Syntax",
        "description": "Variables, loops, functions, DOM.",
        "skillSlugs": [
          "javascript"
        ]
      },
      {
        "stepNumber": 5,
        "title": "Asynchronous JS & APIs",
        "description": "Promises, async/await, fetch API.",
        "skillSlugs": [
          "javascript"
        ]
      },
      {
        "stepNumber": 6,
        "title": "Git & Version Control",
        "description": "Git workflow, branching, GitHub.",
        "skillSlugs": [
          "git"
        ]
      },
      {
        "stepNumber": 7,
        "title": "React.js Component Ecosystem",
        "description": "JSX, hooks, state, props.",
        "skillSlugs": [
          "react"
        ]
      },
      {
        "stepNumber": 8,
        "title": "TypeScript Integration",
        "description": "Static typing for web applications.",
        "skillSlugs": [
          "typescript"
        ]
      },
      {
        "stepNumber": 9,
        "title": "Job Ready Portfolio & Next.js",
        "description": "Building and deploying projects.",
        "skillSlugs": [
          "nextjs",
          "react"
        ]
      }
    ]
  },
  {
    "id": "r-backend-developer",
    "slug": "backend-developer-roadmap",
    "title": "Backend Developer Learning Roadmap",
    "description": "Master server-side programming, relational database schemas, REST APIs, authentication security, Docker containers, and microservices.",
    "targetCareerSlug": "backend-developer",
    "estimatedTime": "7 to 10 Months",
    "difficulty": "Intermediate",
    "prerequisites": [
      "Basic programming syntax",
      "Command-line basics"
    ],
    "steps": [
      {
        "stepNumber": 1,
        "title": "Server Programming (Node.js / Python)",
        "description": "Master runtime asynchronous execution.",
        "skillSlugs": [
          "nodejs",
          "python"
        ]
      },
      {
        "stepNumber": 2,
        "title": "Relational Databases & SQL",
        "description": "Database schema design and indexing.",
        "skillSlugs": [
          "sql"
        ]
      },
      {
        "stepNumber": 3,
        "title": "RESTful API Development",
        "description": "Endpoint design, middleware, authentication.",
        "skillSlugs": [
          "nodejs",
          "express"
        ]
      },
      {
        "stepNumber": 4,
        "title": "Docker Containerization",
        "description": "Packaging microservices into containers.",
        "skillSlugs": [
          "docker"
        ]
      }
    ]
  },
  {
    "id": "r-full-stack",
    "slug": "full-stack-roadmap",
    "title": "Full Stack Developer Roadmap",
    "description": "Learn end-to-end web application development connecting React frontends with Node.js backends and SQL databases.",
    "targetCareerSlug": "full-stack-developer",
    "estimatedTime": "8 to 12 Months",
    "difficulty": "Intermediate",
    "steps": [
      {
        "stepNumber": 1,
        "title": "HTML, CSS & JavaScript Fundamentals",
        "description": "Core client-side foundation.",
        "skillSlugs": [
          "html-css",
          "javascript"
        ]
      },
      {
        "stepNumber": 2,
        "title": "React & Frontend Frameworks",
        "description": "Component state and UI routing.",
        "skillSlugs": [
          "react",
          "typescript"
        ]
      },
      {
        "stepNumber": 3,
        "title": "Node.js & Express Server APIs",
        "description": "Building REST endpoints and auth.",
        "skillSlugs": [
          "nodejs",
          "express"
        ]
      },
      {
        "stepNumber": 4,
        "title": "Relational Database Integration",
        "description": "Connecting SQL databases to APIs.",
        "skillSlugs": [
          "sql"
        ]
      }
    ]
  },
  {
    "id": "r-software-developer",
    "slug": "software-developer-roadmap",
    "title": "Software Developer Learning Roadmap",
    "description": "Foundational computer science, data structures, algorithms, object-oriented programming, and software design patterns.",
    "targetCareerSlug": "software-developer",
    "estimatedTime": "8 to 12 Months",
    "difficulty": "Intermediate",
    "steps": [
      {
        "stepNumber": 1,
        "title": "Core Programming Language",
        "description": "Master Python, Java, or C++.",
        "skillSlugs": [
          "python",
          "java"
        ]
      },
      {
        "stepNumber": 2,
        "title": "Data Structures & Algorithms",
        "description": "Arrays, Trees, Graphs, Sorting.",
        "skillSlugs": [
          "python"
        ]
      },
      {
        "stepNumber": 3,
        "title": "Software Design & Databases",
        "description": "OOP, SQL databases, and design patterns.",
        "skillSlugs": [
          "sql",
          "git"
        ]
      }
    ]
  },
  {
    "id": "r-data-analyst",
    "slug": "data-analyst-roadmap",
    "title": "Data Analyst Learning Roadmap",
    "description": "Learn SQL database querying, data wrangling with Python Pandas, exploratory statistics, and visual dashboarding with Power BI.",
    "targetCareerSlug": "data-analyst",
    "estimatedTime": "4 to 6 Months",
    "difficulty": "Beginner",
    "steps": [
      {
        "stepNumber": 1,
        "title": "SQL & Database Querying",
        "description": "Extracting and aggregating data.",
        "skillSlugs": [
          "sql"
        ]
      },
      {
        "stepNumber": 2,
        "title": "Python & Pandas Analysis",
        "description": "Data wrangling and statistical summary.",
        "skillSlugs": [
          "python",
          "pandas",
          "data-analysis"
        ]
      },
      {
        "stepNumber": 3,
        "title": "Excel & Visualization Dashboards",
        "description": "Building interactive reports.",
        "skillSlugs": [
          "excel",
          "data-analysis"
        ]
      }
    ]
  },
  {
    "id": "r-data-scientist",
    "slug": "data-scientist-roadmap",
    "title": "Data Scientist Learning Roadmap",
    "description": "Master advanced statistics, Python data analysis, machine learning algorithms, and predictive modeling.",
    "targetCareerSlug": "data-scientist",
    "estimatedTime": "8 to 12 Months",
    "difficulty": "Advanced",
    "steps": [
      {
        "stepNumber": 1,
        "title": "Python & Math Fundamentals",
        "description": "Statistics, Probability, Linear Algebra.",
        "skillSlugs": [
          "python",
          "statistics"
        ]
      },
      {
        "stepNumber": 2,
        "title": "SQL & Data Wrangling",
        "description": "Extracting large datasets with SQL & Pandas.",
        "skillSlugs": [
          "sql",
          "pandas"
        ]
      },
      {
        "stepNumber": 3,
        "title": "Machine Learning Models",
        "description": "Supervised and unsupervised models.",
        "skillSlugs": [
          "machine-learning"
        ]
      }
    ]
  },
  {
    "id": "r-machine-learning",
    "slug": "machine-learning-roadmap",
    "title": "Machine Learning Engineer Roadmap",
    "description": "Deep dive into PyTorch, neural networks, model deployment with Docker, and high-throughput AI API services.",
    "targetCareerSlug": "machine-learning-engineer",
    "estimatedTime": "9 to 12 Months",
    "difficulty": "Advanced",
    "steps": [
      {
        "stepNumber": 1,
        "title": "Python & Data Foundations",
        "description": "NumPy, Pandas, Vector Math.",
        "skillSlugs": [
          "python",
          "pandas"
        ]
      },
      {
        "stepNumber": 2,
        "title": "Classic Machine Learning",
        "description": "Scikit-Learn algorithms & evaluation.",
        "skillSlugs": [
          "machine-learning"
        ]
      },
      {
        "stepNumber": 3,
        "title": "Deep Learning & PyTorch",
        "description": "Neural networks, CNNs, Transformers.",
        "skillSlugs": [
          "machine-learning"
        ]
      },
      {
        "stepNumber": 4,
        "title": "Model Deployment & Docker",
        "description": "Containerizing ML APIs with FastAPI.",
        "skillSlugs": [
          "docker",
          "python"
        ]
      }
    ]
  },
  {
    "id": "r-ai-engineer",
    "slug": "ai-engineer-roadmap",
    "title": "AI Engineer & LLM Developer Roadmap",
    "description": "Master Large Language Models (LLMs), RAG architecture, vector stores, prompt engineering, and agent systems.",
    "targetCareerSlug": "ai-engineer",
    "estimatedTime": "6 to 9 Months",
    "difficulty": "Advanced",
    "steps": [
      {
        "stepNumber": 1,
        "title": "Python & API Integration",
        "description": "Async Python & LLM API endpoints.",
        "skillSlugs": [
          "python",
          "javascript"
        ]
      },
      {
        "stepNumber": 2,
        "title": "Vector Databases & RAG",
        "description": "Semantic search, embeddings, vector stores.",
        "skillSlugs": [
          "python",
          "machine-learning"
        ]
      },
      {
        "stepNumber": 3,
        "title": "Fine-Tuning & AI Agents",
        "description": "Fine-tuning models and building autonomous agents.",
        "skillSlugs": [
          "machine-learning"
        ]
      }
    ]
  },
  {
    "id": "r-data-engineer",
    "slug": "data-engineer-roadmap",
    "title": "Data Engineer Learning Roadmap",
    "description": "Build automated data pipelines, SQL data warehouses, Spark streaming, and Apache Airflow orchestration.",
    "targetCareerSlug": "data-engineer",
    "estimatedTime": "8 to 12 Months",
    "difficulty": "Advanced",
    "steps": [
      {
        "stepNumber": 1,
        "title": "Advanced SQL & Data Modeling",
        "description": "Dimensional modeling & Snowflake.",
        "skillSlugs": [
          "sql"
        ]
      },
      {
        "stepNumber": 2,
        "title": "Python ETL Pipelines",
        "description": "Extracting, transforming, and loading datasets.",
        "skillSlugs": [
          "python",
          "pandas"
        ]
      },
      {
        "stepNumber": 3,
        "title": "Cloud Data Warehousing & Docker",
        "description": "Deploying automated Airflow pipelines.",
        "skillSlugs": [
          "docker",
          "aws"
        ]
      }
    ]
  },
  {
    "id": "r-devops",
    "slug": "devops-roadmap",
    "title": "DevOps Engineer Learning Roadmap",
    "description": "Automate CI/CD pipelines, Docker containerization, Kubernetes cluster management, and Terraform infrastructure.",
    "targetCareerSlug": "devops-engineer",
    "estimatedTime": "8 to 12 Months",
    "difficulty": "Advanced",
    "steps": [
      {
        "stepNumber": 1,
        "title": "Linux CLI & Git Version Control",
        "description": "System administration and branching.",
        "skillSlugs": [
          "git"
        ]
      },
      {
        "stepNumber": 2,
        "title": "Docker Containerization",
        "description": "Building and composing container images.",
        "skillSlugs": [
          "docker"
        ]
      },
      {
        "stepNumber": 3,
        "title": "Kubernetes & Orchestration",
        "description": "Managing cluster deployments and pods.",
        "skillSlugs": [
          "kubernetes"
        ]
      },
      {
        "stepNumber": 4,
        "title": "CI/CD & Cloud Infrastructure (AWS)",
        "description": "Terraform IaC and GitHub Actions.",
        "skillSlugs": [
          "aws",
          "cloud-computing"
        ]
      }
    ]
  },
  {
    "id": "r-cloud-engineer",
    "slug": "cloud-engineer-roadmap",
    "title": "Cloud Engineer Learning Roadmap",
    "description": "Master cloud infrastructure provisioning, virtual private networks, IAM access controls, and AWS services.",
    "targetCareerSlug": "cloud-engineer",
    "estimatedTime": "6 to 9 Months",
    "difficulty": "Intermediate",
    "steps": [
      {
        "stepNumber": 1,
        "title": "Cloud Computing Fundamentals",
        "description": "IaaS, PaaS, SaaS, and virtual networking.",
        "skillSlugs": [
          "cloud-computing"
        ]
      },
      {
        "stepNumber": 2,
        "title": "AWS Core Services",
        "description": "EC2, S3, IAM, VPC, and RDS.",
        "skillSlugs": [
          "aws"
        ]
      },
      {
        "stepNumber": 3,
        "title": "Infrastructure as Code (Terraform)",
        "description": "Automating cloud resource creation.",
        "skillSlugs": [
          "aws",
          "docker"
        ]
      }
    ]
  },
  {
    "id": "r-aws-cloud",
    "slug": "aws-cloud-roadmap",
    "title": "AWS Cloud Architect Roadmap",
    "description": "Design multi-region, fault-tolerant, secure, and cost-optimized cloud architectures on AWS.",
    "targetCareerSlug": "solutions-architect",
    "estimatedTime": "7 to 10 Months",
    "difficulty": "Advanced",
    "steps": [
      {
        "stepNumber": 1,
        "title": "AWS Architecting Core",
        "description": "VPC design, IAM security, EC2 auto-scaling.",
        "skillSlugs": [
          "aws",
          "cloud-computing"
        ]
      },
      {
        "stepNumber": 2,
        "title": "High Availability & Serverless",
        "description": "AWS Lambda, DynamoDB, CloudFront CDN.",
        "skillSlugs": [
          "aws",
          "system-architecture"
        ]
      }
    ]
  },
  {
    "id": "r-cybersecurity",
    "slug": "cybersecurity-roadmap",
    "title": "Cybersecurity Analyst Roadmap",
    "description": "Master networking fundamentals, SIEM log monitoring, vulnerability scanning (Nmap/Wireshark), and security incident response.",
    "targetCareerSlug": "cybersecurity-analyst",
    "estimatedTime": "6 to 9 Months",
    "difficulty": "Intermediate",
    "steps": [
      {
        "stepNumber": 1,
        "title": "Networking & Security Basics",
        "description": "OSI layers, TCP/IP, firewalls, CIA triad.",
        "skillSlugs": [
          "cybersecurity-fundamentals"
        ]
      },
      {
        "stepNumber": 2,
        "title": "Vulnerability Assessment",
        "description": "Network scanning with Nmap & Wireshark.",
        "skillSlugs": [
          "cybersecurity-fundamentals"
        ]
      },
      {
        "stepNumber": 3,
        "title": "Incident Response & SIEM",
        "description": "Log monitoring and malware analysis.",
        "skillSlugs": [
          "cybersecurity-fundamentals",
          "python"
        ]
      }
    ]
  },
  {
    "id": "r-ethical-hacking",
    "slug": "ethical-hacking-roadmap",
    "title": "Ethical Hacking & Penetration Testing Roadmap",
    "description": "Learn offensive security techniques, web application penetration testing (OWASP Top 10), and vulnerability exploitation.",
    "targetCareerSlug": "security-engineer",
    "estimatedTime": "7 to 10 Months",
    "difficulty": "Advanced",
    "steps": [
      {
        "stepNumber": 1,
        "title": "Linux & Scripting (Python/Bash)",
        "description": "Command line power tools.",
        "skillSlugs": [
          "python",
          "cybersecurity-fundamentals"
        ]
      },
      {
        "stepNumber": 2,
        "title": "Web App Security (OWASP Top 10)",
        "description": "SQL injection, XSS, CSRF, and Burp Suite.",
        "skillSlugs": [
          "cybersecurity-fundamentals"
        ]
      }
    ]
  },
  {
    "id": "r-ux-ui-design",
    "slug": "ux-ui-design-roadmap",
    "title": "UX/UI Designer Learning Roadmap",
    "description": "Learn visual hierarchy, wireframing, interactive prototyping in Figma, user research, and design component systems.",
    "targetCareerSlug": "ux-ui-designer",
    "estimatedTime": "4 to 6 Months",
    "difficulty": "Beginner",
    "steps": [
      {
        "stepNumber": 1,
        "title": "Design Principles & Hierarchy",
        "description": "Typography, grid layouts, color theory.",
        "skillSlugs": [
          "ux-ui-design"
        ]
      },
      {
        "stepNumber": 2,
        "title": "Figma Mastery",
        "description": "Frames, auto-layout, components, variants.",
        "skillSlugs": [
          "figma",
          "ux-ui-design"
        ]
      },
      {
        "stepNumber": 3,
        "title": "User Research & Prototyping",
        "description": "Wireframing, user testing, interactive prototypes.",
        "skillSlugs": [
          "ux-ui-design"
        ]
      }
    ]
  },
  {
    "id": "r-product-designer",
    "slug": "product-designer-roadmap",
    "title": "Product Designer Learning Roadmap",
    "description": "Combine UX design research, visual UI systems, and strategic business metrics into complete product case studies.",
    "targetCareerSlug": "product-designer",
    "estimatedTime": "5 to 8 Months",
    "difficulty": "Intermediate",
    "steps": [
      {
        "stepNumber": 1,
        "title": "UX/UI Foundations",
        "description": "Visual design, auto-layout, components.",
        "skillSlugs": [
          "ux-ui-design",
          "figma"
        ]
      },
      {
        "stepNumber": 2,
        "title": "Product Strategy & Analytics",
        "description": "User retention metrics, design sprints.",
        "skillSlugs": [
          "ux-ui-design"
        ]
      }
    ]
  },
  {
    "id": "r-product-manager",
    "slug": "product-manager-roadmap",
    "title": "Product Manager Learning Roadmap",
    "description": "Master product vision, PRD documentation, feature prioritization, customer discovery, and product metrics.",
    "targetCareerSlug": "product-manager",
    "estimatedTime": "5 to 8 Months",
    "difficulty": "Intermediate",
    "steps": [
      {
        "stepNumber": 1,
        "title": "Product Discovery & Strategy",
        "description": "Customer interviews, value proposition design.",
        "skillSlugs": [
          "communication",
          "project-management"
        ]
      },
      {
        "stepNumber": 2,
        "title": "Agile Prioritization & PRDs",
        "description": "Writing user stories, Jira sprint backlogs.",
        "skillSlugs": [
          "project-management"
        ]
      },
      {
        "stepNumber": 3,
        "title": "Data-Driven Product Analytics",
        "description": "Tracking DAU/MAU, retention, funnels.",
        "skillSlugs": [
          "data-analysis",
          "sql"
        ]
      }
    ]
  },
  {
    "id": "r-project-manager",
    "slug": "project-manager-roadmap",
    "title": "Project Manager Learning Roadmap",
    "description": "Master Agile, Scrum, Kanban, Jira backlog management, resource allocation, and project delivery schedules.",
    "targetCareerSlug": "project-manager",
    "estimatedTime": "4 to 6 Months",
    "difficulty": "Beginner",
    "steps": [
      {
        "stepNumber": 1,
        "title": "Agile & Scrum Principles",
        "description": "Sprint ceremonies, standups, retrospectives.",
        "skillSlugs": [
          "project-management"
        ]
      },
      {
        "stepNumber": 2,
        "title": "Jira & Resource Scheduling",
        "description": "Managing sprint tickets and Gantt charts.",
        "skillSlugs": [
          "project-management",
          "excel"
        ]
      }
    ]
  },
  {
    "id": "r-python-developer",
    "slug": "python-developer-roadmap",
    "title": "Python Developer Learning Roadmap",
    "description": "From core syntax and object-oriented programming to building web APIs with FastAPI and automated data pipelines.",
    "targetCareerSlug": "software-developer",
    "estimatedTime": "5 to 7 Months",
    "difficulty": "Beginner",
    "steps": [
      {
        "stepNumber": 1,
        "title": "Python Core Syntax",
        "description": "Variables, loops, functions, lists, dicts.",
        "skillSlugs": [
          "python"
        ]
      },
      {
        "stepNumber": 2,
        "title": "OOP & File I/O",
        "description": "Classes, inheritance, virtual environments.",
        "skillSlugs": [
          "python"
        ]
      },
      {
        "stepNumber": 3,
        "title": "Web APIs or Data Science",
        "description": "FastAPI/Django web server or Pandas data processing.",
        "skillSlugs": [
          "python",
          "sql"
        ]
      }
    ]
  },
  {
    "id": "r-javascript-developer",
    "slug": "javascript-developer-roadmap",
    "title": "JavaScript Developer Roadmap",
    "description": "Deep dive into modern ES6+, DOM mechanics, async Promises, event loop, Node.js, and web APIs.",
    "targetCareerSlug": "software-developer",
    "estimatedTime": "5 to 7 Months",
    "difficulty": "Beginner",
    "steps": [
      {
        "stepNumber": 1,
        "title": "ES6+ Syntax & Data Types",
        "description": "Arrow functions, destructuring, modules.",
        "skillSlugs": [
          "javascript"
        ]
      },
      {
        "stepNumber": 2,
        "title": "Async JS & DOM",
        "description": "Event loop, Promises, async/await, fetch.",
        "skillSlugs": [
          "javascript"
        ]
      }
    ]
  },
  {
    "id": "r-react-developer",
    "slug": "react-developer-roadmap",
    "title": "React Developer Learning Roadmap",
    "description": "Master JSX components, state hooks, custom hooks, TypeScript integration, Tailwind CSS, and Next.js.",
    "targetCareerSlug": "frontend-developer",
    "estimatedTime": "4 to 6 Months",
    "difficulty": "Intermediate",
    "steps": [
      {
        "stepNumber": 1,
        "title": "React Hooks & State",
        "description": "useState, useEffect, custom hooks.",
        "skillSlugs": [
          "react",
          "javascript"
        ]
      },
      {
        "stepNumber": 2,
        "title": "TypeScript & Next.js",
        "description": "Adding static types and SSR framework features.",
        "skillSlugs": [
          "typescript",
          "nextjs"
        ]
      }
    ]
  },
  {
    "id": "r-nodejs-developer",
    "slug": "nodejs-developer-roadmap",
    "title": "Node.js Developer Roadmap",
    "description": "Master server-side JavaScript, Express framework, SQL database integration, authentication, and REST APIs.",
    "targetCareerSlug": "backend-developer",
    "estimatedTime": "5 to 7 Months",
    "difficulty": "Intermediate",
    "steps": [
      {
        "stepNumber": 1,
        "title": "Node Runtimes & Modules",
        "description": "Asynchronous I/O, npm packages, fs module.",
        "skillSlugs": [
          "nodejs",
          "javascript"
        ]
      },
      {
        "stepNumber": 2,
        "title": "Express & SQL APIs",
        "description": "Routing, middleware, PostgreSQL connection.",
        "skillSlugs": [
          "nodejs",
          "express",
          "sql"
        ]
      }
    ]
  },
  {
    "id": "r-digital-marketing",
    "slug": "digital-marketing-roadmap",
    "title": "Digital Marketing Specialist Roadmap",
    "description": "Master organic SEO, search engine advertising, conversion funnels, email automation, and web analytics.",
    "targetCareerSlug": "digital-marketer",
    "estimatedTime": "4 to 6 Months",
    "difficulty": "Beginner",
    "steps": [
      {
        "stepNumber": 1,
        "title": "SEO & Content Strategy",
        "description": "Keyword research, search intent, on-page SEO.",
        "skillSlugs": [
          "seo",
          "communication"
        ]
      },
      {
        "stepNumber": 2,
        "title": "Paid Acquisition & Analytics",
        "description": "Google Search Ads, conversion funnel analysis.",
        "skillSlugs": [
          "seo",
          "data-analysis"
        ]
      }
    ]
  },
  {
    "id": "r-seo-specialist",
    "slug": "seo-specialist-roadmap",
    "title": "SEO Specialist Learning Roadmap",
    "description": "Learn technical SEO audits, keyword gap analysis, link building, internal link structures, and content optimization.",
    "targetCareerSlug": "seo-specialist",
    "estimatedTime": "4 to 6 Months",
    "difficulty": "Beginner",
    "steps": [
      {
        "stepNumber": 1,
        "title": "Keyword Research & Search Intent",
        "description": "Identifying high-converting keyword targets.",
        "skillSlugs": [
          "seo"
        ]
      },
      {
        "stepNumber": 2,
        "title": "Technical SEO Audits",
        "description": "Resolving crawl errors, canonical tags, speed tuning.",
        "skillSlugs": [
          "seo",
          "html-css"
        ]
      }
    ]
  },
  {
    "id": "r-technical-writer",
    "slug": "technical-writer-roadmap",
    "title": "Technical Writer Learning Roadmap",
    "description": "Master Markdown, docs-as-code Git workflows, API reference documentation, and developer tutorial writing.",
    "targetCareerSlug": "technical-writer",
    "estimatedTime": "3 to 5 Months",
    "difficulty": "Beginner",
    "steps": [
      {
        "stepNumber": 1,
        "title": "Technical Writing Fundamentals",
        "description": "Writing clear developer documentation and user guides.",
        "skillSlugs": [
          "communication",
          "markdown"
        ]
      },
      {
        "stepNumber": 2,
        "title": "Docs-as-Code & Git",
        "description": "Managing Markdown docs in GitHub repositories.",
        "skillSlugs": [
          "git",
          "markdown"
        ]
      }
    ]
  },
  {
    "id": "r-mobile-developer",
    "slug": "mobile-developer-roadmap",
    "title": "Mobile App Developer Roadmap",
    "description": "Build cross-platform mobile applications for iOS and Android using React Native, TypeScript, and mobile native APIs.",
    "targetCareerSlug": "mobile-developer",
    "estimatedTime": "6 to 9 Months",
    "difficulty": "Intermediate",
    "steps": [
      {
        "stepNumber": 1,
        "title": "JavaScript & React Core",
        "description": "Components, state, and async operations.",
        "skillSlugs": [
          "javascript",
          "react"
        ]
      },
      {
        "stepNumber": 2,
        "title": "React Native & Mobile APIs",
        "description": "Mobile UI components, navigation, push notifications.",
        "skillSlugs": [
          "typescript",
          "react"
        ]
      }
    ]
  },
  {
    "id": "r-android-developer",
    "slug": "android-developer-roadmap",
    "title": "Android Developer Learning Roadmap",
    "description": "Learn mobile development for Android devices using Kotlin, Jetpack Compose, and Android Studio.",
    "targetCareerSlug": "mobile-developer",
    "estimatedTime": "6 to 9 Months",
    "difficulty": "Intermediate",
    "steps": [
      {
        "stepNumber": 1,
        "title": "Mobile Programming Foundations",
        "description": "Object-oriented programming & mobile UI.",
        "skillSlugs": [
          "java",
          "javascript"
        ]
      },
      {
        "stepNumber": 2,
        "title": "Android UI & Store Deployment",
        "description": "Building mobile views and publishing to Google Play.",
        "skillSlugs": [
          "git"
        ]
      }
    ]
  },
  {
    "id": "r-ios-developer",
    "slug": "ios-developer-roadmap",
    "title": "iOS Developer Learning Roadmap",
    "description": "Build native iOS applications for iPhone and iPad using Swift, SwiftUI, and Xcode.",
    "targetCareerSlug": "mobile-developer",
    "estimatedTime": "6 to 9 Months",
    "difficulty": "Intermediate",
    "steps": [
      {
        "stepNumber": 1,
        "title": "SwiftUI & Mobile Layouts",
        "description": "Declarative UI views, state management.",
        "skillSlugs": [
          "javascript",
          "git"
        ]
      },
      {
        "stepNumber": 2,
        "title": "iOS Store Publishing",
        "description": "App Store submission and testflight testing.",
        "skillSlugs": [
          "git"
        ]
      }
    ]
  },
  {
    "id": "r-qa-engineer",
    "slug": "qa-engineer-roadmap",
    "title": "QA / Quality Assurance Engineer Roadmap",
    "description": "Master automated testing frameworks (Playwright, Cypress), integration test writing, and bug tracking.",
    "targetCareerSlug": "qa-engineer",
    "estimatedTime": "4 to 6 Months",
    "difficulty": "Beginner",
    "steps": [
      {
        "stepNumber": 1,
        "title": "Manual Testing & Bug Logging",
        "description": "Test cases, reproduction steps, Jira bug reporting.",
        "skillSlugs": [
          "communication",
          "html-css"
        ]
      },
      {
        "stepNumber": 2,
        "title": "Automated E2E Testing (Playwright / Cypress)",
        "description": "Writing automated test suites in JavaScript/Python.",
        "skillSlugs": [
          "javascript",
          "python",
          "git"
        ]
      }
    ]
  },
  {
    "id": "r-business-analyst",
    "slug": "business-analyst-roadmap",
    "title": "Business Analyst Learning Roadmap",
    "description": "Master functional requirement gathering, SQL dataset querying, process mapping, and stakeholder communication.",
    "targetCareerSlug": "business-analyst",
    "estimatedTime": "4 to 6 Months",
    "difficulty": "Beginner",
    "steps": [
      {
        "stepNumber": 1,
        "title": "Requirements Gathering & Flowcharts",
        "description": "Writing BRDs and process flow diagrams.",
        "skillSlugs": [
          "communication",
          "project-management"
        ]
      },
      {
        "stepNumber": 2,
        "title": "SQL & Data Reporting",
        "description": "Extracting data and auditing operational metrics.",
        "skillSlugs": [
          "sql",
          "excel"
        ]
      }
    ]
  }
,
{
  "id": "r-site-reliability-engineer",
  "slug": "site-reliability-engineer-roadmap",
  "targetCareerSlug": "site-reliability-engineer",
  "title": "Site Reliability Engineer Starter Roadmap",
  "description": "Measure and improve the reliability of a small web service.",
  "difficulty": "Beginner",
  "estimatedTime": "3 weeks for this starter project",
  "steps": [
    {
      "stepNumber": 1,
      "title": "Measure availability",
      "description": "Log response times and status codes for a local demo service. Calculate the fraction of successful requests.",
      "skillSlugs": [
        "system-architecture"
      ]
    },
    {
      "stepNumber": 2,
      "title": "Set a service objective",
      "description": "Pick a target success rate and calculate how many failures the service can tolerate in 10,000 requests.",
      "skillSlugs": [
        "system-architecture"
      ]
    },
    {
      "stepNumber": 3,
      "title": "Practice recovery",
      "description": "Stop a local dependency, restore it and write a timeline of the incident with a prevention step.",
      "skillSlugs": [
        "system-architecture"
      ]
    }
  ]
}
,
{
  "id": "r-database-administrator",
  "slug": "database-administrator-roadmap",
  "targetCareerSlug": "database-administrator",
  "title": "Database Administrator Starter Roadmap",
  "description": "Build and recover a small library database.",
  "difficulty": "Beginner",
  "estimatedTime": "3 weeks for this starter project",
  "steps": [
    {
      "stepNumber": 1,
      "title": "Design a schema",
      "description": "Create tables for books, readers and loans. Use foreign keys to prevent invalid loans.",
      "skillSlugs": [
        "sql"
      ]
    },
    {
      "stepNumber": 2,
      "title": "Measure query performance",
      "description": "Load sample records, run a query for overdue loans and compare its query plan before and after indexing the due date.",
      "skillSlugs": [
        "sql"
      ]
    },
    {
      "stepNumber": 3,
      "title": "Verify a backup",
      "description": "Restore a backup into a separate test database. Compare row counts and outstanding loans against the original.",
      "skillSlugs": [
        "sql"
      ]
    }
  ]
}
,
{
  "id": "r-network-engineer",
  "slug": "network-engineer-roadmap",
  "targetCareerSlug": "network-engineer",
  "title": "Network Engineer Starter Roadmap",
  "description": "Document and test a simulated campus network.",
  "difficulty": "Beginner",
  "estimatedTime": "3 weeks for this starter project",
  "steps": [
    {
      "stepNumber": 1,
      "title": "Map the network",
      "description": "Draw two classrooms and a router. Label each interface and its purpose.",
      "skillSlugs": [
        "system-architecture"
      ]
    },
    {
      "stepNumber": 2,
      "title": "Plan addressing",
      "description": "Assign each room a separate subnet in a simulator. Record host ranges, masks and gateways.",
      "skillSlugs": [
        "system-architecture"
      ]
    },
    {
      "stepNumber": 3,
      "title": "Verify connectivity",
      "description": "Test paths between simulated hosts. Correct a deliberately mistyped gateway and record the symptoms.",
      "skillSlugs": [
        "system-architecture"
      ]
    }
  ]
}
,
{
  "id": "r-systems-analyst",
  "slug": "systems-analyst-roadmap",
  "targetCareerSlug": "systems-analyst",
  "title": "Systems Analyst Starter Roadmap",
  "description": "Translate a registration problem into a working specification.",
  "difficulty": "Beginner",
  "estimatedTime": "3 weeks for this starter project",
  "steps": [
    {
      "stepNumber": 1,
      "title": "Interview a user",
      "description": "Ask a student to describe course enrollment. Record each decision and delay.",
      "skillSlugs": [
        "communication"
      ]
    },
    {
      "stepNumber": 2,
      "title": "Map information flows",
      "description": "Draw how the course catalog, student records and timetable share data. Identify the owner of each field.",
      "skillSlugs": [
        "communication"
      ]
    },
    {
      "stepNumber": 3,
      "title": "Define acceptance tests",
      "description": "Write expected outcomes for a full class, a schedule clash and successful enrollment. Review with a student.",
      "skillSlugs": [
        "communication"
      ]
    }
  ]
}
,
{
  "id": "r-content-strategist",
  "slug": "content-strategist-roadmap",
  "targetCareerSlug": "content-strategist",
  "title": "Content Strategist Starter Roadmap",
  "description": "Plan a month of useful content for a student society.",
  "difficulty": "Beginner",
  "estimatedTime": "3 weeks for this starter project",
  "steps": [
    {
      "stepNumber": 1,
      "title": "Audit existing pages",
      "description": "List ten posts with their audience, purpose and date. Flag overlaps and missing topics.",
      "skillSlugs": [
        "seo"
      ]
    },
    {
      "stepNumber": 2,
      "title": "Plan a series",
      "description": "Turn three recurring reader questions into briefs with a headline, evidence and a next action.",
      "skillSlugs": [
        "seo"
      ]
    },
    {
      "stepNumber": 3,
      "title": "Evaluate a draft",
      "description": "Ask two readers to find the next event in your draft. Revise the page based on where they got stuck.",
      "skillSlugs": [
        "seo"
      ]
    }
  ]
}
,
{
  "id": "r-it-support-specialist",
  "slug": "it-support-specialist-roadmap",
  "targetCareerSlug": "it-support-specialist",
  "title": "IT Support Specialist Starter Roadmap",
  "description": "Create a small help desk knowledge base.",
  "difficulty": "Beginner",
  "estimatedTime": "3 weeks for this starter project",
  "steps": [
    {
      "stepNumber": 1,
      "title": "Record a ticket",
      "description": "Document a simulated printing issue. Include expected behavior, device details and impact.",
      "skillSlugs": [
        "communication"
      ]
    },
    {
      "stepNumber": 2,
      "title": "Isolate the issue",
      "description": "Check the selected printer, queue and connection separately. Record the outcome of each check.",
      "skillSlugs": [
        "communication"
      ]
    },
    {
      "stepNumber": 3,
      "title": "Write a reusable fix",
      "description": "Turn your findings into a short checklist with an escalation point. Ask a classmate to try it.",
      "skillSlugs": [
        "communication"
      ]
    }
  ]
}
];