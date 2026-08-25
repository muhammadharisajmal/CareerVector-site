import { ProjectIdea } from '../types';

export const projects: ProjectIdea[] = [
  // 1. Weather Dashboard
  {
    id: 'proj-weather-dashboard',
    slug: 'interactive-weather-dashboard',
    title: 'Interactive Weather Dashboard',
    description: 'Build a dynamic weather application fetching real-time data from an external API with location search and daily forecasts.',
    difficulty: 'Beginner',
    skillsPracticed: ['javascript', 'html-css', 'responsive-design'],
    technologies: ['HTML5', 'CSS Flexbox/Grid', 'Vanilla JS or React', 'OpenWeatherMap API'],
    requirements: [
      'Search for city weather using fetch API',
      'Display current temperature, humidity, and wind speed',
      'Show 5-day forecast with weather status icons',
      'Save recent searches in LocalStorage'
    ],
    learningOutcomes: [
      'Master asynchronous JavaScript fetch and promise handling',
      'Handle API error states and empty responses gracefully',
      'Store and retrieve structured data in browser LocalStorage'
    ],
    careerSlugs: ['frontend-developer', 'full-stack-developer'],
    roadmapSlugs: ['frontend-developer-roadmap']
  },

  // 2. Kanban Task Tracker
  {
    id: 'proj-task-management-app',
    slug: 'kanban-task-tracker',
    title: 'Kanban Task Tracker App',
    description: 'Construct a multi-column task management application with drag-and-drop support, status tagging, and local persistence.',
    difficulty: 'Beginner',
    skillsPracticed: ['javascript', 'typescript', 'react'],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'HTML Drag and Drop API'],
    requirements: [
      'Create columns: To Do, In Progress, Completed',
      'Allow adding, editing, and deleting tasks',
      'Drag and drop cards between columns',
      'Filter tasks by priority tags (High, Medium, Low)'
    ],
    learningOutcomes: [
      'Understand React component state management and custom hooks',
      'Implement native drag-and-drop browser events',
      'Enforce strong type safety using TypeScript interfaces'
    ],
    careerSlugs: ['frontend-developer', 'software-developer'],
    roadmapSlugs: ['frontend-developer-roadmap']
  },

  // 3. E-Commerce Backend API
  {
    id: 'proj-restful-e-commerce-api',
    slug: 'restful-ecommerce-api',
    title: 'RESTful E-Commerce Backend Service',
    description: 'Develop a secure Node.js backend microservice with JWT authentication, role authorization, product catalog, and database transactions.',
    difficulty: 'Intermediate',
    skillsPracticed: ['nodejs', 'express', 'sql', 'docker'],
    technologies: ['Node.js', 'Express.js', 'PostgreSQL', 'JWT', 'Docker'],
    requirements: [
      'User sign-up/login with hashed passwords (bcrypt)',
      'Protected endpoints for placing orders and adding items',
      'Admin routes for product inventory CRUD operations',
      'SQL database migrations and transaction management'
    ],
    learningOutcomes: [
      'Implement secure authentication and session management',
      'Structure relational database schemas with foreign key constraints',
      'Write comprehensive unit tests for RESTful API endpoints'
    ],
    careerSlugs: ['backend-developer', 'full-stack-developer'],
    roadmapSlugs: ['backend-developer-roadmap']
  },

  // 4. Developer Portfolio Platform
  {
    id: 'proj-fullstack-dev-portfolio',
    slug: 'fullstack-portfolio-platform',
    title: 'Modern Developer Portfolio & Blog',
    description: 'Create a high-performance developer portfolio showcasing real projects, interactive dynamic code demos, and a custom Markdown blog engine.',
    difficulty: 'Intermediate',
    skillsPracticed: ['react', 'nextjs', 'typescript', 'seo'],
    technologies: ['Next.js App Router', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    requirements: [
      'Static page generation for blog posts with MDX support',
      'Dark/Light mode theme switcher',
      'Interactive project showcase cards with filter tags',
      'Automated SEO meta tags and sitemap generation'
    ],
    learningOutcomes: [
      'Optimize Web Vitals and PageSpeed performance scores',
      'Build reusable design token components',
      'Deploy continuous integration pipeline on Vercel'
    ],
    careerSlugs: ['frontend-developer', 'full-stack-developer'],
    roadmapSlugs: ['frontend-developer-roadmap']
  },

  // 5. Exploratory Data Analytics Dashboard
  {
    id: 'proj-data-analytics-dashboard',
    slug: 'exploratory-data-analytics-dashboard',
    title: 'Automated Financial Data Pipeline & Dashboard',
    description: 'Perform exploratory data analysis on a large public financial dataset, clean missing values, build predictive models, and render dynamic charts.',
    difficulty: 'Advanced',
    skillsPracticed: ['python', 'pandas', 'sql', 'data-analysis'],
    technologies: ['Python', 'Pandas', 'NumPy', 'Matplotlib / Seaborn', 'Streamlit'],
    requirements: [
      'Extract and clean raw CSV/JSON dataset (100,000+ rows)',
      'Calculate statistical distributions, correlations, and trend lines',
      'Interactive Streamlit or Dash visualization dashboard',
      'Export automated summary reports'
    ],
    learningOutcomes: [
      'Clean noisy unstructured real-world dataset records',
      'Transform complex tabular data with Pandas groupby and aggregations',
      'Communicate data-driven business insights through visual charts'
    ],
    careerSlugs: ['data-analyst', 'data-scientist'],
    roadmapSlugs: ['data-analyst-roadmap']
  },

  // 6. Containerized CI/CD Pipeline
  {
    id: 'proj-containerized-ci-cd-pipeline',
    slug: 'cloud-native-cicd-pipeline',
    title: 'Containerized Cloud-Native CI/CD Pipeline',
    description: 'Automate container image builds, automated test execution, security scanning, and deployment to cloud infrastructure.',
    difficulty: 'Advanced',
    skillsPracticed: ['docker', 'kubernetes', 'git', 'aws'],
    technologies: ['GitHub Actions', 'Docker', 'Kubernetes', 'AWS EKS'],
    requirements: [
      'Trigger workflow on GitHub pull requests',
      'Run unit/integration tests in Dockerized environment',
      'Build and push tagged image to container registry',
      'Perform zero-downtime rolling update on Kubernetes cluster'
    ],
    learningOutcomes: [
      'Automate end-to-end software delivery workflows',
      'Manage container orchestrations with Kubernetes manifests',
      'Enforce infrastructure configuration as code (IaC)'
    ],
    careerSlugs: ['devops-engineer', 'cloud-engineer'],
    roadmapSlugs: ['devops-roadmap']
  },

  // 7. Markdown Blog Engine
  {
    id: 'proj-markdown-blog-engine',
    slug: 'markdown-blog-engine',
    title: 'Static Markdown Blog Engine',
    description: 'Build a light static blog platform parsing Markdown files into clean HTML with syntax highlighting.',
    difficulty: 'Beginner',
    skillsPracticed: ['javascript', 'html-css', 'markdown'],
    technologies: ['Next.js', 'Markdown / gray-matter', 'Tailwind CSS'],
    requirements: ['Parse local Markdown files', 'Render article table of contents', 'Highlight code blocks'],
    learningOutcomes: ['Learn file system parsing and static page generation'],
    careerSlugs: ['frontend-developer', 'technical-writer'],
    roadmapSlugs: ['frontend-developer-roadmap']
  },

  // 8. Recipe Search App
  {
    id: 'proj-recipe-search-app',
    slug: 'recipe-search-and-bookmark-app',
    title: 'Recipe Search & Bookmark App',
    description: 'Create a web application allowing users to search ingredients, view nutritional info, and save favorites.',
    difficulty: 'Beginner',
    skillsPracticed: ['javascript', 'react', 'html-css'],
    technologies: ['React', 'Edamam API', 'CSS Modules'],
    requirements: ['Search by ingredient query', 'Filter by dietary restriction', 'Bookmark recipes to LocalStorage'],
    learningOutcomes: ['Master API state handling and component props'],
    careerSlugs: ['frontend-developer'],
    roadmapSlugs: ['frontend-developer-roadmap']
  },

  // 9. Realtime Chat Application
  {
    id: 'proj-realtime-chat-app',
    slug: 'realtime-chat-application',
    title: 'Realtime Chat Application with WebSockets',
    description: 'Build a multi-room real-time messaging application using Socket.io and Node.js.',
    difficulty: 'Intermediate',
    skillsPracticed: ['nodejs', 'express', 'javascript', 'react'],
    technologies: ['Node.js', 'Socket.io', 'React', 'Tailwind CSS'],
    requirements: ['Create chat rooms', 'Broadcast active online users', 'Send instantaneous real-time messages'],
    learningOutcomes: ['Understand bi-directional WebSocket communication'],
    careerSlugs: ['full-stack-developer', 'backend-developer'],
    roadmapSlugs: ['full-stack-roadmap']
  },

  // 10. Expense Tracker App
  {
    id: 'proj-expense-tracker',
    slug: 'expense-tracker-with-analytics',
    title: 'Personal Finance Expense Tracker',
    description: 'Develop a personal budget tracking web app with category pie charts and monthly financial summaries.',
    difficulty: 'Beginner',
    skillsPracticed: ['javascript', 'react', 'html-css'],
    technologies: ['React', 'Chart.js', 'LocalStorage'],
    requirements: ['Log income and expense items', 'Display monthly budget pie chart', 'Export CSV financial report'],
    learningOutcomes: ['Integrate data chart libraries with React state'],
    careerSlugs: ['frontend-developer', 'full-stack-developer'],
    roadmapSlugs: ['frontend-developer-roadmap']
  },

  // 11. URL Shortener Service
  {
    id: 'proj-url-shortener',
    slug: 'url-shortener-microservice',
    title: 'URL Shortener Microservice with Analytics',
    description: 'Build a backend microservice that generates short hash links and tracks click redirect metrics.',
    difficulty: 'Intermediate',
    skillsPracticed: ['nodejs', 'express', 'sql', 'docker'],
    technologies: ['Node.js', 'PostgreSQL', 'Redis', 'Docker'],
    requirements: ['Generate unique 6-character short hash code', 'Redirect short links instantly', 'Track click count analytics'],
    learningOutcomes: ['Implement Redis caching for high-speed redirects'],
    careerSlugs: ['backend-developer', 'software-developer'],
    roadmapSlugs: ['backend-developer-roadmap']
  },

  // 12. JWT Auth Microservice
  {
    id: 'proj-jwt-auth-service',
    slug: 'jwt-authentication-service',
    title: 'Production JWT Authentication Microservice',
    description: 'Build a standalone security authentication service with refresh tokens, password hashing, and rate limiting.',
    difficulty: 'Intermediate',
    skillsPracticed: ['nodejs', 'express', 'sql', 'cybersecurity-fundamentals'],
    technologies: ['Node.js', 'PostgreSQL', 'bcrypt', 'JWT'],
    requirements: ['Secure user signup/login', 'Issue short-lived access tokens and httpOnly refresh cookies', 'Rate-limit login attempts'],
    learningOutcomes: ['Implement industry-standard web authentication security'],
    careerSlugs: ['backend-developer', 'security-engineer'],
    roadmapSlugs: ['backend-developer-roadmap']
  },

  // 13. Customer Churn Prediction Model
  {
    id: 'proj-churn-prediction-model',
    slug: 'customer-churn-prediction-model',
    title: 'Customer Churn Prediction ML Model',
    description: 'Train a binary classification model in Python predicting customer subscription cancellation risk.',
    difficulty: 'Advanced',
    skillsPracticed: ['python', 'pandas', 'machine-learning', 'statistics'],
    technologies: ['Python', 'Scikit-Learn', 'Pandas', 'Jupyter Notebook'],
    requirements: ['Clean tabular telecommunication churn dataset', 'Train Random Forest and Logistic Regression models', 'Plot ROC-AUC curves'],
    learningOutcomes: ['Master classification metrics (Precision, Recall, F1)'],
    careerSlugs: ['data-scientist', 'machine-learning-engineer'],
    roadmapSlugs: ['data-scientist-roadmap']
  },

  // 14. Sales Performance Power BI Dashboard
  {
    id: 'proj-sales-powerbi-dashboard',
    slug: 'sales-dashboard-powerbi',
    title: 'Executive Sales Performance Dashboard',
    description: 'Build an interactive multi-page business intelligence dashboard modeling global sales data.',
    difficulty: 'Intermediate',
    skillsPracticed: ['sql', 'excel', 'data-analysis'],
    technologies: ['Power BI / Tableau', 'SQL', 'Excel'],
    requirements: ['Import SQL sales data', 'Create DAX measures for YoY revenue growth', 'Design interactive region filter slicers'],
    learningOutcomes: ['Master executive data reporting and visual layout'],
    careerSlugs: ['data-analyst', 'business-analyst'],
    roadmapSlugs: ['data-analyst-roadmap']
  },

  // 15. RAG Document AI Assistant
  {
    id: 'proj-rag-ai-assistant',
    slug: 'rag-document-ai-assistant',
    title: 'RAG Document Question-Answering AI Assistant',
    description: 'Build an AI assistant that ingests PDF documents, stores vector embeddings, and answers user questions accurately.',
    difficulty: 'Advanced',
    skillsPracticed: ['python', 'machine-learning'],
    technologies: ['Python', 'OpenAI API', 'LangChain', 'ChromaDB'],
    requirements: ['Parse local PDF documents', 'Chunk text and store vector embeddings', 'Generate context-aware LLM answers'],
    learningOutcomes: ['Understand Retrieval-Augmented Generation (RAG) architecture'],
    careerSlugs: ['ai-engineer', 'machine-learning-engineer'],
    roadmapSlugs: ['ai-engineer-roadmap']
  },

  // 16. AWS Serverless Image Processor
  {
    id: 'proj-aws-image-processor',
    slug: 'aws-serverless-image-processor',
    title: 'AWS Serverless Image Resizing Pipeline',
    description: 'Automate image thumbnail generation using S3 buckets, Lambda trigger functions, and CloudWatch logs.',
    difficulty: 'Intermediate',
    skillsPracticed: ['aws', 'cloud-computing', 'python'],
    technologies: ['AWS Lambda', 'AWS S3', 'Python Pillow'],
    requirements: ['Trigger Lambda function on image upload to S3', 'Generate 3 thumbnail size variants', 'Save thumbnails to output bucket'],
    learningOutcomes: ['Master event-driven serverless cloud architecture'],
    careerSlugs: ['cloud-engineer', 'devops-engineer'],
    roadmapSlugs: ['cloud-engineer-roadmap']
  },

  // 17. Vulnerability Network Scanner
  {
    id: 'proj-network-vulnerability-scanner',
    slug: 'vulnerability-network-scanner',
    title: 'Network Port & Vulnerability Audit Script',
    description: 'Write a Python script that audits target network ports, identifies open services, and reports security risks.',
    difficulty: 'Intermediate',
    skillsPracticed: ['python', 'cybersecurity-fundamentals'],
    technologies: ['Python socket', 'Nmap CLI'],
    requirements: ['Scan target IP ranges for open ports', 'Banner grab running service versions', 'Output audit report'],
    learningOutcomes: ['Understand network socket programming and security auditing'],
    careerSlugs: ['cybersecurity-analyst', 'security-engineer'],
    roadmapSlugs: ['cybersecurity-roadmap']
  },

  // 18. Web Accessibility Auditor
  {
    id: 'proj-accessibility-auditor',
    slug: 'web-accessibility-auditor',
    title: 'Automated Web Accessibility (WCAG) Auditor',
    description: 'Build a CLI tool that crawls web pages and reports ARIA, contrast, and HTML semantic accessibility violations.',
    difficulty: 'Intermediate',
    skillsPracticed: ['javascript', 'html-css'],
    technologies: ['Node.js', 'axe-core', 'Puppeteer'],
    requirements: ['Crawl target website URL', 'Evaluate WCAG 2.1 compliance rules', 'Generate formatted JSON/HTML accessibility report'],
    learningOutcomes: ['Learn deep web accessibility and automated testing'],
    careerSlugs: ['qa-engineer', 'frontend-developer'],
    roadmapSlugs: ['qa-engineer-roadmap']
  },

  // 19. Figma Component Design System Kit
  {
    id: 'proj-figma-design-system',
    slug: 'figma-design-system-kit',
    title: 'Enterprise Figma UI Design System Kit',
    description: 'Create a comprehensive Figma UI kit complete with color tokens, typography scales, buttons, modals, and responsive layout grids.',
    difficulty: 'Beginner',
    skillsPracticed: ['ux-ui-design', 'figma'],
    technologies: ['Figma Auto-Layout', 'Design Tokens'],
    requirements: ['Define color palette and typography tokens', 'Create button variants (Hover, Active, Disabled)', 'Design responsive navbar and card components'],
    learningOutcomes: ['Master Figma component properties and auto-layout'],
    careerSlugs: ['ux-ui-designer', 'product-designer'],
    roadmapSlugs: ['ux-ui-design-roadmap']
  },

  // 20. Mobile Fitness Tracker App
  {
    id: 'proj-mobile-fitness-tracker',
    slug: 'mobile-fitness-tracker-app',
    title: 'Mobile Workout & Daily Habit Tracker',
    description: 'Develop a cross-platform mobile application logging workout routines, daily step count, and streak achievements.',
    difficulty: 'Intermediate',
    skillsPracticed: ['javascript', 'typescript', 'react'],
    technologies: ['React Native', 'TypeScript', 'AsyncStorage'],
    requirements: ['Log daily exercise routines', 'Display workout streak counter', 'Save persistent data on device'],
    learningOutcomes: ['Build mobile layouts with React Native components'],
    careerSlugs: ['mobile-developer', 'frontend-developer'],
    roadmapSlugs: ['mobile-developer-roadmap']
  },

  // 21. Stock Price Tracker
  {
    id: 'proj-stock-price-tracker',
    slug: 'stock-market-price-tracker',
    title: 'Realtime Stock Market Price Tracker',
    description: 'Build a financial dashboard monitoring live stock tickers and candlestick charts via WebSocket APIs.',
    difficulty: 'Intermediate',
    skillsPracticed: ['javascript', 'react', 'typescript'],
    technologies: ['React', 'Finnhub API', 'Recharts'],
    requirements: ['Fetch live stock quotes via WebSockets', 'Render interactive price chart', 'Watchlist bookmarking'],
    learningOutcomes: ['Handle high-frequency WebSocket data updates'],
    careerSlugs: ['frontend-developer', 'full-stack-developer'],
    roadmapSlugs: ['frontend-developer-roadmap']
  },

  // 22. SEO Website Crawler
  {
    id: 'proj-seo-site-crawler',
    slug: 'seo-site-crawler',
    title: 'Technical SEO Website Crawler Tool',
    description: 'Build a Python tool that inspects a website for broken links, missing meta descriptions, duplicate titles, and robots.txt rules.',
    difficulty: 'Intermediate',
    skillsPracticed: ['python', 'seo', 'html-css'],
    technologies: ['Python', 'BeautifulSoup', 'requests'],
    requirements: ['Crawl site link tree', 'Detect 404 links and missing h1 tags', 'Export audit summary CSV'],
    learningOutcomes: ['Master web crawling techniques and technical SEO analysis'],
    careerSlugs: ['seo-specialist', 'technical-writer'],
    roadmapSlugs: ['seo-specialist-roadmap']
  },

  // 23. Docs-as-Code Technical Documentation Site
  {
    id: 'proj-docs-as-code-site',
    slug: 'docs-as-code-technical-site',
    title: 'Docs-as-Code Technical API Documentation Site',
    description: 'Publish a developer documentation portal using Markdown, Docusaurus, and GitHub Pages.',
    difficulty: 'Beginner',
    skillsPracticed: ['markdown', 'git', 'communication'],
    technologies: ['Docusaurus', 'Markdown', 'GitHub Pages'],
    requirements: ['Write getting started guide and API references', 'Configure sidebars and search indexing', 'Deploy automatically via GitHub Actions'],
    learningOutcomes: ['Master technical writing workflows and docs-as-code practices'],
    careerSlugs: ['technical-writer', 'content-strategist'],
    roadmapSlugs: ['technical-writer-roadmap']
  },

  // 24. Agile Sprint Velocity Tracker
  {
    id: 'proj-agile-sprint-tracker',
    slug: 'agile-sprint-velocity-tracker',
    title: 'Agile Sprint Velocity & Burndown Tracker',
    description: 'Build a spreadsheet tool modeling team story points, burndown charts, and sprint velocity averages.',
    difficulty: 'Beginner',
    skillsPracticed: ['excel', 'project-management'],
    technologies: ['Excel / Google Sheets'],
    requirements: ['Calculate planned vs completed story points', 'Plot automated burndown line chart', 'Model team velocity forecasts'],
    learningOutcomes: ['Understand Agile project metrics and spreadsheet modeling'],
    careerSlugs: ['project-manager', 'scrum-master'],
    roadmapSlugs: ['project-manager-roadmap']
  },

  // 25. Realtime Quiz Learning App
  {
    id: 'proj-realtime-quiz-app',
    slug: 'realtime-quiz-learning-app',
    title: 'Interactive Quiz & Skill Assessment App',
    description: 'Build an interactive multiple-choice quiz application evaluating tech skills with instant score feedback.',
    difficulty: 'Beginner',
    skillsPracticed: ['javascript', 'react', 'html-css'],
    technologies: ['React', 'TypeScript', 'Tailwind CSS'],
    requirements: ['Display timed multiple choice questions', 'Calculate score percentage and feedback tier', 'Review incorrect answers'],
    learningOutcomes: ['Manage complex step form state in React'],
    careerSlugs: ['frontend-developer'],
    roadmapSlugs: ['frontend-developer-roadmap']
  },

  // 26. Containerized Microservice Cluster
  {
    id: 'proj-microservice-cluster',
    slug: 'containerized-microservice-cluster',
    title: 'Dockerized Microservices Backend Architecture',
    description: 'Build a multi-service backend with an API gateway, auth service, database service, and message queue.',
    difficulty: 'Advanced',
    skillsPracticed: ['docker', 'nodejs', 'sql', 'system-architecture'],
    technologies: ['Docker Compose', 'Node.js', 'PostgreSQL', 'RabbitMQ'],
    requirements: ['Decouple services into separate Docker containers', 'Route requests via API gateway', 'Asynchronous message processing'],
    learningOutcomes: ['Master decoupled microservices architecture'],
    careerSlugs: ['backend-developer', 'solutions-architect'],
    roadmapSlugs: ['backend-developer-roadmap']
  },

  // 27. SQL Migration Script Runner
  {
    id: 'proj-sql-migration-runner',
    slug: 'sql-database-migration-tool',
    title: 'Lightweight SQL Database Migration Tool',
    description: 'Write a CLI utility in Python or Node.js that executes SQL migration files in version order and logs database revisions.',
    difficulty: 'Intermediate',
    skillsPracticed: ['sql', 'python', 'nodejs'],
    technologies: ['Python or Node.js', 'PostgreSQL'],
    requirements: ['Read migration .sql files from folder', 'Track applied migrations in schema_migrations table', 'Support rollback scripts'],
    learningOutcomes: ['Understand database schema migration internals'],
    careerSlugs: ['backend-developer', 'database-administrator'],
    roadmapSlugs: ['backend-developer-roadmap']
  },

  // 28. Business Process Workflow Diagram Kit
  {
    id: 'proj-business-process-diagram',
    slug: 'business-process-workflow-diagram',
    title: 'Enterprise Business Process Flow Mapping Kit',
    description: 'Map an end-to-end enterprise order fulfillment process using BPMN standards and Swimlane diagrams.',
    difficulty: 'Beginner',
    skillsPracticed: ['communication', 'project-management'],
    technologies: ['Draw.io / Lucidchart', 'BPMN 2.0'],
    requirements: ['Map Swimlanes across Operations, Tech, and Finance', 'Identify process bottlenecks', 'Draft optimization proposal'],
    learningOutcomes: ['Master business process analysis and workflow mapping'],
    careerSlugs: ['business-analyst', 'systems-analyst'],
    roadmapSlugs: ['business-analyst-roadmap']
  },

  // 29. Automated API Testing Suite
  {
    id: 'proj-automated-api-test-suite',
    slug: 'automated-api-testing-suite',
    title: 'Automated REST API Test Suite with Postman & Newman',
    description: 'Create an automated regression test collection verifying API status codes, JSON schemas, and response times.',
    difficulty: 'Intermediate',
    skillsPracticed: ['javascript', 'git'],
    technologies: ['Postman', 'Newman CLI', 'GitHub Actions'],
    requirements: ['Write Javascript assertion scripts for 15+ API endpoints', 'Run collection in CI via Newman CLI', 'Generate test execution report'],
    learningOutcomes: ['Automate backend API regression testing'],
    careerSlugs: ['qa-engineer', 'backend-developer'],
    roadmapSlugs: ['qa-engineer-roadmap']
  },

  // 30. Vector Database Search Engine
  {
    id: 'proj-vector-search-engine',
    slug: 'vector-database-search-engine',
    title: 'Semantic Vector Search Engine for E-Commerce',
    description: 'Build a semantic search API using text embeddings and vector cosine similarity search.',
    difficulty: 'Advanced',
    skillsPracticed: ['python', 'machine-learning'],
    technologies: ['Python', 'Sentence-Transformers', 'FAISS / ChromaDB'],
    requirements: ['Generate text embeddings for product catalog', 'Index vectors in FAISS database', 'Query top-K semantic product matches'],
    learningOutcomes: ['Master vector search and neural embeddings'],
    careerSlugs: ['ai-engineer', 'data-scientist'],
    roadmapSlugs: ['ai-engineer-roadmap']
  }
];
