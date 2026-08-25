import { Skill } from '../types';

export const skills: Skill[] = [
  {
    "id": "s-javascript",
    "slug": "javascript",
    "name": "JavaScript",
    "category": "Programming Languages",
    "description": "The core programming language of the Web, enabling interactive web pages, dynamic user interfaces, and server-side applications.",
    "detailedExplanation": "JavaScript is a high-level, interpreted or just-in-time compiled language featuring dynamic typing, prototype-based object-orientation, and first-class functions. Modern JavaScript (ES6+) runs everywhere—from frontend frameworks like React and Vue to server runtimes like Node.js and Bun.",
    "whyItMatters": "JavaScript is essential for front-end web development and powers over 98% of all websites on the internet. Mastery of JavaScript opens doors to full-stack engineering, mobile application development, and browser extension creation.",
    "difficulty": "Intermediate",
    "prerequisites": [
      "HTML & CSS Basics",
      "Basic Logic & Problem Solving"
    ],
    "beginnerConcepts": [
      {
        "title": "Variables & Data Types",
        "description": "Understanding let, const, primitive types (string, number, boolean, null, undefined) and symbols."
      },
      {
        "title": "Functions & Scope",
        "description": "Declaration, arrow functions, lexical scope, block scope, and parameter defaults."
      },
      {
        "title": "Control Flow & Loops",
        "description": "Conditional if/else statements, switch blocks, for, while, and array iteration methods."
      },
      {
        "title": "DOM Manipulation",
        "description": "Selecting elements (querySelector), modifying text/styles, and handling browser events."
      }
    ],
    "intermediateConcepts": [
      {
        "title": "Asynchronous JS & Promises",
        "description": "Understanding event loops, callbacks, Promise states, async/await syntax, and error catching."
      },
      {
        "title": "Array Methods & Functional Patterns",
        "description": "Mastering map, filter, reduce, find, flatMap, and immutability practices."
      },
      {
        "title": "Objects & ES6 Modules",
        "description": "Destructuring, spread/rest operators, import/export syntax, and module bundlers."
      },
      {
        "title": "Fetch API & JSON",
        "description": "Making HTTP GET/POST requests, parsing JSON responses, and handling network errors."
      }
    ],
    "advancedConcepts": [
      {
        "title": "Prototypes & Inheritance",
        "description": "Prototype chains, Object.create, class syntax, and prototype pollution risks."
      },
      {
        "title": "Closures & Memory Management",
        "description": "Lexical environment scoping, closure use-cases, garbage collection, and memory leak diagnosis."
      },
      {
        "title": "Event Loop & Microtasks",
        "description": "Execution context, call stack, Web APIs, task queue vs microtask queue mechanics."
      }
    ],
    "tools": [
      "VS Code",
      "Chrome DevTools",
      "Node.js",
      "npm",
      "ESLint",
      "Prettier"
    ],
    "relatedSkillSlugs": [
      "typescript",
      "react",
      "html-css",
      "nodejs"
    ],
    "relatedCareerSlugs": [
      "frontend-developer",
      "full-stack-developer",
      "software-developer",
      "mobile-developer"
    ],
    "careerSlugs": [
      "frontend-developer",
      "full-stack-developer",
      "software-developer"
    ],
    "roadmapSlugs": [
      "frontend-developer-roadmap",
      "full-stack-roadmap",
      "software-developer-roadmap"
    ],
    "projectIds": [
      "proj-weather-dashboard",
      "proj-kanban-task-tracker"
    ],
    "resourceIds": [
      "res-mdn-js",
      "res-javascript-info"
    ],
    "recommendedLearningSequence": [
      "1. Basic syntax, variables, and data structures",
      "2. DOM manipulation and browser events",
      "3. Functional programming & Array operations",
      "4. Asynchronous JS (Promises & async/await)",
      "5. Build vanilla JS projects before jumping into frameworks"
    ],
    "commonMistakes": [
      "Using `var` instead of `const` and `let`, leading to unexpected variable hoisting.",
      "Confusing `==` (loose equality) with `===` (strict equality).",
      "Not handling async errors properly in try/catch blocks."
    ],
    "faqs": [
      {
        "question": "Is JavaScript hard to learn for beginners?",
        "answer": "JavaScript has a friendly entry threshold due to dynamic typing and instant feedback in web browsers. However, mastering asynchronous programming and closures requires practice."
      }
    ],
    "relatedGuideSlugs": [
      "how-to-learn-javascript"
    ]
  },
  {
    "id": "s-typescript",
    "slug": "typescript",
    "name": "TypeScript",
    "category": "Programming Languages",
    "description": "A typed superset of JavaScript that compiles to plain JavaScript, adding static type definitions for scalable codebase development.",
    "detailedExplanation": "TypeScript extends JavaScript by adding static type definitions. Types provide a way to describe the shape of an object, providing better documentation and allowing TypeScript to validate that your code is working correctly before compilation.",
    "whyItMatters": "TypeScript is now the industry standard for production enterprise web applications. It catches bugs early in development, improves IDE autocomplete, and drastically simplifies code refactoring.",
    "difficulty": "Intermediate",
    "prerequisites": [
      "javascript"
    ],
    "beginnerConcepts": [
      {
        "title": "Basic Types & Type Annotations",
        "description": "Explicit primitive typing for string, number, boolean, arrays, and tuples."
      },
      {
        "title": "Interfaces vs Type Aliases",
        "description": "Defining object shapes, optional properties, readonly fields, and interface inheritance."
      }
    ],
    "intermediateConcepts": [
      {
        "title": "Generics",
        "description": "Writing reusable components and utility functions with type parameters <T>."
      },
      {
        "title": "Utility Types",
        "description": "Mastering Partial, Required, Readonly, Record, Pick, Omit, and ReturnType."
      }
    ],
    "advancedConcepts": [
      {
        "title": "Conditional & Mapped Types",
        "description": "Creating dynamic type transformations using keyof and infer keywords."
      }
    ],
    "tools": [
      "VS Code",
      "TypeScript Compiler (tsc)",
      "ts-node"
    ],
    "relatedSkillSlugs": [
      "javascript",
      "react",
      "nodejs"
    ],
    "relatedCareerSlugs": [
      "frontend-developer",
      "full-stack-developer",
      "backend-developer"
    ],
    "careerSlugs": [
      "frontend-developer",
      "full-stack-developer",
      "backend-developer"
    ],
    "roadmapSlugs": [
      "frontend-developer-roadmap",
      "full-stack-roadmap"
    ],
    "projectIds": [
      "proj-kanban-task-tracker",
      "proj-fullstack-portfolio-platform"
    ],
    "resourceIds": [
      "res-ts-handbook"
    ],
    "commonMistakes": [
      "Overusing `any` type, which bypasses TypeScript static safety."
    ],
    "faqs": [
      {
        "question": "Does browser execute TypeScript directly?",
        "answer": "No. TypeScript must be compiled down to JavaScript before executing in browsers."
      }
    ],
    "relatedGuideSlugs": [
      "how-to-learn-typescript"
    ]
  },
  {
    "id": "s-html-css",
    "slug": "html-css",
    "name": "HTML5 & CSS3",
    "category": "Frontend Core",
    "description": "The foundational building blocks of the web—HTML structures document content while CSS provides styling, layout, and visual presentation.",
    "detailedExplanation": "HTML5 introduces semantic elements (header, nav, main, article) for accessibility, while CSS3 adds Flexbox, CSS Grid, custom properties, and responsive media queries.",
    "whyItMatters": "Every website on the Internet relies on HTML and CSS. A deep understanding of CSS layout, specificity, and semantic HTML is non-negotiable for web engineers.",
    "difficulty": "Beginner",
    "prerequisites": [],
    "beginnerConcepts": [
      {
        "title": "Semantic HTML Tags",
        "description": "Using header, main, section, footer, article, nav, and button appropriately."
      },
      {
        "title": "CSS Box Model",
        "description": "Margin, border, padding, content box vs border-box sizing."
      }
    ],
    "intermediateConcepts": [
      {
        "title": "Flexbox & CSS Grid",
        "description": "Aligning elements along single and 2D axes using flexbox and grid properties."
      },
      {
        "title": "Responsive Web Design",
        "description": "Media queries, fluid typography (clamp), and mobile-first layout design."
      }
    ],
    "advancedConcepts": [
      {
        "title": "Custom Properties & Themes",
        "description": "Implementing CSS variables for light/dark mode theme switching."
      }
    ],
    "tools": [
      "VS Code",
      "Chrome DevTools"
    ],
    "relatedSkillSlugs": [
      "responsive-design",
      "javascript"
    ],
    "relatedCareerSlugs": [
      "frontend-developer",
      "ux-ui-designer"
    ],
    "careerSlugs": [
      "frontend-developer"
    ],
    "roadmapSlugs": [
      "frontend-developer-roadmap"
    ],
    "resourceIds": [
      "res-mdn-html",
      "res-mdn-css",
      "res-fcc-web"
    ],
    "relatedGuideSlugs": [
      "how-to-learn-html-css"
    ]
  },
  {
    "id": "s-react",
    "slug": "react",
    "name": "React.js",
    "category": "Frontend Frameworks",
    "description": "The most popular open-source JavaScript library for building component-based declarative user interfaces.",
    "detailedExplanation": "Developed by Meta, React allows developers to build complex user interfaces out of isolated, reusable components using JSX syntax and a virtual DOM reconciliation engine.",
    "whyItMatters": "React is requested in over 60% of frontend developer job postings worldwide, featuring a vast ecosystem of state libraries and Next.js framework support.",
    "difficulty": "Intermediate",
    "prerequisites": [
      "javascript",
      "html-css"
    ],
    "beginnerConcepts": [
      {
        "title": "JSX & Components",
        "description": "Writing HTML inside JS, functional components, and props passing."
      },
      {
        "title": "useState & useEffect Hooks",
        "description": "Managing local state and side effect lifecycles."
      }
    ],
    "intermediateConcepts": [
      {
        "title": "Custom Hooks & Context API",
        "description": "Extracting stateful logic and sharing global state."
      }
    ],
    "advancedConcepts": [
      {
        "title": "React Server Components",
        "description": "Combining server rendering and client interactivity in Next.js."
      }
    ],
    "tools": [
      "VS Code",
      "React DevTools",
      "Vite",
      "Next.js"
    ],
    "relatedSkillSlugs": [
      "javascript",
      "typescript",
      "nextjs"
    ],
    "relatedCareerSlugs": [
      "frontend-developer",
      "full-stack-developer"
    ],
    "careerSlugs": [
      "frontend-developer",
      "full-stack-developer"
    ],
    "roadmapSlugs": [
      "frontend-developer-roadmap",
      "full-stack-roadmap"
    ],
    "resourceIds": [
      "res-react-docs"
    ],
    "relatedGuideSlugs": [
      "how-to-learn-react"
    ]
  },
  {
    "id": "s-nextjs",
    "slug": "nextjs",
    "name": "Next.js",
    "category": "Frontend Frameworks",
    "description": "The leading React framework for building full-stack web applications with Server-Side Rendering (SSR), Static Site Generation (SSG), and API routes.",
    "detailedExplanation": "Next.js provides production features like hybrid static & server rendering, TypeScript support, smart image optimization, and file-system based App Router.",
    "whyItMatters": "Next.js powers high-performance production web platforms, boosting SEO and load speed.",
    "difficulty": "Intermediate",
    "prerequisites": [
      "react",
      "javascript",
      "typescript"
    ],
    "beginnerConcepts": [
      {
        "title": "App Router & Pages",
        "description": "Folder-based routing conventions and layouts."
      }
    ],
    "intermediateConcepts": [
      {
        "title": "Server Components & Data Fetching",
        "description": "Fetching data directly on the server without client bundle overhead."
      }
    ],
    "tools": [
      "VS Code",
      "Vercel"
    ],
    "relatedSkillSlugs": [
      "react",
      "typescript",
      "javascript"
    ],
    "relatedCareerSlugs": [
      "frontend-developer",
      "full-stack-developer"
    ],
    "careerSlugs": [
      "frontend-developer",
      "full-stack-developer"
    ],
    "roadmapSlugs": [
      "frontend-developer-roadmap"
    ],
    "resourceIds": [
      "res-react-docs"
    ]
  },
  {
    "id": "s-python",
    "slug": "python",
    "name": "Python",
    "category": "Programming Languages",
    "description": "A versatile, high-level programming language known for readable syntax and dominant adoption across Data Science, AI, and Backend Development.",
    "detailedExplanation": "Python emphasizes code readability with clear indentation syntax. Its extensive standard library and PyPI ecosystem make it the primary choice for data science, machine learning, web scraping, and backend APIs.",
    "whyItMatters": "Python consistently ranks as one of the top demanded languages worldwide due to its strength in backend APIs (FastAPI/Django) and AI/Data Science (PyTorch/Pandas).",
    "difficulty": "Beginner",
    "prerequisites": [],
    "beginnerConcepts": [
      {
        "title": "Syntax & Data Types",
        "description": "Lists, dictionaries, tuples, sets, strings, and dynamic typing."
      }
    ],
    "intermediateConcepts": [
      {
        "title": "Object-Oriented Python & pip",
        "description": "Classes, inheritance, virtual environments, and PyPI packages."
      }
    ],
    "advancedConcepts": [
      {
        "title": "Asyncio & Concurrency",
        "description": "Asynchronous event loops and coroutines for high-throughput backend APIs."
      }
    ],
    "tools": [
      "VS Code",
      "PyCharm",
      "Jupyter Notebook",
      "pip"
    ],
    "relatedSkillSlugs": [
      "sql",
      "data-analysis",
      "machine-learning"
    ],
    "relatedCareerSlugs": [
      "backend-developer",
      "data-analyst",
      "data-scientist",
      "machine-learning-engineer"
    ],
    "careerSlugs": [
      "backend-developer",
      "data-analyst",
      "data-scientist"
    ],
    "roadmapSlugs": [
      "backend-developer-roadmap",
      "data-analyst-roadmap"
    ],
    "resourceIds": [
      "res-python-docs",
      "res-cs50x"
    ],
    "relatedGuideSlugs": [
      "how-to-learn-python"
    ]
  },
  {
    "id": "s-sql",
    "slug": "sql",
    "name": "SQL & Relational Databases",
    "category": "Databases & Storage",
    "description": "Structured Query Language used to query, insert, update, and manage relational database management systems like PostgreSQL and MySQL.",
    "detailedExplanation": "SQL is the standardized language for interacting with relational databases. It enables developers to extract data aggregations, define normalized tables, maintain foreign key constraints, and optimize index execution plans.",
    "whyItMatters": "Relational data powers almost every business domain. SQL is required across Backend Development, Data Analysis, Data Engineering, and Systems Engineering.",
    "difficulty": "Beginner",
    "prerequisites": [],
    "beginnerConcepts": [
      {
        "title": "SELECT & JOINs",
        "description": "Filtering with WHERE, sorting with ORDER BY, and combining tables with JOINs."
      }
    ],
    "intermediateConcepts": [
      {
        "title": "Aggregations & Subqueries",
        "description": "GROUP BY, HAVING, subqueries, and Common Table Expressions (CTEs)."
      }
    ],
    "advancedConcepts": [
      {
        "title": "B-Tree Indexes & Transactions",
        "description": "Analyzing EXPLAIN query execution plans and managing ACID transactions."
      }
    ],
    "tools": [
      "PostgreSQL",
      "MySQL",
      "pgAdmin",
      "DBeaver"
    ],
    "relatedSkillSlugs": [
      "python",
      "nodejs",
      "data-analysis"
    ],
    "relatedCareerSlugs": [
      "backend-developer",
      "data-analyst",
      "data-scientist",
      "database-administrator"
    ],
    "careerSlugs": [
      "backend-developer",
      "data-analyst"
    ],
    "roadmapSlugs": [
      "backend-developer-roadmap",
      "data-analyst-roadmap"
    ],
    "resourceIds": [
      "res-postgres-tutorial",
      "res-sql-bolt"
    ],
    "relatedGuideSlugs": [
      "how-to-learn-sql"
    ]
  },
  {
    "id": "s-nodejs",
    "slug": "nodejs",
    "name": "Node.js",
    "category": "Backend Runtimes",
    "description": "An open-source, cross-platform JavaScript runtime environment built on Chrome V8 engine for building server-side applications.",
    "detailedExplanation": "Node.js uses an event-driven, non-blocking I/O model that makes it lightweight and efficient for real-time APIs running across distributed devices.",
    "whyItMatters": "Node.js allows JavaScript developers to write full-stack applications in a single language, streamlining API development.",
    "difficulty": "Intermediate",
    "prerequisites": [
      "javascript"
    ],
    "beginnerConcepts": [
      {
        "title": "CommonJS & ESM",
        "description": "Using require/import, exports, and npm packages."
      }
    ],
    "intermediateConcepts": [
      {
        "title": "Express.js Framework",
        "description": "Routing, middleware chains, RESTful endpoints, and error handling."
      }
    ],
    "tools": [
      "VS Code",
      "Postman",
      "npm"
    ],
    "relatedSkillSlugs": [
      "javascript",
      "typescript",
      "sql",
      "express"
    ],
    "relatedCareerSlugs": [
      "backend-developer",
      "full-stack-developer"
    ],
    "careerSlugs": [
      "backend-developer",
      "full-stack-developer"
    ],
    "roadmapSlugs": [
      "backend-developer-roadmap",
      "full-stack-roadmap"
    ],
    "resourceIds": [
      "res-nodejs-docs"
    ]
  },
  {
    "id": "s-express",
    "slug": "express",
    "name": "Express.js",
    "category": "Backend Frameworks",
    "description": "Fast, unopinionated, minimalist web framework for Node.js applications, ideal for building RESTful APIs.",
    "detailedExplanation": "Express provides a robust set of features for web and mobile applications, simplifying route handling, request body parsing, static asset serving, and middleware integration.",
    "whyItMatters": "Express is the foundational backend server framework powering millions of Node.js applications.",
    "difficulty": "Intermediate",
    "prerequisites": [
      "nodejs",
      "javascript"
    ],
    "beginnerConcepts": [
      {
        "title": "Routes & Middleware",
        "description": "app.get, app.post, request/response parameters, and error handlers."
      }
    ],
    "tools": [
      "VS Code",
      "Postman"
    ],
    "relatedSkillSlugs": [
      "nodejs",
      "javascript",
      "sql"
    ],
    "relatedCareerSlugs": [
      "backend-developer",
      "full-stack-developer"
    ],
    "careerSlugs": [
      "backend-developer"
    ]
  },
  {
    "id": "s-git",
    "slug": "git",
    "name": "Git & Version Control",
    "category": "Development Tools",
    "description": "The distributed version control system used to track source code changes, collaborate with teams, and manage development branches.",
    "detailedExplanation": "Git tracks revisions in source code, allowing developers to work concurrently on feature branches, resolve merge conflicts, roll back code regressions, and submit pull requests via GitHub or GitLab.",
    "whyItMatters": "Git is used by virtually 100% of software development teams worldwide. Knowing Git is mandatory for any tech role.",
    "difficulty": "Beginner",
    "prerequisites": [],
    "beginnerConcepts": [
      {
        "title": "Basic Commands",
        "description": "git init, clone, add, commit, push, pull, status."
      }
    ],
    "intermediateConcepts": [
      {
        "title": "Branching & Merge Conflicts",
        "description": "git branch, checkout, merge, and resolving conflict markers."
      }
    ],
    "tools": [
      "Git CLI",
      "GitHub",
      "GitLab"
    ],
    "relatedSkillSlugs": [
      "javascript",
      "python"
    ],
    "relatedCareerSlugs": [
      "software-developer",
      "frontend-developer",
      "backend-developer",
      "devops-engineer"
    ],
    "careerSlugs": [
      "software-developer",
      "frontend-developer",
      "backend-developer"
    ],
    "roadmapSlugs": [
      "frontend-developer-roadmap",
      "backend-developer-roadmap"
    ],
    "resourceIds": [
      "res-git-book"
    ],
    "relatedGuideSlugs": [
      "how-to-learn-git"
    ]
  },
  {
    "id": "s-docker",
    "slug": "docker",
    "name": "Docker & Containerization",
    "category": "DevOps & Cloud",
    "description": "Platform for developing, shipping, and running applications inside isolated environments called containers.",
    "detailedExplanation": "Docker packages an application and all its runtime dependencies, libraries, and configurations into a standardized container image. This eliminates environment inconsistencies between development and production.",
    "whyItMatters": "Containerization is the backbone of modern cloud deployments, microservices architecture, and CI/CD pipelines.",
    "difficulty": "Intermediate",
    "prerequisites": [
      "linux-basics"
    ],
    "beginnerConcepts": [
      {
        "title": "Dockerfile Syntax",
        "description": "Writing FROM, WORKDIR, COPY, RUN, EXPOSE, and CMD directives."
      }
    ],
    "intermediateConcepts": [
      {
        "title": "Docker Compose",
        "description": "Defining multi-container services with docker-compose.yml."
      }
    ],
    "tools": [
      "Docker Desktop",
      "Docker CLI"
    ],
    "relatedSkillSlugs": [
      "kubernetes",
      "aws",
      "nodejs"
    ],
    "relatedCareerSlugs": [
      "devops-engineer",
      "backend-developer",
      "cloud-engineer"
    ],
    "careerSlugs": [
      "devops-engineer",
      "backend-developer"
    ],
    "roadmapSlugs": [
      "backend-developer-roadmap",
      "devops-roadmap"
    ],
    "resourceIds": [
      "res-docker-docs"
    ]
  },
  {
    "id": "s-kubernetes",
    "slug": "kubernetes",
    "name": "Kubernetes (K8s)",
    "category": "DevOps & Cloud",
    "description": "An open-source container orchestration engine for automating deployment, scaling, and management of containerized applications.",
    "detailedExplanation": "Kubernetes groups containers into logical units (Pods), managing automatic scaling, self-healing container restarts, rolling updates, and service load balancing.",
    "whyItMatters": "Kubernetes is the industry standard for managing containerized microservices at scale across public clouds.",
    "difficulty": "Advanced",
    "prerequisites": [
      "docker",
      "linux-basics"
    ],
    "beginnerConcepts": [
      {
        "title": "Pods, Services & Deployments",
        "description": "Understanding basic Kubernetes objects and kubectl CLI."
      }
    ],
    "tools": [
      "kubectl",
      "Helm",
      "Minikube"
    ],
    "relatedSkillSlugs": [
      "docker",
      "aws"
    ],
    "relatedCareerSlugs": [
      "devops-engineer",
      "cloud-engineer",
      "site-reliability-engineer"
    ],
    "careerSlugs": [
      "devops-engineer"
    ]
  },
  {
    "id": "s-aws",
    "slug": "aws",
    "name": "Amazon Web Services (AWS)",
    "category": "DevOps & Cloud",
    "description": "The world’s leading cloud platform, providing over 200 fully featured services including EC2, S3, RDS, Lambda, and IAM.",
    "detailedExplanation": "AWS provides cloud infrastructure compute, storage, serverless execution, and database hosting globally.",
    "whyItMatters": "AWS powers over 32% of global cloud infrastructure, making AWS certifications highly valuable.",
    "difficulty": "Intermediate",
    "prerequisites": [
      "cloud-computing",
      "linux-basics"
    ],
    "beginnerConcepts": [
      {
        "title": "EC2, S3 & IAM",
        "description": "Virtual servers, object storage buckets, and identity access management."
      }
    ],
    "tools": [
      "AWS Console",
      "AWS CLI"
    ],
    "relatedSkillSlugs": [
      "cloud-computing",
      "docker",
      "python"
    ],
    "relatedCareerSlugs": [
      "cloud-engineer",
      "devops-engineer",
      "solutions-architect"
    ],
    "careerSlugs": [
      "cloud-engineer",
      "solutions-architect"
    ],
    "resourceIds": [
      "res-aws-skill-builder"
    ]
  },
  {
    "id": "s-data-analysis",
    "slug": "data-analysis",
    "name": "Data Analysis & Visualization",
    "category": "Data Science",
    "description": "Inspecting, cleansing, transforming, and modeling data to discover useful information and support business decision-making.",
    "detailedExplanation": "Data analysis involves gathering data from raw sources, running statistical summaries, identifying outliers, and transforming data into interactive visual charts using Pandas, SQL, Tableau, or Power BI.",
    "whyItMatters": "Organizations rely on data analysts to turn raw transactional data into actionable growth insights.",
    "difficulty": "Intermediate",
    "prerequisites": [
      "sql",
      "python"
    ],
    "beginnerConcepts": [
      {
        "title": "Exploratory Data Analysis (EDA)",
        "description": "Summary statistics, mean, median, variance, and distributions."
      }
    ],
    "tools": [
      "Jupyter Notebook",
      "Pandas",
      "Power BI",
      "Tableau"
    ],
    "relatedSkillSlugs": [
      "python",
      "sql",
      "pandas"
    ],
    "relatedCareerSlugs": [
      "data-analyst",
      "data-scientist",
      "business-analyst"
    ],
    "careerSlugs": [
      "data-analyst",
      "data-scientist"
    ],
    "roadmapSlugs": [
      "data-analyst-roadmap"
    ],
    "resourceIds": [
      "res-kaggle-learn",
      "res-cs50x"
    ]
  },
  {
    "id": "s-pandas",
    "slug": "pandas",
    "name": "Pandas & NumPy",
    "category": "Data Science",
    "description": "Essential Python libraries for numerical array computing and tabular data manipulation.",
    "detailedExplanation": "Pandas provides DataFrames for filtering, merging, pivoting, and grouping tabular datasets, while NumPy supplies high-performance N-dimensional array structures.",
    "whyItMatters": "Pandas is the core data manipulation engine used by every Python Data Analyst and Data Scientist.",
    "difficulty": "Intermediate",
    "prerequisites": [
      "python"
    ],
    "beginnerConcepts": [
      {
        "title": "DataFrames & Series",
        "description": "Reading CSVs, indexing rows, filtering columns, and handling missing values."
      }
    ],
    "tools": [
      "Jupyter Notebook",
      "VS Code"
    ],
    "relatedSkillSlugs": [
      "python",
      "data-analysis"
    ],
    "relatedCareerSlugs": [
      "data-analyst",
      "data-scientist",
      "machine-learning-engineer"
    ],
    "careerSlugs": [
      "data-analyst",
      "data-scientist"
    ]
  },
  {
    "id": "s-machine-learning",
    "slug": "machine-learning",
    "name": "Machine Learning & AI",
    "category": "Artificial Intelligence",
    "description": "A branch of AI focusing on building algorithms that learn patterns from historical data to make automated predictions.",
    "detailedExplanation": "Machine learning algorithms train mathematical models on dataset features to perform classification, regression, clustering, and predictive forecasting.",
    "whyItMatters": "Machine learning drives modern technological innovations—from recommendation engines to autonomous systems.",
    "difficulty": "Advanced",
    "prerequisites": [
      "python",
      "data-analysis",
      "statistics"
    ],
    "beginnerConcepts": [
      {
        "title": "Supervised vs Unsupervised",
        "description": "Understanding labeled training datasets, targets, and feature matrices."
      }
    ],
    "tools": [
      "PyTorch",
      "Scikit-Learn",
      "TensorFlow"
    ],
    "relatedSkillSlugs": [
      "python",
      "data-analysis",
      "statistics"
    ],
    "relatedCareerSlugs": [
      "machine-learning-engineer",
      "data-scientist",
      "ai-engineer"
    ],
    "careerSlugs": [
      "machine-learning-engineer",
      "data-scientist"
    ],
    "roadmapSlugs": [
      "machine-learning-roadmap"
    ],
    "resourceIds": [
      "res-fastai",
      "res-kaggle-learn"
    ]
  },
  {
    "id": "s-cybersecurity-fundamentals",
    "slug": "cybersecurity-fundamentals",
    "name": "Cybersecurity Fundamentals",
    "category": "Security",
    "description": "Core concepts of protecting systems, networks, and data from digital attacks, unauthorized access, and breach vulnerabilities.",
    "detailedExplanation": "Encompasses the CIA Triad (Confidentiality, Integrity, Availability), network scanning, threat vectors, cryptography, and identity access management.",
    "whyItMatters": "Cybersecurity skills are an urgent priority for tech organizations protecting user data.",
    "difficulty": "Intermediate",
    "prerequisites": [],
    "beginnerConcepts": [
      {
        "title": "CIA Triad & Risk",
        "description": "Confidentiality, Integrity, Availability principles."
      }
    ],
    "tools": [
      "Wireshark",
      "Nmap",
      "Burp Suite"
    ],
    "relatedSkillSlugs": [
      "python"
    ],
    "relatedCareerSlugs": [
      "cybersecurity-analyst",
      "security-engineer"
    ],
    "careerSlugs": [
      "cybersecurity-analyst"
    ],
    "roadmapSlugs": [
      "cybersecurity-roadmap"
    ],
    "resourceIds": [
      "res-tryhackme"
    ]
  },
  {
    "id": "s-ux-ui-design",
    "slug": "ux-ui-design",
    "name": "UX/UI Design",
    "category": "Design & Product",
    "description": "Designing digital interfaces that are intuitively functional (User Experience) and visually appealing (User Interface).",
    "detailedExplanation": "Combines user research, wireframing, interactive prototyping, color theory, typography, design systems, and usability testing.",
    "whyItMatters": "Great digital products win users through delightful, accessible, and frictionless user experiences.",
    "difficulty": "Beginner",
    "prerequisites": [],
    "beginnerConcepts": [
      {
        "title": "Visual Hierarchy & Grids",
        "description": "Balance, contrast, typography scale, whitespace, and column grids."
      }
    ],
    "tools": [
      "Figma",
      "Miro"
    ],
    "relatedSkillSlugs": [
      "figma",
      "html-css"
    ],
    "relatedCareerSlugs": [
      "ux-ui-designer",
      "product-designer"
    ],
    "careerSlugs": [
      "ux-ui-designer"
    ],
    "roadmapSlugs": [
      "ux-ui-design-roadmap"
    ],
    "resourceIds": [
      "res-figma-learn"
    ]
  },
  {
    "id": "s-figma",
    "slug": "figma",
    "name": "Figma",
    "category": "Design & Product",
    "description": "The industry-standard collaborative vector design and prototyping tool for web and mobile interfaces.",
    "detailedExplanation": "Figma enables real-time collaborative UI design, auto-layout components, interactive prototypes, and design system token management.",
    "whyItMatters": "Figma is used by over 80% of product design teams globally.",
    "difficulty": "Beginner",
    "prerequisites": [],
    "beginnerConcepts": [
      {
        "title": "Frames & Auto-Layout",
        "description": "Structuring responsive UI components and layout constraints."
      }
    ],
    "tools": [
      "Figma"
    ],
    "relatedSkillSlugs": [
      "ux-ui-design",
      "html-css"
    ],
    "relatedCareerSlugs": [
      "ux-ui-designer",
      "product-designer"
    ],
    "careerSlugs": [
      "ux-ui-designer"
    ],
    "resourceIds": [
      "res-figma-learn"
    ]
  },
  {
    "id": "s-responsive-design",
    "slug": "responsive-design",
    "name": "Responsive Web Design",
    "category": "Frontend Core",
    "description": "Crafting web layouts that adapt seamlessly across mobile phones, tablets, and desktop screen sizes.",
    "detailedExplanation": "Uses fluid grids, flexible images, CSS media queries, and viewport meta tags to deliver optimal viewing experiences.",
    "whyItMatters": "Over 55% of global web traffic comes from mobile devices.",
    "difficulty": "Beginner",
    "prerequisites": [
      "html-css"
    ],
    "beginnerConcepts": [
      {
        "title": "Media Queries & Viewports",
        "description": "Writing @media rules for screen width breakpoints."
      }
    ],
    "tools": [
      "Chrome DevTools"
    ],
    "relatedSkillSlugs": [
      "html-css",
      "javascript"
    ],
    "relatedCareerSlugs": [
      "frontend-developer",
      "web-developer"
    ],
    "careerSlugs": [
      "frontend-developer"
    ]
  },
  {
    "id": "s-java",
    "slug": "java",
    "name": "Java",
    "category": "Programming Languages",
    "description": "A versatile, object-oriented programming language designed to run anywhere via the Java Virtual Machine (JVM).",
    "detailedExplanation": "Java is widely used in enterprise backend systems (Spring Boot), Android app development, and high-performance financial systems.",
    "whyItMatters": "Java remains a backbone language for Fortune 500 enterprise computing.",
    "difficulty": "Intermediate",
    "prerequisites": [],
    "beginnerConcepts": [
      {
        "title": "OOP Principles",
        "description": "Encapsulation, Inheritance, Polymorphism, and Abstraction."
      }
    ],
    "tools": [
      "IntelliJ IDEA",
      "Eclipse",
      "Maven"
    ],
    "relatedSkillSlugs": [
      "sql",
      "system-architecture"
    ],
    "relatedCareerSlugs": [
      "software-developer",
      "backend-developer",
      "mobile-developer"
    ],
    "careerSlugs": [
      "software-developer",
      "backend-developer"
    ]
  },
  {
    "id": "s-cpp",
    "slug": "cpp",
    "name": "C++",
    "category": "Programming Languages",
    "description": "A powerful general-purpose programming language providing low-level memory management and high performance.",
    "detailedExplanation": "Used in game development engines (Unreal Engine), operating systems, graphics renderers, and high-frequency trading systems.",
    "whyItMatters": "Offers unmatched hardware execution speed and memory control.",
    "difficulty": "Advanced",
    "prerequisites": [],
    "beginnerConcepts": [
      {
        "title": "Pointers & Memory",
        "description": "Stack vs Heap memory, pointers, references, and RAII."
      }
    ],
    "tools": [
      "VS Code",
      "GCC / Clang"
    ],
    "relatedSkillSlugs": [
      "python",
      "system-architecture"
    ],
    "relatedCareerSlugs": [
      "software-developer",
      "systems-analyst"
    ],
    "careerSlugs": [
      "software-developer"
    ]
  },
  {
    "id": "s-csharp",
    "slug": "csharp",
    "name": "C# & .NET",
    "category": "Programming Languages",
    "description": "Microsoft’s modern object-oriented language for enterprise web backends (.NET Core) and Unity game development.",
    "detailedExplanation": "C# combines strong typing, Garbage Collection, LINQ data queries, and cross-platform .NET runtime support.",
    "whyItMatters": "Dominates enterprise business software and Unity 3D game creation.",
    "difficulty": "Intermediate",
    "prerequisites": [],
    "beginnerConcepts": [
      {
        "title": "Classes & LINQ",
        "description": "Object-oriented structures and declarative data queries."
      }
    ],
    "tools": [
      "Visual Studio",
      "VS Code",
      "dotnet CLI"
    ],
    "relatedSkillSlugs": [
      "sql",
      "system-architecture"
    ],
    "relatedCareerSlugs": [
      "software-developer",
      "backend-developer"
    ],
    "careerSlugs": [
      "software-developer",
      "backend-developer"
    ]
  },
  {
    "id": "s-go",
    "slug": "go",
    "name": "Go (Golang)",
    "category": "Programming Languages",
    "description": "Google’s open-source programming language engineered for simple, fast, and concurrent cloud microservices.",
    "detailedExplanation": "Go features fast compilation to native binaries, built-in goroutine concurrency mechanics, and minimalist syntax.",
    "whyItMatters": "Powers modern DevOps tools like Docker, Kubernetes, and Terraform.",
    "difficulty": "Intermediate",
    "prerequisites": [],
    "beginnerConcepts": [
      {
        "title": "Goroutines & Channels",
        "description": "Lightweight concurrent thread execution and channel communication."
      }
    ],
    "tools": [
      "VS Code",
      "Go CLI"
    ],
    "relatedSkillSlugs": [
      "docker",
      "kubernetes",
      "cloud-computing"
    ],
    "relatedCareerSlugs": [
      "backend-developer",
      "devops-engineer",
      "cloud-engineer"
    ],
    "careerSlugs": [
      "backend-developer",
      "devops-engineer"
    ]
  },
  {
    "id": "s-php",
    "slug": "php",
    "name": "PHP & Laravel",
    "category": "Programming Languages",
    "description": "A server-side scripting language designed specifically for web development, powering platforms like WordPress and Laravel.",
    "detailedExplanation": "Modern PHP 8+ offers strong typing, JIT compilation, and elegant MVC frameworks like Laravel.",
    "whyItMatters": "Powers over 77% of all web servers with active CMS installations.",
    "difficulty": "Beginner",
    "prerequisites": [
      "html-css"
    ],
    "beginnerConcepts": [
      {
        "title": "Server Scripting & Databases",
        "description": "Handling web requests, session state, and MySQL connections."
      }
    ],
    "tools": [
      "VS Code",
      "Composer",
      "Laravel"
    ],
    "relatedSkillSlugs": [
      "sql",
      "html-css"
    ],
    "relatedCareerSlugs": [
      "backend-developer",
      "full-stack-developer"
    ],
    "careerSlugs": [
      "backend-developer"
    ]
  },
  {
    "id": "s-excel",
    "slug": "excel",
    "name": "Microsoft Excel & Spreadsheets",
    "category": "Data & Business",
    "description": "The ubiquitous spreadsheet application for data auditing, financial modeling, pivot tables, and VLOOKUP analysis.",
    "detailedExplanation": "Excel allows users to organize, calculate, and analyze numerical data using formulas (XLOOKUP, INDEX/MATCH), pivot tables, and charts.",
    "whyItMatters": "Excel is used by almost every business organization worldwide for daily reporting.",
    "difficulty": "Beginner",
    "prerequisites": [],
    "beginnerConcepts": [
      {
        "title": "Formulas & Pivot Tables",
        "description": "XLOOKUP, SUMIFS, Pivot Tables, and conditional formatting."
      }
    ],
    "tools": [
      "Microsoft Excel",
      "Google Sheets"
    ],
    "relatedSkillSlugs": [
      "sql",
      "data-analysis"
    ],
    "relatedCareerSlugs": [
      "data-analyst",
      "business-analyst",
      "project-manager"
    ],
    "careerSlugs": [
      "data-analyst",
      "business-analyst"
    ]
  },
  {
    "id": "s-statistics",
    "slug": "statistics",
    "name": "Applied Statistics & Probability",
    "category": "Data Science",
    "description": "Mathematical foundation for summarizing data, analyzing variance, testing hypotheses, and validating predictions.",
    "detailedExplanation": "Encompasses mean, median, standard deviation, probability distributions, p-values, confidence intervals, and regression analysis.",
    "whyItMatters": "Critical for data science, A/B experimentation, and machine learning accuracy.",
    "difficulty": "Intermediate",
    "prerequisites": [],
    "beginnerConcepts": [
      {
        "title": "Descriptive Statistics",
        "description": "Central tendency, variance, standard deviation, and normal distribution."
      }
    ],
    "tools": [
      "Python",
      "R",
      "Excel"
    ],
    "relatedSkillSlugs": [
      "python",
      "data-analysis",
      "machine-learning"
    ],
    "relatedCareerSlugs": [
      "data-scientist",
      "data-analyst",
      "machine-learning-engineer"
    ],
    "careerSlugs": [
      "data-scientist"
    ]
  },
  {
    "id": "s-cloud-computing",
    "slug": "cloud-computing",
    "name": "Cloud Computing Fundamentals",
    "category": "DevOps & Cloud",
    "description": "Delivery of computing services—including servers, storage, databases, networking, and software—over the Cloud.",
    "detailedExplanation": "Covers IaaS (Infrastructure as a Service), PaaS, SaaS, serverless execution, cloud security, and multi-cloud strategies.",
    "whyItMatters": "Modern software is almost exclusively hosted on cloud providers like AWS, Azure, and GCP.",
    "difficulty": "Beginner",
    "prerequisites": [],
    "beginnerConcepts": [
      {
        "title": "Cloud Models & Benefits",
        "description": "Understanding IaaS vs PaaS vs SaaS, elasticity, and cloud pay-as-you-go."
      }
    ],
    "tools": [
      "AWS",
      "Google Cloud",
      "Azure"
    ],
    "relatedSkillSlugs": [
      "aws",
      "docker",
      "kubernetes"
    ],
    "relatedCareerSlugs": [
      "cloud-engineer",
      "devops-engineer",
      "solutions-architect"
    ],
    "careerSlugs": [
      "cloud-engineer"
    ]
  },
  {
    "id": "s-seo",
    "slug": "seo",
    "name": "Search Engine Optimization (SEO)",
    "category": "Marketing & Growth",
    "description": "The process of improving website visibility, technical performance, and content structure to rank higher in organic search engines.",
    "detailedExplanation": "Encompasses keyword research, on-page optimization, technical site audits, internal linking, schema markup, and backlink analysis.",
    "whyItMatters": "Organic search accounts for over 53% of total website traffic worldwide.",
    "difficulty": "Beginner",
    "prerequisites": [],
    "beginnerConcepts": [
      {
        "title": "Keyword Intent & On-Page SEO",
        "description": "Matching search intent, optimizing title tags, headings, and meta descriptions."
      }
    ],
    "tools": [
      "Google Search Console",
      "Ahrefs",
      "SEMrush"
    ],
    "relatedSkillSlugs": [
      "html-css",
      "communication"
    ],
    "relatedCareerSlugs": [
      "seo-specialist",
      "digital-marketer",
      "content-strategist"
    ],
    "careerSlugs": [
      "seo-specialist"
    ]
  },
  {
    "id": "s-project-management",
    "slug": "project-management",
    "name": "Project Management & Agile",
    "category": "Management & Strategy",
    "description": "Methodologies for planning, executing, and closing software projects using Agile, Scrum, and Kanban frameworks.",
    "detailedExplanation": "Focuses on sprint planning, backlog grooming, daily standups, risk management, and team velocity tracking.",
    "whyItMatters": "Ensures software teams deliver quality projects on schedule and within budget.",
    "difficulty": "Beginner",
    "prerequisites": [],
    "beginnerConcepts": [
      {
        "title": "Agile Principles & Scrum",
        "description": "Sprint cycles, user stories, backlog prioritization, and standups."
      }
    ],
    "tools": [
      "Jira",
      "Trello",
      "Asana",
      "Miro"
    ],
    "relatedSkillSlugs": [
      "communication",
      "excel"
    ],
    "relatedCareerSlugs": [
      "project-manager",
      "product-manager",
      "scrum-master"
    ],
    "careerSlugs": [
      "project-manager",
      "product-manager"
    ]
  },
  {
    "id": "s-communication",
    "slug": "communication",
    "name": "Technical Communication & Soft Skills",
    "category": "Professional Skills",
    "description": "The ability to articulate complex technical ideas clearly across cross-functional teams, writing clear docs and presenting solutions.",
    "detailedExplanation": "Includes active listening, clear email/Slack communication, architectural design writing, and team conflict resolution.",
    "whyItMatters": "Senior engineers are distinguished by their ability to communicate technical trade-offs effectively.",
    "difficulty": "Beginner",
    "prerequisites": [],
    "beginnerConcepts": [
      {
        "title": "Clear Technical Writing",
        "description": "Structuring documentation, Slack messages, and pull request explanations."
      }
    ],
    "tools": [
      "Notion",
      "Slack",
      "Google Docs"
    ],
    "relatedSkillSlugs": [
      "markdown",
      "project-management"
    ],
    "relatedCareerSlugs": [
      "software-developer",
      "technical-writer",
      "product-manager"
    ],
    "careerSlugs": [
      "technical-writer",
      "software-developer"
    ]
  },
  {
    "id": "s-system-architecture",
    "slug": "system-architecture",
    "name": "System Architecture & Design",
    "category": "Engineering Architecture",
    "description": "Designing scalable, resilient, and fault-tolerant software architectures and microservice systems.",
    "detailedExplanation": "Covers load balancing, caching strategies (Redis), database sharding, message queues (Kafka/RabbitMQ), and CAP theorem.",
    "whyItMatters": "Essential for senior developers and architects building systems for millions of concurrent users.",
    "difficulty": "Advanced",
    "prerequisites": [
      "sql",
      "nodejs",
      "python",
      "docker"
    ],
    "beginnerConcepts": [
      {
        "title": "Monolith vs Microservices",
        "description": "Trade-offs between monolithic architectures and decoupled microservices."
      }
    ],
    "tools": [
      "Draw.io",
      "Miro",
      "Architecture Diagrams"
    ],
    "relatedSkillSlugs": [
      "sql",
      "docker",
      "aws"
    ],
    "relatedCareerSlugs": [
      "solutions-architect",
      "backend-developer",
      "software-developer"
    ],
    "careerSlugs": [
      "solutions-architect"
    ]
  },
  {
    "id": "s-markdown",
    "slug": "markdown",
    "name": "Markdown & Docs-as-Code",
    "category": "Development Tools",
    "description": "Lightweight markup language for creating formatted text using plain-text syntax, standard for READMEs and developer documentation.",
    "detailedExplanation": "Markdown allows developers to format headers, code blocks, lists, links, and tables directly in git repositories.",
    "whyItMatters": "Markdown is the universal language of open-source documentation and technical writing.",
    "difficulty": "Beginner",
    "prerequisites": [],
    "beginnerConcepts": [
      {
        "title": "Markdown Syntax",
        "description": "Headers (#), bold, lists, code fences (```), and links."
      }
    ],
    "tools": [
      "VS Code",
      "GitHub"
    ],
    "relatedSkillSlugs": [
      "git",
      "communication"
    ],
    "relatedCareerSlugs": [
      "technical-writer",
      "software-developer"
    ],
    "careerSlugs": [
      "technical-writer"
    ]
  }
];
