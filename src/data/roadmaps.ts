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
      },
      {
        "stepNumber": 10,
        "title": "Portfolio checkpoint · Search without a mouse",
        "description": "Create a course search page with four results and a clear button. Navigate using only Tab, Enter and Shift+Tab. After clearing a search, focus should return to the field. Record a keyboard walkthrough that also demonstrates a query with zero results.",
        "skillSlugs": [
          "javascript",
          "typescript"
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
      },
      {
        "stepNumber": 5,
        "title": "Portfolio checkpoint · A reservation API",
        "description": "Write a contract for reserving the last seat on a bus. Decide what the server returns for an invalid seat, an occupied seat and a successful reservation. Send two requests for the same seat against your local test service. The database must contain one reservation and the unsuccessful client must get a useful explanation.",
        "skillSlugs": [
          "nodejs",
          "python"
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
      },
      {
        "stepNumber": 5,
        "title": "Portfolio checkpoint · Follow a note through the stack",
        "description": "Build a notes form and a storage endpoint. Give the draft a visible saving state, then interrupt a save in your local demo. The draft must survive the error. Retrying should produce one stored note. Document where the stable identifier is created.",
        "skillSlugs": [
          "javascript",
          "typescript"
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
      },
      {
        "stepNumber": 4,
        "title": "Portfolio checkpoint · A library with one copy",
        "description": "Design a checkout function for a library with one copy of a textbook. Write the rule in plain language before choosing a data structure. Ask what happens if a student clicks twice. A second checkout must leave the first loan intact. Save a failing example, the correction and the passing test in one commit.",
        "skillSlugs": [
          "javascript",
          "python"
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
      },
      {
        "stepNumber": 4,
        "title": "Portfolio checkpoint · What changed in attendance?",
        "description": "A club reports 40 attendees in a week with 50 registrations and 54 the following week with 90 registrations. Calculate both attendance rates before drawing a chart. Attendance rose by 14 people but the rate fell from 80% to 60%. Explain why an organizer booking a room might care about a different number from someone improving reminders.",
        "skillSlugs": [
          "sql",
          "python"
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
      },
      {
        "stepNumber": 4,
        "title": "Portfolio checkpoint · Forecast a quiet day",
        "description": "Use four weeks of fictional café orders to predict daily demand. Reserve the last week for testing. Start with the order count from the same weekday last week. Compare absolute errors on identical dates. Show one day when the simple forecast wins and discuss which information would have been available that morning.",
        "skillSlugs": [
          "python",
          "sql"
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
      },
      {
        "stepNumber": 5,
        "title": "Portfolio checkpoint · Keep training and prediction consistent",
        "description": "Create a small table with missing values and a category that appears only after training. Put preprocessing and prediction into one reusable pipeline. Load the saved pipeline in a clean process. The same record should get the same prediction. Explain how unknown categories are treated.",
        "skillSlugs": [
          "python",
          "machine-learning"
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
      },
      {
        "stepNumber": 4,
        "title": "Portfolio checkpoint · Answers with evidence",
        "description": "Make a tiny course handbook with three deadlines and one unanswered question. Build a lookup tool that quotes the relevant line or says it lacks evidence. Change one date and run the same questions again. Score correct answers separately from correct citations. A confident answer to the missing question counts as a failure.",
        "skillSlugs": [
          "python",
          "javascript"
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
      },
      {
        "stepNumber": 4,
        "title": "Portfolio checkpoint · A repeatable import",
        "description": "Import two fictional sales files that share one order ID. Decide whether the newer record is a correction or a duplicate and document the rule. Run the import twice. Compare distinct order counts, totals and the list of rejected rows. Neither total should change on the second run.",
        "skillSlugs": [
          "python",
          "sql"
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
      },
      {
        "stepNumber": 5,
        "title": "Portfolio checkpoint · Make releases repeatable",
        "description": "Package a small local app and create a pipeline that runs tests before producing a versioned artifact. Keep the last successful build. Introduce a failing test in a practice branch. Verify that the pipeline stops before release and that you can identify the previous artifact without guessing.",
        "skillSlugs": [
          "docker",
          "kubernetes"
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
      },
      {
        "stepNumber": 4,
        "title": "Portfolio checkpoint · Map a cloud outage",
        "description": "Draw the path from a visitor to a photo gallery, its image storage and a cache. Mark each place that could return an error. Describe what a visitor sees when an image is temporarily unavailable. Compare a cached thumbnail with a placeholder in terms of freshness and cost.",
        "skillSlugs": [
          "aws",
          "cloud-computing"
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
      },
      {
        "stepNumber": 3,
        "title": "Portfolio checkpoint · Choose a storage design",
        "description": "A club needs a public photo gallery and a private membership list. Sketch two designs and show which component controls access to each kind of record. Trace a public photo request and a membership lookup separately. Explain one extra cost of isolation and one risk it removes.",
        "skillSlugs": [
          "aws",
          "cloud-computing"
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
      },
      {
        "stepNumber": 4,
        "title": "Portfolio checkpoint · Triage a device update",
        "description": "Create a fictional inventory with five laptops, their expected software versions and last check-in dates. Separate confirmed outdated versions from missing observations. Write a short handoff that identifies the affected devices, the evidence for each classification and the next safe check. An offline laptop stays unconfirmed.",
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
      },
      {
        "stepNumber": 3,
        "title": "Portfolio checkpoint · Review access by role",
        "description": "Draft a permissions table for a class portal. Students can read their own feedback, instructors grade their classes and administrators maintain enrollment. Use fictional examples to check that a student cannot read another grade. Record who reviews access when a teacher leaves the course.",
        "skillSlugs": [
          "cybersecurity-fundamentals",
          "python"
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
      },
      {
        "stepNumber": 4,
        "title": "Portfolio checkpoint · Observe a registration task",
        "description": "Draw two versions of a course picker. Ask a volunteer to find a class that fits Tuesday afternoon without explaining either design. Record the first mistaken click and the label that caused confusion. Change one element and run a second walkthrough before making any claim about usability.",
        "skillSlugs": [
          "ux-ui-design",
          "figma"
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
      },
      {
        "stepNumber": 3,
        "title": "Portfolio checkpoint · Reduce missed deadlines",
        "description": "Sketch a reminder screen for a student with two deadlines. Offer both a quick reminder and a way to change the date. Show the empty, scheduled and overdue states. Explain why a student might dismiss a reminder and what you would measure before adding more notifications.",
        "skillSlugs": [
          "ux-ui-design",
          "figma"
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
      },
      {
        "stepNumber": 4,
        "title": "Portfolio checkpoint · Choose what to build first",
        "description": "A tutoring app gets requests for group chat and calendar reminders. Interview two potential users about their last missed session. Write one assumption behind each feature. Choose the smallest experiment that could change your decision and define a result that would make you stop.",
        "skillSlugs": [
          "communication",
          "data-analysis"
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
      },
      {
        "stepNumber": 3,
        "title": "Portfolio checkpoint · Plan a campus event",
        "description": "Break an event into venue approval, speaker confirmation, promotion and registration. Give each activity an owner and list its dependencies. Move venue approval back three days. Identify which tasks can continue and explain the updated delivery date to the organizer.",
        "skillSlugs": [
          "communication",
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
      },
      {
        "stepNumber": 4,
        "title": "Portfolio checkpoint · A library with one copy",
        "description": "Design a checkout function for a library with one copy of a textbook. Write the rule in plain language before choosing a data structure. Ask what happens if a student clicks twice. A second checkout must leave the first loan intact. Save a failing example, the correction and the passing test in one commit.",
        "skillSlugs": [
          "javascript",
          "python"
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
      },
      {
        "stepNumber": 3,
        "title": "Portfolio checkpoint · A library with one copy",
        "description": "Design a checkout function for a library with one copy of a textbook. Write the rule in plain language before choosing a data structure. Ask what happens if a student clicks twice. A second checkout must leave the first loan intact. Save a failing example, the correction and the passing test in one commit.",
        "skillSlugs": [
          "javascript",
          "python"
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
      },
      {
        "stepNumber": 3,
        "title": "Portfolio checkpoint · Search without a mouse",
        "description": "Create a course search page with four results and a clear button. Navigate using only Tab, Enter and Shift+Tab. After clearing a search, focus should return to the field. Record a keyboard walkthrough that also demonstrates a query with zero results.",
        "skillSlugs": [
          "javascript",
          "typescript"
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
      },
      {
        "stepNumber": 3,
        "title": "Portfolio checkpoint · A reservation API",
        "description": "Write a contract for reserving the last seat on a bus. Decide what the server returns for an invalid seat, an occupied seat and a successful reservation. Send two requests for the same seat against your local test service. The database must contain one reservation and the unsuccessful client must get a useful explanation.",
        "skillSlugs": [
          "nodejs",
          "python"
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
      },
      {
        "stepNumber": 3,
        "title": "Portfolio checkpoint · Compare two campaign outcomes",
        "description": "A student club receives 12 signups from 120 email visits and 18 from 300 social visits. Decide which channel converts a larger share. Email converts 10% and social converts 6%. Describe why total signups, conversion rate and acquisition cost could support different decisions.",
        "skillSlugs": [
          "seo",
          "communication"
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
      },
      {
        "stepNumber": 3,
        "title": "Portfolio checkpoint · Match a page to intent",
        "description": "Compare the questions “what is SQL” and “practice SQL joins”. Write a title, opening paragraph and next action for each audience. Give a reader the two titles without the pages. Check whether they can pick the practice exercise and identify what they will learn.",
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
      },
      {
        "stepNumber": 3,
        "title": "Portfolio checkpoint · Document a first request",
        "description": "Write a quick start for an imaginary timetable API. Give a sample course identifier, response fields and an example of an empty schedule. Ask a reader to find the next lecture using only the page. Replace the first unexplained term and document what a missing course returns.",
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
      },
      {
        "stepNumber": 3,
        "title": "Portfolio checkpoint · Offline field notes",
        "description": "Prototype an observation log that works during a field trip with no network. Distinguish locally saved entries from synchronized ones. Create two notes offline, restart the app and reconnect. Compare local identifiers with the server records and check that each arrives once.",
        "skillSlugs": [
          "javascript",
          "typescript"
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
      },
      {
        "stepNumber": 3,
        "title": "Portfolio checkpoint · Offline field notes",
        "description": "Prototype an observation log that works during a field trip with no network. Distinguish locally saved entries from synchronized ones. Create two notes offline, restart the app and reconnect. Compare local identifiers with the server records and check that each arrives once.",
        "skillSlugs": [
          "javascript",
          "typescript"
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
      },
      {
        "stepNumber": 3,
        "title": "Portfolio checkpoint · Offline field notes",
        "description": "Prototype an observation log that works during a field trip with no network. Distinguish locally saved entries from synchronized ones. Create two notes offline, restart the app and reconnect. Compare local identifiers with the server records and check that each arrives once.",
        "skillSlugs": [
          "javascript",
          "typescript"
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
      },
      {
        "stepNumber": 3,
        "title": "Portfolio checkpoint · Find a boundary defect",
        "description": "A booking form allows between one and six seats. Write expected results for zero, one, six, seven, an empty field and a fractional value before using it. Report one discrepancy with reproduction steps and expected behavior. Repeat the boundary cases after the fix to show what stayed correct.",
        "skillSlugs": [
          "javascript",
          "python"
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
      },
      {
        "stepNumber": 3,
        "title": "Portfolio checkpoint · Turn a complaint into a requirement",
        "description": "A department says approval takes too long. Draw the current process and separate time spent waiting for signatures from time spent reviewing forms. Write a measurable acceptance test for a complete request and a second one for missing paperwork. Explain where the timer starts and stops.",
        "skillSlugs": [
          "sql",
          "excel"
        ]
      }
    ]
  },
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
      },
      {
        "stepNumber": 4,
        "title": "Portfolio checkpoint · Set a reliability goal",
        "description": "A study portal records 9,975 successful requests out of 10,000. Its target is 99.8% successful requests. Define which responses count before calculating. Only 20 failures fit the target. The observed 25 exceed the allowance by five. Write a release recommendation that acknowledges this difference.",
        "skillSlugs": [
          "docker",
          "kubernetes"
        ]
      }
    ]
  },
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
      },
      {
        "stepNumber": 4,
        "title": "Portfolio checkpoint · Rehearse a restore",
        "description": "Use a local database with fictional book loans. Save a backup, restore it to a separate test database and compare the contents. Check counts, outstanding balances and one joined query. Record elapsed time. A backup file alone does not demonstrate that the restore works.",
        "skillSlugs": [
          "sql",
          "python"
        ]
      }
    ]
  },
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
      },
      {
        "stepNumber": 4,
        "title": "Portfolio checkpoint · Design two classroom networks",
        "description": "Draw two classrooms of 20 computers and one router in a network simulator. Give each room a separate address range and label the gateways. Demonstrate a same-room and cross-room connection. Explain why only the second path needs a router in this design.",
        "skillSlugs": [
          "cybersecurity-fundamentals",
          "python"
        ]
      }
    ]
  },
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
      },
      {
        "stepNumber": 4,
        "title": "Portfolio checkpoint · Resolve inconsistent records",
        "description": "The library lists a student as inactive while registration shows active enrollment. Draw both systems, their identifiers and the update schedule. Trace a late enrollment through the next synchronization. Identify which system owns enrollment status and how a delayed event should be handled.",
        "skillSlugs": [
          "sql",
          "python"
        ]
      }
    ]
  },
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
      },
      {
        "stepNumber": 4,
        "title": "Portfolio checkpoint · Plan a connected series",
        "description": "Map three recurring student questions to an introductory article, a worked example and a checklist. Give each page a distinct purpose. Trace a reader from a broad question to one completed action. Merge overlapping outlines and identify where a link would help.",
        "skillSlugs": [
          "communication",
          "seo"
        ]
      }
    ]
  },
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
      },
      {
        "stepNumber": 4,
        "title": "Portfolio checkpoint · Write a useful support ticket",
        "description": "Use a simulated printer queue that is paused. Record the exact symptom, environment, impact and checks performed in order. Have a classmate follow the note. Verify the test page prints, then document the resolution and when the issue should be escalated.",
        "skillSlugs": [
          "communication",
          "cybersecurity-fundamentals"
        ]
      }
    ]
  }
];
