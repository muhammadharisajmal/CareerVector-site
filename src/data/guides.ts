import { Guide } from '../types';

export const guides: Guide[] = [
  {
    "id": "g-become-software-developer",
    "slug": "how-to-become-a-software-developer",
    "title": "How to Become a Software Developer: Build a Library Checkout Tool",
    "summary": "A comprehensive roadmap to breaking into software development, covering programming fundamentals, project portfolios, technical resumes, and interview preparation.",
    "excerpt": "Breaking into software engineering requires a structured learning path, deliberate coding practice, and real-world project experience. Here is the exact roadmap to launch your developer career.",
    "readTime": "4 min read",
    "category": "Career Guides",
    "tags": [
      "Software Engineering",
      "Career Advice",
      "Programming",
      "Job Preparation"
    ],
    "publishedAt": "2026-01-15",
    "updatedAt": "2026-12-31",
    "sections": [
      {
        "heading": "Understanding the Software Developer Role",
        "body": "Software developers design, write, test, and maintain the computer applications that power modern industries. From web applications and mobile apps to backend cloud microservices, software developers solve real-world problems through logic and code."
      },
      {
        "heading": "Step 1: Master a Core Programming Language",
        "body": "Avoid language hopping when starting out. Select one high-demand programming language—such as Python, JavaScript, or Java—and focus on mastering core syntax, control structures, functions, and object-oriented concepts before jumping into complex frameworks."
      },
      {
        "heading": "Step 2: Understand Data Structures & Algorithms",
        "body": "To write efficient software, you must understand how computer memory works. Practice basic data structures (Arrays, Objects, Hash Tables, Linked Lists, Trees) and basic algorithms (Searching, Sorting, Recursion)."
      },
      {
        "heading": "Step 3: Build Real-World Projects",
        "body": "Tutorials alone will not make you job-ready. Build 3 to 4 complete, non-trivial applications from scratch. Connect your applications to database systems, consume external APIs, handle errors gracefully, and publish your code to GitHub."
      },
      {
        "heading": "Step 4: Prepare for Technical Interviews",
        "body": "Technical hiring processes typically involve coding challenges, system design discussions, and behavioral questions. Practice problem solving consistently on platforms like LeetCode and conduct mock interviews to hone your communication."
      },
      {
        "heading": "Workshop · A library with one copy",
        "body": "Design a checkout function for a library with one copy of a textbook. Write the rule in plain language before choosing a data structure. Ask what happens if a student clicks twice."
      },
      {
        "heading": "Check your work",
        "body": "A second checkout must leave the first loan intact. Save a failing example, the correction and the passing test in one commit."
      },
      {
        "heading": "Write the smallest useful specification",
        "body": "Imagine the student librarian has one copy of a programming textbook. The desk sometimes receives the same request twice because a student taps the checkout button again while waiting. Before you open an editor, decide what the student should see on the second attempt. Is it a new loan, a harmless retry or a rejection? For this exercise a repeat request from the current borrower should return the original success, while a different borrower should see that the book is unavailable."
      },
      {
        "heading": "Choose a representation you can explain",
        "body": "A single Boolean records whether the book is out, but loses the identity of the borrower. A dictionary keyed by copy ID lets you answer both questions. Start with empty storage and two fictional borrowers. Keep the code small enough that you can trace every state change on paper."
      },
      {
        "heading": "Python · A local checkout rule",
        "body": "def borrow(loans, copy_id, student):\n    if copy_id in loans:\n        return loans[copy_id] == student\n    loans[copy_id] = student\n    return True\n\nloans = {}\nassert borrow(loans, \"B7\", \"A\")\nassert borrow(loans, \"B7\", \"A\")\nassert not borrow(loans, \"B7\", \"B\")\nassert loans == {\"B7\": \"A\"}"
      },
      {
        "heading": "Read the tests as a story",
        "body": "Save the example in a file named loans.py and run python loans.py. A successful run prints nothing. The first call records the borrower. The second call is a retry. The third checks that another student cannot displace the borrower. The final assertion matters because a function could return the expected answer while accidentally changing the dictionary. Temporarily remove the condition and observe which assertion fails first."
      },
      {
        "heading": "Discover the limit before shipping",
        "body": "This example assumes one process handles one request at a time. If two workers read the same empty record before either writes, both could report success. A shared database needs a constraint that allows at most one active loan per copy and a transaction that handles a conflict. A second problem appears if the process restarts. The dictionary disappears. Decide whether your demonstration needs durable storage before inviting anyone to rely on it."
      },
      {
        "heading": "Turn the exercise into a portfolio submission",
        "body": "Add a return operation that checks the borrower before removing the loan. Create a test in which the wrong person attempts a return. Follow it with a successful return and a new checkout by the waiting student. Include a short README showing the exact command, the expected result and one limitation you have intentionally left unresolved. Do not publish real student details."
      },
      {
        "heading": "Explain your decisions in an interview",
        "body": "Start with the repeated click rather than a list of technologies. Walk through the two possible borrowers, then show why keeping an identifier solved a problem a Boolean could not. If asked about scaling, identify the specific event that breaks the example. This demonstrates that you can connect a user experience to a data model and a test."
      }
    ],
    "relatedCareerSlugs": [
      "software-developer"
    ],
    "relatedSkillSlugs": [
      "javascript",
      "python",
      "git",
      "sql"
    ],
    "relatedRoadmapSlugs": [
      "software-developer-roadmap"
    ],
    "resourceIds": [
      "res-cs50x",
      "res-git-book"
    ]
  },
  {
    "id": "g-become-frontend-developer",
    "slug": "how-to-become-a-frontend-developer",
    "title": "How to Become a Frontend Developer: A Keyboard Navigation Workshop",
    "summary": "Master client-side web development from HTML, CSS, and JavaScript to React, TypeScript, state management, and core web vitals performance tuning.",
    "excerpt": "Frontend development is one of the most visible and accessible entry points into technology. Learn what tools to master and how to showcase your UI skills.",
    "readTime": "1 min read",
    "category": "Career Guides",
    "tags": [
      "Frontend",
      "React",
      "JavaScript",
      "Web Development"
    ],
    "publishedAt": "2026-02-10",
    "sections": [
      {
        "heading": "The Modern Frontend Landscape",
        "body": "Frontend development has evolved far beyond writing basic static HTML pages. Modern frontend engineers build complex client-side web applications using component libraries, static site generators, state management hooks, and automated build pipelines."
      },
      {
        "heading": "Master the Core Web Triad: HTML, CSS, and JavaScript",
        "body": "Never skip vanilla web fundamentals. You must understand HTML document structure, CSS Flexbox and Grid layouts, DOM manipulation, ES6 syntax, and asynchronous Promise execution before picking up React or Vue."
      },
      {
        "heading": "Adopt React.js and TypeScript",
        "body": "React continues to dominate frontend job openings. Pairing React with TypeScript gives you the type safety required in professional software engineering environments."
      },
      {
        "heading": "Workshop · Search without a mouse",
        "body": "Create a course search page with four results and a clear button. Navigate using only Tab, Enter and Shift+Tab."
      },
      {
        "heading": "Check your work",
        "body": "After clearing a search, focus should return to the field. Record a keyboard walkthrough that also demonstrates a query with zero results."
      }
    ],
    "relatedCareerSlugs": [
      "frontend-developer"
    ],
    "relatedSkillSlugs": [
      "javascript",
      "typescript",
      "react",
      "html-css"
    ],
    "relatedRoadmapSlugs": [
      "frontend-developer-roadmap"
    ],
    "resourceIds": [
      "res-mdn-js",
      "res-react-docs",
      "res-ts-handbook"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-become-backend-developer",
    "slug": "how-to-become-a-backend-developer",
    "title": "How to Become a Backend Developer: Architecture, Databases & APIs",
    "summary": "A structured blueprint for learning server-side programming, relational databases, API design, authentication, and Docker containerization.",
    "excerpt": "Backend development is the engine room of the software world. Learn how data flows from databases to server APIs and client interfaces.",
    "readTime": "1 min read",
    "category": "Career Guides",
    "tags": [
      "Backend",
      "Node.js",
      "Python",
      "SQL",
      "Databases"
    ],
    "publishedAt": "2026-02-18",
    "sections": [
      {
        "heading": "What Makes a Great Backend Developer?",
        "body": "Backend developers are responsible for the business logic, security, and data storage of web applications. They build the API endpoints that frontend apps query to perform transactions."
      },
      {
        "heading": "Relational Database Mastery is Mandatory",
        "body": "SQL is the foundation of backend engineering. You must understand database schema normalization, primary and foreign key constraints, table JOINs, subqueries, and indexing for low-latency query performance."
      },
      {
        "heading": "Workshop · A reservation API",
        "body": "Write a contract for reserving the last seat on a bus. Decide what the server returns for an invalid seat, an occupied seat and a successful reservation."
      },
      {
        "heading": "Check your work",
        "body": "Send two requests for the same seat against your local test service. The database must contain one reservation and the unsuccessful client must get a useful explanation."
      }
    ],
    "relatedCareerSlugs": [
      "backend-developer"
    ],
    "relatedSkillSlugs": [
      "nodejs",
      "python",
      "sql",
      "docker"
    ],
    "relatedRoadmapSlugs": [
      "backend-developer-roadmap"
    ],
    "resourceIds": [
      "res-postgres-tutorial",
      "res-nodejs-docs",
      "res-docker-docs"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-become-full-stack-developer",
    "slug": "how-to-become-a-full-stack-developer",
    "title": "How to Become a Full Stack Developer",
    "summary": "Learn how to bridge frontend interactive user interfaces with scalable backend server APIs and SQL database engines.",
    "excerpt": "Full stack engineering requires balancing client-side React code with server-side API architecture.",
    "readTime": "1 min read",
    "category": "Career Guides",
    "tags": [
      "Full Stack",
      "React",
      "Node.js",
      "Web Development"
    ],
    "publishedAt": "2026-02-22",
    "sections": [
      {
        "heading": "The Full Stack Mindset",
        "body": "Full stack developers understand end-to-end web architecture—from browser rendering to API routing and database queries."
      },
      {
        "heading": "Workshop · Follow a note through the stack",
        "body": "Build a notes form and a storage endpoint. Give the draft a visible saving state, then interrupt a save in your local demo."
      },
      {
        "heading": "Check your work",
        "body": "The draft must survive the error. Retrying should produce one stored note. Document where the stable identifier is created."
      }
    ],
    "relatedCareerSlugs": [
      "full-stack-developer"
    ],
    "relatedSkillSlugs": [
      "javascript",
      "react",
      "nodejs",
      "sql"
    ],
    "relatedRoadmapSlugs": [
      "full-stack-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-become-mobile-developer",
    "slug": "how-to-become-a-mobile-developer",
    "title": "How to Become a Mobile App Developer: iOS & Android Guide",
    "summary": "Explore native and cross-platform mobile development using React Native, TypeScript, Swift, and Kotlin.",
    "excerpt": "Mobile app development powers the handheld devices used by billions every day.",
    "readTime": "1 min read",
    "category": "Career Guides",
    "tags": [
      "Mobile Development",
      "React Native",
      "iOS",
      "Android"
    ],
    "publishedAt": "2026-02-25",
    "sections": [
      {
        "heading": "Cross-Platform vs Native Development",
        "body": "React Native and Flutter allow building iOS and Android apps simultaneously from a single codebase."
      },
      {
        "heading": "Workshop · Offline field notes",
        "body": "Prototype an observation log that works during a field trip with no network. Distinguish locally saved entries from synchronized ones."
      },
      {
        "heading": "Check your work",
        "body": "Create two notes offline, restart the app and reconnect. Compare local identifiers with the server records and check that each arrives once."
      }
    ],
    "relatedCareerSlugs": [
      "mobile-developer"
    ],
    "relatedSkillSlugs": [
      "javascript",
      "typescript",
      "react"
    ],
    "relatedRoadmapSlugs": [
      "mobile-developer-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-become-data-analyst",
    "slug": "how-to-become-a-data-analyst",
    "title": "How to Become a Data Analyst: Skills, Tools & Portfolio Guide",
    "summary": "Discover how to enter data analytics by mastering SQL, Python data wrangling with Pandas, exploratory data analysis, and dashboard visualization.",
    "excerpt": "Data analytics is one of the highest-growth fields in technology. Learn how to transform raw datasets into clear executive business insights.",
    "readTime": "1 min read",
    "category": "Career Guides",
    "tags": [
      "Data Analytics",
      "SQL",
      "Python",
      "Pandas"
    ],
    "publishedAt": "2026-03-01",
    "sections": [
      {
        "heading": "The Role of a Data Analyst",
        "body": "Data Analysts bridge the gap between raw data warehouses and business strategy. They write SQL queries to pull transactional records, clean missing values, identify key metrics, and communicate visual findings to business leaders."
      },
      {
        "heading": "The Essential Skill Stack",
        "body": "To land your first data analyst job, focus heavily on three core tools: Advanced SQL (CTEs, Window Functions, JOINs), Python Pandas for data manipulation, and Power BI or Tableau for interactive dashboard reporting."
      },
      {
        "heading": "Workshop · What changed in attendance?",
        "body": "A club reports 40 attendees in a week with 50 registrations and 54 the following week with 90 registrations. Calculate both attendance rates before drawing a chart."
      },
      {
        "heading": "Check your work",
        "body": "Attendance rose by 14 people but the rate fell from 80% to 60%. Explain why an organizer booking a room might care about a different number from someone improving reminders."
      }
    ],
    "relatedCareerSlugs": [
      "data-analyst"
    ],
    "relatedSkillSlugs": [
      "sql",
      "python",
      "data-analysis"
    ],
    "relatedRoadmapSlugs": [
      "data-analyst-roadmap"
    ],
    "resourceIds": [
      "res-sql-bolt",
      "res-kaggle-learn"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-become-data-scientist",
    "slug": "how-to-become-a-data-scientist",
    "title": "How to Become a Data Scientist: Math, ML & Python Path",
    "summary": "A comprehensive guide to statistics, machine learning, Python data wrangling, and predictive data science.",
    "excerpt": "Data science combines machine learning, statistical modeling, and domain expertise to solve complex data challenges.",
    "readTime": "1 min read",
    "category": "Career Guides",
    "tags": [
      "Data Science",
      "Machine Learning",
      "Python",
      "Statistics"
    ],
    "publishedAt": "2026-03-05",
    "sections": [
      {
        "heading": "The Data Science Roadmap",
        "body": "Master Python (Pandas/NumPy), statistical hypothesis testing, Scikit-Learn machine learning algorithms, and SQL data warehousing."
      },
      {
        "heading": "Workshop · Forecast a quiet day",
        "body": "Use four weeks of fictional café orders to predict daily demand. Reserve the last week for testing. Start with the order count from the same weekday last week."
      },
      {
        "heading": "Check your work",
        "body": "Compare absolute errors on identical dates. Show one day when the simple forecast wins and discuss which information would have been available that morning."
      }
    ],
    "relatedCareerSlugs": [
      "data-scientist"
    ],
    "relatedSkillSlugs": [
      "python",
      "sql",
      "machine-learning",
      "statistics"
    ],
    "relatedRoadmapSlugs": [
      "data-scientist-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-become-machine-learning-engineer",
    "slug": "how-to-become-a-machine-learning-engineer",
    "title": "How to Become a Machine Learning Engineer",
    "summary": "Learn how to transition from software engineering or data science into production machine learning and PyTorch model deployment.",
    "excerpt": "Machine Learning Engineers build and deploy self-learning artificial intelligence models into high-throughput production software.",
    "readTime": "1 min read",
    "category": "Career Guides",
    "tags": [
      "Machine Learning",
      "Python",
      "AI",
      "Deep Learning"
    ],
    "publishedAt": "2026-03-10",
    "sections": [
      {
        "heading": "ML Engineering vs Data Science",
        "body": "While Data Scientists focus on hypothesis testing and model creation, ML Engineers focus on model serving, infrastructure scalability, feature stores, and CI/CD pipelines for ML models."
      },
      {
        "heading": "Workshop · Keep training and prediction consistent",
        "body": "Create a small table with missing values and a category that appears only after training. Put preprocessing and prediction into one reusable pipeline."
      },
      {
        "heading": "Check your work",
        "body": "Load the saved pipeline in a clean process. The same record should get the same prediction. Explain how unknown categories are treated."
      }
    ],
    "relatedCareerSlugs": [
      "machine-learning-engineer"
    ],
    "relatedSkillSlugs": [
      "python",
      "machine-learning",
      "docker"
    ],
    "relatedRoadmapSlugs": [
      "machine-learning-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-become-ai-engineer",
    "slug": "how-to-become-an-ai-engineer",
    "title": "How to Become an AI Engineer: LLMs, RAG & GenAI Stack",
    "summary": "A modern playbook for building AI application pipelines using Large Language Models, vector databases, LangChain, and OpenAI/Anthropic APIs.",
    "excerpt": "AI Engineering is the fastest-growing discipline in tech. Learn how to integrate state-of-the-art AI models into web and mobile apps.",
    "readTime": "1 min read",
    "category": "Career Guides",
    "tags": [
      "AI",
      "LLMs",
      "Python",
      "Vector DB",
      "RAG"
    ],
    "publishedAt": "2026-03-15",
    "sections": [
      {
        "heading": "Understanding Generative AI Systems",
        "body": "AI Engineers leverage pre-trained foundation models, prompt engineering techniques, and Retrieval-Augmented Generation (RAG) to solve practical enterprise problems."
      },
      {
        "heading": "Workshop · Answers with evidence",
        "body": "Make a tiny course handbook with three deadlines and one unanswered question. Build a lookup tool that quotes the relevant line or says it lacks evidence."
      },
      {
        "heading": "Check your work",
        "body": "Change one date and run the same questions again. Score correct answers separately from correct citations. A confident answer to the missing question counts as a failure."
      }
    ],
    "relatedCareerSlugs": [
      "ai-engineer"
    ],
    "relatedSkillSlugs": [
      "python",
      "machine-learning",
      "nodejs"
    ],
    "relatedRoadmapSlugs": [
      "ai-engineer-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-become-data-engineer",
    "slug": "how-to-become-a-data-engineer",
    "title": "How to Become a Data Engineer: Pipelines, Warehouses & Spark",
    "summary": "Learn to build robust data pipelines, ETL processes, cloud data warehouses, and streaming data architectures.",
    "excerpt": "Data Engineers create the infrastructure that powers all business intelligence and machine learning initiatives.",
    "readTime": "1 min read",
    "category": "Career Guides",
    "tags": [
      "Data Engineering",
      "SQL",
      "Python",
      "Spark",
      "Cloud"
    ],
    "publishedAt": "2026-03-20",
    "sections": [
      {
        "heading": "The Modern Data Stack",
        "body": "Data engineering relies on SQL, Python, Apache Spark, Snowflake/BigQuery, and orchestration tools like Apache Airflow or Prefect."
      },
      {
        "heading": "Workshop · A repeatable import",
        "body": "Import two fictional sales files that share one order ID. Decide whether the newer record is a correction or a duplicate and document the rule."
      },
      {
        "heading": "Check your work",
        "body": "Run the import twice. Compare distinct order counts, totals and the list of rejected rows. Neither total should change on the second run."
      }
    ],
    "relatedCareerSlugs": [
      "data-engineer"
    ],
    "relatedSkillSlugs": [
      "python",
      "sql",
      "docker",
      "aws"
    ],
    "relatedRoadmapSlugs": [
      "data-engineer-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-become-cybersecurity-analyst",
    "slug": "how-to-become-a-cybersecurity-analyst",
    "title": "How to Become a Cybersecurity Analyst: SOC, SIEM & Defense",
    "summary": "A step-by-step roadmap to breaking into information security, security operations centers (SOC), incident response, and threat analysis.",
    "excerpt": "Cybersecurity Analysts protect digital infrastructure against unauthorized intrusions, malware, and security breaches.",
    "readTime": "1 min read",
    "category": "Career Guides",
    "tags": [
      "Cybersecurity",
      "SOC",
      "Networking",
      "Security Operations"
    ],
    "publishedAt": "2026-03-25",
    "sections": [
      {
        "heading": "Core Security Principles",
        "body": "Master networking fundamentals (TCP/IP, OSI model, DNS), operating system hardening (Linux/Windows), and SIEM log monitoring tools."
      },
      {
        "heading": "Workshop · Triage a device update",
        "body": "Create a fictional inventory with five laptops, their expected software versions and last check-in dates. Separate confirmed outdated versions from missing observations."
      },
      {
        "heading": "Check your work",
        "body": "Write a short handoff that identifies the affected devices, the evidence for each classification and the next safe check. An offline laptop stays unconfirmed."
      }
    ],
    "relatedCareerSlugs": [
      "cybersecurity-analyst"
    ],
    "relatedSkillSlugs": [
      "cybersecurity-fundamentals",
      "python",
      "git"
    ],
    "relatedRoadmapSlugs": [
      "cybersecurity-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-become-security-engineer",
    "slug": "how-to-become-a-security-engineer",
    "title": "How to Become a Security Engineer: Application & Network Defense",
    "summary": "Learn how to architect resilient systems, perform penetration testing, implement cryptography, and secure cloud infrastructure.",
    "excerpt": "Security Engineers build security directly into code, networks, and cloud deployment pipelines.",
    "readTime": "1 min read",
    "category": "Career Guides",
    "tags": [
      "Security Engineering",
      "AppSec",
      "Penetration Testing",
      "Cryptography"
    ],
    "publishedAt": "2026-03-30",
    "sections": [
      {
        "heading": "Application Security & DevSecOps",
        "body": "Security Engineers conduct static code analysis, vulnerability assessments, threat modeling, and secure code reviews."
      },
      {
        "heading": "Workshop · Review access by role",
        "body": "Draft a permissions table for a class portal. Students can read their own feedback, instructors grade their classes and administrators maintain enrollment."
      },
      {
        "heading": "Check your work",
        "body": "Use fictional examples to check that a student cannot read another grade. Record who reviews access when a teacher leaves the course."
      }
    ],
    "relatedCareerSlugs": [
      "security-engineer"
    ],
    "relatedSkillSlugs": [
      "cybersecurity-fundamentals",
      "python",
      "docker",
      "aws"
    ],
    "relatedRoadmapSlugs": [
      "ethical-hacking-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-become-devops-engineer",
    "slug": "how-to-become-a-devops-engineer",
    "title": "How to Become a DevOps Engineer: CI/CD, IaC & Kubernetes",
    "summary": "Master infrastructure as code (Terraform), continuous integration/deployment (GitHub Actions, GitLab), Docker, and Kubernetes orchestration.",
    "excerpt": "DevOps Engineers unify software development and IT operations to accelerate software delivery cycles.",
    "readTime": "1 min read",
    "category": "Career Guides",
    "tags": [
      "DevOps",
      "Docker",
      "Kubernetes",
      "CI/CD",
      "Terraform"
    ],
    "publishedAt": "2026-04-05",
    "sections": [
      {
        "heading": "The DevOps Philosophy",
        "body": "DevOps is both a culture and a technical discipline focused on automation, continuous integration, zero-downtime deployments, and system reliability."
      },
      {
        "heading": "Workshop · Make releases repeatable",
        "body": "Package a small local app and create a pipeline that runs tests before producing a versioned artifact. Keep the last successful build."
      },
      {
        "heading": "Check your work",
        "body": "Introduce a failing test in a practice branch. Verify that the pipeline stops before release and that you can identify the previous artifact without guessing."
      }
    ],
    "relatedCareerSlugs": [
      "devops-engineer"
    ],
    "relatedSkillSlugs": [
      "docker",
      "kubernetes",
      "aws",
      "git"
    ],
    "relatedRoadmapSlugs": [
      "devops-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-become-cloud-engineer",
    "slug": "how-to-become-a-cloud-engineer",
    "title": "How to Become a Cloud Engineer: AWS, Azure & Cloud Architecture",
    "summary": "Learn how to architect, deploy, and manage scalable cloud computing environments across major cloud providers.",
    "excerpt": "Cloud Engineers build the virtualized server infrastructure that powers modern internet software.",
    "readTime": "1 min read",
    "category": "Career Guides",
    "tags": [
      "Cloud Computing",
      "AWS",
      "Azure",
      "Cloud Architecture"
    ],
    "publishedAt": "2026-04-10",
    "sections": [
      {
        "heading": "Cloud Fundamentals",
        "body": "Understand compute services (EC2/Lambda), object storage (S3), virtual networks (VPC), IAM permissions, and load balancing."
      },
      {
        "heading": "Workshop · Map a cloud outage",
        "body": "Draw the path from a visitor to a photo gallery, its image storage and a cache. Mark each place that could return an error."
      },
      {
        "heading": "Check your work",
        "body": "Describe what a visitor sees when an image is temporarily unavailable. Compare a cached thumbnail with a placeholder in terms of freshness and cost."
      }
    ],
    "relatedCareerSlugs": [
      "cloud-engineer"
    ],
    "relatedSkillSlugs": [
      "aws",
      "cloud-computing",
      "docker"
    ],
    "relatedRoadmapSlugs": [
      "cloud-engineer-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-become-solutions-architect",
    "slug": "how-to-become-a-solutions-architect",
    "title": "How to Become a Solutions Architect: Enterprise Cloud Systems",
    "summary": "Discover how to design complex enterprise software and cloud architectures that meet business and technical requirements.",
    "excerpt": "Solutions Architects bridge business strategy and technical system design to guide large-scale software implementations.",
    "readTime": "1 min read",
    "category": "Career Guides",
    "tags": [
      "Architecture",
      "Solutions Architecture",
      "Cloud",
      "Enterprise Tech"
    ],
    "publishedAt": "2026-04-15",
    "sections": [
      {
        "heading": "System Design & Tradeoffs",
        "body": "Architects balance scalability, maintainability, security, compliance, and cost efficiency when designing cloud infrastructure."
      },
      {
        "heading": "Workshop · Choose a storage design",
        "body": "A club needs a public photo gallery and a private membership list. Sketch two designs and show which component controls access to each kind of record."
      },
      {
        "heading": "Check your work",
        "body": "Trace a public photo request and a membership lookup separately. Explain one extra cost of isolation and one risk it removes."
      }
    ],
    "relatedCareerSlugs": [
      "solutions-architect"
    ],
    "relatedSkillSlugs": [
      "cloud-computing",
      "system-architecture",
      "aws"
    ],
    "relatedRoadmapSlugs": [
      "cloud-engineer-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-become-sre",
    "slug": "how-to-become-an-sre",
    "title": "How to Become a Site Reliability Engineer (SRE)",
    "summary": "Learn how software engineering principles are applied to infrastructure automation, monitoring, and high-availability operations.",
    "excerpt": "SREs apply software development techniques to ensure digital products remain stable, resilient, and performant at scale.",
    "readTime": "1 min read",
    "category": "Career Guides",
    "tags": [
      "SRE",
      "DevOps",
      "System Architecture",
      "Reliability"
    ],
    "publishedAt": "2026-04-18",
    "sections": [
      {
        "heading": "SLOs, SLIs, and Error Budgets",
        "body": "Master quantitative reliability metrics, automated incident handling, blameless post-mortems, and chaos engineering."
      },
      {
        "heading": "Workshop · Set a reliability goal",
        "body": "A study portal records 9,975 successful requests out of 10,000. Its target is 99.8% successful requests. Define which responses count before calculating."
      },
      {
        "heading": "Check your work",
        "body": "Only 20 failures fit the target. The observed 25 exceed the allowance by five. Write a release recommendation that acknowledges this difference."
      }
    ],
    "relatedCareerSlugs": [
      "site-reliability-engineer"
    ],
    "relatedSkillSlugs": [
      "kubernetes",
      "docker",
      "python",
      "system-architecture"
    ],
    "relatedRoadmapSlugs": [
      "devops-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-become-database-administrator",
    "slug": "how-to-become-a-database-administrator",
    "title": "How to Become a Database Administrator (DBA)",
    "summary": "A practical roadmap to database management, high-availability replication, indexing optimization, backup recovery, and security enforcement.",
    "excerpt": "Database Administrators safeguard the integrity, performance, and accessibility of enterprise data stores.",
    "readTime": "1 min read",
    "category": "Career Guides",
    "tags": [
      "Database",
      "DBA",
      "PostgreSQL",
      "SQL"
    ],
    "publishedAt": "2026-04-22",
    "sections": [
      {
        "heading": "Core DBA Responsibilities",
        "body": "DBAs monitor query execution plans, manage transaction logs, configure failover clusters, and optimize indexing."
      },
      {
        "heading": "Workshop · Rehearse a restore",
        "body": "Use a local database with fictional book loans. Save a backup, restore it to a separate test database and compare the contents."
      },
      {
        "heading": "Check your work",
        "body": "Check counts, outstanding balances and one joined query. Record elapsed time. A backup file alone does not demonstrate that the restore works."
      }
    ],
    "relatedCareerSlugs": [
      "database-administrator"
    ],
    "relatedSkillSlugs": [
      "sql",
      "system-architecture",
      "aws"
    ],
    "relatedRoadmapSlugs": [
      "backend-developer-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-become-network-engineer",
    "slug": "how-to-become-a-network-engineer",
    "title": "How to Become a Network Engineer: Routers, Switches & Cloud Networks",
    "summary": "Master networking protocols, IP routing, switching infrastructure, firewalls, and cloud network topology.",
    "excerpt": "Network Engineers build and maintain the physical and virtual networks connecting global devices.",
    "readTime": "1 min read",
    "category": "Career Guides",
    "tags": [
      "Networking",
      "CCNA",
      "Cisco",
      "Network Architecture"
    ],
    "publishedAt": "2026-04-25",
    "sections": [
      {
        "heading": "Networking Fundamentals",
        "body": "Understand subnetting, BGP/OSPF routing, VLANs, VPN tunnels, and SD-WAN architecture."
      },
      {
        "heading": "Workshop · Design two classroom networks",
        "body": "Draw two classrooms of 20 computers and one router in a network simulator. Give each room a separate address range and label the gateways."
      },
      {
        "heading": "Check your work",
        "body": "Demonstrate a same-room and cross-room connection. Explain why only the second path needs a router in this design."
      }
    ],
    "relatedCareerSlugs": [
      "network-engineer"
    ],
    "relatedSkillSlugs": [
      "cybersecurity-fundamentals",
      "cloud-computing"
    ],
    "relatedRoadmapSlugs": [
      "cloud-engineer-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-become-qa-engineer",
    "slug": "how-to-become-a-qa-engineer",
    "title": "How to Become a QA Engineer: Automation & Software Testing",
    "summary": "Learn automated testing frameworks (Playwright, Cypress, Selenium), API testing, test case design, and CI integration.",
    "excerpt": "QA Engineers ensure software quality through systematic manual verification and automated test execution.",
    "readTime": "1 min read",
    "category": "Career Guides",
    "tags": [
      "QA",
      "Testing",
      "Automation",
      "Cypress",
      "Playwright"
    ],
    "publishedAt": "2026-04-28",
    "sections": [
      {
        "heading": "Test Automation Fundamentals",
        "body": "Transition from manual regression testing to automated E2E testing using modern JavaScript/TypeScript test tools."
      },
      {
        "heading": "Workshop · Find a boundary defect",
        "body": "A booking form allows between one and six seats. Write expected results for zero, one, six, seven, an empty field and a fractional value before using it."
      },
      {
        "heading": "Check your work",
        "body": "Report one discrepancy with reproduction steps and expected behavior. Repeat the boundary cases after the fix to show what stayed correct."
      }
    ],
    "relatedCareerSlugs": [
      "qa-engineer"
    ],
    "relatedSkillSlugs": [
      "javascript",
      "python",
      "git"
    ],
    "relatedRoadmapSlugs": [
      "qa-engineer-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-become-ux-designer",
    "slug": "how-to-become-a-ux-designer",
    "title": "How to Become a UX Designer: Research, Wireframing & Prototyping",
    "summary": "A complete guide to user research, wireframing, usability testing, design systems, and building a compelling UX case study portfolio.",
    "excerpt": "UX Designers advocate for user needs to create intuitive, delightful digital product experiences.",
    "readTime": "1 min read",
    "category": "Career Guides",
    "tags": [
      "UX Design",
      "Figma",
      "User Research",
      "Wireframing"
    ],
    "publishedAt": "2026-05-02",
    "sections": [
      {
        "heading": "The Design Thinking Process",
        "body": "Master Empathize, Define, Ideate, Prototype, and Test stages to solve complex usability challenges."
      },
      {
        "heading": "Workshop · Observe a registration task",
        "body": "Draw two versions of a course picker. Ask a volunteer to find a class that fits Tuesday afternoon without explaining either design."
      },
      {
        "heading": "Check your work",
        "body": "Record the first mistaken click and the label that caused confusion. Change one element and run a second walkthrough before making any claim about usability."
      }
    ],
    "relatedCareerSlugs": [
      "ux-ui-designer"
    ],
    "relatedSkillSlugs": [
      "ux-ui-design",
      "figma",
      "responsive-design"
    ],
    "relatedRoadmapSlugs": [
      "ux-ui-design-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-become-product-designer",
    "slug": "how-to-become-a-product-designer",
    "title": "How to Become a Product Designer: End-to-End Product Creation",
    "summary": "Learn how to combine UI visual polish, UX interaction design, business strategy, and rapid prototyping.",
    "excerpt": "Product Designers craft comprehensive digital experiences that balance user satisfaction with business growth goals.",
    "readTime": "1 min read",
    "category": "Career Guides",
    "tags": [
      "Product Design",
      "UI/UX",
      "Figma",
      "Design Systems"
    ],
    "publishedAt": "2026-05-05",
    "sections": [
      {
        "heading": "Design Systems & Component Architecture",
        "body": "Build reusable Figma component libraries and work closely with frontend developers during implementation."
      },
      {
        "heading": "Workshop · Reduce missed deadlines",
        "body": "Sketch a reminder screen for a student with two deadlines. Offer both a quick reminder and a way to change the date."
      },
      {
        "heading": "Check your work",
        "body": "Show the empty, scheduled and overdue states. Explain why a student might dismiss a reminder and what you would measure before adding more notifications."
      }
    ],
    "relatedCareerSlugs": [
      "product-designer"
    ],
    "relatedSkillSlugs": [
      "ux-ui-design",
      "figma",
      "responsive-design"
    ],
    "relatedRoadmapSlugs": [
      "product-designer-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-become-product-manager",
    "slug": "how-to-become-a-product-manager",
    "title": "How to Become a Product Manager: Roadmap Strategy & Execution",
    "summary": "Discover how to lead cross-functional engineering, design, and business teams to launch impactful digital products.",
    "excerpt": "Product Managers define the product vision, prioritize feature backlogs, and drive product execution.",
    "readTime": "1 min read",
    "category": "Career Guides",
    "tags": [
      "Product Management",
      "Agile",
      "Product Strategy",
      "Roadmaps"
    ],
    "publishedAt": "2026-05-08",
    "sections": [
      {
        "heading": "Defining Product Vision & Metrics",
        "body": "Learn OKR frameworks, user story mapping, customer interviews, and data-driven prioritization techniques."
      },
      {
        "heading": "Workshop · Choose what to build first",
        "body": "A tutoring app gets requests for group chat and calendar reminders. Interview two potential users about their last missed session."
      },
      {
        "heading": "Check your work",
        "body": "Write one assumption behind each feature. Choose the smallest experiment that could change your decision and define a result that would make you stop."
      }
    ],
    "relatedCareerSlugs": [
      "product-manager"
    ],
    "relatedSkillSlugs": [
      "communication",
      "data-analysis"
    ],
    "relatedRoadmapSlugs": [
      "product-manager-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-become-project-manager",
    "slug": "how-to-become-a-project-manager",
    "title": "How to Become a Project Manager: Agile, Scrum & PMP Prep",
    "summary": "Master project delivery frameworks, sprint planning, risk management, stakeholder communication, and Agile team leadership.",
    "excerpt": "Project Managers keep initiatives on schedule, within scope, and aligned with organizational objectives.",
    "readTime": "1 min read",
    "category": "Career Guides",
    "tags": [
      "Project Management",
      "Agile",
      "Scrum",
      "PMP"
    ],
    "publishedAt": "2026-05-12",
    "sections": [
      {
        "heading": "Agile vs Waterfall Methodologies",
        "body": "Understand when to run iterative Agile sprints and when structured Waterfall phases are appropriate for enterprise delivery."
      },
      {
        "heading": "Workshop · Plan a campus event",
        "body": "Break an event into venue approval, speaker confirmation, promotion and registration. Give each activity an owner and list its dependencies."
      },
      {
        "heading": "Check your work",
        "body": "Move venue approval back three days. Identify which tasks can continue and explain the updated delivery date to the organizer."
      }
    ],
    "relatedCareerSlugs": [
      "project-manager"
    ],
    "relatedSkillSlugs": [
      "communication"
    ],
    "relatedRoadmapSlugs": [
      "project-manager-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-become-technical-writer",
    "slug": "how-to-become-a-technical-writer",
    "title": "How to Become a Technical Writer: Docs-as-Code & API Documentation",
    "summary": "Learn how to translate complex technical architectures and APIs into clear, accurate developer documentation.",
    "excerpt": "Technical Writers bridge the gap between engineering teams and developer ecosystems through precise documentation.",
    "readTime": "1 min read",
    "category": "Career Guides",
    "tags": [
      "Technical Writing",
      "Documentation",
      "Markdown",
      "API Docs"
    ],
    "publishedAt": "2026-05-15",
    "sections": [
      {
        "heading": "Docs-as-Code Workflow",
        "body": "Write documentation in Markdown, manage versioning in Git, and build static documentation sites using static generators."
      },
      {
        "heading": "Workshop · Document a first request",
        "body": "Write a quick start for an imaginary timetable API. Give a sample course identifier, response fields and an example of an empty schedule."
      },
      {
        "heading": "Check your work",
        "body": "Ask a reader to find the next lecture using only the page. Replace the first unexplained term and document what a missing course returns."
      }
    ],
    "relatedCareerSlugs": [
      "technical-writer"
    ],
    "relatedSkillSlugs": [
      "markdown",
      "git",
      "communication"
    ],
    "relatedRoadmapSlugs": [
      "technical-writer-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-become-business-analyst",
    "slug": "how-to-become-a-business-analyst",
    "title": "How to Become a Business Analyst: Requirements & Process Engineering",
    "summary": "Discover how to gather business requirements, map workflows, perform GAP analysis, and translate business needs for engineering teams.",
    "excerpt": "Business Analysts optimize business processes and ensure technology solutions deliver measurable organizational value.",
    "readTime": "1 min read",
    "category": "Career Guides",
    "tags": [
      "Business Analysis",
      "Requirements",
      "SQL",
      "BPMN"
    ],
    "publishedAt": "2026-05-18",
    "sections": [
      {
        "heading": "Requirements Engineering",
        "body": "Master functional and non-functional requirements documentation, user acceptance testing (UAT), and process flow modeling."
      },
      {
        "heading": "Workshop · Turn a complaint into a requirement",
        "body": "A department says approval takes too long. Draw the current process and separate time spent waiting for signatures from time spent reviewing forms."
      },
      {
        "heading": "Check your work",
        "body": "Write a measurable acceptance test for a complete request and a second one for missing paperwork. Explain where the timer starts and stops."
      }
    ],
    "relatedCareerSlugs": [
      "business-analyst"
    ],
    "relatedSkillSlugs": [
      "sql",
      "communication",
      "excel"
    ],
    "relatedRoadmapSlugs": [
      "business-analyst-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-become-systems-analyst",
    "slug": "how-to-become-a-systems-analyst",
    "title": "How to Become a Systems Analyst: IT Infrastructure & Software Integration",
    "summary": "Learn to evaluate computer systems, design IT architectures, analyze software workflows, and solve enterprise infrastructure bottlenecks.",
    "excerpt": "Systems Analysts examine IT setups to improve efficiency, security, and hardware/software integrations.",
    "readTime": "1 min read",
    "category": "Career Guides",
    "tags": [
      "Systems Analysis",
      "IT Systems",
      "Integration",
      "System Architecture"
    ],
    "publishedAt": "2026-05-22",
    "sections": [
      {
        "heading": "System Architecture Evaluation",
        "body": "Analyze legacy system migrations, API integrations, hardware dependencies, and security compliance standards."
      },
      {
        "heading": "Workshop · Resolve inconsistent records",
        "body": "The library lists a student as inactive while registration shows active enrollment. Draw both systems, their identifiers and the update schedule."
      },
      {
        "heading": "Check your work",
        "body": "Trace a late enrollment through the next synchronization. Identify which system owns enrollment status and how a delayed event should be handled."
      }
    ],
    "relatedCareerSlugs": [
      "systems-analyst"
    ],
    "relatedSkillSlugs": [
      "system-architecture",
      "sql",
      "communication"
    ],
    "relatedRoadmapSlugs": [
      "business-analyst-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-become-digital-marketer",
    "slug": "how-to-become-a-digital-marketer",
    "title": "How to Become a Digital Marketer: Paid Media, Content & Funnels",
    "summary": "Master multi-channel marketing, paid user acquisition, funnel optimization, conversion rate optimization (CRO), and marketing analytics.",
    "excerpt": "Digital Marketers drive growth and customer engagement across digital platforms using data-backed strategies.",
    "readTime": "1 min read",
    "category": "Career Guides",
    "tags": [
      "Digital Marketing",
      "Growth",
      "Analytics",
      "CRO"
    ],
    "publishedAt": "2026-05-25",
    "sections": [
      {
        "heading": "Growth Funnels & Conversion Strategy",
        "body": "Learn how to attract, acquire, retain, and monetize digital audiences across ad networks and organic channels."
      },
      {
        "heading": "Workshop · Compare two campaign outcomes",
        "body": "A student club receives 12 signups from 120 email visits and 18 from 300 social visits. Decide which channel converts a larger share."
      },
      {
        "heading": "Check your work",
        "body": "Email converts 10% and social converts 6%. Describe why total signups, conversion rate and acquisition cost could support different decisions."
      }
    ],
    "relatedCareerSlugs": [
      "digital-marketer"
    ],
    "relatedSkillSlugs": [
      "seo",
      "data-analysis",
      "communication"
    ],
    "relatedRoadmapSlugs": [
      "digital-marketing-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-become-seo-specialist",
    "slug": "how-to-become-an-seo-specialist",
    "title": "How to Become an SEO Specialist: Technical SEO, Content & Rankings",
    "summary": "Learn technical site audits, keyword research, on-page optimization, backlink building, and Google Search Console analysis.",
    "excerpt": "SEO Specialists ensure websites achieve high organic visibility in search engine results pages.",
    "readTime": "1 min read",
    "category": "Career Guides",
    "tags": [
      "SEO",
      "Search Engine Optimization",
      "Technical SEO",
      "Organic Growth"
    ],
    "publishedAt": "2026-05-28",
    "sections": [
      {
        "heading": "Technical SEO vs Content SEO",
        "body": "Master crawl budgets, canonical URLs, structured data schemas, Core Web Vitals, and search intent targeting."
      },
      {
        "heading": "Workshop · Match a page to intent",
        "body": "Compare the questions “what is SQL” and “practice SQL joins”. Write a title, opening paragraph and next action for each audience."
      },
      {
        "heading": "Check your work",
        "body": "Give a reader the two titles without the pages. Check whether they can pick the practice exercise and identify what they will learn."
      }
    ],
    "relatedCareerSlugs": [
      "seo-specialist"
    ],
    "relatedSkillSlugs": [
      "seo",
      "html-css",
      "data-analysis"
    ],
    "relatedRoadmapSlugs": [
      "seo-specialist-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-become-content-strategist",
    "slug": "how-to-become-a-content-strategist",
    "title": "How to Become a Content Strategist: Editorial Planning & Brand Voice",
    "summary": "Discover how to craft end-to-end content strategies, manage editorial calendars, govern brand tone, and measure content ROI.",
    "excerpt": "Content Strategists align brand storytelling and informative publishing with long-term business growth goals.",
    "readTime": "1 min read",
    "category": "Career Guides",
    "tags": [
      "Content Strategy",
      "Editorial",
      "Branding",
      "SEO"
    ],
    "publishedAt": "2026-06-01",
    "sections": [
      {
        "heading": "Content Lifecycle Management",
        "body": "Audit existing content inventory, identify topic clusters, establish style guidelines, and track reader engagement."
      },
      {
        "heading": "Workshop · Plan a connected series",
        "body": "Map three recurring student questions to an introductory article, a worked example and a checklist. Give each page a distinct purpose."
      },
      {
        "heading": "Check your work",
        "body": "Trace a reader from a broad question to one completed action. Merge overlapping outlines and identify where a link would help."
      }
    ],
    "relatedCareerSlugs": [
      "content-strategist"
    ],
    "relatedSkillSlugs": [
      "seo",
      "communication",
      "markdown"
    ],
    "relatedRoadmapSlugs": [
      "seo-specialist-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-become-it-support-specialist",
    "slug": "how-to-become-an-it-support-specialist",
    "title": "How to Become an IT Support Specialist: Helpdesk & Hardware Support",
    "summary": "A beginner-friendly entry path into IT covering computer hardware, operating system troubleshooting, ticketing systems, and CompTIA A+ prep.",
    "excerpt": "IT Support Specialists resolve technical hardware and software issues to keep business technology running smoothly.",
    "readTime": "1 min read",
    "category": "Career Guides",
    "tags": [
      "IT Support",
      "Helpdesk",
      "Hardware",
      "CompTIA A+"
    ],
    "publishedAt": "2026-06-05",
    "sections": [
      {
        "heading": "Troubleshooting Foundations",
        "body": "Master systematic diagnostic steps for hardware failure, network connectivity issues, and user account management."
      },
      {
        "heading": "Workshop · Write a useful support ticket",
        "body": "Use a simulated printer queue that is paused. Record the exact symptom, environment, impact and checks performed in order."
      },
      {
        "heading": "Check your work",
        "body": "Have a classmate follow the note. Verify the test page prints, then document the resolution and when the issue should be escalated."
      }
    ],
    "relatedCareerSlugs": [
      "it-support-specialist"
    ],
    "relatedSkillSlugs": [
      "cybersecurity-fundamentals",
      "communication"
    ],
    "relatedRoadmapSlugs": [
      "cloud-engineer-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-learn-javascript",
    "slug": "how-to-learn-javascript",
    "title": "How to Learn JavaScript by Filtering a Course List",
    "summary": "Master JavaScript from syntax basics and DOM manipulation to async Promises, ES6 modules, and event loop architecture.",
    "readTime": "1 min read",
    "category": "Skill Guides",
    "tags": [
      "JavaScript",
      "Skill Guide",
      "Web Development"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Overview & The Modern JavaScript Runtime Engine",
        "body": "JavaScript is a dynamic, single-threaded, event-driven language powered by engines like V8 (Chrome/Node.js) and JavaScriptCore (Safari). It features a non-blocking I/O event loop that processes asynchronous callbacks efficiently."
      },
      {
        "heading": "Core Language Syntax & Memory Types",
        "body": "JavaScript uses primitive types (number, string, boolean, null, undefined, symbol, bigint) and reference types (Object, Array, Function). Declarations use let and const for block scoping.\n\n```javascript\n// Modern ES6+ Async Syntax Example\nconst fetchUserData = async (userId) => {\n  try {\n    const response = await fetch(`https://api.example.com/users/${userId}`);\n    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);\n    const data = await response.json();\n    return data;\n  } catch (error) {\n    console.error(\"Failed to fetch user:\", error.message);\n  }\n};\n```"
      },
      {
        "heading": "Asynchronous Programming: Promises & Async/Await",
        "body": "Understand how the Call Stack, Web APIs, Microtask Queue (Promises), and Macrotask Queue (setTimeout) interact in the Event Loop."
      },
      {
        "heading": "Common Mistakes & Troubleshooting",
        "body": "1. Mutating state directly instead of returning new objects.\n2. Neglecting event listener cleanup causing memory leaks.\n3. Misunderstanding the `this` binding in callbacks (use arrow functions)."
      },
      {
        "heading": "Workshop · Filter a course list",
        "body": "Build a search field that filters course titles while the user types. Normalize spaces and letter case before comparing text."
      },
      {
        "heading": "Check your work",
        "body": "Compare the results for “data”, “ DATA ” and an empty query. Clearing the input should restore every course in its original order."
      }
    ],
    "relatedCareerSlugs": [
      "frontend-developer",
      "full-stack-developer"
    ],
    "relatedSkillSlugs": [
      "javascript"
    ],
    "relatedRoadmapSlugs": [
      "javascript-developer-roadmap"
    ],
    "faqs": [
      {
        "question": "What is the difference between let, const, and var in JavaScript?",
        "answer": "var is function-scoped and hoisted; let and const are block-scoped. Use const by default, and let only when reassigning variables."
      },
      {
        "question": "What is event delegation in DOM manipulation?",
        "answer": "Event delegation attaches a single event listener to a parent element to handle events on child elements efficiently using event bubbling."
      }
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-learn-typescript",
    "slug": "how-to-learn-typescript",
    "title": "How to Learn TypeScript with Request States",
    "summary": "Learn how to add strong static typing to JavaScript codebases using interfaces, generics, type aliases, and strict compiler configs.",
    "readTime": "1 min read",
    "category": "Skill Guides",
    "tags": [
      "TypeScript",
      "Skill Guide",
      "JavaScript"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Overview & Static Type Compilation",
        "body": "TypeScript is a strongly typed superset of JavaScript developed by Microsoft that compiles down to clean JavaScript code. It catches type mismatch errors at compile time."
      },
      {
        "heading": "Interfaces vs Type Aliases & Generics",
        "body": "TypeScript supports interface extension, custom type aliases, union types, and generic parameters.\n\n```typescript\n// Generic API Response Wrapper\nexport interface ApiResponse<T> {\n  data: T;\n  status: number;\n  message?: string;\n}\n\nexport type UserRole = \"admin\" | \"editor\" | \"viewer\";\n```"
      },
      {
        "heading": "Best Practices for Scalable Codebases",
        "body": "Enable strict mode in `tsconfig.json`, avoid using `any` (prefer `unknown`), and write descriptive return type signatures for all exported functions."
      },
      {
        "heading": "Workshop · Model request states",
        "body": "Represent a request as loading, success or failure using a discriminated union. Give only the success case a rows property."
      },
      {
        "heading": "Check your work",
        "body": "Try reading rows before checking the state. The compiler should flag that access. Add a branch for each state and explain why the warning disappears."
      }
    ],
    "relatedCareerSlugs": [
      "frontend-developer",
      "full-stack-developer"
    ],
    "relatedSkillSlugs": [
      "typescript"
    ],
    "relatedRoadmapSlugs": [
      "react-developer-roadmap"
    ],
    "faqs": [
      {
        "question": "When should I use TypeScript instead of plain JavaScript?",
        "answer": "Use TypeScript for all medium to large production applications, team codebases, and reusable libraries to ensure maintainability."
      }
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-learn-html-css",
    "slug": "how-to-learn-html-css",
    "title": "How to Learn HTML & CSS: Build a Responsive Timetable",
    "summary": "Master modern semantic HTML5 markup and responsive CSS3 layouts using Flexbox, CSS Grid, custom properties, and animations.",
    "readTime": "1 min read",
    "category": "Skill Guides",
    "tags": [
      "HTML",
      "CSS",
      "Web Layout"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Semantic HTML & Flexbox",
        "body": "Structure accessible web documents and build fluid responsive grid layouts."
      },
      {
        "heading": "Workshop · Build a readable timetable",
        "body": "Mark up a weekly timetable with a caption and row and column headers. Wrap the table in a scrollable region on narrow screens."
      },
      {
        "heading": "Check your work",
        "body": "At 320 pixels the table can scroll within its container while the rest of the page stays in place. Check that each value has an understandable header."
      }
    ],
    "relatedCareerSlugs": [
      "frontend-developer",
      "ux-ui-designer"
    ],
    "relatedSkillSlugs": [
      "html-css"
    ],
    "relatedRoadmapSlugs": [
      "frontend-developer-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-learn-react",
    "slug": "how-to-learn-react",
    "title": "How to Learn React: Component Architecture & State Hooks",
    "summary": "Discover component-driven UI design, JSX syntax, useState/useEffect hooks, custom hooks, and context state management.",
    "readTime": "1 min read",
    "category": "Skill Guides",
    "tags": [
      "React",
      "Skill Guide",
      "Frontend"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "The React Paradigm",
        "body": "Build reusable UI components driven by reactive state props."
      },
      {
        "heading": "Workshop · Keep a selected item stable",
        "body": "Render a sortable reading list with a checkbox per book. Use the book identifier as the component key and store selected IDs separately."
      },
      {
        "heading": "Check your work",
        "body": "Select a title and reverse the sort. The same title must remain selected. Repeat with duplicate book names to see why names make unreliable keys."
      }
    ],
    "relatedCareerSlugs": [
      "frontend-developer",
      "full-stack-developer"
    ],
    "relatedSkillSlugs": [
      "react"
    ],
    "relatedRoadmapSlugs": [
      "react-developer-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-learn-nextjs",
    "slug": "how-to-learn-nextjs",
    "title": "How to Learn Next.js: Server Components, App Router & SSR",
    "summary": "Learn hybrid rendering, static site generation (SSG), server-side rendering (SSR), and React Server Components in Next.js.",
    "readTime": "1 min read",
    "category": "Skill Guides",
    "tags": [
      "Next.js",
      "React",
      "Full Stack"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Next.js App Router Architecture",
        "body": "Build production-ready web applications with file-based routing and server-side optimization."
      },
      {
        "heading": "Workshop · Split a page by responsibility",
        "body": "Render a book description on the server and put the bookmark button in a small client component. Pass only the identifier needed for saving."
      },
      {
        "heading": "Check your work",
        "body": "View the HTML with JavaScript disabled. The description should still be readable. Explain which part needs access to browser storage."
      }
    ],
    "relatedCareerSlugs": [
      "frontend-developer",
      "full-stack-developer"
    ],
    "relatedSkillSlugs": [
      "nextjs"
    ],
    "relatedRoadmapSlugs": [
      "react-developer-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-learn-python",
    "slug": "how-to-learn-python",
    "title": "How to Learn Python: Group Study Sessions with Dictionaries",
    "summary": "Learn Python syntax, data structures, object-oriented programming, file handling, and popular libraries for data & web applications.",
    "readTime": "3 min read",
    "category": "Skill Guides",
    "tags": [
      "Python",
      "Skill Guide",
      "Data Science"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Overview & Pythonic Paradigms",
        "body": "Python is a high-level, interpreted, dynamically typed language known for clean syntax and immense ecosystem support in Data Science, AI, and Backend Web Development."
      },
      {
        "heading": "List Comprehensions & Generator Performance",
        "body": "Python list comprehensions provide concise syntax for transforming iterables.\n\n```python\n# Data Transformation with List Comprehension\nraw_prices = [10.5, 20.0, 15.75, 50.0]\ndiscounted_prices = [p * 0.9 for p in raw_prices if p > 15.0]\nprint(discounted_prices)  # [18.0, 14.175, 45.0]\n```"
      },
      {
        "heading": "Package Management & Virtual Environments",
        "body": "Always isolate project dependencies using `venv` or `poetry`. Never install packages into global system Python."
      },
      {
        "heading": "Workshop · Summarize study sessions",
        "body": "Write a function that totals study minutes by subject. Use two entries for one subject and a third for another."
      },
      {
        "heading": "Check your work",
        "body": "Compare the returned dictionary with hand calculations. An empty input should produce an empty dictionary and each new call should start from zero."
      },
      {
        "heading": "Define the unit before writing a loop",
        "body": "A student wants to know how much time went into each subject. Each row is a completed session with a subject and whole minutes. Decide what an empty list means and whether negative values are allowed. For this exercise we reject negative durations and accept a zero-minute session. A zero records an attempted session, while a missing subject means no session was recorded."
      },
      {
        "heading": "Python · Group the minutes",
        "body": "def totals(rows):\n    result = {}\n    for subject, minutes in rows:\n        if type(minutes) is not int or minutes < 0:\n            raise ValueError(\"Expected whole minutes\")\n        name = subject.strip().lower()\n        if not name:\n            raise ValueError(\"Missing subject\")\n        result[name] = result.get(name, 0) + minutes\n    return result\n\nsessions = [(\"SQL\", 20), (\"Python\", 15), (\" sql \", 10)]\nprint(totals(sessions))"
      },
      {
        "heading": "Trace the first three iterations",
        "body": "On the first row the dictionary has no SQL key, so get supplies a starting value of zero. On the second row Python receives a separate entry. The final row has extra spaces and different capitalization. Cleaning the label before lookup makes it match the existing SQL entry. The final dictionary has 30 minutes for sql and 15 for python."
      },
      {
        "heading": "Check your assumptions",
        "body": "Call totals with an empty list and expect an empty dictionary. Call it again with a single zero-minute session. The subject should appear with value zero. Try a duration stored as the string 15. It should raise an error. When reading a CSV, decide how you will convert text to integers and how you will tell the user which row failed."
      },
      {
        "heading": "A useful debugging experiment",
        "body": "Move the creation of the result dictionary inside the loop. Predict what will happen, then try the example. Each row discards earlier work. Now run the empty case. The function has no dictionary to return. This is a useful reminder that a test with several rows and a test with no rows can expose different symptoms of the same mistake."
      },
      {
        "heading": "Extend the report",
        "body": "Produce a second dictionary that counts sessions per subject. Divide each total by its session count to calculate average duration. SQL has two sessions averaging 15 minutes. Python has one session averaging 15 minutes. The averages match even though the total workload differs. Decide which result would help you plan your next study week."
      }
    ],
    "relatedCareerSlugs": [
      "data-analyst",
      "data-scientist",
      "backend-developer"
    ],
    "relatedSkillSlugs": [
      "python"
    ],
    "relatedRoadmapSlugs": [
      "python-developer-roadmap"
    ],
    "faqs": [
      {
        "question": "Is Python suitable for web development?",
        "answer": "Yes. Frameworks like FastAPI, Django, and Flask power high-scale web APIs and microservices."
      }
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-learn-sql",
    "slug": "how-to-learn-sql",
    "title": "How to Learn SQL: Relational Databases & Querying",
    "summary": "Master SQL SELECT queries, multi-table JOINs, GROUP BY aggregation, window functions, and database schema design.",
    "readTime": "3 min read",
    "category": "Skill Guides",
    "tags": [
      "SQL",
      "Database",
      "Data Analysis"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Overview & Relational Database Architecture",
        "body": "Structured Query Language (SQL) is the standard interface for querying relational database management systems (RDBMS) like PostgreSQL, MySQL, and SQLite."
      },
      {
        "heading": "Complex Joins, Aggregations & Window Functions",
        "body": "```sql\n-- Common Table Expression (CTE) & Window Function Example\nWITH RankedSalaries AS (\n  SELECT \n    department_id,\n    employee_name,\n    salary,\n    DENSE_RANK() OVER (PARTITION BY department_id ORDER BY salary DESC) as rank_num\n  FROM employees\n)\nSELECT * FROM RankedSalaries WHERE rank_num <= 3;\n```"
      },
      {
        "heading": "Query Optimization & Indexing",
        "body": "Use EXPLAIN ANALYZE to inspect query execution plans and add B-tree indexes to foreign key columns and filtered WHERE clause columns."
      },
      {
        "heading": "Workshop · Keep students with no loans",
        "body": "Create three students and three loans. Assign two loans to one student and one to another. List every student with a count."
      },
      {
        "heading": "Check your work",
        "body": "Expect counts of two, one and zero. Compare counting a loan ID with counting every result row and explain the difference."
      },
      {
        "heading": "Prepare a reproducible dataset",
        "body": "Use SQLite in a new, empty practice database. The question is how many loans each student has ever made, including students who have never borrowed. The result must contain exactly one row per student. This is the first decision to make before writing a join. A row per loan would answer a different question."
      },
      {
        "heading": "SQL · Set up three students",
        "body": "CREATE TABLE students(id INTEGER PRIMARY KEY, name TEXT);\nCREATE TABLE loans(id INTEGER PRIMARY KEY, student_id INTEGER);\nINSERT INTO students VALUES (1,'Ali'),(2,'Sara'),(3,'Noor');\nINSERT INTO loans VALUES (10,1),(11,1),(12,2);"
      },
      {
        "heading": "Predict the intermediate rows",
        "body": "Before grouping, imagine writing one line per student and loan pair. Ali matches loans 10 and 11. Sara matches loan 12. Noor has no corresponding loan. A left join keeps Noor and fills the missing loan columns with NULL. That produces four intermediate rows even though the original tables contain only three each."
      },
      {
        "heading": "SQL · Count actual loans",
        "body": "SELECT s.id, s.name, COUNT(l.id) AS loan_count\nFROM students AS s\nLEFT JOIN loans AS l ON l.student_id = s.id\nGROUP BY s.id, s.name\nORDER BY s.id;"
      },
      {
        "heading": "Why zero is the important result",
        "body": "The query should give Ali 2, Sara 1 and Noor 0. COUNT(l.id) ignores the missing loan identifier. Replace it with COUNT(*) and Noor gets 1 because the intermediate row still exists. Replace LEFT JOIN with INNER JOIN and Noor disappears. Compare both changes separately so you can attribute each difference to one decision."
      },
      {
        "heading": "Test a change in requirements",
        "body": "Suppose the librarian now wants only loans numbered 11 and above while keeping all students visible. Add AND l.id >= 11 to the join condition. The expected counts are 1, 1 and 0. Next move the same condition to a WHERE clause. Noor disappears because the filter rejects the row with a missing loan. Moving a condition can change who appears in a report."
      },
      {
        "heading": "Check that your totals reconcile",
        "body": "Insert a fourth student who shares Ali’s name but has a different ID. The original student should still have two loans and the new one should have zero. Grouping only by name would mix their activity. As a final check, sum the counts for the unfiltered report. They should equal the number of loans that reference a known student."
      }
    ],
    "relatedCareerSlugs": [
      "data-analyst",
      "backend-developer",
      "data-engineer"
    ],
    "relatedSkillSlugs": [
      "sql"
    ],
    "relatedRoadmapSlugs": [
      "data-analyst-roadmap"
    ],
    "faqs": [
      {
        "question": "What is the difference between INNER JOIN and LEFT JOIN?",
        "answer": "INNER JOIN returns only rows with matching keys in both tables; LEFT JOIN returns all rows from the left table and matching rows from the right table."
      }
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-learn-nodejs",
    "slug": "how-to-learn-nodejs",
    "title": "How to Learn Node.js: Asynchronous Event-Driven Backend",
    "summary": "Learn how to build high-performance server APIs using Node.js event loops, npm package management, Express routing, and filesystem streams.",
    "readTime": "1 min read",
    "category": "Skill Guides",
    "tags": [
      "Node.js",
      "Backend",
      "JavaScript"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Node.js Runtime Concepts",
        "body": "Execute JavaScript outside the browser with non-blocking I/O operations."
      },
      {
        "heading": "Workshop · Read a local file safely",
        "body": "Write a command-line script that reads a small JSON timetable and prints the next lecture. Handle an absent file and invalid JSON separately."
      },
      {
        "heading": "Check your work",
        "body": "Give the script an empty list, a missing file and a broken document. Make each result understandable without showing a stack trace."
      }
    ],
    "relatedCareerSlugs": [
      "backend-developer",
      "full-stack-developer"
    ],
    "relatedSkillSlugs": [
      "nodejs"
    ],
    "relatedRoadmapSlugs": [
      "nodejs-developer-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-learn-express",
    "slug": "how-to-learn-express",
    "title": "How to Learn Express.js: RESTful Web APIs in Node",
    "summary": "Master Express middleware pipelines, RESTful endpoint routing, error handling middleware, and JWT authentication.",
    "readTime": "1 min read",
    "category": "Skill Guides",
    "tags": [
      "Express",
      "Node.js",
      "API"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Express Middleware Pattern",
        "body": "Construct clean modular REST APIs in Node.js using Express routing middleware."
      },
      {
        "heading": "Workshop · Define a small endpoint",
        "body": "Create a local route for retrieving one book by ID. Separate input validation, lookup and response formatting."
      },
      {
        "heading": "Check your work",
        "body": "Check a valid ID, a malformed ID and an unknown ID. Explain why the last two deserve different responses."
      }
    ],
    "relatedCareerSlugs": [
      "backend-developer",
      "full-stack-developer"
    ],
    "relatedSkillSlugs": [
      "express"
    ],
    "relatedRoadmapSlugs": [
      "nodejs-developer-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-learn-git",
    "slug": "how-to-learn-git",
    "title": "How to Learn Git & GitHub: Version Control Blueprint",
    "summary": "Master version control operations, branching strategies, commit history, merge conflict resolution, and GitHub pull request reviews.",
    "readTime": "1 min read",
    "category": "Skill Guides",
    "tags": [
      "Git",
      "GitHub",
      "Version Control"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Distributed Version Control",
        "body": "Track code modifications, collaborate via branches, and open pull requests."
      },
      {
        "heading": "Workshop · Practice a clean merge",
        "body": "In a disposable local repository, put a README change and a test change on separate branches. Merge both and inspect the history."
      },
      {
        "heading": "Check your work",
        "body": "Use the log to identify which commit introduced the test. Explain how a teammate could review the documentation change independently."
      }
    ],
    "relatedCareerSlugs": [
      "software-developer",
      "frontend-developer",
      "backend-developer"
    ],
    "relatedSkillSlugs": [
      "git"
    ],
    "relatedRoadmapSlugs": [
      "software-developer-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-learn-docker",
    "slug": "how-to-learn-docker",
    "title": "How to Learn Docker: Containerization Fundamentals",
    "summary": "Learn Docker container isolation, writing custom Dockerfiles, multi-container Docker Compose configs, and container registries.",
    "readTime": "1 min read",
    "category": "Skill Guides",
    "tags": [
      "Docker",
      "Containers",
      "DevOps"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Overview & Containerization Fundamentals",
        "body": "Docker packages application code, runtime dependencies, and configuration into lightweight, portable container images that run identically in any environment."
      },
      {
        "heading": "Writing Efficient Multi-Stage Dockerfiles",
        "body": "```dockerfile\n# Production Multi-Stage Node.js Dockerfile\nFROM node:18-alpine AS builder\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nRUN npm run build\n\nFROM node:18-alpine AS runner\nWORKDIR /app\nCOPY --from=builder /app/node_modules ./node_modules\nCOPY --from=builder /app/dist ./dist\nEXPOSE 3000\nCMD [\"node\", \"dist/main.js\"]\n```"
      },
      {
        "heading": "Workshop · Package a tiny app",
        "body": "Build an image for a local page that displays a greeting from an environment variable. Run it twice with different greetings."
      },
      {
        "heading": "Check your work",
        "body": "Both runs should use the same image. Show which setting changes at runtime and why you did not bake it into the build."
      }
    ],
    "relatedCareerSlugs": [
      "devops-engineer",
      "backend-developer",
      "cloud-engineer"
    ],
    "relatedSkillSlugs": [
      "docker"
    ],
    "relatedRoadmapSlugs": [
      "devops-roadmap"
    ],
    "faqs": [
      {
        "question": "How is a Docker container different from a Virtual Machine?",
        "answer": "Docker containers share the host OS kernel and require fewer system resources, whereas Virtual Machines virtualize full hardware and run separate guest operating systems."
      }
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-learn-kubernetes",
    "slug": "how-to-learn-kubernetes",
    "title": "How to Learn Kubernetes: Container Orchestration at Scale",
    "summary": "Discover Kubernetes Pods, Deployments, Services, Ingress controllers, ConfigMaps, and cluster auto-scaling.",
    "readTime": "1 min read",
    "category": "Skill Guides",
    "tags": [
      "Kubernetes",
      "DevOps",
      "Orchestration"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Kubernetes Architecture",
        "body": "Orchestrate production container workloads with self-healing and load balancing."
      },
      {
        "heading": "Workshop · Trace a local rollout",
        "body": "Draw a Deployment, its pods and a Service. Use a local practice cluster or a paper simulation to replace one replica."
      },
      {
        "heading": "Check your work",
        "body": "Explain how a readiness check stops a starting replica from receiving traffic. Label the selector that connects a Service to the right pods."
      }
    ],
    "relatedCareerSlugs": [
      "devops-engineer",
      "cloud-engineer"
    ],
    "relatedSkillSlugs": [
      "kubernetes"
    ],
    "relatedRoadmapSlugs": [
      "devops-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-learn-aws",
    "slug": "how-to-learn-aws",
    "title": "How to Learn AWS: Amazon Web Services Cloud Guide",
    "summary": "A practical roadmap to core AWS services including EC2, S3, IAM, Lambda, DynamoDB, RDS, and CloudFront CDN.",
    "readTime": "1 min read",
    "category": "Skill Guides",
    "tags": [
      "AWS",
      "Cloud",
      "Infrastructure"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "AWS Ecosystem Overview",
        "body": "Deploy scalable applications using market-leading cloud computing infrastructure."
      },
      {
        "heading": "Workshop · Estimate resource usage",
        "body": "On paper, plan a static gallery with 100 images of 2 MB each. Estimate storage and the transfer for 50 complete gallery views."
      },
      {
        "heading": "Check your work",
        "body": "The originals occupy 200 MB and full views transfer about 10,000 MB before caching. Calculate how smaller previews would change the estimate."
      }
    ],
    "relatedCareerSlugs": [
      "cloud-engineer",
      "devops-engineer",
      "solutions-architect"
    ],
    "relatedSkillSlugs": [
      "aws"
    ],
    "relatedRoadmapSlugs": [
      "aws-cloud-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-learn-data-analysis",
    "slug": "how-to-learn-data-analysis",
    "title": "How to Learn Data Analysis: Methods & Visualizations",
    "summary": "Learn data auditing, cleaning missing values, statistical summary metrics, and building interactive business dashboards.",
    "readTime": "1 min read",
    "category": "Skill Guides",
    "tags": [
      "Data Analysis",
      "Analytics",
      "BI"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Exploratory Data Analysis (EDA)",
        "body": "Uncover meaningful underlying patterns, correlations, and business metrics from raw transactional datasets."
      },
      {
        "heading": "Workshop · Question the denominator",
        "body": "Two courses have 8 and 12 withdrawals, with 40 and 120 enrolled. Calculate a rate for each."
      },
      {
        "heading": "Check your work",
        "body": "The smaller course loses 20% and the larger 10%. Label both denominators on your chart so readers can see why raw counts mislead."
      }
    ],
    "relatedCareerSlugs": [
      "data-analyst",
      "business-analyst"
    ],
    "relatedSkillSlugs": [
      "data-analysis"
    ],
    "relatedRoadmapSlugs": [
      "data-analyst-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-learn-pandas",
    "slug": "how-to-learn-pandas",
    "title": "How to Learn Python Pandas: Dataframes & Cleaning",
    "summary": "Master Pandas DataFrames, Series indexing, data filtering, grouping aggregations, merging datasets, and time-series manipulation.",
    "readTime": "1 min read",
    "category": "Skill Guides",
    "tags": [
      "Pandas",
      "Python",
      "Data Science"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Pandas Dataframe Manipulation",
        "body": "Filter rows, compute aggregate metrics, and clean messy real-world CSV/SQL datasets."
      },
      {
        "heading": "Workshop · Check a merge",
        "body": "Create a student table and a marks table with one repeated student ID and one missing match. Use a left merge with an indicator column."
      },
      {
        "heading": "Check your work",
        "body": "Count rows before and after joining. Inspect the repeated ID before deciding whether two marks represent different assessments or a data error."
      }
    ],
    "relatedCareerSlugs": [
      "data-analyst",
      "data-scientist"
    ],
    "relatedSkillSlugs": [
      "pandas"
    ],
    "relatedRoadmapSlugs": [
      "data-analyst-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-learn-machine-learning",
    "slug": "how-to-learn-machine-learning",
    "title": "How to Learn Machine Learning: Algorithms & Scikit-Learn",
    "summary": "Learn supervised and unsupervised ML algorithms including regression, decision trees, random forests, clustering, and model validation.",
    "readTime": "1 min read",
    "category": "Skill Guides",
    "tags": [
      "Machine Learning",
      "Python",
      "AI"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "ML Pipeline Workflow",
        "body": "Train predictive models, prevent overfitting, and evaluate cross-validation accuracy metrics."
      },
      {
        "heading": "Workshop · Build a baseline",
        "body": "Predict next week’s study minutes using the previous week as a starting estimate. Keep the final two weeks out of training."
      },
      {
        "heading": "Check your work",
        "body": "Calculate mean absolute error for the baseline and a second model on the same dates. Explain why using future totals would invalidate the comparison."
      }
    ],
    "relatedCareerSlugs": [
      "machine-learning-engineer",
      "data-scientist",
      "ai-engineer"
    ],
    "relatedSkillSlugs": [
      "machine-learning"
    ],
    "relatedRoadmapSlugs": [
      "machine-learning-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-learn-cybersecurity",
    "slug": "how-to-learn-cybersecurity",
    "title": "How to Learn Cybersecurity: Fundamentals & Security Mindset",
    "summary": "Discover network security, cryptography basics, threat vectors, identity management, and defensive security frameworks.",
    "readTime": "1 min read",
    "category": "Skill Guides",
    "tags": [
      "Cybersecurity",
      "Security",
      "Networking"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Defensive Security Mindset",
        "body": "Understand common attack vectors and implement multi-layered security controls."
      },
      {
        "heading": "Workshop · Classify information",
        "body": "List the fields on a fictional enrollment form. Mark which ones belong on a public timetable and which require restricted access."
      },
      {
        "heading": "Check your work",
        "body": "Create an example public view using only room, course and time. Explain why a private student identifier is unnecessary there."
      }
    ],
    "relatedCareerSlugs": [
      "cybersecurity-analyst",
      "security-engineer"
    ],
    "relatedSkillSlugs": [
      "cybersecurity-fundamentals"
    ],
    "relatedRoadmapSlugs": [
      "cybersecurity-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-learn-ux-ui-design",
    "slug": "how-to-learn-ux-ui-design",
    "title": "How to Learn UX/UI Design: User-Centric Interface Creation",
    "summary": "Learn layout hierarchy, color theory, typography scale, interaction design, wireframing, and user research methodologies.",
    "readTime": "1 min read",
    "category": "Skill Guides",
    "tags": [
      "UX/UI",
      "Design",
      "Figma"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "User-Centric Design Principles",
        "body": "Craft accessible, aesthetically pleasing visual layouts centered around user workflows."
      },
      {
        "heading": "Workshop · Review an error message",
        "body": "Design a signup form that tells readers exactly which field needs attention and how to fix it. Preserve valid entries after submission."
      },
      {
        "heading": "Check your work",
        "body": "Try submitting without an email using a keyboard. The error must be readable without relying on color and easy to reach."
      }
    ],
    "relatedCareerSlugs": [
      "ux-ui-designer",
      "product-designer"
    ],
    "relatedSkillSlugs": [
      "ux-ui-design"
    ],
    "relatedRoadmapSlugs": [
      "ux-ui-design-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-learn-figma",
    "slug": "how-to-learn-figma",
    "title": "How to Learn Figma: UI Wireframing & Design Systems",
    "summary": "Master Figma auto-layout, component variants, interactive prototyping, design tokens, and developer handoff plugins.",
    "readTime": "1 min read",
    "category": "Skill Guides",
    "tags": [
      "Figma",
      "UI Design",
      "Prototyping"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Figma Auto-Layout & Design Systems",
        "body": "Build responsive design components that behave like real flexbox code."
      },
      {
        "heading": "Workshop · Make a resilient component",
        "body": "Build a button in Figma with auto layout, two sizes and disabled and active variants. Replace the short label with a longer translation."
      },
      {
        "heading": "Check your work",
        "body": "Check the padding at both sizes. Editing the main component should update linked instances while preserving their custom labels."
      }
    ],
    "relatedCareerSlugs": [
      "ux-ui-designer",
      "product-designer"
    ],
    "relatedSkillSlugs": [
      "figma"
    ],
    "relatedRoadmapSlugs": [
      "ux-ui-design-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-learn-responsive-design",
    "slug": "how-to-learn-responsive-design",
    "title": "How to Learn Responsive Web Design: Media Queries & Fluid Grids",
    "summary": "Learn mobile-first CSS strategies, fluid media queries, flexible layouts, and cross-browser screen compatibility.",
    "readTime": "1 min read",
    "category": "Skill Guides",
    "tags": [
      "Responsive Design",
      "CSS",
      "Web Development"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Mobile-First Layout Strategy",
        "body": "Ensure websites render smoothly across smartphones, tablets, and desktop displays."
      },
      {
        "heading": "Workshop · Stress a responsive grid",
        "body": "Create three project cards with different title lengths. Use a flexible grid that changes columns as space becomes available."
      },
      {
        "heading": "Check your work",
        "body": "Test at 320, 768 and 1280 pixels. Check the longest title, keyboard focus and the page width at double text size."
      }
    ],
    "relatedCareerSlugs": [
      "frontend-developer",
      "ux-ui-designer"
    ],
    "relatedSkillSlugs": [
      "responsive-design"
    ],
    "relatedRoadmapSlugs": [
      "frontend-developer-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-learn-java",
    "slug": "how-to-learn-java",
    "title": "How to Learn Java: Enterprise Object-Oriented Programming",
    "summary": "Master Java OOP principles, JVM memory management, multithreading, Collections API, and Spring Boot framework fundamentals.",
    "readTime": "1 min read",
    "category": "Skill Guides",
    "tags": [
      "Java",
      "OOP",
      "Enterprise"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Java Object-Oriented Architecture",
        "body": "Build strongly typed backend enterprise software running on the Java Virtual Machine."
      },
      {
        "heading": "Workshop · Protect a class invariant",
        "body": "Create a Java Course class with a seat limit and an enroll method. Keep the enrolled count private."
      },
      {
        "heading": "Check your work",
        "body": "Enroll up to capacity, then try again. Test that the final call reports failure and leaves the count unchanged."
      }
    ],
    "relatedCareerSlugs": [
      "software-developer",
      "backend-developer"
    ],
    "relatedSkillSlugs": [
      "java"
    ],
    "relatedRoadmapSlugs": [
      "software-developer-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-learn-cpp",
    "slug": "how-to-learn-cpp",
    "title": "How to Learn C++: High-Performance Systems & Pointers",
    "summary": "Learn C++ memory allocation, pointers, references, Standard Template Library (STL), and low-level systems programming.",
    "readTime": "1 min read",
    "category": "Skill Guides",
    "tags": [
      "C++",
      "Systems",
      "Performance"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Manual Memory & Pointers",
        "body": "Control hardware memory directly for ultra-low latency game engines and system software."
      },
      {
        "heading": "Workshop · Trace object lifetime",
        "body": "Write a C++ class that prints a message on construction and destruction. Place two named instances in nested scopes."
      },
      {
        "heading": "Check your work",
        "body": "Predict the order before running. The inner object should be destroyed when its block ends while the outer object remains usable."
      }
    ],
    "relatedCareerSlugs": [
      "software-developer",
      "systems-analyst"
    ],
    "relatedSkillSlugs": [
      "cpp"
    ],
    "relatedRoadmapSlugs": [
      "software-developer-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-learn-csharp",
    "slug": "how-to-learn-csharp",
    "title": "How to Learn C# & .NET: Microsoft Ecosystem Development",
    "summary": "Master C# syntax, object-oriented design, LINQ queries, ASP.NET Core Web APIs, and Unity game development.",
    "readTime": "1 min read",
    "category": "Skill Guides",
    "tags": [
      "C#",
      ".NET",
      "Microsoft"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": ".NET Core Platform",
        "body": "Develop cross-platform enterprise web applications and desktop tools using C#."
      },
      {
        "heading": "Workshop · Handle optional values",
        "body": "Read a list of optional marks in C#. Preserve the difference between a missing mark and a recorded zero."
      },
      {
        "heading": "Check your work",
        "body": "Calculate the mean of zero, ten and one missing result. Excluding only the missing result gives five. Explain why filtering zeros changes it."
      }
    ],
    "relatedCareerSlugs": [
      "software-developer",
      "backend-developer"
    ],
    "relatedSkillSlugs": [
      "csharp"
    ],
    "relatedRoadmapSlugs": [
      "software-developer-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-learn-go",
    "slug": "how-to-learn-go",
    "title": "How to Learn Go (Golang): Concurrency & Microservices",
    "summary": "Discover Go simple syntax, goroutines, channels, interfaces, and building lightweight concurrent cloud microservices.",
    "readTime": "1 min read",
    "category": "Skill Guides",
    "tags": [
      "Go",
      "Golang",
      "Cloud"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Go Concurrency Model",
        "body": "Write clean concurrent code powered by lightweight native goroutines."
      },
      {
        "heading": "Workshop · Return useful errors",
        "body": "Write a Go function that parses a seat count from a string and returns an error for invalid input."
      },
      {
        "heading": "Check your work",
        "body": "Use table-driven tests for an empty string, a word, zero and three. Callers must distinguish a rejected value from a successful result."
      }
    ],
    "relatedCareerSlugs": [
      "backend-developer",
      "devops-engineer",
      "cloud-engineer"
    ],
    "relatedSkillSlugs": [
      "go"
    ],
    "relatedRoadmapSlugs": [
      "backend-developer-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-learn-php",
    "slug": "how-to-learn-php",
    "title": "How to Learn PHP: Modern Web Development & Laravel",
    "summary": "Learn modern PHP 8 features, object-oriented concepts, PDO database interactions, and Laravel web framework fundamentals.",
    "readTime": "1 min read",
    "category": "Skill Guides",
    "tags": [
      "PHP",
      "Laravel",
      "Backend"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Modern PHP 8 Ecosystem",
        "body": "Build full-featured dynamic web portals and REST APIs using PHP and Laravel."
      },
      {
        "heading": "Workshop · Display a submitted title",
        "body": "Build a local PHP form with a title field. Validate its length, then escape the value for display in an HTML text node."
      },
      {
        "heading": "Check your work",
        "body": "Test a title containing an ampersand and quotation marks. The page should display those characters correctly and preserve the submitted text."
      }
    ],
    "relatedCareerSlugs": [
      "backend-developer",
      "full-stack-developer"
    ],
    "relatedSkillSlugs": [
      "php"
    ],
    "relatedRoadmapSlugs": [
      "backend-developer-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-learn-excel",
    "slug": "how-to-learn-excel",
    "title": "How to Learn Microsoft Excel: Formulas, Pivot Tables & Analytics",
    "summary": "Master VLOOKUP/XLOOKUP, Pivot Tables, nested IF logic, data validation, and financial chart visualization.",
    "readTime": "1 min read",
    "category": "Skill Guides",
    "tags": [
      "Excel",
      "Data Analysis",
      "Business"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Excel Data Wrangling",
        "body": "Analyze tabular business records quickly using advanced formulas and pivot summaries."
      },
      {
        "heading": "Workshop · Reconcile totals",
        "body": "Use a pivot table to summarize expenses by category. Keep the original rows and add a separate grand total using SUM."
      },
      {
        "heading": "Check your work",
        "body": "Append a new expense and refresh. If the totals disagree, inspect the source range and any active filters before changing the formula."
      }
    ],
    "relatedCareerSlugs": [
      "data-analyst",
      "business-analyst",
      "project-manager"
    ],
    "relatedSkillSlugs": [
      "excel"
    ],
    "relatedRoadmapSlugs": [
      "data-analyst-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-learn-statistics",
    "slug": "how-to-learn-statistics",
    "title": "How to Learn Statistics for Tech & Data Science",
    "summary": "Learn descriptive statistics, probability distributions, hypothesis testing, p-values, regression analysis, and A/B testing.",
    "readTime": "1 min read",
    "category": "Skill Guides",
    "tags": [
      "Statistics",
      "Math",
      "Data Science"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Statistical Thinking",
        "body": "Formulate hypotheses and draw valid mathematical inferences from empirical sample data."
      },
      {
        "heading": "Workshop · Compare mean and median",
        "body": "Compute both measures for travel times of 10, 11, 12, 13 and 54 minutes. Draw a dot plot."
      },
      {
        "heading": "Check your work",
        "body": "The mean is 20 and the median 12. Explain which value you would use for a typical trip and why the longest trip still matters."
      }
    ],
    "relatedCareerSlugs": [
      "data-scientist",
      "data-analyst",
      "machine-learning-engineer"
    ],
    "relatedSkillSlugs": [
      "statistics"
    ],
    "relatedRoadmapSlugs": [
      "data-scientist-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-learn-cloud-computing",
    "slug": "how-to-learn-cloud-computing",
    "title": "How to Learn Cloud Computing: Architecture & Services",
    "summary": "Master IaaS, PaaS, SaaS concepts, cloud security boundaries, serverless compute, and multi-cloud strategies.",
    "readTime": "1 min read",
    "category": "Skill Guides",
    "tags": [
      "Cloud",
      "Infrastructure",
      "AWS"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Cloud Fundamentals",
        "body": "Understand virtualized cloud hosting environments and cloud-native application patterns."
      },
      {
        "heading": "Workshop · Draw the failure path",
        "body": "Sketch a website using cached pages, an application server and storage. Choose which content can remain visible during an outage."
      },
      {
        "heading": "Check your work",
        "body": "Trace one cached request and one new upload. State what each user sees if storage is temporarily unavailable."
      }
    ],
    "relatedCareerSlugs": [
      "cloud-engineer",
      "devops-engineer",
      "solutions-architect"
    ],
    "relatedSkillSlugs": [
      "cloud-computing"
    ],
    "relatedRoadmapSlugs": [
      "cloud-engineer-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-learn-seo",
    "slug": "how-to-learn-seo",
    "title": "How to Learn SEO: Technical Audits, Content & Strategy",
    "summary": "Learn how search engines crawl and index pages, perform keyword intent research, optimize site speed, and build domain authority.",
    "readTime": "1 min read",
    "category": "Skill Guides",
    "tags": [
      "SEO",
      "Marketing",
      "Growth"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Organic Search Mechanics",
        "body": "Drive long-term sustainable web traffic through technical optimization and content quality."
      },
      {
        "heading": "Workshop · Audit a page title",
        "body": "Write two titles for a lesson about SQL joins. Include the actual task and a realistic outcome. Compare them with the opening paragraph."
      },
      {
        "heading": "Check your work",
        "body": "Ask a reader what they expect to learn from each title. Remove any promise the lesson does not deliver."
      }
    ],
    "relatedCareerSlugs": [
      "seo-specialist",
      "digital-marketer"
    ],
    "relatedSkillSlugs": [
      "seo"
    ],
    "relatedRoadmapSlugs": [
      "seo-specialist-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-learn-project-management",
    "slug": "how-to-learn-project-management",
    "title": "How to Learn Project Management: Frameworks & Execution",
    "summary": "Discover sprint ceremonies, Gantt chart scheduling, scope control, risk mitigation, and team leadership skills.",
    "readTime": "1 min read",
    "category": "Skill Guides",
    "tags": [
      "Project Management",
      "Leadership",
      "Agile"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Project Management Essentials",
        "body": "Guide cross-functional software initiatives from kickoff to final product release."
      },
      {
        "heading": "Workshop · Find the dependency",
        "body": "Schedule a prototype, user test and revision. Estimate each duration and identify which work can overlap."
      },
      {
        "heading": "Check your work",
        "body": "Delay the prototype by one day. Recalculate the earliest possible test date and explain which deadline must move."
      }
    ],
    "relatedCareerSlugs": [
      "project-manager",
      "product-manager"
    ],
    "relatedSkillSlugs": [
      "project-management"
    ],
    "relatedRoadmapSlugs": [
      "project-manager-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-learn-communication",
    "slug": "how-to-learn-communication",
    "title": "How to Practice Technical Communication & Collaboration",
    "summary": "Learn how to present complex architecture to non-technical stakeholders, write clear technical specs, and give constructive pull request feedback.",
    "readTime": "1 min read",
    "category": "Skill Guides",
    "tags": [
      "Soft Skills",
      "Communication",
      "Collaboration"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Effective Technical Communication",
        "body": "Bridge communication gaps between engineering teams, management, and clients."
      },
      {
        "heading": "Workshop · Write a decision note",
        "body": "Describe a delayed release for a developer and for a student waiting for a feature. Keep the factual status identical."
      },
      {
        "heading": "Check your work",
        "body": "The developer should know what to investigate and the student should know when to expect an update. Remove unnecessary jargon from both."
      }
    ],
    "relatedCareerSlugs": [
      "software-developer",
      "product-manager",
      "technical-writer"
    ],
    "relatedSkillSlugs": [
      "communication"
    ],
    "relatedRoadmapSlugs": [
      "software-developer-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-learn-system-architecture",
    "slug": "how-to-learn-system-architecture",
    "title": "How to Learn System Architecture & System Design",
    "summary": "Master distributed system components including load balancers, database sharding, caching layers, message queues, and microservices.",
    "readTime": "1 min read",
    "category": "Skill Guides",
    "tags": [
      "System Architecture",
      "System Design",
      "Backend"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Scalable Distributed Systems",
        "body": "Design high-throughput, fault-tolerant software systems capable of handling millions of requests."
      },
      {
        "heading": "Workshop · Trace one request",
        "body": "Sketch a course search from browser to service to database. Mark where filtering, validation and sorting occur."
      },
      {
        "heading": "Check your work",
        "body": "Explain how the response differs when no courses match and when the database is unreachable. A user should be able to distinguish the two."
      }
    ],
    "relatedCareerSlugs": [
      "solutions-architect",
      "backend-developer"
    ],
    "relatedSkillSlugs": [
      "system-architecture"
    ],
    "relatedRoadmapSlugs": [
      "backend-developer-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "g-learn-markdown",
    "slug": "how-to-learn-markdown",
    "title": "How to Learn Markdown: Documentation Formatting Guide",
    "summary": "Learn syntax for Markdown headers, code blocks, bullet lists, tables, callout notes, and GitHub Flavored Markdown extensions.",
    "readTime": "1 min read",
    "category": "Skill Guides",
    "tags": [
      "Markdown",
      "Documentation",
      "Git"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Markdown Syntax Quick Reference",
        "body": "Write clean structured documentation effortlessly using plain text Markdown syntax."
      },
      {
        "heading": "Workshop · Write a reproducible README",
        "body": "Use Markdown headings, a numbered setup list and a fenced example showing expected output. Include a relative link to a sample file."
      },
      {
        "heading": "Check your work",
        "body": "Preview the document and follow the steps in a fresh folder. Check that the code can be copied without line numbers."
      }
    ],
    "relatedCareerSlugs": [
      "technical-writer",
      "software-developer"
    ],
    "relatedSkillSlugs": [
      "markdown"
    ],
    "relatedRoadmapSlugs": [
      "technical-writer-roadmap"
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "art-how-to-build-a-career-learning-plan",
    "slug": "how-to-build-a-career-learning-plan",
    "title": "How to Build a Custom Career Learning Plan",
    "summary": "Learn how to create realistic weekly milestones, track project deliverables, and measure skill mastery over 6 to 12 months.",
    "readTime": "1 min read",
    "category": "Career Planning",
    "tags": [
      "Learning Plan",
      "Goal Setting",
      "Study Schedule"
    ],
    "publishedAt": "2026-06-15",
    "sections": [
      {
        "heading": "Structuring Weekly Learning Blocks",
        "body": "Divide your study time into 40% reading/theory, 50% active project building, and 10% review."
      },
      {
        "heading": "Workshop · Plan backwards from a demonstration",
        "body": "Choose something you can show on Friday, such as a searchable list. Break the demonstration into the smallest skills needed to build it."
      },
      {
        "heading": "Check your work",
        "body": "Remove tasks that do not change the demonstration. Reserve the last session for testing with another person."
      }
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "art-how-to-learn-programming",
    "slug": "how-to-learn-programming",
    "title": "How to Learn Programming: Mindset & Learning Strategies",
    "summary": "Master foundational mental models, active learning techniques, and problem decomposition strategies when learning to code.",
    "readTime": "1 min read",
    "category": "Learning Strategies",
    "tags": [
      "Learning Strategy",
      "Programming",
      "Mental Models"
    ],
    "publishedAt": "2026-06-15",
    "sections": [
      {
        "heading": "Decomposing Complex Problems",
        "body": "Break large software features down into smallest testable logic steps before writing actual code lines."
      },
      {
        "heading": "Workshop · Turn a rule into steps",
        "body": "Describe how a library calculates overdue days. Write examples for an early return, a return on time and a late return before coding."
      },
      {
        "heading": "Check your work",
        "body": "Trace each example on paper. A negative result should become zero rather than a credit."
      }
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "art-how-to-practice-coding",
    "slug": "how-to-practice-coding",
    "title": "How to Practice Coding Effectively: Deliberate Practice",
    "summary": "Apply deliberate practice frameworks, spaced repetition, and active problem solving to build muscle memory in programming.",
    "readTime": "1 min read",
    "category": "Learning Strategies",
    "tags": [
      "Coding Practice",
      "Deliberate Practice"
    ],
    "publishedAt": "2026-06-15",
    "sections": [
      {
        "heading": "Active Recall vs Passive Reading",
        "body": "Build small applications without looking at solution code to solidify long-term recall."
      },
      {
        "heading": "Workshop · Practice with one variation",
        "body": "Solve a small exercise to count repeated words. Close the solution and repeat it with punctuation and mixed case."
      },
      {
        "heading": "Check your work",
        "body": "Write down which assumption changed and whether your original examples still pass. Keep the smallest failing sentence."
      }
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "art-how-to-learn-from-documentation",
    "slug": "how-to-learn-from-documentation",
    "title": "How to Learn from Official Documentation & Code Specs",
    "summary": "Transition away from video tutorials by learning how to navigate official framework docs, API references, and RFC specifications.",
    "readTime": "1 min read",
    "category": "Learning Strategies",
    "tags": [
      "Documentation",
      "Self Learning"
    ],
    "publishedAt": "2026-06-15",
    "sections": [
      {
        "heading": "Reading Official Docs Efficiently",
        "body": "Scan getting started guides first, examine code examples, and look up API parameter signatures."
      },
      {
        "heading": "Workshop · Read one function deeply",
        "body": "Choose a standard library function. Locate its inputs, return value, example and documented error conditions."
      },
      {
        "heading": "Check your work",
        "body": "Predict what happens on empty input. Run the example and explain any difference using a specific sentence in the documentation."
      }
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "art-how-to-learn-a-new-technology",
    "slug": "how-to-learn-a-new-technology",
    "title": "How to Rapidly Learn Any New Framework or Technology",
    "summary": "A repeatable 4-stage framework for evaluating and mastering new libraries, frameworks, and programming languages in days.",
    "readTime": "1 min read",
    "category": "Learning Strategies",
    "tags": [
      "New Tech",
      "Fast Learning"
    ],
    "publishedAt": "2026-06-15",
    "sections": [
      {
        "heading": "The 4-Stage Tech Adoption Framework",
        "body": "Understand core philosophy, build a basic CRUD app, test edge cases, and inspect production source code."
      },
      {
        "heading": "Workshop · Compare familiar behavior",
        "body": "Recreate an existing small task in a new tool. Use identical inputs and save expected results from the original version."
      },
      {
        "heading": "Check your work",
        "body": "Write a two-column comparison of setup, error handling and output. Identify one task where switching tools would cost more than it saves."
      }
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "art-how-to-build-a-consistent-learning-routine",
    "slug": "how-to-build-a-consistent-learning-routine",
    "title": "How to Build a Consistent Daily Coding Routine",
    "summary": "Learn how to form sustainable daily coding habits, avoid burnout, and make continuous progress alongside a job.",
    "readTime": "1 min read",
    "category": "Learning Strategies",
    "tags": [
      "Habits",
      "Consistency",
      "Routine"
    ],
    "publishedAt": "2026-06-15",
    "sections": [
      {
        "heading": "Habit Stacking & Micro-Sessions",
        "body": "Commit to 45 minutes of focused distraction-free coding every morning before checking social media or email."
      },
      {
        "heading": "Workshop · Make a short routine repeatable",
        "body": "Choose a fixed 20-minute practice period and prepare one small question before each session. End by writing the next question."
      },
      {
        "heading": "Check your work",
        "body": "After five sessions, count completed exercises and record what interrupted you. Adjust the session length before adding another topic."
      }
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "art-how-to-overcome-tutorial-hell",
    "slug": "how-to-overcome-tutorial-hell",
    "title": "How to Break Out of Tutorial Hell and Build Independently",
    "summary": "Identify why watching video tutorials creates false competence and learn how to transition to building custom applications.",
    "readTime": "1 min read",
    "category": "Learning Strategies",
    "tags": [
      "Tutorial Hell",
      "Independent Building"
    ],
    "publishedAt": "2026-06-15",
    "sections": [
      {
        "heading": "The Independent Building Transition",
        "body": "Modify tutorial projects by adding custom features, different APIs, or new styling before starting from scratch."
      },
      {
        "heading": "Workshop · Rebuild from a blank folder",
        "body": "Watch one small feature being built, close the tutorial and write its required behavior from memory. Start with a minimal version."
      },
      {
        "heading": "Check your work",
        "body": "Change a requirement, such as allowing multiple selections. Document which decision you could make independently and where you needed the reference."
      }
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "art-active-recall-and-spaced-repetition-for-coding",
    "slug": "active-recall-and-spaced-repetition-for-coding",
    "title": "Active Recall and Spaced Repetition for Developers",
    "summary": "Use Anki flashcards and spaced review schedules to memorize syntax patterns, CLI commands, and algorithmic concepts.",
    "readTime": "1 min read",
    "category": "Learning Strategies",
    "tags": [
      "Active Recall",
      "Anki",
      "Memory"
    ],
    "publishedAt": "2026-06-15",
    "sections": [
      {
        "heading": "Flashcards for Code Syntax",
        "body": "Create flashcards for CLI arguments, API methods, and algorithmic complexity tradeoffs."
      },
      {
        "heading": "Workshop · Space out a coding exercise",
        "body": "Solve a short problem today. Reconstruct the approach tomorrow and again several days later without reading the original."
      },
      {
        "heading": "Check your work",
        "body": "Compare the mistakes from each attempt. Turn the recurring mistake into one question for your next session."
      }
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "art-how-to-read-other-peoples-code",
    "slug": "how-to-read-other-peoples-code",
    "title": "How to Read and Understand Other Developers Code",
    "summary": "Learn strategies for navigating unfamiliar open-source codebases, tracking execution flow, and debugging third-party scripts.",
    "readTime": "1 min read",
    "category": "Learning Strategies",
    "tags": [
      "Code Reading",
      "Open Source",
      "Debugging"
    ],
    "publishedAt": "2026-06-15",
    "sections": [
      {
        "heading": "Tracing Execution Entry Points",
        "body": "Locate package.json main entry points, trace function calls using console logs or debuggers, and map state flow."
      },
      {
        "heading": "Workshop · Follow one value",
        "body": "Choose a small open source program. Start at an input field and trace one value through validation, storage and display."
      },
      {
        "heading": "Check your work",
        "body": "Draw the functions in execution order. Predict the output for one example, then run it and correct the diagram."
      }
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "art-debugging-mindset-and-strategies",
    "slug": "debugging-mindset-and-strategies",
    "title": "The Debugging Mindset: Systematic Bug Resolution",
    "summary": "Master scientific debugging techniques, reading error stack traces, isolating variables, and using browser devtools.",
    "readTime": "1 min read",
    "category": "Learning Strategies",
    "tags": [
      "Debugging",
      "DevTools",
      "Troubleshooting"
    ],
    "publishedAt": "2026-06-15",
    "sections": [
      {
        "heading": "Systematic Hypothesis Elimination",
        "body": "Isolate error causes by testing single variables and inspecting exact stack trace line numbers before changing code."
      },
      {
        "heading": "Workshop · Isolate a failing case",
        "body": "Reduce a bug to the smallest input that still fails. Write down your expected result and one hypothesis before editing anything."
      },
      {
        "heading": "Check your work",
        "body": "Change one variable at a time. Keep the original failing input as a regression test after the fix."
      }
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "art-how-to-use-ai-tools-for-learning-code",
    "slug": "how-to-use-ai-tools-for-learning-code",
    "title": "How to Responsibly Use AI Tools for Learning Code",
    "summary": "Learn how to use AI assistants like ChatGPT and Copilot as tutors for code explanation rather than copy-pasting solutions.",
    "readTime": "1 min read",
    "category": "Learning Strategies",
    "tags": [
      "AI Learning",
      "ChatGPT",
      "Copilot"
    ],
    "publishedAt": "2026-06-15",
    "sections": [
      {
        "heading": "Prompting AI as a Coding Tutor",
        "body": "Ask AI models to explain why code works or critique your implementation instead of asking it to solve homework for you."
      },
      {
        "heading": "Workshop · Check a generated answer",
        "body": "Ask for an explanation of a short function you already understand. Remove private code and use fictional inputs."
      },
      {
        "heading": "Check your work",
        "body": "Check each claim against a test or official documentation. Rewrite the explanation in your own words and list one missing edge case."
      }
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "art-building-in-public-for-accelerated-growth",
    "slug": "building-in-public-for-accelerated-growth",
    "title": "Building in Public: Accelerate Growth by Sharing Progress",
    "summary": "Learn how sharing daily learnings, project milestones, and mistakes on X/Twitter or LinkedIn creates accountability and opportunities.",
    "readTime": "1 min read",
    "category": "Learning Strategies",
    "tags": [
      "Build In Public",
      "Growth",
      "Social Media"
    ],
    "publishedAt": "2026-06-15",
    "sections": [
      {
        "heading": "The Power of Public Accountability",
        "body": "Post short daily updates of what you built and what bugs you solved to build a professional public record."
      },
      {
        "heading": "Workshop · Share a useful update",
        "body": "Draft a short note showing a problem, one screenshot using fictional data and a decision you made. End with a focused question."
      },
      {
        "heading": "Check your work",
        "body": "Ask a peer to describe the decision back to you. Remove any personal details or credentials before publishing."
      }
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "art-time-management-for-self-taught-developers",
    "slug": "time-management-for-self-taught-developers",
    "title": "Time Management Strategies for Self-Taught Developers",
    "summary": "Balance full-time jobs, family commitments, and intensive self-study using Pomodoro techniques and calendar time-blocking.",
    "readTime": "1 min read",
    "category": "Learning Strategies",
    "tags": [
      "Time Management",
      "Self Taught",
      "Productivity"
    ],
    "publishedAt": "2026-06-15",
    "sections": [
      {
        "heading": "Time-Blocking and Energy Management",
        "body": "Schedule non-negotiable coding blocks during your highest energy hours of the day."
      },
      {
        "heading": "Workshop · Measure time spent switching",
        "body": "Record one week of study sessions and mark when you switch tasks. Separate setup time from focused work."
      },
      {
        "heading": "Check your work",
        "body": "Group similar tasks in the next week. Compare completed examples for the same number of study hours."
      }
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "art-how-to-handle-imposter-syndrome-in-tech",
    "slug": "how-to-handle-imposter-syndrome-in-tech",
    "title": "How to Overcome Imposter Syndrome in the Tech Industry",
    "summary": "Understand why imposter feelings are common among developers at all levels and learn psychological frameworks to handle self-doubt.",
    "readTime": "1 min read",
    "category": "Learning Strategies",
    "tags": [
      "Imposter Syndrome",
      "Mindset",
      "Mental Health"
    ],
    "publishedAt": "2026-06-15",
    "sections": [
      {
        "heading": "Reframing What Knowledge Means in Tech",
        "body": "Recognize that nobody knows everything in tech; success lies in knowing how to research and solve new problems."
      },
      {
        "heading": "Workshop · Keep a record of progress",
        "body": "Choose a task that used to require a tutorial. Repeat it and record exactly which parts you handled without help."
      },
      {
        "heading": "Check your work",
        "body": "Compare the attempt with your previous work. Identify one specific question for a peer instead of judging your whole ability from one mistake."
      }
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "art-note-taking-strategies-for-developers",
    "slug": "note-taking-strategies-for-developers",
    "title": "Note-Taking and Second Brain Strategies for Programmers",
    "summary": "Organize code snippets, bug fixes, and documentation notes using Obsidian, Notion, or Markdown repositories for quick retrieval.",
    "readTime": "1 min read",
    "category": "Learning Strategies",
    "tags": [
      "Note Taking",
      "Obsidian",
      "Notion"
    ],
    "publishedAt": "2026-06-15",
    "sections": [
      {
        "heading": "Building a Developer Second Brain",
        "body": "Store searchable code snippets and debugging solutions so you never have to solve the same bug twice."
      },
      {
        "heading": "Workshop · Make notes you can retrieve",
        "body": "Write one note with a question as its title, a short answer, an example and a source. Link it to a related problem."
      },
      {
        "heading": "Check your work",
        "body": "Return in two days and solve the problem using only the question. Revise the note where your explanation was incomplete."
      }
    ],
    "updatedAt": "2026-12-31"
  },
  {
    "id": "art-how-to-master-computer-science-fundamentals",
    "slug": "how-to-master-computer-science-fundamentals",
    "title": "How to Practice Computer Science Fundamentals Without a Degree",
    "summary": "Curated self-study path covering data structures, computer architecture, operating systems, networking, and database theory.",
    "readTime": "1 min read",
    "category": "Learning Strategies",
    "tags": [
      "CS Fundamentals",
      "Self Study",
      "Computer Science"
    ],
    "publishedAt": "2026-06-15",
    "sections": [
      {
        "heading": "Core CS Subjects to Prioritize",
        "body": "Focus on Data Structures, Computer Networking, Operating System Basics, and Relational Database Systems."
      },
      {
        "heading": "Workshop · Connect the core subjects",
        "body": "Trace a course lookup from an HTTP request to a database index and back. Identify where the operating system schedules work and where data is held in memory."
      },
      {
        "heading": "Check your work",
        "body": "Explain how a cached lookup changes the path. Draw both versions and mark which disk or network operations may be avoided."
      }
    ],
    "updatedAt": "2026-12-31"
  }
];
