import { Guide } from '../types';

export const guides: Guide[] = [
  {
    "id": "g-become-software-developer",
    "slug": "how-to-become-a-software-developer",
    "title": "Software Developer guide · Designing a retry-safe library checkout",
    "summary": "Build a Python checkout function, test duplicate requests and handle a delayed return without losing the next borrower’s loan.",
    "readTime": "5 min read",
    "category": "Career Guides",
    "tags": [
      "Software Engineering",
      "Career Advice",
      "Programming",
      "Job Preparation"
    ],
    "publishedAt": "2026-01-15",
    "updatedAt": "2027-01-01",
    "sections": [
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
        "heading": "Python example · A local checkout rule",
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
      },
      {
        "heading": "When a return arrives twice",
        "body": "At 09:00 Noor checks out copy B7. At noon she returns it. The desk loses the receipt, so the return waits in a retry queue. At 12:05 Noor borrows the same copy again. When the delayed return arrives at 12:06, both the borrower and the copy match. A function that checks only those fields will erase a legitimate loan."
      },
      {
        "heading": "Give the two loans different numbers",
        "body": "Label the morning loan 41 and the afternoon loan 42. Address the return to 41 and record its completion once. Repeat it after 42 opens. The receipt for 41 should remain available, the count of completed loans should stay at one and 42 should still appear on Noor’s account. These three checks catch different mistakes."
      },
      {
        "heading": "Where to start learning",
        "body": "Core Programming Language — Master Python, Java, or C++.\n\nData Structures & Algorithms — Arrays, Trees, Graphs, Sorting.\n\nSoftware Design & Databases — OOP, SQL databases, and design patterns."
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
    ],
    "relatedGuideSlugs": [
      "how-to-learn-git"
    ],
    "faqs": [
      {
        "question": "What happens if a book has two copies?",
        "answer": "Use a different identifier for each physical copy. If both copies share a key based on the title, the first loan makes the other copy disappear from the available stock. Keep title information in a separate catalog."
      }
    ],
    "relatedArticleSlugs": [
      "junior-to-senior-developer-timeline",
      "software-engineer-vs-developer"
    ],
    "reference": "https://www.postgresql.org/docs/current/ddl-constraints.html",
    "checkpoint": {
      "question": "A returned copy is borrowed again by the same student. Should the history show one loan or two?",
      "answer": "Two. A retry repeats a request during one loan. A return ends that loan. Preserve a separate loan identifier or you will lose the distinction when the same person borrows the same copy next term."
    }
  },
  {
    "id": "g-become-frontend-developer",
    "slug": "how-to-become-a-frontend-developer",
    "title": "Frontend Developer guide · Building a keyboard-friendly course search",
    "summary": "Practice frontend development with a course search that works by keyboard, keeps focus predictable and handles disappearing results.",
    "readTime": "2 min read",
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
        "heading": "Follow the focus through the page",
        "body": "A frontend developer controls the sequence of actions a person can take. Start by writing the field, a real button and a list in their natural reading order. A clickable picture may look like a button yet never receive keyboard focus. Give the input a visible label that remains after typing."
      },
      {
        "heading": "Workshop · Search without a mouse",
        "body": "Create a course search page with four results and a clear button. Navigate using only Tab, Enter and Shift+Tab."
      },
      {
        "heading": "Check your work",
        "body": "After clearing a search, focus should return to the field. Record a keyboard walkthrough that also demonstrates a query with zero results."
      },
      {
        "heading": "What happens when the list shrinks?",
        "body": "Search for “design” and move to the fourth result with the keyboard. Now narrow the query until only one course remains. A common bug leaves the fourth result selected in memory. The highlight vanishes, but pressing Enter still opens a course that the student can no longer see."
      },
      {
        "heading": "Choose a predictable focus rule",
        "body": "For a simple list of links, keep focus in the search field while typing and let Tab reach the first match. For a custom suggestion list, clear the active option when its ID disappears. Try a query with no results, then erase it. Confirm that the student can hear the new count and reach a real course without returning to the top of the page."
      },
      {
        "heading": "Where to start learning",
        "body": "Internet & Browser Fundamentals — HTTP, DNS, client-server concepts.\n\nHTML5 & Semantic Markup — Document structure and accessibility.\n\nCSS3 Layouts (Flexbox & Grid) — Responsive layouts and styling."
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-learn-html-css"
    ],
    "faqs": [
      {
        "question": "Should focus jump to the first result after every letter?",
        "answer": "Keep it in the input. A student typing “network” still needs to enter the second letter. Announce a short result count in a polite status region and let the student Tab to a result when ready. Test the clear button from the keyboard as well as with a mouse."
      }
    ],
    "relatedArticleSlugs": [
      "frontend-developer-vs-backend-developer",
      "full-stack-vs-specialized-developer"
    ],
    "reference": "https://www.w3.org/WAI/tutorials/forms/",
    "checkpoint": {
      "question": "A student can reach every control with Tab but cannot tell which one is selected. What failed?",
      "answer": "The tab order works, but focus is invisible. Restore a clear focus indicator and check that a sticky header never covers the focused control. Try reverse navigation with Shift+Tab as well."
    }
  },
  {
    "id": "g-become-backend-developer",
    "slug": "how-to-become-a-backend-developer",
    "title": "Backend Developer guide · Reserving the last seat through an API",
    "summary": "Design a seat reservation API that recognizes retries, rejects conflicting requests and handles two customers competing for one seat.",
    "readTime": "2 min read",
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
        "heading": "Separate a valid request from an available seat",
        "body": "A backend developer owns decisions that need to hold even when clients disagree. Suppose two phones display seat 12 as free. Both screens were accurate when loaded. Neither can decide who gets the seat now. The service needs one authoritative operation that changes availability only when the seat is still open."
      },
      {
        "heading": "Workshop · A reservation API",
        "body": "Write a contract for reserving the last seat on a bus. Decide what the server returns for an invalid seat, an occupied seat and a successful reservation."
      },
      {
        "heading": "Check your work",
        "body": "Send two requests for the same seat against your local test service. The database must contain one reservation and the unsuccessful client must get a useful explanation."
      },
      {
        "heading": "Two successful responses can represent one seat",
        "body": "Suppose request R17 creates reservation 62 for Maya. The database commits, but the connection closes before she sees the response. The app sends R17 again. If the server checks availability first, it reports a full room to the person who actually holds the seat. Look up the earlier outcome for this user and request before attempting a fresh booking."
      },
      {
        "heading": "Separate a retry from a change of mind",
        "body": "Repeat R17 with a different session selected. Returning reservation 62 would now be misleading. Compare the original booking details and reject the conflicting reuse. In a test, send two distinct requests for the last seat together. Check the stored reservation count as well as the responses."
      },
      {
        "heading": "Where to start learning",
        "body": "Server Programming (Node.js / Python) — Master runtime asynchronous execution.\n\nRelational Databases & SQL — Database schema design and indexing.\n\nRESTful API Development — Endpoint design, middleware, authentication."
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-learn-express"
    ],
    "faqs": [
      {
        "question": "Why can two successful checks lead to a double booking?",
        "answer": "Both checks may finish before either write. Use a conditional update or a database uniqueness constraint for the trip and seat together. Return a conflict to the losing request and offer an updated seat list. Including the trip matters because tomorrow’s bus also has a seat 12."
      }
    ],
    "relatedArticleSlugs": [
      "backend-system-design-interview",
      "system-design-interview-prep-guide"
    ],
    "reference": "https://www.postgresql.org/docs/current/tutorial-transactions.html",
    "checkpoint": {
      "question": "A train has seat 7 in every carriage. Which fields identify a reservation?",
      "answer": "Use the scheduled trip, carriage and seat together. If the same seat can be sold for separate legs of one route, also model the occupied segment. A seat number alone would wrongly exclude unrelated trips."
    }
  },
  {
    "id": "g-become-full-stack-developer",
    "slug": "how-to-become-a-full-stack-developer",
    "title": "Full Stack Developer guide · Saving a note when the connection drops",
    "summary": "Trace a note from editor to server and back. Learn how to preserve unsaved edits when a reply arrives late or the connection fails.",
    "readTime": "2 min read",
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
        "heading": "Find the boundary between draft and saved data",
        "body": "A full-stack developer follows a user action across the interface, server and database. Draw a save button with four states. A new draft is editable, a submitted draft is waiting, an acknowledged draft is saved, and a failed attempt needs a recovery action. Keep the text available throughout."
      },
      {
        "heading": "Workshop · Follow a note through the stack",
        "body": "Build a notes form and a storage endpoint. Give the draft a visible saving state, then interrupt a save in your local demo."
      },
      {
        "heading": "Check your work",
        "body": "The draft must survive the error. Retrying should produce one stored note. Document where the stable identifier is created."
      },
      {
        "heading": "A late response can erase a newer draft",
        "body": "Save “Meet at four” and delay the reply. Edit the message to “Meet at five” before the reply arrives. If the response handler replaces the editor contents or clears a single dirty flag, the screen may show the wrong text or promise that unsaved changes are safe."
      },
      {
        "heading": "Trace three versions of the note",
        "body": "Keep the current draft, the exact text sent and the last version acknowledged by the server. When the first reply arrives, advance the acknowledged version while leaving the current draft alone. Reload with the network disconnected. The five o’clock draft should survive locally and still show as pending. Reconnect and verify the server eventually holds that text."
      },
      {
        "heading": "Where to start learning",
        "body": "HTML, CSS & JavaScript Fundamentals — Core client-side foundation.\n\nReact & Frontend Frameworks — Component state and UI routing.\n\nNode.js & Express Server APIs — Building REST endpoints and auth."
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-learn-nextjs"
    ],
    "faqs": [
      {
        "question": "What if the server saved the note but the browser missed its reply?",
        "answer": "Generate an identifier when the draft starts. Reuse it on retry and fetch the existing record if the same save already succeeded. Keep a separate revision number for later edits. Reusing the same identifier for a completely different note would overwrite the wrong work."
      }
    ],
    "relatedArticleSlugs": [
      "full-stack-vs-specialized-developer"
    ],
    "reference": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status",
    "checkpoint": {
      "question": "Two tabs edit the same note. The older draft saves last. What should the service compare?",
      "answer": "Compare the revision the writer started from with the current stored revision. If they differ, offer a conflict resolution flow. A timestamp recorded by the client can be unreliable when device clocks disagree."
    }
  },
  {
    "id": "g-become-mobile-developer",
    "slug": "how-to-become-a-mobile-developer",
    "title": "Mobile App Developer guide · Keeping a field notebook usable offline",
    "summary": "Plan an offline mobile notebook that saves photos and text independently, survives restarts and resumes interrupted uploads.",
    "readTime": "2 min read",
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
        "heading": "Design around interruptions",
        "body": "On a field trip, a phone may lose signal or close an app to free memory. A mobile developer has to distinguish a note visible on screen from one that has reached durable storage. Save a local record first and show its pending status alongside the timestamp."
      },
      {
        "heading": "Workshop · Offline field notes",
        "body": "Prototype an observation log that works during a field trip with no network. Distinguish locally saved entries from synchronized ones."
      },
      {
        "heading": "Check your work",
        "body": "Create two notes offline, restart the app and reconnect. Compare local identifiers with the server records and check that each arrives once."
      },
      {
        "heading": "Keep the photo and observation together",
        "body": "On a field trip a student records a plant name, a location label and a photo. The text takes a moment to upload, while the photo stalls. If an entry is marked complete after the first response, the student might delete the only remaining copy of the image."
      },
      {
        "heading": "Rehearse an interrupted upload",
        "body": "Assign one local entry ID and track each attachment separately. Close the app after the text reaches the server, then reopen it offline. The photo should still be visible with a pending label. Reconnect twice. Count one remote observation and one attached image. Test a missing local file too. The student needs a way to replace it without retyping the observation."
      },
      {
        "heading": "Where to start learning",
        "body": "JavaScript & React Core — Components, state, and async operations.\n\nReact Native & Mobile APIs — Mobile UI components, navigation, push notifications."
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-learn-javascript"
    ],
    "faqs": [
      {
        "question": "How should the app handle an edit during synchronization?",
        "answer": "Imagine revision 2 is in transit when a student saves revision 3. A reply for revision 2 proves only that revision 2 arrived. Mark that revision as delivered and leave revision 3 pending. Try the sequence with airplane mode and a restart before trusting the sync icon."
      }
    ],
    "relatedArticleSlugs": [
      "mobile-developer-vs-web-developer"
    ],
    "reference": "https://developer.android.com/topic/architecture/data-layer/offline-first",
    "checkpoint": {
      "question": "A note disappears locally while a queued upload is pending. Can a later sync bring it back?",
      "answer": "Yes, if the synchronizer interprets a missing entry as a new remote note. Keep a deletion marker until the service confirms it. Test the case where deletion and the original upload arrive in reverse order."
    }
  },
  {
    "id": "g-become-data-analyst",
    "slug": "how-to-become-a-data-analyst",
    "title": "Data Analyst guide · Reporting attendance without misleading a club",
    "summary": "Calculate attendance rates, combine sessions correctly and explain why room planners and organizers need different numbers.",
    "readTime": "2 min read",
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
        "heading": "Define the decision behind the chart",
        "body": "A data analyst chooses a unit of observation before calculating a percentage. One student may register twice or check in for several sessions. For a weekly attendance rate, use unique registered people who showed up divided by unique registrations for the same event. Count walk-ins separately so the numerator stays within the denominator."
      },
      {
        "heading": "Workshop · What changed in attendance?",
        "body": "A club reports 40 attendees in a week with 50 registrations and 54 the following week with 90 registrations. Calculate both attendance rates before drawing a chart."
      },
      {
        "heading": "Check your work",
        "body": "Attendance rose by 14 people but the rate fell from 80% to 60%. Explain why an organizer booking a room might care about a different number from someone improving reminders."
      },
      {
        "heading": "Why a better percentage can hide fewer people",
        "body": "A club records 32 attendees from 40 registrations on Monday and 18 from 20 on Friday. Friday’s attendance rate is higher at 90% versus 80%, yet Monday needs fourteen more chairs. The committee asking about room size needs counts. The team investigating missed reservations needs rates."
      },
      {
        "heading": "Combine sessions without losing their sizes",
        "body": "Averaging the two percentages gives 85%. Counting all occupied reservations gives 50 out of 60, about 83.3%. Label that number “share of registered places used.” A student who attended both sessions contributes twice. To answer how many different students participated, count distinct student IDs across both lists and explain how you treated guests."
      },
      {
        "heading": "Python example · A combined attendance rate",
        "body": "sessions = [(32, 40), (18, 20)]\npresent = sum(used for used, booked in sessions)\nplaces = sum(booked for used, booked in sessions)\nif places:\n    print(f\"{present / places:.1%}\")  # 83.3%"
      },
      {
        "heading": "Where to start learning",
        "body": "SQL & Database Querying — Extracting and aggregating data.\n\nPython & Pandas Analysis — Data wrangling and statistical summary.\n\nExcel & Visualization Dashboards — Building interactive reports."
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-learn-data-analysis"
    ],
    "faqs": [
      {
        "question": "Can turnout improve while the attendance rate falls?",
        "answer": "Yes. A bigger invitation list can fill more chairs while a smaller share of registrants arrives. A venue planner needs expected headcount. A reminder campaign needs the fraction who arrived. Put both measures next to the event dates and explain any change in registration rules."
      }
    ],
    "relatedArticleSlugs": [
      "data-analyst-vs-data-scientist",
      "accountant-to-data-analyst"
    ],
    "reference": "https://docs.python.org/3/library/statistics.html",
    "checkpoint": {
      "question": "Twelve registered students and three walk-ins attend. Twenty students had registered. What goes in the report?",
      "answer": "Show a 60% registered attendance rate and 15 people present. Using 15 divided by 20 would count walk-ins as successful registrations even though they never registered."
    }
  },
  {
    "id": "g-become-data-scientist",
    "slug": "how-to-become-a-data-scientist",
    "title": "Data Scientist guide · Testing a café demand forecast",
    "summary": "Evaluate a café demand forecast with sold-out days, missing demand and unequal costs for leftovers and missed sales.",
    "readTime": "3 min read",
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
        "heading": "Choose when the prediction is made",
        "body": "A data scientist begins with a decision. A café orders bread at 6 pm for the next morning. Tomorrow’s actual rainfall cannot be an input, although a weather forecast issued by 6 pm could be. Write an availability time beside every candidate input. Remove anything the café learns after the order."
      },
      {
        "heading": "Workshop · Forecast a quiet day",
        "body": "Use four weeks of fictional café orders to predict daily demand. Reserve the last week for testing. Start with the order count from the same weekday last week."
      },
      {
        "heading": "Check your work",
        "body": "Compare absolute errors on identical dates. Show one day when the simple forecast wins and discuss which information would have been available that morning."
      },
      {
        "heading": "A sold-out tray hides demand",
        "body": "The café prepared 40 rolls on Tuesday and sold the last one at 10:15. On Wednesday it prepared 60 and sold 46 by closing time. Tuesday’s recorded sales look lower, but the till cannot tell you how many people arrived after 10:15 hoping to buy a roll."
      },
      {
        "heading": "Measure the cost of a miss",
        "body": "For a separate day with known demand of 50, compare forecasts of 44 and 56. Both miss by six. If an unsold roll costs one point and a missed sale costs three, the scores are 6 for overproduction and 18 for underproduction. Record sellout times alongside sales and report uncertain days separately before changing tomorrow’s batch."
      },
      {
        "heading": "Python example · Compare the two costs",
        "body": "def loss(forecast, demand):\n    leftovers = max(0, forecast - demand)\n    missed = max(0, demand - forecast)\n    return leftovers + 3 * missed\n\nassert loss(44, 50) == 18\nassert loss(56, 50) == 6\nassert loss(50, 50) == 0"
      },
      {
        "heading": "Where to start learning",
        "body": "Python & Math Fundamentals — Statistics, Probability, Linear Algebra.\n\nSQL & Data Wrangling — Extracting large datasets with SQL & Pandas.\n\nMachine Learning Models — Supervised and unsupervised models."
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-learn-statistics"
    ],
    "faqs": [
      {
        "question": "How do I judge a model that misses one busy day badly?",
        "answer": "Suppose errors are 2, 2 and 20 loaves. The mean absolute error is eight but the median is two. Show both and inspect the costly day. If running out loses regular customers, also report how often the model underestimates rather than treating both directions as equally expensive."
      }
    ],
    "relatedArticleSlugs": [
      "data-science-coding-interview",
      "data-engineer-vs-data-scientist"
    ],
    "reference": "https://scikit-learn.org/stable/common_pitfalls.html",
    "checkpoint": {
      "question": "Café demand is 40, 50 and 60. Predictions are 45, 45 and 55. What is the mean absolute error?",
      "answer": "Each prediction is five loaves away, so the mean absolute error is five. One overestimate and two underestimates point to different business consequences despite identical absolute errors."
    }
  },
  {
    "id": "g-become-machine-learning-engineer",
    "slug": "how-to-become-a-machine-learning-engineer",
    "title": "Machine Learning Engineer guide · Taking a model from a notebook to a service",
    "summary": "Debug a model that behaves differently in production by comparing preprocessing, units and missing inputs against a notebook.",
    "readTime": "2 min read",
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
        "heading": "Keep the input contract with the model",
        "body": "Machine learning engineers make predictions reproducible outside the training notebook. For a travel-time estimate, document distance units, the order of input columns and the meaning of a missing value. Save the fitted transformations alongside the model. An impressive validation score is little comfort if the service interprets meters as kilometers."
      },
      {
        "heading": "Workshop · Keep training and prediction consistent",
        "body": "Create a small table with missing values and a category that appears only after training. Put preprocessing and prediction into one reusable pipeline."
      },
      {
        "heading": "Check your work",
        "body": "Load the saved pipeline in a clean process. The same record should get the same prediction. Explain how unknown categories are treated."
      },
      {
        "heading": "Find the first disagreement between training and serving",
        "body": "A model predicts a ten-minute wait in a notebook and a two-hour wait in the app. Before retraining, save one invented request with a duration of 120 seconds. Inspect the named inputs after preprocessing in both environments. A value of 120 on one side and 2 on the other points to a units mismatch."
      },
      {
        "heading": "Build a small release check",
        "body": "Keep that request beside a second one with no duration and a third with zero duration. Define which inputs are valid and whether missing values have a separate indicator. Compare transformed features first, then predictions within an agreed tolerance. Run the same cases when either the model or its preprocessing package changes."
      },
      {
        "heading": "Where to start learning",
        "body": "Python & Data Foundations — NumPy, Pandas, Vector Math.\n\nClassic Machine Learning — Scikit-Learn algorithms & evaluation.\n\nDeep Learning & PyTorch — Neural networks, CNNs, Transformers."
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-learn-machine-learning"
    ],
    "faqs": [
      {
        "question": "What belongs in a release test?",
        "answer": "Keep a tiny set of fictional journeys with expected outputs and a tolerance for small numerical differences. Run it before and after packaging. Include an unfamiliar route and a missing distance. Verify that each gives a documented result or an explicit request for more information."
      }
    ],
    "relatedArticleSlugs": [
      "ai-engineer-vs-ml-engineer"
    ],
    "reference": "https://scikit-learn.org/stable/common_pitfalls.html",
    "checkpoint": {
      "question": "A test record has a district name seen during training but entered in capitals. What should you inspect first?",
      "answer": "Check that both paths apply the same normalization before mapping categories. Replay the original and uppercase values and compare the transformed features. A changed prediction may come from preprocessing rather than model weights."
    }
  },
  {
    "id": "g-become-ai-engineer",
    "slug": "how-to-become-an-ai-engineer",
    "title": "AI Engineer guide · Building an AI handbook with verifiable answers",
    "summary": "Test an AI handbook assistant with conflicting schedules, missing evidence and questions that a citation only partly answers.",
    "readTime": "2 min read",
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
        "heading": "Separate finding evidence from writing the answer",
        "body": "An AI engineer can learn a lot from a four-question evaluation. Give each handbook paragraph a stable identifier. For each question, write the expected fact and the paragraph that establishes it. First inspect the text the system retrieves. Only then assess the answer it writes from that text."
      },
      {
        "heading": "Workshop · Answers with evidence",
        "body": "Make a tiny course handbook with three deadlines and one unanswered question. Build a lookup tool that quotes the relevant line or says it lacks evidence."
      },
      {
        "heading": "Check your work",
        "body": "Change one date and run the same questions again. Score correct answers separately from correct citations. A confident answer to the missing question counts as a failure."
      },
      {
        "heading": "A real citation can still support the wrong answer",
        "body": "Imagine two handbook passages. One says the library closes at eight during term. A second says the building closes at five during exams. Ask when a student can return a book during exam week. A citation to the term schedule is genuine and still fails the question. Even the correct closing time says nothing about an outdoor return box."
      },
      {
        "heading": "Score the evidence independently",
        "body": "Keep a sheet with the question, applicable passage, answer and any unsupported detail. Award credit for finding the exception separately from credit for explaining it. Remove the exam paragraph and repeat. The assistant should acknowledge the missing schedule. A confident answer after removal suggests the model is filling gaps from elsewhere."
      },
      {
        "heading": "Where to start learning",
        "body": "Python & API Integration — Async Python & LLM API endpoints.\n\nVector Databases & RAG — Semantic search, embeddings, vector stores.\n\nFine-Tuning & AI Agents — Fine-tuning models and building autonomous agents."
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-learn-machine-learning"
    ],
    "faqs": [
      {
        "question": "The answer is wrong. Should I change the prompt first?",
        "answer": "If the returned paragraph describes the spring deadline when the student asked about autumn, fix document selection. If the right paragraph was present and the model invented a time of day, improve the answer instructions and check unsupported details. Keep both failures in the next evaluation."
      }
    ],
    "relatedArticleSlugs": [
      "how-to-stay-relevant-in-ai-era",
      "ai-engineer-vs-ml-engineer"
    ],
    "reference": "https://www.nist.gov/itl/ai-risk-management-framework",
    "checkpoint": {
      "question": "A handbook cites two dates for one deadline. What should a trustworthy assistant do?",
      "answer": "Show the conflict and identify both editions. If the handbook has a documented precedence rule, apply it and cite that rule. Otherwise ask for clarification. Guessing the later date could cost someone a submission."
    }
  },
  {
    "id": "g-become-data-engineer",
    "slug": "how-to-become-a-data-engineer",
    "title": "Data Engineer guide · Importing overlapping sales files",
    "summary": "Build a repeatable sales import that distinguishes duplicate rows from corrections and keeps the right revision for each receipt line.",
    "readTime": "2 min read",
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
        "heading": "Decide what a row represents",
        "body": "A data engineer designs a repeatable route from raw files to a table people trust. A row might represent a whole order, one item or one update. Before removing repeated order IDs, check whether two rows describe different items in one basket. Preserve the original file and record its import date."
      },
      {
        "heading": "Workshop · A repeatable import",
        "body": "Import two fictional sales files that share one order ID. Decide whether the newer record is a correction or a duplicate and document the rule."
      },
      {
        "heading": "Check your work",
        "body": "Run the import twice. Compare distinct order counts, totals and the list of rejected rows. Neither total should change on the second run."
      },
      {
        "heading": "A corrected sale is different from a duplicate",
        "body": "File A contains receipt 19, line 1, quantity 2. File B repeats it and adds line 2 for the same receipt. Deduplicating by receipt number loses the second product. Summing every row counts the original product twice. Use the store, receipt and line together if the source guarantees that combination identifies one sale line."
      },
      {
        "heading": "Rebuild yesterday’s result",
        "body": "A later export revises line 1 to quantity 3. Keep both raw versions and use a reliable source revision to choose the current one. Reload the older file last. The total must stay at three units for line 1. Without a reliable ordering field, flag the disagreement for review instead of trusting arrival order."
      },
      {
        "heading": "Where to start learning",
        "body": "Advanced SQL & Data Modeling — Dimensional modeling & Snowflake.\n\nPython ETL Pipelines — Extracting, transforming, and loading datasets.\n\nCloud Data Warehousing & Docker — Deploying automated Airflow pipelines."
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-learn-sql"
    ],
    "faqs": [
      {
        "question": "Which version should win when a file arrives late?",
        "answer": "Use the source revision or business event time when it is reliable. A correction entered on Tuesday should survive a Monday export delivered on Wednesday. Quarantine two conflicting rows with the same revision and report them separately so an arbitrary file order cannot change the total."
      }
    ],
    "relatedArticleSlugs": [
      "data-engineer-vs-dba",
      "software-engineer-vs-data-engineer"
    ],
    "reference": "https://www.postgresql.org/docs/current/ddl-constraints.html",
    "checkpoint": {
      "question": "A line item appears twice with identical amounts. Is one a duplicate?",
      "answer": "Amounts alone cannot tell you. Compare the order ID, line ID and source revision. A customer may buy the same item twice on separate lines. Check the original receipt before defining a deduplication rule."
    }
  },
  {
    "id": "g-become-cybersecurity-analyst",
    "slug": "how-to-become-a-cybersecurity-analyst",
    "title": "Security analyst · Reviewing incomplete device reports",
    "summary": "Reconcile a device inventory with incomplete update reports and write a handover that separates confirmed issues from missing evidence.",
    "readTime": "2 min read",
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
        "heading": "Distinguish an observation from an assumption",
        "body": "A security analyst often has to explain what a dashboard cannot establish. A version report is a snapshot. Write down the reporting time, the device population and the approved baseline. Split the results into current, confirmed outdated and unknown. Make missing observations visible in the same summary."
      },
      {
        "heading": "Workshop · Triage a device update",
        "body": "Create a fictional inventory with five laptops, their expected software versions and last check-in dates. Separate confirmed outdated versions from missing observations."
      },
      {
        "heading": "Check your work",
        "body": "Write a short handoff that identifies the affected devices, the evidence for each classification and the next safe check. An offline laptop stays unconfirmed."
      },
      {
        "heading": "Account for the devices that stayed silent",
        "body": "A classroom inventory lists 25 laptops. Twenty report an approved update, two report an older version and three have no recent record. A summary of 20 out of 22 describes the reporting machines. Only 20 out of 25 are confirmed current across the inventory. The remaining five need two different follow-ups."
      },
      {
        "heading": "Write a handover that preserves uncertainty",
        "body": "Give the update coordinator the two confirmed exceptions. Ask the inventory owner to reconcile the three missing reports with loan and retirement records. Include the report cutoff and use equipment labels in the restricted work queue. A missing report alone cannot tell you whether a laptop was switched off, reassigned or left behind."
      },
      {
        "heading": "Where to start learning",
        "body": "Start with a simple device inventory and practice matching a record to an owner. Learn how updates are tracked. Then write a report that distinguishes a missed check-in from a confirmed problem and explains who will follow up."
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-learn-cybersecurity"
    ],
    "faqs": [
      {
        "question": "How should I report three current devices, one outdated and one silent?",
        "answer": "Report three confirmed current out of five, one needing an update and one awaiting evidence. Saying 75% current describes only the four reporting devices. Ask the inventory owner to confirm whether the silent device is retired or temporarily offline before assigning a status."
      }
    ],
    "relatedArticleSlugs": [
      "cybersecurity-analyst-vs-security-engineer",
      "cybersecurity-incident-response-interview"
    ],
    "reference": "https://www.nist.gov/cyberframework",
    "checkpoint": {
      "question": "A sixth laptop was retired last month. Should it appear as a missing update?",
      "answer": "Check the approved retirement date against the reporting period. Keep the retirement evidence in the audit trail and exclude it from the active denominator only when justified. A silent device alone is insufficient evidence of retirement."
    }
  },
  {
    "id": "g-become-security-engineer",
    "slug": "how-to-become-a-security-engineer",
    "title": "Security Engineer guide · Designing access rules for a classroom",
    "summary": "Model classroom permissions by role, section and date. Check what a tutor should see before and after a reassignment.",
    "readTime": "2 min read",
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
        "heading": "Start with the relationship to a record",
        "body": "A security engineer translates a policy into decisions a system can enforce. An instructor role alone is too broad when two classes share a portal. For each action, record the person, the resource, the requested operation and the relationship required. Use fictional users and records for the design review."
      },
      {
        "heading": "Workshop · Review access by role",
        "body": "Draft a permissions table for a class portal. Students can read their own feedback, instructors grade their classes and administrators maintain enrollment."
      },
      {
        "heading": "Check your work",
        "body": "Use fictional examples to check that a student cannot read another grade. Record who reviews access when a teacher leaves the course."
      },
      {
        "heading": "Test access as a relationship",
        "body": "Two tutors have the same job title. One teaches section A and the other teaches section B. The first should be able to comment on a draft from A while having no access to a draft from B. A rule that checks only the word “tutor” cannot express that boundary."
      },
      {
        "heading": "Walk through a reassignment",
        "body": "Use fictional users and draw a table with course, action, assignment dates and expected decision. Move the first tutor to B effective Friday. Compare Thursday’s and Friday’s rows for both courses. Decide separately who can read past feedback. Preserve the author’s name on existing comments even if their current permission to edit has ended."
      },
      {
        "heading": "Where to start learning",
        "body": "Make a list of roles and resources. Compare each proposed permission with an actual responsibility. Then write examples of allowed and disallowed actions for a fictional class roster. Make access expiry part of your review."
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-learn-cybersecurity"
    ],
    "faqs": [
      {
        "question": "What changes when a substitute teacher takes a class?",
        "answer": "Give the teaching assignment explicit start and end dates. Include cases immediately before, during and after the assignment. The substitute needs access to the assigned class during that interval. Access to unrelated classes or continued access after the end date should fail the policy review."
      }
    ],
    "relatedArticleSlugs": [
      "cybersecurity-analyst-vs-security-engineer"
    ],
    "reference": "https://www.nist.gov/cyberframework",
    "checkpoint": {
      "question": "A teaching assistant becomes a student in the same class. What should the access review cover?",
      "answer": "Confirm the end of the teaching assignment and check which permissions remain through other group memberships. Use a fictitious student record to verify the intended final role without viewing real grades."
    }
  },
  {
    "id": "g-become-devops-engineer",
    "slug": "how-to-become-a-devops-engineer",
    "title": "DevOps Engineer guide · Building a release process you can repeat",
    "summary": "Plan a repeatable release, migrate a timetable field in stages and rehearse rolling back while old and new workers overlap.",
    "readTime": "2 min read",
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
        "heading": "Promote the artifact you tested",
        "body": "A DevOps engineer makes a change traceable from source to a running release. Build a version once, record its identifier and use that exact artifact in the next environment. Rebuilding from the same branch later can pick up a different dependency or a new commit. A branch name alone makes a poor release record."
      },
      {
        "heading": "Workshop · Make releases repeatable",
        "body": "Package a small local app and create a pipeline that runs tests before producing a versioned artifact. Keep the last successful build."
      },
      {
        "heading": "Check your work",
        "body": "Introduce a failing test in a practice branch. Verify that the pipeline stops before release and that you can identify the previous artifact without guessing."
      },
      {
        "heading": "Rehearse a release that changes stored data",
        "body": "A timetable app replaces one room label with separate building and room fields. During deployment an old worker may still read the original label. Dropping it immediately makes a rollback risky even if the new interface works perfectly."
      },
      {
        "heading": "Split the change into reversible steps",
        "body": "Add the new fields first. Keep older reads working while you populate them and compare a sample of records. Include a lecture with no assigned room and a building name containing spaces. Switch readers only after they can handle both formats. Keep writing the old representation during the rollback window. Restore the earlier app in a rehearsal and open a lecture created by the new version."
      },
      {
        "heading": "Where to start learning",
        "body": "Linux CLI & Git Version Control — System administration and branching.\n\nDocker Containerization — Building and composing container images.\n\nKubernetes & Orchestration — Managing cluster deployments and pods."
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-learn-docker"
    ],
    "faqs": [
      {
        "question": "What evidence should survive a failed build?",
        "answer": "Keep the commit reference, failed check, test output and identifier of the last successful artifact. A red pipeline that still publishes a new release has failed its purpose. In the demo, show that fixing the test creates a new candidate while the previous release remains available."
      }
    ],
    "relatedArticleSlugs": [
      "sre-vs-devops",
      "devops-engineer-vs-cloud-engineer"
    ],
    "reference": "https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/",
    "checkpoint": {
      "question": "The build passed on Monday but the same branch failed on Tuesday. What would help you reconstruct Monday?",
      "answer": "Record the commit, dependency lockfile, runtime version and build configuration. A branch reference can move. Compare the two release records before attributing the failure to the application."
    }
  },
  {
    "id": "g-become-cloud-engineer",
    "slug": "how-to-become-a-cloud-engineer",
    "title": "Cloud Engineer guide · Planning for a cloud storage outage",
    "summary": "Work out how much storage a field station needs during an outage and how long queued uploads will take after recovery.",
    "readTime": "2 min read",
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
        "heading": "Decide what can keep working",
        "body": "A cloud engineer maps the services behind one user action. In a gallery, the list of filenames, the thumbnails and the original photos may come from different systems. Give each request a time limit and decide which failures should block the whole page. A missing thumbnail rarely needs to hide a caption."
      },
      {
        "heading": "Workshop · Map a cloud outage",
        "body": "Draw the path from a visitor to a photo gallery, its image storage and a cache. Mark each place that could return an error."
      },
      {
        "heading": "Check your work",
        "body": "Describe what a visitor sees when an image is temporarily unavailable. Compare a cached thumbnail with a placeholder in terms of freshness and cost."
      },
      {
        "heading": "A queue buys time only while it has room",
        "body": "A field station generates 12 images per minute. An hour without storage access leaves 720 images waiting. At two megabytes each, that is roughly 1.44 GB before temporary files and metadata. A laptop with one gigabyte free cannot carry the entire outage."
      },
      {
        "heading": "Estimate when the backlog will clear",
        "body": "After recovery the uploader sends 30 images per minute while 12 new ones keep arriving. The queue shrinks by 18 each minute, so clearing 720 takes 40 minutes under steady conditions. Tell staff when the oldest image is likely to appear and what to do if space runs low. Confirm receipt before removing local originals."
      },
      {
        "heading": "Python example · Check whether the queue can drain",
        "body": "from math import ceil\n\ndef minutes_to_clear(backlog, arrivals, uploads):\n    if backlog == 0:\n        return 0\n    if uploads <= arrivals:\n        return None  # no spare capacity\n    return ceil(backlog / (uploads - arrivals))\n\nassert minutes_to_clear(720, 12, 30) == 40\nassert minutes_to_clear(720, 12, 12) is None"
      },
      {
        "heading": "Where to start learning",
        "body": "Cloud Computing Fundamentals — IaaS, PaaS, SaaS, and virtual networking.\n\nAWS Core Services — EC2, S3, IAM, VPC, and RDS.\n\nInfrastructure as Code (Terraform) — Automating cloud resource creation."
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-learn-aws"
    ],
    "faqs": [
      {
        "question": "Is a cached image always a safe fallback?",
        "answer": "An old public landscape photo may be acceptable while a recently withdrawn image must stay unavailable. Define expiry and removal behavior separately. In your diagram, show how a removal reaches the cache and what a new visitor sees before the next refresh."
      }
    ],
    "relatedArticleSlugs": [
      "devops-engineer-vs-cloud-engineer",
      "it-support-to-cloud-engineer"
    ],
    "reference": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html",
    "checkpoint": {
      "question": "A cached thumbnail loads while its full image fails. Has the gallery recovered?",
      "answer": "Only the preview path has been demonstrated. Request an original and a newly added image separately. Report partial availability until the affected operation works again."
    }
  },
  {
    "id": "g-become-solutions-architect",
    "slug": "how-to-become-a-solutions-architect",
    "title": "Solutions Architect guide · Separating public photos from private records",
    "summary": "Design a photo publishing workflow that separates private consent records from public copies, thumbnails and cached pages.",
    "readTime": "2 min read",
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
        "heading": "Turn constraints into architecture choices",
        "body": "A solutions architect records why one design fits a particular organization. A student club has many photo viewers but only two membership officers. Draw a public delivery path and a restricted administrative path. Identify which team maintains each and what happens when an officer graduates."
      },
      {
        "heading": "Workshop · Choose a storage design",
        "body": "A club needs a public photo gallery and a private membership list. Sketch two designs and show which component controls access to each kind of record."
      },
      {
        "heading": "Check your work",
        "body": "Trace a public photo request and a membership lookup separately. Explain one extra cost of isolation and one risk it removes."
      },
      {
        "heading": "Trace a single photo through publication",
        "body": "A club submits a team photo with a private consent form. The editor needs both. A visitor needs only the approved image and caption. Draw separate destinations for the original, the form and the public copy. Include thumbnails, because those smaller files may be created before an editor presses Publish."
      },
      {
        "heading": "Plan how a correction travels",
        "body": "Imagine approval is withdrawn after the homepage has been cached. List the pages and thumbnail sizes that refer to the image, then give each removal step an owner. Check the public gallery and the direct public image address after the change. Keep a private publication record so an automated gallery rebuild cannot quietly restore the photo."
      },
      {
        "heading": "Where to start learning",
        "body": "AWS Architecting Core — VPC design, IAM security, EC2 auto-scaling.\n\nHigh Availability & Serverless — AWS Lambda, DynamoDB, CloudFront CDN."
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
      "aws-cloud-roadmap"
    ],
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-learn-cloud-computing"
    ],
    "faqs": [
      {
        "question": "How do I choose between separate stores and a shared system?",
        "answer": "Compare operational overhead, the effect of a mistaken permission and the ease of deleting a member’s record. Two stores can make the boundary easier to explain but introduce two backup procedures. State the assumption that would reverse your recommendation, such as losing the team that maintains the second system."
      }
    ],
    "relatedArticleSlugs": [
      "solutions-architect-vs-devops-engineer"
    ],
    "reference": "https://sre.google/sre-book/service-level-objectives/",
    "checkpoint": {
      "question": "Only two officers need private membership data. Does every gallery page need a membership lookup?",
      "answer": "No, if photos are public and unrelated to member status. Removing an unnecessary dependency also lets public pages keep working when the administrative system is down."
    }
  },
  {
    "id": "g-become-sre",
    "slug": "how-to-become-an-sre",
    "title": "Site Reliability Engineer guide · Calculating a service error budget",
    "summary": "Calculate a service error budget, estimate the impact of a release and see how changing traffic alters the remaining allowance.",
    "readTime": "3 min read",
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
        "heading": "Measure the experience people rely on",
        "body": "A site reliability engineer needs a measurable promise. For a study portal, count a lesson request as successful only if it returns usable content within the agreed time. Exclude a visitor’s invalid URL only if the definition says so in advance. Choosing exclusions after seeing the result biases the report."
      },
      {
        "heading": "Workshop · Set a reliability goal",
        "body": "A study portal records 9,975 successful requests out of 10,000. Its target is 99.8% successful requests. Define which responses count before calculating."
      },
      {
        "heading": "Check your work",
        "body": "Only 20 failures fit the target. The observed 25 exceed the allowance by five. Write a release recommendation that acknowledges this difference."
      },
      {
        "heading": "Budget the remaining requests",
        "body": "Suppose the service promises 99.9% successful requests over a fixed month. At exactly 200,000 eligible requests, 200 failures consume the allowance. After 150 failures there are 50 left under that volume assumption. A deployment expected to generate 80 failures calls for a smaller trial or a safer release plan."
      },
      {
        "heading": "Explain why the denominator matters",
        "body": "If final traffic reaches only 160,000 requests, the allowance falls to 160. The team now has just ten failures to spare. Present the traffic forecast beside the consumed budget and update both during the month. A ten-minute outage at registration time may consume far more of a request-based budget than ten quiet minutes overnight."
      },
      {
        "heading": "Python example · A fixed 99.9% request target",
        "body": "# Each full thousand requests permits one failure.\ndef remaining(total_requests, failures):\n    return total_requests // 1000 - failures\n\nassert remaining(200_000, 150) == 50\nassert remaining(160_000, 150) == 10\nassert remaining(159_999, 160) == -1  # over budget"
      },
      {
        "heading": "Where to start learning",
        "body": "Measure availability — Log response times and status codes for a local demo service. Calculate the fraction of successful requests.\n\nSet a service objective — Pick a target success rate and calculate how many failures the service can tolerate in 10,000 requests.\n\nPractice recovery — Stop a local dependency, restore it and write a timeline of the incident with a prevention step."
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
      "site-reliability-engineer-roadmap"
    ],
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-learn-kubernetes"
    ],
    "faqs": [
      {
        "question": "Should a team halt every release when the allowance is exhausted?",
        "answer": "Use the agreed release policy and the risk of each change. Postponing a cosmetic redesign may leave room to fix the cause. A tested repair might reduce risk immediately. Explain the observation window, how many requests failed and when you will check recovery."
      }
    ],
    "relatedArticleSlugs": [
      "sre-vs-devops",
      "cloud-engineer-interview-prep"
    ],
    "reference": "https://sre.google/sre-book/service-level-objectives/",
    "checkpoint": {
      "question": "The next reporting window contains 50,000 requests at a 99.8% target. How many failures fit?",
      "answer": "The allowance is 0.2% of 50,000, or 100 failures. Record the window alongside that count. Mixing failures from yesterday with requests from today would produce an invalid comparison."
    }
  },
  {
    "id": "g-become-database-administrator",
    "slug": "how-to-become-a-database-administrator",
    "title": "Database Administrator guide · Proving that a database can be restored",
    "summary": "Rehearse a database restore with test records and measure both the data gap and the time until a user can run a complete report.",
    "readTime": "3 min read",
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
        "heading": "Define a successful recovery",
        "body": "A database administrator needs more evidence than a successful backup message. Before restoring, write down a known loan identifier, the current record count and the latest transaction that should be included. Work in a separate disposable database. Record the times for locating, restoring and verifying the backup independently."
      },
      {
        "heading": "Workshop · Rehearse a restore",
        "body": "Use a local database with fictional book loans. Save a backup, restore it to a separate test database and compare the contents."
      },
      {
        "heading": "Check your work",
        "body": "Check counts, outstanding balances and one joined query. Record elapsed time. A backup file alone does not demonstrate that the restore works."
      },
      {
        "heading": "Check what the restored database can answer",
        "body": "A backup job reports success at 02:00. A tutor needs the marks entered at 02:15. Recover the backup into an isolated practice environment and look for a known test record from before the backup and another from afterward. Without later recovery records, a healthy restore can still be too old."
      },
      {
        "heading": "Time the entire recovery exercise",
        "body": "Record when the rehearsal begins, when the database accepts connections and when a test user can open a complete grade report. A twelve-minute import followed by twenty minutes of application repair means the useful recovery took at least 32 minutes. Keep a record of the latest confirmed transaction and the remaining gap for the person deciding whether to reopen."
      },
      {
        "heading": "Where to start learning",
        "body": "Design a schema — Create tables for books, readers and loans. Use foreign keys to prevent invalid loans.\n\nMeasure query performance — Load sample records, run a query for overdue loans and compare its query plan before and after indexing the due date.\n\nVerify a backup — Restore a backup into a separate test database. Compare row counts and outstanding loans against the original."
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
      "database-administrator-roadmap"
    ],
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-learn-sql"
    ],
    "faqs": [
      {
        "question": "Why can matching row counts hide a failed restore?",
        "answer": "Two loans could have changed borrowers while the number of rows stayed constant. Check a join between students and loans, look for records with missing parents and verify a known recent change. Compare the recovered point in time against the amount of work the organization can afford to lose."
      }
    ],
    "relatedArticleSlugs": [
      "backend-system-design-interview",
      "data-engineer-vs-dba"
    ],
    "reference": "https://www.postgresql.org/docs/current/backup.html",
    "checkpoint": {
      "question": "A backup from 08:00 restores at 12:20 after a noon incident. What two intervals matter?",
      "answer": "The potential data gap is four hours if no later records can be replayed. The interval from the incident to restored service is twenty minutes if verification finished at 12:20. Each measures a different recovery concern."
    }
  },
  {
    "id": "g-become-network-engineer",
    "slug": "how-to-become-a-network-engineer",
    "title": "Network Engineer guide · Planning a network for two classrooms",
    "summary": "Count ports, plan for wireless access points and estimate the bandwidth needed when two classrooms download a file together.",
    "readTime": "2 min read",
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
        "heading": "Count usable addresses before choosing a subnet",
        "body": "A network engineer has to account for future devices as well as today’s desktops. Twenty computers and a gateway require at least 21 usable IPv4 addresses in each conventional classroom subnet. A /28 has 16 total addresses. A /27 gives 32 total and ordinarily 30 usable host addresses."
      },
      {
        "heading": "Workshop · Design two classroom networks",
        "body": "Draw two classrooms of 20 computers and one router in a network simulator. Give each room a separate address range and label the gateways."
      },
      {
        "heading": "Check your work",
        "body": "Demonstrate a same-room and cross-room connection. Explain why only the second path needs a router in this design."
      },
      {
        "heading": "Count connected equipment before choosing capacity",
        "body": "Each classroom has 24 student computers, a teaching station, a printer and a wireless access point. That is 27 wired connections per room before uplinks. A switch advertised with 24 ports cannot serve the whole room. Check whether the proposed uplinks share those ports and whether the access points need power from the switch."
      },
      {
        "heading": "Model the busiest five minutes",
        "body": "Suppose 48 students each download a 100 MB file in five minutes over one shared link. That is 4,800 MB in 300 seconds, about 128 megabits per second before overhead. Compare that average with available capacity. A synchronized start creates a higher peak, so rehearse with a representative class or stagger distribution."
      },
      {
        "heading": "Where to start learning",
        "body": "Map the network — Draw two classrooms and a router. Label each interface and its purpose.\n\nPlan addressing — Assign each room a separate subnet in a simulator. Record host ranges, masks and gateways.\n\nVerify connectivity — Test paths between simulated hosts. Correct a deliberately mistyped gateway and record the symptoms."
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
      "network-engineer-roadmap"
    ],
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-learn-system-architecture"
    ],
    "faqs": [
      {
        "question": "How can I check that my example ranges do not overlap?",
        "answer": "In a simulator, use 192.168.10.0/27 and 192.168.10.32/27. The first host range runs from .1 to .30 and the second from .33 to .62. Label both gateway interfaces. Trace one packet within a classroom and one between rooms, marking the first point where the paths differ."
      }
    ],
    "relatedArticleSlugs": [
      "cloud-engineer-interview-prep"
    ],
    "reference": "https://www.rfc-editor.org/rfc/rfc1878",
    "checkpoint": {
      "question": "Will a /27 still fit if a classroom grows to 30 computers plus one gateway?",
      "answer": "No. A conventional /27 has 30 usable addresses, but you need 31. A /26 offers 62 usable addresses. Check the neighboring allocation before expanding an existing subnet."
    }
  },
  {
    "id": "g-become-qa-engineer",
    "slug": "how-to-become-a-qa-engineer",
    "title": "QA engineer · Testing a seat booking limit",
    "summary": "Test a booking limit with cancellations, retries and competing requests. Turn the first inconsistent result into a reproducible QA report.",
    "readTime": "2 min read",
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
        "heading": "Choose cases that reveal different mistakes",
        "body": "A QA engineer converts a promise into observable outcomes. For one to six seats inclusive, a common mistake is accepting only values strictly between those limits. Checking just three seats would miss both failures. Ask whether whitespace, decimals and missing values should be treated as invalid or corrected automatically."
      },
      {
        "heading": "Workshop · Find a boundary defect",
        "body": "A booking form allows between one and six seats. Write expected results for zero, one, six, seven, an empty field and a fractional value before using it."
      },
      {
        "heading": "Check your work",
        "body": "Report one discrepancy with reproduction steps and expected behavior. Repeat the boundary cases after the fix to show what stayed correct."
      },
      {
        "heading": "A cancellation makes the boundary move",
        "body": "Set a practice room to two seats. Book Ali and June, reject a third booking, cancel June and try again. The third student should now succeed. Repeat June’s cancellation and try to add a fourth student. If the app increments a counter on every cancellation, it may sell a seat that does not exist."
      },
      {
        "heading": "Give the developer a precise failure report",
        "body": "Record each action beside the expected roster and remaining capacity. Capture the first row where they disagree. If the counter says one place remains while the roster already contains two active names, include both observations. A screenshot of the final error alone loses the sequence that made the bug reproducible."
      },
      {
        "heading": "Where to start learning",
        "body": "Manual Testing & Bug Logging — Test cases, reproduction steps, Jira bug reporting.\n\nAutomated E2E Testing (Playwright / Cypress) — Writing automated test suites in JavaScript/Python."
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "debugging-mindset-and-strategies"
    ],
    "faqs": [
      {
        "question": "How would I write a useful defect report?",
        "answer": "“Six seats rejected” is a start. Add the version, fixture with at least six seats available, exact input, action and message. Verify that five succeeds on the same fixture. This separates a limit error from a sold-out event and gives the developer a short regression test."
      }
    ],
    "relatedArticleSlugs": [
      "qa-engineer-vs-software-developer",
      "customer-support-to-qa-engineer"
    ],
    "reference": "https://www.w3.org/WAI/test-evaluate/",
    "checkpoint": {
      "question": "A seven-seat request is rejected. Is that enough to prove the upper boundary works?",
      "answer": "Also verify that six succeeds under the same availability conditions. A system rejecting both values would pass the seven-seat test while preventing a valid booking."
    }
  },
  {
    "id": "g-become-ux-designer",
    "slug": "how-to-become-a-ux-designer",
    "title": "UX/UI Designer guide · Observing how students choose a class",
    "summary": "Run a course selection usability test, observe when students notice conflicts and evaluate a revised design with a fresh task.",
    "readTime": "2 min read",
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
        "heading": "Write a task that does not give away the answer",
        "body": "A UX designer can bias a test by naming the control they hope people will use. Instead of telling a participant to click the time filter, ask them to find an elective that fits between lunch and a Tuesday lab. Record what they try first and where they pause."
      },
      {
        "heading": "Workshop · Observe a registration task",
        "body": "Draw two versions of a course picker. Ask a volunteer to find a class that fits Tuesday afternoon without explaining either design."
      },
      {
        "heading": "Check your work",
        "body": "Record the first mistaken click and the label that caused confusion. Change one element and run a second walkthrough before making any claim about usability."
      },
      {
        "heading": "Give the participant a constraint, not a route",
        "body": "Prepare two classes with similar names. One fits the student’s timetable but has a prerequisite. The other is open to beginners but overlaps a lab. Ask a new student to find a class they can attend and explain their choice. An accurate answer may be that neither works."
      },
      {
        "heading": "Watch where the decision changes",
        "body": "Write down when the participant first notices each constraint. If they discover the lab conflict only after choosing a class, move meeting times into the comparison list and test with a fresh pair of courses. Track whether the next participant can rule out a conflict before opening the details. A faster click on an unsuitable class is a poor outcome."
      },
      {
        "heading": "Where to start learning",
        "body": "Design Principles & Hierarchy — Typography, grid layouts, color theory.\n\nFigma Mastery — Frames, auto-layout, components, variants.\n\nUser Research & Prototyping — Wireframing, user testing, interactive prototypes."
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-learn-ux-ui-design"
    ],
    "faqs": [
      {
        "question": "What if a participant says the screen was easy after getting stuck?",
        "answer": "Keep the comment and the observation as separate evidence. A participant might feel confident after recovering. Measure whether they finished without hints and quote the term that confused them. Test a revised label with another person before recommending a larger redesign."
      }
    ],
    "relatedArticleSlugs": [
      "teacher-to-ux-designer",
      "ux-ui-design-interview-prep"
    ],
    "reference": "https://www.w3.org/WAI/test-evaluate/involving-users/",
    "checkpoint": {
      "question": "One participant cannot find the filter and another uses it instantly. What should you record?",
      "answer": "Keep both task paths and relevant context such as device size and prior familiarity. Two observations suggest a design question. They cannot establish the percentage of all students who will fail."
    }
  },
  {
    "id": "g-become-product-designer",
    "slug": "how-to-become-a-product-designer",
    "title": "Product Designer guide · Designing reminders that students can undo",
    "summary": "Design an undo flow for recurring reminders, including late corrections, expired notifications and a single missed occurrence.",
    "readTime": "2 min read",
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
        "heading": "Map the states around the happy path",
        "body": "A product designer considers what happens after someone taps a button. A reminder begins as an idea, becomes scheduled, may be postponed and can expire. Sketch how the screen explains each transition. Pay particular attention to deadlines that change after someone has already set a reminder."
      },
      {
        "heading": "Workshop · Reduce missed deadlines",
        "body": "Sketch a reminder screen for a student with two deadlines. Offer both a quick reminder and a way to change the date."
      },
      {
        "heading": "Check your work",
        "body": "Show the empty, scheduled and overdue states. Explain why a student might dismiss a reminder and what you would measure before adding more notifications."
      },
      {
        "heading": "Undo needs a deadline the system can honor",
        "body": "A student dismisses a reminder just as the bus arrives. A temporary Undo button helps for a few seconds. The student may notice the mistake only after sitting down, long after that button disappears. Sketch a second route through reminder history and decide how far back a reminder can be restored."
      },
      {
        "heading": "Restore the right thing",
        "body": "A weekly lab reminder has one occurrence today and another next Thursday. Dismissing today should leave next Thursday alone. Show the actual date in the confirmation. Restore today’s item after its original time has passed and offer a new time. Reopening a past reminder should never silently schedule a second copy of the entire series."
      },
      {
        "heading": "Where to start learning",
        "body": "UX/UI Foundations — Visual design, auto-layout, components.\n\nProduct Strategy & Analytics — User retention metrics, design sprints."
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-learn-figma"
    ],
    "faqs": [
      {
        "question": "What should happen when a deadline moves earlier?",
        "answer": "If the reminder now falls after the deadline, show the conflict and offer an earlier time. Keep a visible way to dismiss it. In a usability session, ask the student to correct a reminder and then undo that change. A polished first screen tells you little about recovery."
      }
    ],
    "relatedArticleSlugs": [
      "ux-designer-vs-product-designer",
      "graphic-designer-to-product-designer"
    ],
    "reference": "https://www.w3.org/WAI/test-evaluate/involving-users/",
    "checkpoint": {
      "question": "A reminder fires twice after a deadline changes. Which state transition needs attention?",
      "answer": "Inspect the handoff between cancelling the old schedule and creating its replacement. Record the old and new identifiers. A screen that displays only the latest date can hide an earlier scheduled notification."
    }
  },
  {
    "id": "g-become-product-manager",
    "slug": "how-to-become-a-product-manager",
    "title": "Product Manager guide · Deciding whether a tutoring app needs reminders",
    "summary": "Evaluate a tutoring reminder feature using missed-session reasons, recovered appointments and the cost of extra notifications.",
    "readTime": "2 min read",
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
        "heading": "Test the explanation before funding a feature",
        "body": "A product manager connects a measurable problem with a plausible cause. Missed sessions could mean forgotten appointments, timetable clashes or confusing cancellation rules. Each suggests a different response. Interview people about an actual missed session and record the last point at which they could have changed the outcome."
      },
      {
        "heading": "Workshop · Choose what to build first",
        "body": "A tutoring app gets requests for group chat and calendar reminders. Interview two potential users about their last missed session."
      },
      {
        "heading": "Check your work",
        "body": "Write one assumption behind each feature. Choose the smallest experiment that could change your decision and define a result that would make you stop."
      },
      {
        "heading": "Find out why appointments are missed",
        "body": "Of 30 missed sessions in a fictional week, 12 students report forgetting, eight report timetable conflicts and ten give no reason. A reminder directly addresses one explanation. It might also encourage earlier cancellations, which can free a place even when attendance stays flat."
      },
      {
        "heading": "Count the seats another student actually uses",
        "body": "Track whether a cancelled slot gets booked again and whether the replacement attends. If eight slots are released, five rebooked and three attended, report three recovered sessions. Compare similar tutoring hours with and without the reminder, and monitor opt-outs. Decide in advance whether the improvement is worth the extra interruptions for students who already attend."
      },
      {
        "heading": "Where to start learning",
        "body": "Product Discovery & Strategy — Customer interviews, value proposition design.\n\nAgile Prioritization & PRDs — Writing user stories, Jira sprint backlogs.\n\nData-Driven Product Analytics — Tracking DAU/MAU, retention, funnels."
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-learn-project-management"
    ],
    "faqs": [
      {
        "question": "How would a small pilot change the decision?",
        "answer": "With volunteers, compare a clear confirmation message against the usual booking process. Track attendance, timely cancellations and unwanted notifications. If cancellations rise but empty seats fall because tutors can rebook them, the pilot may still help. Define the intended outcome before looking at results."
      }
    ],
    "relatedArticleSlugs": [
      "product-manager-vs-project-manager",
      "marketing-to-product-marketing"
    ],
    "reference": "https://www.scrumguides.org/scrum-guide.html",
    "checkpoint": {
      "question": "Reminders improve attendance but many people opt out. How should you interpret the pilot?",
      "answer": "Report both outcomes and inspect whether message frequency or timing drove opt-outs. Try a lower-frequency alternative. A short-term gain can reduce the future audience if many recipients leave."
    }
  },
  {
    "id": "g-become-project-manager",
    "slug": "how-to-become-a-project-manager",
    "title": "Project Manager guide · Scheduling an event around dependencies",
    "summary": "Map event dependencies, identify the last possible rehearsal slot and choose when to switch to backup equipment.",
    "readTime": "2 min read",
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
        "heading": "Calculate the earliest possible finish",
        "body": "A project manager separates effort from elapsed time. Venue approval takes three days and speaker confirmation takes two. Start them together. Promotion takes two more days and requires both approvals. With no other constraints the earliest finish is day five, even though the tasks require seven days of work."
      },
      {
        "heading": "Workshop · Plan a campus event",
        "body": "Break an event into venue approval, speaker confirmation, promotion and registration. Give each activity an owner and list its dependencies."
      },
      {
        "heading": "Check your work",
        "body": "Move venue approval back three days. Identify which tasks can continue and explain the updated delivery date to the organizer."
      },
      {
        "heading": "The last available rehearsal slot",
        "body": "A Friday showcase needs a two-day equipment setup followed by a one-day rehearsal. The venue opens on Tuesday, leaving Tuesday and Wednesday for setup and Thursday for rehearsal. Posters can be printed on Wednesday by another team. Finishing them early will not recover a lost setup day."
      },
      {
        "heading": "Agree on a decision before the delay",
        "body": "A supplier now expects to deliver on Wednesday. Ask whether setup can begin off-site or whether a smaller equipment list fits into one day. Set a Tuesday decision time for switching to borrowed equipment. Put the supplier contact, fallback owner and final rehearsal time on the same schedule so everyone knows which answer changes the plan."
      },
      {
        "heading": "Where to start learning",
        "body": "Agile & Scrum Principles — Sprint ceremonies, standups, retrospectives.\n\nJira & Resource Scheduling — Managing sprint tickets and Gantt charts."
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-learn-project-management"
    ],
    "faqs": [
      {
        "question": "Which delay matters first?",
        "answer": "A one-day speaker delay uses the available slack and still allows promotion after day three. A one-day venue delay moves the finish to day six. Draw those alternatives before promising a date. If one person must perform both tasks, revisit the assumption that they can overlap."
      }
    ],
    "relatedArticleSlugs": [
      "product-manager-vs-project-manager",
      "freelancing-as-a-new-developer"
    ],
    "reference": "https://www.atlassian.com/agile/project-management",
    "checkpoint": {
      "question": "Venue approval now takes four days and speaker confirmation takes five. Promotion still takes two. When can you finish?",
      "answer": "With both prerequisites starting together, promotion begins after day five and finishes after day seven. The speaker is now on the critical path. Speeding up the venue alone cannot bring the finish forward."
    }
  },
  {
    "id": "g-become-technical-writer",
    "slug": "how-to-become-a-technical-writer",
    "title": "Technical Writer guide · Writing a first API request for a new reader",
    "summary": "Write a first API request that explains empty results, missing records and the setup steps a new developer needs.",
    "readTime": "2 min read",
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
        "heading": "Give readers a visible definition of success",
        "body": "A technical writer helps readers recognize a correct result. For a fictional timetable service, show the course identifier before describing optional filters. Explain that a successful response contains a list of sessions, each with a weekday and room. Keep the first example short enough to inspect without scrolling."
      },
      {
        "heading": "Workshop · Document a first request",
        "body": "Write a quick start for an imaginary timetable API. Give a sample course identifier, response fields and an example of an empty schedule."
      },
      {
        "heading": "Check your work",
        "body": "Ask a reader to find the next lecture using only the page. Replace the first unexplained term and document what a missing course returns."
      },
      {
        "heading": "Make a first request teach the response",
        "body": "Use an invented library API. A reader asks for GET /books/17 and receives a title plus an empty list of available copies. Explain that the book exists and all copies may be out. A missing catalog record is a different case. Give readers one stable sample identifier for each outcome."
      },
      {
        "heading": "Test the instructions without your own environment",
        "body": "Start with a clean terminal and follow only the published steps. If the first command assumes a base address, show where to set it. Ask a classmate to find the book title in the response and decide whether a copy is available. A successful status alone cannot show whether the reader understood what to do next."
      },
      {
        "heading": "Where to start learning",
        "body": "Technical Writing Fundamentals — Writing clear developer documentation and user guides.\n\nDocs-as-Code & Git — Managing Markdown docs in GitHub repositories."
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-learn-markdown"
    ],
    "faqs": [
      {
        "question": "How do I explain an empty list and an unknown course?",
        "answer": "A known course may have no scheduled sessions, so return an empty list and explain when to check again. An unknown course needs a different message that helps the reader check the identifier. Show both examples beside the successful one so readers can diagnose their own result."
      }
    ],
    "relatedArticleSlugs": [
      "technical-writer-interview-prep",
      "how-to-contribute-to-open-source"
    ],
    "reference": "https://developers.google.com/tech-writing",
    "checkpoint": {
      "question": "A reader copies the first API example successfully but cannot find the next class. What is missing?",
      "answer": "Add the step that interprets the response. Identify the date and time zone, say whether sessions are sorted and show which entry qualifies. A successful request is only part of the reader’s task."
    }
  },
  {
    "id": "g-become-business-analyst",
    "slug": "how-to-become-a-business-analyst",
    "title": "Business Analyst guide · Making an approval delay measurable",
    "summary": "Measure approval delays by separating queue time from applicant waiting time, including a worked example with a returned invoice.",
    "readTime": "2 min read",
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
        "heading": "Separate waiting time from work time",
        "body": "A business analyst might discover that a three-day delay contains only twelve minutes of staff work. Draw each handoff and mark when a request arrives and leaves. If most time passes before the first review, a faster form alone may barely change the overall wait."
      },
      {
        "heading": "Workshop · Turn a complaint into a requirement",
        "body": "A department says approval takes too long. Draw the current process and separate time spent waiting for signatures from time spent reviewing forms."
      },
      {
        "heading": "Check your work",
        "body": "Write a measurable acceptance test for a complete request and a second one for missing paperwork. Explain where the timer starts and stops."
      },
      {
        "heading": "Stop the clock when the request leaves the queue",
        "body": "A form arrives Monday at 09:00. At 11:00 an approver requests a missing invoice. The applicant supplies it Tuesday at 10:00 and approval follows at noon. Total elapsed time is 27 hours. The request spent four hours with the approval team and 23 awaiting the applicant, assuming continuous elapsed hours."
      },
      {
        "heading": "Choose a metric both sides recognize",
        "body": "Keep end-to-end time for the applicant’s experience and queue time for staffing decisions. If working hours matter, agree on a calendar before comparing departments. Reopen the same request twice in a test and check that both waiting intervals are counted once. A single “last updated” field cannot recover that history."
      },
      {
        "heading": "Where to start learning",
        "body": "Requirements Gathering & Flowcharts — Writing BRDs and process flow diagrams.\n\nSQL & Data Reporting — Extracting data and auditing operational metrics."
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-learn-excel"
    ],
    "faqs": [
      {
        "question": "What makes a requirement testable?",
        "answer": "“Review faster” has no finish line. For a practice target, require a decision within two working days of receiving a complete form. Define the working calendar and who marks a form complete. Track incomplete forms separately so requests cannot disappear from the report by changing their label."
      }
    ],
    "relatedArticleSlugs": [
      "business-analyst-interview-prep",
      "operations-to-business-analyst"
    ],
    "reference": "https://www.atlassian.com/agile/project-management",
    "checkpoint": {
      "question": "A missing document arrives one day later. When does the approval clock begin?",
      "answer": "Under a complete-form rule, start when the missing document is received and verified. Record the original submission as well so you can measure the applicant’s total wait independently."
    }
  },
  {
    "id": "g-become-systems-analyst",
    "slug": "how-to-become-a-systems-analyst",
    "title": "Systems Analyst guide · Tracing a student status across two systems",
    "summary": "Trace student status changes across two systems and design a reconciliation rule for delayed, repeated or missing messages.",
    "readTime": "2 min read",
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
        "heading": "Find who owns the fact",
        "body": "A systems analyst asks which application can change enrollment and which only displays a copy. Document the shared identifier, update frequency and meaning of each status. “Inactive” might mean no current term in one system and an unpaid balance in another. Agree on definitions before proposing a synchronization fix."
      },
      {
        "heading": "Workshop · Resolve inconsistent records",
        "body": "The library lists a student as inactive while registration shows active enrollment. Draw both systems, their identifiers and the update schedule."
      },
      {
        "heading": "Check your work",
        "body": "Trace a late enrollment through the next synchronization. Identify which system owns enrollment status and how a delayed event should be handled."
      },
      {
        "heading": "A late message can undo a correction",
        "body": "The registrar issues status revision 18 for a withdrawal and revision 19 for reinstatement. The learning portal receives 19 first. If it treats the last arrival as the latest decision, the subsequent delivery of 18 removes access from a reinstated student."
      },
      {
        "heading": "Write a reconciliation rule",
        "body": "Store the last applied revision for each enrollment and record older arrivals without reapplying them. This works for complete status snapshots. If each message describes only a change, a missing earlier event may matter. Ask the registrar for the current authoritative record when a gap appears. Test the same revision twice and confirm it triggers only one notification."
      },
      {
        "heading": "Where to start learning",
        "body": "Interview a user — Ask a student to describe course enrollment. Record each decision and delay.\n\nMap information flows — Draw how the course catalog, student records and timetable share data. Identify the owner of each field.\n\nDefine acceptance tests — Write expected outcomes for a full class, a schedule clash and successful enrollment. Review with a student."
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
      "systems-analyst-roadmap"
    ],
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-learn-system-architecture"
    ],
    "faqs": [
      {
        "question": "What happens when updates arrive out of order?",
        "answer": "A withdrawal recorded at 10 am might arrive after a reinstatement recorded at noon. If the receiver simply accepts the last message to arrive, the account ends up inactive. Include the source revision with each update and describe how to reconcile a missing revision."
      }
    ],
    "relatedArticleSlugs": [
      "systems-analyst-vs-business-analyst",
      "operations-to-business-analyst"
    ],
    "reference": "https://www.onetonline.org/",
    "checkpoint": {
      "question": "Two systems use different identifiers for the same student. Can a name match fix it?",
      "answer": "A name may be shared or changed. Establish a maintained mapping between authoritative identifiers. Treat unmatched records as review items and test the mapping with two fictional students who share a name."
    }
  },
  {
    "id": "g-become-digital-marketer",
    "slug": "how-to-become-a-digital-marketer",
    "title": "Digital Marketing Specialist guide · Choosing a campaign metric for a student club",
    "summary": "Compare email and poster campaigns using visits, registrations and attendance. Decide how to credit people who saw both.",
    "readTime": "2 min read",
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
        "heading": "Start with the constraint on the next campaign",
        "body": "A digital marketer must decide where the next hour of effort goes. If the club has an existing mailing list, a reminder may reach a small audience cheaply. A public campaign might reach students who have never heard of the club. A single conversion percentage cannot describe both benefits."
      },
      {
        "heading": "Workshop · Compare two campaign outcomes",
        "body": "A student club receives 12 signups from 120 email visits and 18 from 300 social visits. Decide which channel converts a larger share."
      },
      {
        "heading": "Check your work",
        "body": "Email converts 10% and social converts 6%. Describe why total signups, conversion rate and acquisition cost could support different decisions."
      },
      {
        "heading": "Follow the campaign through the door",
        "body": "A club shares a workshop through email and posters. Email attracts 80 visits, 24 registrations and 12 attendees. Posters attract 40 visits, 16 registrations and 14 attendees. Email wins on visits. Posters bring two more people to the workshop from half the visits. Neither observation tells you what would have happened without promotion."
      },
      {
        "heading": "Account for people who saw both invitations",
        "body": "A student scans the poster and later follows the email link to register. Decide whether your report credits the first visit or the final registration link. Count the student once in the attendance total. Keep an unknown source category for direct visits and compare how much the conclusion depends on that choice."
      },
      {
        "heading": "Where to start learning",
        "body": "SEO & Content Strategy — Keyword research, search intent, on-page SEO.\n\nPaid Acquisition & Analytics — Google Search Ads, conversion funnel analysis."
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-learn-data-analysis"
    ],
    "faqs": [
      {
        "question": "How do I compare campaigns that reach the same student?",
        "answer": "Choose an attribution rule before adding channel totals. A student might see a post, click an email and register once. Keep the unique registration count separate from the count of visits. Report how different rules credit that same signup and whether the decision changes."
      }
    ],
    "relatedArticleSlugs": [
      "seo-specialist-vs-digital-marketer",
      "marketing-to-product-marketing"
    ],
    "reference": "https://www.onetonline.org/",
    "checkpoint": {
      "question": "Email now brings 150 visits and 12 signups. Did the campaign improve?",
      "answer": "The conversion rate falls to 8% from 10%, while the number of signups is unchanged. Whether that matters depends on the cost of the additional visits and the goal of the campaign."
    }
  },
  {
    "id": "g-become-seo-specialist",
    "slug": "how-to-become-an-seo-specialist",
    "title": "SEO Specialist guide · Matching a SQL lesson to a search question",
    "summary": "Match a SQL lesson to a search question and diagnose why clicks can rise while the overall click-through rate falls.",
    "readTime": "2 min read",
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
        "heading": "Identify the action behind the query",
        "body": "An SEO specialist distinguishes someone looking for a definition from someone trying to produce a result. Look at a proposed page through the eyes of a student stuck on a join. A glossary may define the operation accurately while failing to show why a person with no orders disappeared."
      },
      {
        "heading": "Workshop · Match a page to intent",
        "body": "Compare the questions “what is SQL” and “practice SQL joins”. Write a title, opening paragraph and next action for each audience."
      },
      {
        "heading": "Check your work",
        "body": "Give a reader the two titles without the pages. Check whether they can pick the practice exercise and identify what they will learn."
      },
      {
        "heading": "Read the question behind a SQL search",
        "body": "“Count orders per customer” can mean a list of buyers or a list of everyone, including people who bought nothing. Put a customer with no orders in the opening dataset. A reader who needs the second interpretation can immediately tell whether the lesson addresses it."
      },
      {
        "heading": "Diagnose a misleading improvement",
        "body": "Suppose the page receives 20 clicks from 400 appearances one week and 24 from 800 the next. Clicks increased, while the click rate fell from 5% to 3%. Check which queries gained visibility before rewriting the title. A broader set of beginner searches can change the average even when the original query continues to perform well."
      },
      {
        "heading": "Where to start learning",
        "body": "Keyword Research & Search Intent — Identifying high-converting keyword targets.\n\nTechnical SEO Audits — Resolving crawl errors, canonical tags, speed tuning."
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-learn-seo"
    ],
    "faqs": [
      {
        "question": "How can I check that a new title helped?",
        "answer": "Compare impressions, clicks and query mix for the same URL in Search Console across comparable periods. Separate definition queries from practice queries. More visits from people looking for a different answer can mask a decline in the audience the lesson was designed for."
      }
    ],
    "relatedArticleSlugs": [
      "seo-specialist-vs-digital-marketer"
    ],
    "reference": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
    "checkpoint": {
      "question": "Clicks rise from 20 to 30 while impressions double from 200 to 400. How did click-through rate change?",
      "answer": "It fell from 10% to 7.5%. The page gained visits but attracted clicks on a smaller share of appearances. Compare queries and position before assigning the change to the title."
    }
  },
  {
    "id": "g-become-content-strategist",
    "slug": "how-to-become-a-content-strategist",
    "title": "Content Strategist guide · Planning a series that avoids duplicate pages",
    "summary": "Plan two related SQL lessons, test where their examples overlap and decide whether to combine them or link them together.",
    "readTime": "2 min read",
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
        "heading": "Assign each page one job",
        "body": "A content strategist can turn a broad topic into a sequence of decisions. A student choosing a language needs tradeoffs. A student who chose Python needs a first runnable program. A student who wrote one needs a debugging checklist. Record the entry question and desired next action for each page."
      },
      {
        "heading": "Workshop · Plan a connected series",
        "body": "Map three recurring student questions to an introductory article, a worked example and a checklist. Give each page a distinct purpose."
      },
      {
        "heading": "Check your work",
        "body": "Trace a reader from a broad question to one completed action. Merge overlapping outlines and identify where a link would help."
      },
      {
        "heading": "Give two editors different promises",
        "body": "One editor proposes “SQL joins for beginners” and another proposes “Why my customer count doubled.” Both use customers and orders. The first lesson should help someone choose a join. The second should help someone diagnose a report after choosing one. Give each a different opening question and expected output."
      },
      {
        "heading": "Use the sample data as an editorial test",
        "body": "Ask both writers to sketch their smallest dataset. The join lesson needs an unmatched customer. The counting lesson needs one customer with several orders. If both drafts end up explaining the same missing row with the same query, merge them. If their tests differ, link directly from the relevant mistake to the diagnostic lesson."
      },
      {
        "heading": "Where to start learning",
        "body": "Audit existing pages — List ten posts with their audience, purpose and date. Flag overlaps and missing topics.\n\nPlan a series — Turn three recurring reader questions into briefs with a headline, evidence and a next action.\n\nEvaluate a draft — Ask two readers to find the next event in your draft. Revise the page based on where they got stuck."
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
      "content-strategist-roadmap"
    ],
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-learn-communication"
    ],
    "faqs": [
      {
        "question": "When should two drafts become one?",
        "answer": "If both drafts answer the same question with the same example, compare the best explanation from each and combine them. Keep separate pages when a reader could complete one task but still genuinely need the other. Link directly to the next action in the sequence."
      }
    ],
    "relatedArticleSlugs": [
      "seo-specialist-vs-digital-marketer"
    ],
    "reference": "https://www.writethedocs.org/guide/",
    "checkpoint": {
      "question": "Two editors propose separate beginner Python roadmaps. How do you decide whether to publish both?",
      "answer": "Write the task a reader should complete after each draft. If both take the reader from installation to the same first script, combine them. A second piece can instead solve a distinct problem such as debugging file input."
    }
  },
  {
    "id": "g-become-it-support-specialist",
    "slug": "how-to-become-an-it-support-specialist",
    "title": "IT Support Specialist guide · Documenting a printer problem another technician can solve",
    "summary": "Narrow a printing issue with a test document and write a handover that preserves useful details without exposing private files.",
    "readTime": "2 min read",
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
        "heading": "Narrow the scope with one observation at a time",
        "body": "An IT support specialist starts by finding out who is affected. A paused local queue can prevent one student from printing while others succeed. A whole classroom reporting the same problem suggests a shared dependency. Record the last successful action and avoid changing several settings at once."
      },
      {
        "heading": "Workshop · Write a useful support ticket",
        "body": "Use a simulated printer queue that is paused. Record the exact symptom, environment, impact and checks performed in order."
      },
      {
        "heading": "Check your work",
        "body": "Have a classmate follow the note. Verify the test page prints, then document the resolution and when the issue should be escalated."
      },
      {
        "heading": "Separate the waiting document from the printer",
        "body": "A student sends a twelve-page report and sees no output. A test page from the same computer prints immediately. That result narrows the investigation, but it does not prove the original document is damaged. The report might request a paper size the printer is waiting for."
      },
      {
        "heading": "Record what changed between attempts",
        "body": "Use a disposable one-page document with the same paper settings. If the printer asks for a different tray, note the requested size and the size actually loaded. Record the queue name, time and visible message without including the student’s report. Confirm that pending copies have been handled before asking the student to send the report again."
      },
      {
        "heading": "Where to start learning",
        "body": "Record a ticket — Document a simulated printing issue. Include expected behavior, device details and impact.\n\nIsolate the issue — Check the selected printer, queue and connection separately. Record the outcome of each check.\n\nWrite a reusable fix — Turn your findings into a short checklist with an escalation point. Ask a classmate to try it."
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
      "it-support-specialist-roadmap"
    ],
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-learn-communication"
    ],
    "faqs": [
      {
        "question": "When is the ticket ready to close?",
        "answer": "Seeing “ready” on screen is only partial evidence. Check that a harmless test page reaches the expected printer and that the user can repeat the task. Record the successful action, any settings restored and the condition that would justify reopening the ticket."
      }
    ],
    "relatedArticleSlugs": [
      "sales-to-tech-account-manager"
    ],
    "reference": "https://www.bls.gov/ooh/computer-and-information-technology/",
    "checkpoint": {
      "question": "The test page works but a particular document still fails. What should the ticket say?",
      "answer": "Record that basic printing works and the original symptom remains. Try a harmless example with similar formatting to isolate the document issue. Avoid attaching the user’s private file to a public report."
    }
  },
  {
    "id": "g-learn-javascript",
    "slug": "how-to-learn-javascript",
    "title": "JavaScript · Filtering a course catalog",
    "summary": "Filter a JavaScript course catalog by multiple words across title and category, then check spaces, punctuation and empty queries.",
    "readTime": "3 min read",
    "category": "Skill Guides",
    "tags": [
      "JavaScript",
      "Skill Guide",
      "Web Development"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Keep one source of truth",
        "body": "JavaScript’s filter method builds a new array containing the items that pass a test. A search box needs to run that test against the full catalog each time. If you replace the catalog with the last result, deleting letters cannot bring back a course you already removed."
      },
      {
        "heading": "Workshop · Filter a course list",
        "body": "Build a search field that filters course titles while the user types. Normalize spaces and letter case before comparing text."
      },
      {
        "heading": "JavaScript example",
        "body": "const titles = [\"Data Science\", \"Logic\", \"Databases\"];\nfunction search(query) {\n  const term = query.trim().toLowerCase();\n  return titles.filter(t => t.toLowerCase().includes(term));\n}\nconsole.log(search(\" DATA \"));\n// [\"Data Science\", \"Databases\"]"
      },
      {
        "heading": "Check your work",
        "body": "Compare the results for “data”, “ DATA ” and an empty query. Clearing the input should restore every course in its original order."
      },
      {
        "heading": "Search across words in different fields",
        "body": "A catalog lists “Introduction to Drawing” under Design. A student searches for “design drawing.” Testing the entire phrase against the title returns nothing. Decide whether every word must appear somewhere in the record. For that rule, combine the title and category, normalize case, split the trimmed query on whitespace and check every term against the combined string."
      },
      {
        "heading": "Make the edge cases visible",
        "body": "Try “drawing design,” two spaces between words, a blank query and “redesign.” The first two should agree. A blank query should restore the catalog. Substring matching also finds “design” inside “redesign.” If that surprises students, compare whole words and document how you treat punctuation in course names such as C++."
      },
      {
        "heading": "JavaScript example · Match every term",
        "body": "const courses = [\n  {title: \"Introduction to Drawing\", category: \"Design\"},\n  {title: \"Drawing Graphs\", category: \"Math\"}\n];\nfunction findCourses(input) {\n  const terms = input.trim().toLowerCase().split(/\\s+/);\n  return courses.filter(course => {\n    const text = (course.title + \" \" + course.category).toLowerCase();\n    return terms.every(term => text.includes(term));\n  });\n}\nconsole.assert(findCourses(\" design  DRAWING \").length === 1);\nconsole.assert(findCourses(\"\").length === 2);"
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
        "question": "Why does a blank query restore every title?",
        "answer": "Every string includes the empty string. After trimming whitespace, an empty query therefore matches every entry. Make that behavior deliberate. If your product should show suggestions instead, branch before filtering and test a query made entirely of spaces."
      }
    ],
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-become-a-frontend-developer"
    ],
    "relatedArticleSlugs": [
      "frontend-system-design-interview",
      "how-to-choose-your-first-programming-language"
    ],
    "reference": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter",
    "checkpoint": {
      "question": "What will the query “base” return from Data Science, Logic and Databases?",
      "answer": "Only Databases. The match can occur inside a title. If the requirement changes to matching the beginning of a title, use a prefix test and keep this query as a case that distinguishes the two behaviors."
    }
  },
  {
    "id": "g-learn-typescript",
    "slug": "how-to-learn-typescript",
    "title": "TypeScript · Representing loading, failure and success",
    "summary": "Represent loading, errors and successful empty responses in TypeScript. Add a refreshing state and find unhandled branches.",
    "readTime": "2 min read",
    "category": "Skill Guides",
    "tags": [
      "TypeScript",
      "Skill Guide",
      "JavaScript"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Make invalid combinations hard to express",
        "body": "A loading flag, an error string and a list of rows can describe contradictory states. A discriminated union gives each state a distinct label and only the data it can actually use. Checking that label tells TypeScript which properties are safe to read."
      },
      {
        "heading": "Workshop · Model request states",
        "body": "Represent a request as loading, success or failure using a discriminated union. Give only the success case a rows property."
      },
      {
        "heading": "TypeScript example",
        "body": "type State = { kind: \"waiting\" }\n  | { kind: \"ready\"; rows: string[] }\n  | { kind: \"failed\"; reason: string };\n\nfunction label(s: State) {\n  if (s.kind === \"waiting\") return \"Loading\";\n  if (s.kind === \"failed\") return s.reason;\n  return s.rows.length + \" results\";\n}"
      },
      {
        "heading": "Check your work",
        "body": "Try reading rows before checking the state. The compiler should flag that access. Add a branch for each state and explain why the warning disappears."
      },
      {
        "heading": "A successful response can contain zero rows",
        "body": "Consider a timetable search that returns an empty array on Friday. A screen that treats an empty array as a reason to keep loading will leave the student waiting forever. Give the successful result a tag and a required rows field. Inside that branch, use the length to decide whether to show a timetable or a message about Friday."
      },
      {
        "heading": "Add a state you forgot to design",
        "body": "Introduce a refreshing state that keeps yesterday’s rows visible while the next request runs. A switch that assigns its unhandled value to never will now expose missing decisions during type checking. Decide whether the old results can still be selected and label them clearly until the refresh succeeds."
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
        "question": "Why keep a successful empty result separate from loading?",
        "answer": "An empty result tells someone to widen the search. A loading result tells them to wait. If both look like an empty array the interface can flash an incorrect message while a request is still in flight. Test both states independently."
      }
    ],
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-learn-javascript"
    ],
    "relatedArticleSlugs": [
      "how-to-choose-your-first-programming-language"
    ],
    "reference": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "checkpoint": {
      "question": "The server returns JSON with an unexpected field. Will the TypeScript union reject it automatically?",
      "answer": "No. TypeScript checks your program during development. Data crossing a network boundary still needs runtime validation before you treat it as one of your known states."
    }
  },
  {
    "id": "g-learn-html-css",
    "slug": "how-to-learn-html-css",
    "title": "HTML5 & CSS3 · Creating an accessible timetable",
    "summary": "Build an accessible HTML timetable with row and column headers, wrapped room names and keyboard-friendly scrolling.",
    "readTime": "2 min read",
    "category": "Skill Guides",
    "tags": [
      "HTML5 & CSS3",
      "HTML",
      "CSS",
      "Web Layout"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Give the table its meaning before styling it",
        "body": "A timetable has two axes. A room number becomes useful when its weekday and time remain clear. Use column headers for weekdays and row headers for time slots. Put the term in a caption so the table still has context when a reader navigates directly to it."
      },
      {
        "heading": "Workshop · Build a readable timetable",
        "body": "Mark up a weekly timetable with a caption and row and column headers. Wrap the table in a scrollable region on narrow screens."
      },
      {
        "heading": "HTML example",
        "body": "<table>\n  <caption>Autumn timetable</caption>\n  <tr><th scope=\"col\">Time</th><th scope=\"col\">Friday</th></tr>\n  <tr><th scope=\"row\">10 am</th><td>Room 4</td></tr>\n</table>"
      },
      {
        "heading": "Check your work",
        "body": "At 320 pixels the table can scroll within its container while the rest of the page stays in place. Check that each value has an understandable header."
      },
      {
        "heading": "Make a single cell understandable on its own",
        "body": "A timetable cell reads “Room 4.” Someone navigating cell by cell also needs the day and time. Put weekdays in column headers and times in row headers, with scope values of col and row respectively. A caption can identify the term and section without repeating that information in every cell."
      },
      {
        "heading": "Try a room change on a small screen",
        "body": "Replace Room 4 with “Engineering Building, second floor, room 214.” Let the text wrap. If the table still needs more space, confine horizontal scrolling to its wrapper and make the region reachable by keyboard. Check that the rest of the page remains readable without sideways movement and that a changed room has a text label alongside its color."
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-learn-responsive-design"
    ],
    "faqs": [
      {
        "question": "Should a wide table shrink until every column fits?",
        "answer": "When labels become unreadable, let the table scroll inside a labeled, keyboard-accessible container. Keep the rest of the page within the viewport. On a phone, verify that the final room is reachable and that moving past the table returns to normal page navigation."
      }
    ],
    "relatedArticleSlugs": [
      "tech-career-roadmap-for-beginners"
    ],
    "reference": "https://www.w3.org/WAI/tutorials/tables/",
    "checkpoint": {
      "question": "A timetable uses bold cells instead of header cells. What information is missing?",
      "answer": "The visual weight tells sighted readers how it looks but does not define the relationship between headers and data. Use th elements with appropriate scope and keep the caption attached to the table."
    }
  },
  {
    "id": "g-learn-react",
    "slug": "how-to-learn-react",
    "title": "React.js · Keeping checkboxes attached to the right book",
    "summary": "Keep React checkboxes attached to the right records after sorting and filtering, even when two books share a title.",
    "readTime": "2 min read",
    "category": "Skill Guides",
    "tags": [
      "React.js",
      "React",
      "Skill Guide",
      "Frontend"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Distinguish a book from its position",
        "body": "React uses keys to match items between renders. The first row in a sorted reading list can represent a completely different book after a sort. Give each book a stable ID from the data and use it for both the rendered key and the selection record."
      },
      {
        "heading": "Workshop · Keep a selected item stable",
        "body": "Render a sortable reading list with a checkbox per book. Use the book identifier as the component key and store selected IDs separately."
      },
      {
        "heading": "React example",
        "body": "function ReadingList({ books }) {\n  return books.map(book => (\n    <label key={book.id}>\n      <input type=\"checkbox\" /> {book.title}\n    </label>\n  ));\n}"
      },
      {
        "heading": "Check your work",
        "body": "Select a title and reverse the sort. The same title must remain selected. Repeat with duplicate book names to see why names make unreliable keys."
      },
      {
        "heading": "Reproduce an identity bug with two identical titles",
        "body": "Put two copies of the same novel in a list with inventory numbers 17 and 42. Check 42 and sort by inventory number in reverse. A title cannot identify the checked copy, and a position describes a different copy after sorting. Use the inventory number for both the component key and the selection record."
      },
      {
        "heading": "Decide what filtering means for selection",
        "body": "Hide the checked book with a filter. If selection survives filtering, a bulk action could affect records the reader cannot see. Display the total selected and the number hidden, or explicitly limit the action to visible records. Restore the filter and verify the chosen policy with both copies present."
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-learn-javascript"
    ],
    "faqs": [
      {
        "question": "Why does a random key make typing unreliable?",
        "answer": "A new key tells React to create a different item. An input can lose focus and local edits when it is recreated. Generate the identifier when the record is created and keep it with that record. Reordering must leave the identifier unchanged."
      }
    ],
    "relatedArticleSlugs": [
      "tech-career-roadmap-for-beginners"
    ],
    "reference": "https://react.dev/learn/rendering-lists",
    "checkpoint": {
      "question": "The same book can appear in two reading lists. Must its key be globally unique?",
      "answer": "React keys need to distinguish siblings. The same ID can appear in separate lists. If the same book appears twice among siblings, key the individual list entries instead."
    }
  },
  {
    "id": "g-learn-nextjs",
    "slug": "how-to-learn-nextjs",
    "title": "Next.js · Deciding what belongs in a client component",
    "summary": "Choose a server and client component boundary in Next.js and keep a bookmark usable when browser storage is unavailable.",
    "readTime": "2 min read",
    "category": "Skill Guides",
    "tags": [
      "Next.js",
      "React",
      "Full Stack"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Start at the interaction boundary",
        "body": "In the Next.js App Router, a book page can prepare its title and description on the server. A bookmark button needs a click handler and access to the visitor’s browser. Put the client boundary around that button. Hand it a stable book ID instead of sending the entire library to the browser."
      },
      {
        "heading": "Workshop · Split a page by responsibility",
        "body": "Render a book description on the server and put the bookmark button in a small client component. Pass only the identifier needed for saving."
      },
      {
        "heading": "Check your work",
        "body": "View the HTML with JavaScript disabled. The description should still be readable. Explain which part needs access to browser storage."
      },
      {
        "heading": "Draw the boundary around the bookmark",
        "body": "A course page includes a description, an instructor biography and a bookmark that changes immediately when clicked. Only the bookmark needs browser storage and an event handler. Render the description and biography on the server, then pass a small course identifier into the interactive component. Moving the entire page into the client would also bring along its client-side dependencies."
      },
      {
        "heading": "Check the initial render",
        "body": "Open a bookmarked course in a fresh tab. The server cannot see a value stored only in that browser. Use a consistent initial state and read the saved choice after the component mounts. Check the page with storage unavailable too. The course text should still be readable even if the bookmark cannot persist."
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-become-a-full-stack-developer"
    ],
    "faqs": [
      {
        "question": "Why does a bookmark sometimes change after the page appears?",
        "answer": "The server cannot see local storage. Display a neutral initial state, read the saved value after mounting and then show the actual choice. Rendering a different initial label on the browser can produce a mismatch during hydration."
      }
    ],
    "relatedArticleSlugs": [
      "full-stack-vs-specialized-developer"
    ],
    "reference": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "checkpoint": {
      "question": "Is it enough to hide a private value by leaving it out of the rendered text?",
      "answer": "No. Anything passed to a client component may reach the browser. Send only the data required for the interaction. Keep private service credentials out of client props entirely."
    }
  },
  {
    "id": "g-learn-python",
    "slug": "how-to-learn-python",
    "title": "Python · Grouping study sessions",
    "summary": "Group study minutes with a Python dictionary, normalize labels and test subject totals against a worked dataset.",
    "readTime": "4 min read",
    "category": "Skill Guides",
    "tags": [
      "Python",
      "Skill Guide",
      "Data Science"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Decide which labels represent the same subject",
        "body": "A dictionary groups values by key. That makes the choice of key as important as the addition itself. A student might enter SQL once in capitals and again in lowercase with an extra space. Normalize formatting at the boundary so the rest of the program works with one spelling."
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
        "heading": "Python example · Group the minutes",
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
      },
      {
        "heading": "Totals can be correct while the groups are wrong",
        "body": "Try a second dataset with three sessions, “SQL” for 20 minutes, “ sql ” for 15 and “Python” for 25. A dictionary keyed by the raw label produces three rows totaling 60 minutes. A grand-total test passes even though the learner expects SQL to show 35 minutes."
      },
      {
        "heading": "Keep a display label and a grouping key",
        "body": "Trim outside whitespace and use casefold for the grouping key. Preserve a preferred spelling separately so Python still looks natural in the output. Test the exact keys and their individual totals. Add an empty label and a zero-minute session. Decide whether each is an error or a legitimate entry before making the program silently discard it."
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
        "question": "Is lowercasing enough to merge all equivalent subjects?",
        "answer": "It cannot know that “DBMS” and “database systems” are aliases. If you want those entries combined, define an explicit mapping and keep the original input available for corrections. Do not silently combine two classes just because their labels look similar."
      }
    ],
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-become-a-data-analyst"
    ],
    "relatedArticleSlugs": [
      "how-to-choose-your-first-programming-language",
      "best-projects-for-beginners"
    ],
    "reference": "https://docs.python.org/3/tutorial/datastructures.html",
    "checkpoint": {
      "question": "A 15-minute session is logged twice by mistake. Can normalization detect that?",
      "answer": "No. Grouping by subject and summing handles spelling differences but cannot distinguish identical valid sessions from retries. Introduce a session ID and explicitly decide how repeated IDs are handled."
    }
  },
  {
    "id": "g-learn-sql",
    "slug": "how-to-learn-sql",
    "title": "SQL · Counting records with a left join",
    "summary": "Count zero-loan students using SQL LEFT JOIN and COUNT. See why filtering dates in WHERE can remove students from the report.",
    "readTime": "4 min read",
    "category": "Skill Guides",
    "tags": [
      "SQL",
      "Database",
      "Data Analysis"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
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
        "heading": "SQL example · Set up three students",
        "body": "CREATE TABLE students(id INTEGER PRIMARY KEY, name TEXT);\nCREATE TABLE loans(id INTEGER PRIMARY KEY, student_id INTEGER);\nINSERT INTO students VALUES (1,'Ali'),(2,'Sara'),(3,'Noor');\nINSERT INTO loans VALUES (10,1),(11,1),(12,2);"
      },
      {
        "heading": "Predict the intermediate rows",
        "body": "Before grouping, imagine writing one line per student and loan pair. Ali matches loans 10 and 11. Sara matches loan 12. Noor has no corresponding loan. A left join keeps Noor and fills the missing loan columns with NULL. That produces four intermediate rows even though the original tables contain only three each."
      },
      {
        "heading": "SQL example · Count actual loans",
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
      },
      {
        "heading": "A date filter can remove the people you meant to keep",
        "body": "Give Sara one loan in December, Ali two in January and Noor none. The task asks for January counts for every student. A date condition in WHERE removes Sara’s December row and Noor’s unmatched row. Adding an exception for a null loan ID saves Noor but still loses Sara, because her December loan found a match."
      },
      {
        "heading": "Narrow the matches before counting",
        "body": "Place the January range alongside the student ID in the join condition. Use January 1 as an inclusive start and February 1 as an exclusive end. Count a non-null loan ID and group by the student’s stable ID. The expected counts are Ali 2, Sara 0 and Noor 0. Move a loan to midnight on February 1 and check the result again."
      },
      {
        "heading": "SQLite example · Run independently of the earlier tables",
        "body": "WITH roster(id, name) AS (\n  VALUES (1, 'Ali'), (2, 'Sara'), (3, 'Noor')\n), dated_loans(id, student_id, borrowed) AS (\n  VALUES (10, 1, '2026-01-03'), (11, 1, '2026-01-31'),\n         (12, 2, '2025-12-21')\n)\nSELECT s.name, COUNT(l.id) AS january_loans\nFROM roster AS s\nLEFT JOIN dated_loans AS l\n  ON s.id = l.student_id\n AND l.borrowed >= '2026-01-01'\n AND l.borrowed < '2026-02-01'\nGROUP BY s.id, s.name\nORDER BY s.id;"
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
        "question": "Why group by the ID when the name looks unique?",
        "answer": "A name may be unique in a small sample by coincidence. Adding another student with the same name could combine their totals. Grouping on an identifier keeps their histories separate even if a report displays identical names."
      }
    ],
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-become-a-data-analyst"
    ],
    "relatedArticleSlugs": [
      "sql-interview-questions-and-answers",
      "excel-analyst-to-data-analyst"
    ],
    "reference": "https://www.sqlite.org/lang_select.html",
    "checkpoint": {
      "question": "A second table contains three tags for each loan. Why does the count triple after another join?",
      "answer": "Each loan now appears once per matching tag. Aggregate loans before joining tags or count distinct loan identifiers when that represents the intended quantity. Check that the original three loans still total three."
    }
  },
  {
    "id": "g-learn-nodejs",
    "slug": "how-to-learn-nodejs",
    "title": "Node.js · Reading a timetable file with Node.js",
    "summary": "Read a timetable file in Node.js and distinguish a missing file, an empty file and a path resolved from the wrong directory.",
    "readTime": "2 min read",
    "category": "Skill Guides",
    "tags": [
      "Node.js",
      "Backend",
      "JavaScript"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Separate loading from interpretation",
        "body": "A command-line program must first find a file, then parse its contents and finally check its meaning. A file can exist and contain valid JSON while still holding a number instead of a list. Keep these steps separate so the message points to the action the user can take."
      },
      {
        "heading": "Workshop · Read a local file safely",
        "body": "Write a command-line script that reads a small JSON timetable and prints the next lecture. Handle an absent file and invalid JSON separately."
      },
      {
        "heading": "Node.js example",
        "body": "// Save as schedule.mjs and run with node schedule.mjs\nimport { readFile } from \"node:fs/promises\";\ntry {\n  const rows = JSON.parse(await readFile(\"classes.json\", \"utf8\"));\n  if (!Array.isArray(rows)) throw new TypeError(\"Expected a list\");\n  console.log(rows.length ? rows[0] : \"No classes\");\n} catch (error) {\n  console.error(error instanceof SyntaxError ? \"Invalid JSON\" : error.message);\n  process.exitCode = 1;\n}"
      },
      {
        "heading": "Check your work",
        "body": "Give the script an empty list, a missing file and a broken document. Make each result understandable without showing a stack trace."
      },
      {
        "heading": "Explain why a file exists but cannot be found",
        "body": "A timetable script runs from the project root, then fails when launched from a different folder. A relative filename passed to a file reader can resolve against the process working directory. Print that directory and the intended file location in a local rehearsal. Compare the two launches before changing permissions or copying files."
      },
      {
        "heading": "Choose who supplies the path",
        "body": "For a bundled example in an ES module, resolve the sample relative to import.meta.url. For a filename typed by a user, document how it resolves from their current folder. Try an existing empty file and a missing file separately. An empty timetable and a file that could not be opened require different messages."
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-become-a-backend-developer"
    ],
    "faqs": [
      {
        "question": "Why check the array before reading the first session?",
        "answer": "An empty list can be a valid schedule. A missing list means the document is shaped incorrectly. Returning “no classes” for both cases hides a broken export. Use separate sample files for missing, malformed, empty and populated input."
      }
    ],
    "relatedArticleSlugs": [
      "backend-system-design-interview"
    ],
    "reference": "https://nodejs.org/api/fs.html",
    "checkpoint": {
      "question": "A file contains an empty JSON object. Should the script print “No classes”?",
      "answer": "No. The file is readable and the syntax is valid, but the schema expects a list. Report the shape mismatch separately. An empty array is the valid case with no classes."
    }
  },
  {
    "id": "g-learn-express",
    "slug": "how-to-learn-express",
    "title": "Express.js · Designing a small Express route",
    "summary": "Validate Express route parameters, reject malformed room numbers and distinguish bad requests from valid IDs with no result.",
    "readTime": "2 min read",
    "category": "Skill Guides",
    "tags": [
      "Express.js",
      "Express",
      "Node.js",
      "API"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Choose how the client should recover",
        "body": "A route such as GET /books/17 contains text even if your catalog uses numeric IDs. Validate the entire parameter before conversion. A partial conversion could accidentally accept a value such as 17abc. Only perform the lookup after the input matches the identifier rules."
      },
      {
        "heading": "Workshop · Define a small endpoint",
        "body": "Create a local route for retrieving one book by ID. Separate input validation, lookup and response formatting."
      },
      {
        "heading": "Check your work",
        "body": "Check a valid ID, a malformed ID and an unknown ID. Explain why the last two deserve different responses."
      },
      {
        "heading": "A number at the beginning is not enough",
        "body": "A room lookup expects a positive integer such as 12. A permissive conversion can interpret “12west” as 12 and return a real room for a malformed request. Decide whether the whole identifier must consist of decimal digits and whether leading zeroes are meaningful before converting it."
      },
      {
        "heading": "Give each outcome a test",
        "body": "Use a small in-memory collection containing room 12. Request 12, 12west, 0 and a valid but absent room 13. Under a positive-integer policy the expected statuses are 200, 400, 400 and 404. Check the body as well. A missing room should never be returned as a successful response with an empty object."
      },
      {
        "heading": "JavaScript example · Check a room ID before lookup",
        "body": "function roomStatus(raw, rooms) {\n  if (!/^[1-9]\\d*$/.test(raw)) return 400;\n  const id = Number(raw);\n  if (!Number.isSafeInteger(id)) return 400;\n  return rooms.has(id) ? 200 : 404;\n}\nconst rooms = new Set([12]);\nconsole.assert(roomStatus(\"12\", rooms) === 200);\nconsole.assert(roomStatus(\"12west\", rooms) === 400);\nconsole.assert(roomStatus(\"0\", rooms) === 400);\nconsole.assert(roomStatus(\"13\", rooms) === 404);"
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-become-a-backend-developer"
    ],
    "faqs": [
      {
        "question": "Should an unknown book and an invalid ID return the same result?",
        "answer": "In a public demonstration catalog, a malformed identifier can return 400 and a well-formed missing record can return 404. Give both a predictable error field. A client can then correct its input or invite the reader to search again."
      }
    ],
    "relatedArticleSlugs": [
      "backend-system-design-interview"
    ],
    "reference": "https://expressjs.com/en/guide/routing.html",
    "checkpoint": {
      "question": "Should a lookup for 007 always be treated as a lookup for 7?",
      "answer": "Only if the identifier rules explicitly treat them as equivalent. Codes printed on library cards may preserve leading zeros. Use strings when formatting is part of identity and test both values."
    }
  },
  {
    "id": "g-learn-git",
    "slug": "how-to-learn-git",
    "title": "Git · Reviewing a change before merging",
    "summary": "Compare staged and unstaged changes in Git, inspect the exact patch for a commit and keep unrelated edits out of a review.",
    "readTime": "2 min read",
    "category": "Skill Guides",
    "tags": [
      "Git",
      "GitHub",
      "Version Control"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Read the three versions of a file",
        "body": "Git keeps a committed version, a staged version and the file you are editing. Edit one sentence, stage it, then edit another sentence in the same file. The next commit contains only the first edit until you stage the second one. This explains why two diff commands can show different lines."
      },
      {
        "heading": "Workshop · Practice a clean merge",
        "body": "In a disposable local repository, put a README change and a test change on separate branches. Merge both and inspect the history."
      },
      {
        "heading": "Git example",
        "body": "git status --short\ngit diff\ngit diff --cached\ngit log -1 --oneline"
      },
      {
        "heading": "Check your work",
        "body": "Use the log to identify which commit introduced the test. Explain how a teammate could review the documentation change independently."
      },
      {
        "heading": "Review the version that will actually be committed",
        "body": "Change a timetable heading, stage the file, then fix a second typo in the same file without staging it. A normal git diff shows the newer change. Run git diff --cached to see the staged heading. Someone reviewing only the first command may think the typo is the entire change."
      },
      {
        "heading": "Keep the review small enough to explain",
        "body": "Use git status to identify files that have both staged and unstaged edits. If the typo belongs with the heading, stage it deliberately and read the staged diff again. If it belongs elsewhere, leave it for a separate commit. Remember that a local browser preview can include changes missing from the staged version."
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-become-a-software-developer"
    ],
    "faqs": [
      {
        "question": "How can I check exactly what a reviewer will see?",
        "answer": "Use git diff for unstaged edits and git diff --cached for the staged snapshot compared with the last commit. After committing, inspect the patch with git show. Keep unrelated formatting changes out of the example so the purpose is easy to identify."
      }
    ],
    "relatedArticleSlugs": [
      "github-profile-optimization-guide",
      "how-to-contribute-to-open-source"
    ],
    "reference": "https://git-scm.com/docs/git-diff",
    "checkpoint": {
      "question": "A file appears in both staged and unstaged sections. What will a normal git commit include?",
      "answer": "It records the staged snapshot. The later edits stay in the working tree. Inspect the two diffs independently and stage the additional lines only if they belong in the same change."
    }
  },
  {
    "id": "g-learn-docker",
    "slug": "how-to-learn-docker",
    "title": "Docker images and runtime settings",
    "summary": "Compare Docker build settings with runtime configuration by starting two containers with different display names.",
    "readTime": "2 min read",
    "category": "Skill Guides",
    "tags": [
      "Docker",
      "Containers",
      "DevOps"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Change behavior without rebuilding",
        "body": "An image packages application files and their runtime. A container starts a process from that image with a particular configuration. For a greeting service, keep a fallback message in the program and supply a greeting when the container starts. One build should support several environments."
      },
      {
        "heading": "Workshop · Package a tiny app",
        "body": "Build an image for a local page that displays a greeting from an environment variable. Run it twice with different greetings."
      },
      {
        "heading": "Check your work",
        "body": "Both runs should use the same image. Show which setting changes at runtime and why you did not bake it into the build."
      },
      {
        "heading": "One image, two independent settings",
        "body": "Imagine a timetable server that reads DISPLAY_NAME when it starts. Start two containers from the same image with different display names. If both pages show the name used during the build, the value may have been embedded in a generated file. Replacing an environment variable at startup cannot rewrite text already compiled into that file."
      },
      {
        "heading": "Locate the moment a value is read",
        "body": "Draw three columns for build, startup and request time. Place the setting in the column where the application reads it. Change the setting and recreate just one container. Confirm the original container stays unchanged. Then open a new browser session to distinguish a cached response from a value embedded in the image."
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
        "question": "Will editing a running container change the image?",
        "answer": "Changes to its writable layer belong to that container. A fresh container from the same image begins with the packaged files. Use a disposable demonstration to compare the two and document which data must survive replacement."
      }
    ],
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-become-a-devops-engineer"
    ],
    "relatedArticleSlugs": [
      "sysadmin-to-devops-engineer"
    ],
    "reference": "https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/",
    "checkpoint": {
      "question": "Two containers from one image show different greetings. Did one image change?",
      "answer": "Different runtime environment values can explain the change. Compare the image IDs and supplied configuration. If both match, inspect mounted files and application defaults before rebuilding anything."
    }
  },
  {
    "id": "g-learn-kubernetes",
    "slug": "how-to-learn-kubernetes",
    "title": "Kubernetes · Following traffic during a rollout",
    "summary": "Trace Kubernetes traffic during a rollout and explain how startup time, readiness and service selection affect search results.",
    "readTime": "2 min read",
    "category": "Skill Guides",
    "tags": [
      "Kubernetes",
      "DevOps",
      "Orchestration"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Separate ownership from routing",
        "body": "A Deployment describes a desired workload and manages ReplicaSets. A Service uses a selector to find the intended pods. The relationships overlap, but a Service does not send traffic to a Deployment by name. Draw labels on the pods and match them against the selector by hand."
      },
      {
        "heading": "Workshop · Trace a local rollout",
        "body": "Draw a Deployment, its pods and a Service. Use a local practice cluster or a paper simulation to replace one replica."
      },
      {
        "heading": "Check your work",
        "body": "Explain how a readiness check stops a starting replica from receiving traffic. Label the selector that connects a Service to the right pods."
      },
      {
        "heading": "A running process may still be warming up",
        "body": "A timetable service loads a course catalog into memory. Its process starts in one second and the catalog takes another twenty. If readiness reports success immediately, a student may see an empty catalog during every rollout. Define a small check that confirms the required catalog version is available before the instance serves searches."
      },
      {
        "heading": "Trace a rollout by version",
        "body": "Draw three old instances and one new instance. Mark which ones are ready, which match the Service selector and which version each response identifies. Simulate the new instance failing its readiness check. Existing healthy instances should keep serving within the rollout limits. Restarting a healthy process merely because a dependency is slow can prolong the disruption."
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-become-an-sre"
    ],
    "faqs": [
      {
        "question": "Why can a running pod still receive no ordinary service traffic?",
        "answer": "A process can start before it can answer useful requests. With the usual readiness behavior, an unready endpoint is excluded from normal traffic. Check the readiness result and selector match separately. Restarting a healthy process will not correct mismatched labels."
      }
    ],
    "relatedArticleSlugs": [
      "devops-kubernetes-scenario-interview"
    ],
    "reference": "https://kubernetes.io/docs/concepts/services-networking/service/",
    "checkpoint": {
      "question": "A rollout adds a third replica. Does a request always go to that new replica?",
      "answer": "No. It first needs to become eligible for traffic, and eligible endpoints share the work. A single successful request cannot establish that every new replica works. Review their individual readiness and responses."
    }
  },
  {
    "id": "g-learn-aws",
    "slug": "how-to-learn-aws",
    "title": "AWS · Estimating storage and transfer for a gallery",
    "summary": "Estimate storage, request counts and data transfer for an AWS photo gallery with thumbnails and full-size images.",
    "readTime": "2 min read",
    "category": "Skill Guides",
    "tags": [
      "AWS",
      "Cloud",
      "Infrastructure"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Count requests and bytes independently",
        "body": "Object storage holds files while data transfer measures what leaves the service. Repeated views can move far more data than the originals occupy. Estimate a typical visit using the number of previews loaded and how often someone opens an original. Keep the exercise on paper until you know what you intend to provision."
      },
      {
        "heading": "Workshop · Estimate resource usage",
        "body": "On paper, plan a static gallery with 100 images of 2 MB each. Estimate storage and the transfer for 50 complete gallery views."
      },
      {
        "heading": "Check your work",
        "body": "The originals occupy 200 MB and full views transfer about 10,000 MB before caching. Calculate how smaller previews would change the estimate."
      },
      {
        "heading": "Count the thumbnails separately",
        "body": "A gallery stores 1,000 original photos at 4 MB each and a preview for each at 100 KB. Using decimal units gives 4 GB of originals and 0.1 GB of previews. A visitor who loads 20 previews and opens two originals requests about 10 MB. Loading all twenty originals immediately would request 80 MB."
      },
      {
        "heading": "Model the change in viewing habits",
        "body": "At 5,000 visits those designs request roughly 50 GB and 400 GB respectively before caching. Keep stored bytes, delivered bytes and request counts on separate lines. Include preview generation and storage alongside the transfer savings. Apply current rates for the chosen region and delivery path only after the units and assumptions are clear."
      },
      {
        "heading": "Python example · Estimate decimal gigabytes",
        "body": "def delivered_gb(visits, previews, originals):\n    megabytes = previews * 0.1 + originals * 4\n    return visits * megabytes / 1000\n\nassert delivered_gb(5000, 20, 2) == 50\nassert delivered_gb(5000, 0, 20) == 400"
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-become-a-devops-engineer"
    ],
    "faqs": [
      {
        "question": "How much would smaller previews change the estimate?",
        "answer": "If each preview is 0.1 MB, 100 previews add up to 10 MB per visit. Fifty complete visits transfer 500 MB of previews. Add 2 MB for each original opened. Requests, regional prices and caching still matter before turning those volumes into a bill."
      }
    ],
    "relatedArticleSlugs": [
      "cloud-engineer-interview-prep"
    ],
    "reference": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html",
    "checkpoint": {
      "question": "Each visitor opens two full-size photos after loading all previews. What is the extra volume for 50 visits?",
      "answer": "Two images at 2 MB for each of 50 visits add 200 MB. Including previews brings the total to 700 MB before caching or compression. Keep image requests distinct from transferred bytes."
    }
  },
  {
    "id": "g-learn-data-analysis",
    "slug": "how-to-learn-data-analysis",
    "title": "Data Analysis & Visualization · Comparing withdrawal rates fairly",
    "summary": "Compare withdrawal rates across two terms and see how enrollment mix can change an overall rate without changing either course rate.",
    "readTime": "2 min read",
    "category": "Skill Guides",
    "tags": [
      "Data Analysis & Visualization",
      "Data Analysis",
      "Analytics",
      "BI"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Keep the population visible",
        "body": "A rate needs a numerator and an eligible population covering the same period. For a withdrawal report, decide how to treat students who transferred between sections. Count them consistently in both the class list and the outcome table. A larger class can lose more people yet have a lower rate."
      },
      {
        "heading": "Workshop · Question the denominator",
        "body": "Two courses have 8 and 12 withdrawals, with 40 and 120 enrolled. Calculate a rate for each."
      },
      {
        "heading": "Check your work",
        "body": "The smaller course loses 20% and the larger 10%. Label both denominators on your chart so readers can see why raw counts mislead."
      },
      {
        "heading": "Check whether the class mix changed",
        "body": "Imagine a department with two courses. In the first term 2 of 20 beginners and 16 of 80 advanced students withdraw. In the second term 8 of 80 beginners and 4 of 20 advanced students withdraw. The overall rate falls from 18% to 12%, yet the beginner rate stays at 10% and the advanced rate stays at 20%."
      },
      {
        "heading": "Choose a chart that explains the apparent improvement",
        "body": "Show two pairs of bars for the course rates and label each bar with its enrollment. Add the overall rate separately. Recalculate both terms with equal weights for the two courses. Each becomes 15%. The original decline reflects who enrolled, so it cannot establish that a new teaching policy worked."
      },
      {
        "heading": "Python example · Compare weighted and equal rates",
        "body": "terms = [[(2, 20), (16, 80)], [(8, 80), (4, 20)]]\nfor groups in terms:\n    total = sum(w for w, n in groups) / sum(n for w, n in groups)\n    equal = sum(w / n for w, n in groups) / len(groups)\n    print(f\"{total:.0%} overall, {equal:.0%} equally weighted\")\n# 18% overall, 15% equally weighted\n# 12% overall, 15% equally weighted"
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-become-a-data-analyst"
    ],
    "faqs": [
      {
        "question": "Can I average the two percentages to get the school rate?",
        "answer": "Only if the populations are equal or the question gives equal weight to each course. For the student-level result, combine the counts. Twenty withdrawals among 160 enrollments give 12.5%. Averaging 20% and 10% gives 15%, which answers a different question."
      }
    ],
    "relatedArticleSlugs": [
      "best-skills-to-learn-for-modern-careers"
    ],
    "reference": "https://docs.python.org/3/library/statistics.html",
    "checkpoint": {
      "question": "Can two classes with the same rate have different numbers of withdrawals?",
      "answer": "Yes. Four of forty and twelve of 120 both equal 10%. Use rates to compare proportions and counts to plan how many people need assistance."
    }
  },
  {
    "id": "g-learn-pandas",
    "slug": "how-to-learn-pandas",
    "title": "Pandas · Investigating an unexpected merge result",
    "summary": "Diagnose extra rows in a pandas merge, validate key relationships and choose the correct historical price for a sale.",
    "readTime": "2 min read",
    "category": "Skill Guides",
    "tags": [
      "Pandas",
      "Python",
      "Data Science"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "State the expected relationship first",
        "body": "If each student has several assessments, joining one student row to multiple marks is expected. The danger appears when both tables contain several rows per student. Two student rows and three marks can create six result rows. An inflated sum may be the first visible symptom."
      },
      {
        "heading": "Workshop · Check a merge",
        "body": "Create a student table and a marks table with one repeated student ID and one missing match. Use a left merge with an indicator column."
      },
      {
        "heading": "Python example",
        "body": "import pandas as pd\nstudents = pd.DataFrame({\"id\": [1, 2]})\nmarks = pd.DataFrame({\"id\": [1, 1], \"mark\": [70, 85]})\nresult = students.merge(marks, how=\"left\", on=\"id\",\n                        validate=\"one_to_many\", indicator=True)\nprint(result[[\"id\", \"_merge\"]])\n# Two matches for 1 and one left_only row for 2."
      },
      {
        "heading": "Check your work",
        "body": "Count rows before and after joining. Inspect the repeated ID before deciding whether two marks represent different assessments or a data error."
      },
      {
        "heading": "Predict the row count before merging",
        "body": "A sales table has two rows for product P. A lookup has three rows for P because it keeps historical prices. Joining on the product alone creates six rows. Each sale appears against all three prices. Summing quantities afterward triples the total even though every individual row looks plausible."
      },
      {
        "heading": "Choose the correct price record",
        "body": "If the task needs the current price, select one valid current row per product and use a many-to-one validation on the merge. For historical revenue, choose the price in effect on each sale date. Check for overlapping effective dates and preserve the original sale ID. Every sale should have one applicable price or a documented exception."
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-become-a-data-analyst"
    ],
    "faqs": [
      {
        "question": "How can I catch an unexpected duplicate early?",
        "answer": "Use the merge validation setting that describes the intended relationship, such as one_to_many when the left keys must be unique. The indicator option identifies unmatched rows. Validation and match coverage answer separate questions, so examine both before publishing totals."
      }
    ],
    "relatedArticleSlugs": [
      "accountant-to-data-analyst",
      "excel-analyst-to-data-analyst"
    ],
    "reference": "https://pandas.pydata.org/docs/reference/api/pandas.merge.html",
    "checkpoint": {
      "question": "One student has three marks and another has none. How many rows should a left merge return?",
      "answer": "Four, assuming one row per student on the left. Three rows match the first student and one preserves the unmatched student. Counting nonmissing marks should yield three."
    }
  },
  {
    "id": "g-learn-machine-learning",
    "slug": "how-to-learn-machine-learning",
    "title": "Machine Learning & AI · Choosing a baseline for a time series",
    "summary": "Test a time-series model against daily and weekly baselines using only information available at the forecast deadline.",
    "readTime": "2 min read",
    "category": "Skill Guides",
    "tags": [
      "Machine Learning & AI",
      "Machine Learning",
      "Python",
      "AI"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Give both forecasts the same information",
        "body": "A baseline is a simple prediction whose behavior you understand. For weekly study time, predict the previous week’s total. A second method might use the mean of the last three completed weeks. Compare them over the same dates. A random split can allow later behavior to influence an earlier forecast."
      },
      {
        "heading": "Workshop · Build a baseline",
        "body": "Predict next week’s study minutes using the previous week as a starting estimate. Keep the final two weeks out of training."
      },
      {
        "heading": "Check your work",
        "body": "Calculate mean absolute error for the baseline and a second model on the same dates. Explain why using future totals would invalidate the comparison."
      },
      {
        "heading": "Give a simple forecast a fair chance",
        "body": "A canteen sells 100 lunches every Monday and 50 every Sunday. Predicting Monday from Sunday creates a large error even in a perfectly repeating week. Compare yesterday’s value with the value from seven days earlier. A complicated model that beats yesterday but loses to last Monday has yet to earn its extra maintenance."
      },
      {
        "heading": "Simulate the day the prediction was made",
        "body": "Pick four consecutive Mondays. At each cutoff, use only records available before the order deadline and write down both predictions. If orders close on Saturday, even Sunday’s sales are unavailable. Flag holidays and closures separately. Report the errors for ordinary weeks and unusual weeks so the team knows when a person should review the forecast."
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-become-a-data-scientist"
    ],
    "faqs": [
      {
        "question": "What does a lower average error hide?",
        "answer": "Suppose one method misses by 0 and 10 minutes and another by 5 and 5. Both average five minutes of absolute error. If a large miss disrupts scheduling, show the worst error as well. Choose a metric that reflects the consequence of being wrong."
      }
    ],
    "relatedArticleSlugs": [
      "data-science-coding-interview"
    ],
    "reference": "https://developers.google.com/machine-learning/crash-course",
    "checkpoint": {
      "question": "You predicted 90 minutes and observed 120. How does that affect a two-week mean absolute error if the next prediction is exact?",
      "answer": "The first absolute error is 30 and the second is zero. Their mean is 15 minutes. Keep the two individual errors available because this average does not reveal which week was hard to forecast."
    }
  },
  {
    "id": "g-learn-cybersecurity",
    "slug": "how-to-learn-cybersecurity",
    "title": "Cybersecurity Fundamentals · Deciding what a public timetable can show",
    "summary": "Review public timetable fields for indirect identification and decide what should appear in calendar exports and private views.",
    "readTime": "2 min read",
    "category": "Skill Guides",
    "tags": [
      "Cybersecurity Fundamentals",
      "Cybersecurity",
      "Security",
      "Networking"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Identify who needs each field",
        "body": "Data minimization starts with a purpose. Visitors need a course name, room and start time to find a lecture. A student number may help an administrator resolve enrollment but adds no value to a public calendar. Build the public view from an explicit list of fields."
      },
      {
        "heading": "Workshop · Classify information",
        "body": "List the fields on a fictional enrollment form. Mark which ones belong on a public timetable and which require restricted access."
      },
      {
        "heading": "Check your work",
        "body": "Create an example public view using only room, course and time. Explain why a private student identifier is unnecessary there."
      },
      {
        "heading": "A label can reveal more than a name",
        "body": "A public timetable lists a room, a time and “Individual assessment for the only exchange student in Year 3.” Removing the name leaves enough context for classmates to infer who will attend. Read each proposed field alongside the others and ask what a visitor actually needs to decide."
      },
      {
        "heading": "Publish a reduced view",
        "body": "A public room finder can say “Reserved” with a start and finish time. The participant can receive the appointment details through the private student service. Maintain a list of fields approved for the public view. Check exported calendars and printable versions too. A carefully shortened website heading offers little protection if a downloadable calendar retains the original description."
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-become-a-cybersecurity-analyst"
    ],
    "faqs": [
      {
        "question": "Why review the exported file as well as the screen?",
        "answer": "A hidden spreadsheet column may still travel with a download. Examine the output using fictional records and check the exported fields against the approved list. Repeat the check after adding a new field to the source."
      }
    ],
    "relatedArticleSlugs": [
      "cybersecurity-analyst-vs-security-engineer"
    ],
    "reference": "https://www.nist.gov/itl/smallbusinesscyber",
    "checkpoint": {
      "question": "Does removing names make a timetable safe to publish?",
      "answer": "Not automatically. A unique student ID or a combination of fields can still identify someone. Review the purpose of every remaining field and seek the appropriate approval before publishing actual records."
    }
  },
  {
    "id": "g-learn-ux-ui-design",
    "slug": "how-to-learn-ux-ui-design",
    "title": "UX/UI Design · Making a form error easy to fix",
    "summary": "Write useful form errors and test how a student can correct two mistakes without losing their other answers.",
    "readTime": "2 min read",
    "category": "Skill Guides",
    "tags": [
      "UX/UI Design",
      "UX/UI",
      "Design",
      "Figma"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Tell the person what they can do next",
        "body": "A form that says “Invalid submission” forces people to guess. Place an explanation beside the field and give an example of acceptable input. When several fields fail, add a summary that links to each problem. Keep the text someone already entered where appropriate."
      },
      {
        "heading": "Workshop · Review an error message",
        "body": "Design a signup form that tells readers exactly which field needs attention and how to fix it. Preserve valid entries after submission."
      },
      {
        "heading": "Check your work",
        "body": "Try submitting without an email using a keyboard. The error must be readable without relying on color and easy to reach."
      },
      {
        "heading": "Explain an error with a repair the user can make",
        "body": "A student types 03/04 into a date field and sees “Invalid input.” They cannot tell whether the form expects a year, a different order or a later date. Show the required format next to the field before submission. If the date is valid but outside the enrollment period, state the permitted range instead."
      },
      {
        "heading": "Test recovery with several mistakes",
        "body": "Submit a form with a missing year and an empty course selection. Keep the other answers. Provide an error summary linking to each field and associate the explanation with its control. Fix only the date and resubmit. The summary should now point to the course alone, with the corrected date preserved."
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-become-a-ux-designer"
    ],
    "faqs": [
      {
        "question": "How do I know the correction worked?",
        "answer": "Observe whether a participant can find the field, explain the issue and submit successfully without a hint. A reduction in red messages alone is weak evidence because people may simply abandon the form."
      }
    ],
    "relatedArticleSlugs": [
      "teacher-to-ux-designer",
      "ux-ui-design-interview-prep"
    ],
    "reference": "https://www.w3.org/WAI/tutorials/forms/notifications/",
    "checkpoint": {
      "question": "All invalid fields have red borders. What does a user need in addition?",
      "answer": "Provide text explaining the problem, associate it with the input and make the first error easy to find. Color alone cannot explain whether the value is absent, malformed or already used."
    }
  },
  {
    "id": "g-learn-figma",
    "slug": "how-to-learn-figma",
    "title": "Figma · Designing a button that survives translation",
    "summary": "Test a Figma button with translated labels, loading states and a narrow parent layout that also contains a price.",
    "readTime": "2 min read",
    "category": "Skill Guides",
    "tags": [
      "Figma",
      "UI Design",
      "Prototyping"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Let content determine the size",
        "body": "Build a frame around the label and set its spacing with auto layout. Start with a short label such as Save and replace it with Save a copy to this device. Watch whether the text, icon and margins keep their relationship. Decide how the component behaves when it reaches the available width."
      },
      {
        "heading": "Workshop · Make a resilient component",
        "body": "Build a button in Figma with auto layout, two sizes and disabled and active variants. Replace the short label with a longer translation."
      },
      {
        "heading": "Check your work",
        "body": "Check the padding at both sizes. Editing the main component should update linked instances while preserving their custom labels."
      },
      {
        "heading": "Test a button inside its real parent",
        "body": "A short label looks fine on a blank canvas. Put the button beside a price and a secondary action inside a narrow card. Change “Save” to “Save and return to timetable.” If the text overlaps the price, inspect the width rules on both the button and the surrounding row."
      },
      {
        "heading": "Decide where extra space comes from",
        "body": "Use automatic layout for the label, icon and padding. Try a row that moves the secondary action below the primary one when space runs out. Include a two-line label and a loading state in the component sample. Compare the position of the primary action before and after clicking. A moving target is particularly awkward when someone taps twice."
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-become-a-ux-designer"
    ],
    "faqs": [
      {
        "question": "Should every variation become a separate component?",
        "answer": "Use variants for meaningful states such as enabled and disabled. Let text be a property when the behavior stays the same. Otherwise a library can accumulate almost identical components that drift apart during the next spacing change."
      }
    ],
    "relatedArticleSlugs": [
      "graphic-designer-to-product-designer"
    ],
    "reference": "https://help.figma.com/hc/en-us/articles/360040451373-Guide-to-auto-layout",
    "checkpoint": {
      "question": "A long button label wraps into two lines. What should happen to its icon?",
      "answer": "Choose a deliberate alignment relative to the text and verify enough padding remains. If the icon floats over the second line, inspect the layout constraints. Test a narrow frame before creating another variant."
    }
  },
  {
    "id": "g-learn-responsive-design",
    "slug": "how-to-learn-responsive-design",
    "title": "Responsive Web Design · Making a card grid fit narrow screens",
    "summary": "Calculate a responsive card breakpoint from content width, padding and gaps. Test it with long labels and larger text.",
    "readTime": "2 min read",
    "category": "Skill Guides",
    "tags": [
      "Responsive Web Design",
      "Responsive Design",
      "CSS",
      "Web Development"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Measure the content before choosing a breakpoint",
        "body": "A grid that fits three short titles can overflow when a single project has an unbroken identifier. Set a preferred minimum for a card but allow it to shrink to the container width. Test with long words and larger text before deciding to hide any content."
      },
      {
        "heading": "Workshop · Stress a responsive grid",
        "body": "Create three project cards with different title lengths. Use a flexible grid that changes columns as space becomes available."
      },
      {
        "heading": "CSS example",
        "body": ".cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));\n  gap: 1rem;\n  overflow-wrap: anywhere;\n}"
      },
      {
        "heading": "Check your work",
        "body": "Test at 320, 768 and 1280 pixels. Check the longest title, keyboard focus and the page width at double text size."
      },
      {
        "heading": "Calculate the breakpoint from the content",
        "body": "A card needs 280 pixels to show its title and two controls comfortably. Two cards with a 20-pixel gap require 580 pixels of usable grid width. With 24 pixels of padding on each side, a full-width page needs at least 628 pixels before the second card fits. A sidebar will change that threshold."
      },
      {
        "heading": "Check widths just below and above the switch",
        "body": "Try 627, 628 and 629 pixels with the same content. Then repeat with a long unbroken project identifier and larger text. A flexible grid can still overflow if a child refuses to shrink. Allow the child to shrink and wrap the identifier without hiding any characters. Test the grid in its narrowest container too."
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-become-a-frontend-developer"
    ],
    "faqs": [
      {
        "question": "Why does a two-column grid overflow by exactly the gap?",
        "answer": "Two tracks each set to half the container already consume the full width. The gap then adds extra space. Fractional tracks share what remains after gaps. A zero minimum on a flexible track can help, but long text still needs a wrapping rule."
      }
    ],
    "relatedArticleSlugs": [
      "frontend-system-design-interview"
    ],
    "reference": "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout",
    "checkpoint": {
      "question": "A container is 660 pixels wide with a 20-pixel gap between two equal cards. How wide is each card?",
      "answer": "After subtracting the gap, 640 pixels remain. Each card receives 320 pixels before its internal padding and borders are considered. Check the box sizing rule when the measured content area differs."
    }
  },
  {
    "id": "g-learn-java",
    "slug": "how-to-learn-java",
    "title": "Java · Protecting a course enrollment limit",
    "summary": "Protect a Java enrollment limit, handle duplicate student IDs and prevent outside code from changing the roster.",
    "readTime": "2 min read",
    "category": "Skill Guides",
    "tags": [
      "Java",
      "OOP",
      "Enterprise"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Give the object responsibility for the rule",
        "body": "A class can keep its enrollment count private and expose an operation that either accepts a student or reports that the class is full. Initialize capacity once and reject an invalid capacity when constructing the object. Code outside the class should never need to repair a negative count."
      },
      {
        "heading": "Workshop · Protect a class invariant",
        "body": "Create a Java Course class with a seat limit and an enroll method. Keep the enrolled count private."
      },
      {
        "heading": "Java example",
        "body": "class Course {\n  private final int capacity;\n  private int enrolled;\n  Course(int capacity) {\n    if (capacity < 1) throw new IllegalArgumentException();\n    this.capacity = capacity;\n  }\n  boolean enroll() {\n    if (enrolled >= capacity) return false;\n    enrolled++;\n    return true;\n  }\n}"
      },
      {
        "heading": "Check your work",
        "body": "Enroll up to capacity, then try again. Test that the final call reports failure and leaves the count unchanged."
      },
      {
        "heading": "A duplicate enrollment needs its own decision",
        "body": "A Java course has two places. Enroll students 11 and 14, then enroll 11 again. If the first check asks only whether the course is full, the existing student receives an alarming rejection. Decide whether a repeat should return the existing enrollment or an explicit already-enrolled result."
      },
      {
        "heading": "Protect the rule from callers",
        "body": "Keep the collection private and expose a read-only snapshot when callers need the roster. With a set of stable student IDs, check membership before capacity. Test that changing the returned snapshot cannot alter the actual roster. After student 14 withdraws, a new student should be admitted once. Shared access from several workers requires additional coordination beyond this classroom version."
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-become-a-backend-developer"
    ],
    "faqs": [
      {
        "question": "Why return a result instead of just printing a message?",
        "answer": "A caller may be a terminal, a website or an automated test. A Boolean result lets each decide how to respond. If the class later needs to distinguish a duplicate student from a full class, introduce a result type that names each outcome."
      }
    ],
    "relatedArticleSlugs": [
      "how-to-choose-your-first-programming-language"
    ],
    "reference": "https://dev.java/learn/classes-objects/",
    "checkpoint": {
      "question": "Can a course with capacity one accept two successive enrollments?",
      "answer": "The first call should return true and the second false. If both succeed, inspect the comparison and when the counter increments. This example assumes one caller at a time."
    }
  },
  {
    "id": "g-learn-cpp",
    "slug": "how-to-learn-cpp",
    "title": "C++ · Predicting when local objects are destroyed",
    "summary": "Trace C++ destructors through nested scopes and early returns. Distinguish the lifetime of a pointer from its target.",
    "readTime": "2 min read",
    "category": "Skill Guides",
    "tags": [
      "C++",
      "Systems",
      "Performance"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Read the closing braces as events",
        "body": "An automatic object in a block is normally destroyed when execution leaves that block. Construct one object outside a pair of braces and a second inside. The inner object is destroyed before the next statement after those braces. That makes scoped resources useful when several paths leave a function."
      },
      {
        "heading": "Workshop · Trace object lifetime",
        "body": "Write a C++ class that prints a message on construction and destruction. Place two named instances in nested scopes."
      },
      {
        "heading": "C++ example",
        "body": "#include <iostream>\nstruct Trace {\n  char id;\n  ~Trace() { std::cout << id; }\n};\nint main() {\n  Trace outer{'A'};\n  { Trace inner{'B'}; }\n  std::cout << '-';\n}\n// B-A"
      },
      {
        "heading": "Check your work",
        "body": "Predict the order before running. The inner object should be destroyed when its block ends while the outer object remains usable."
      },
      {
        "heading": "Follow lifetime through an early return",
        "body": "Create a local object named outer at the start of a function. Inside an if block create inner and immediately return. A trace from the destructors should show inner first and outer second. The return skips later statements, but objects that finished construction still leave their scopes."
      },
      {
        "heading": "Compare a local object with a local pointer",
        "body": "Now let a local pointer refer to an object owned by the caller. Leaving the function ends the pointer variable’s lifetime. The caller’s object remains alive. Draw separate boxes for the pointer and its target. If a function owns a resource, use an object that releases it on destruction and rehearse the same early-return path."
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-become-a-software-developer"
    ],
    "faqs": [
      {
        "question": "What if two objects are in the same block?",
        "answer": "For ordinary local objects constructed one after another, destruction runs in reverse construction order. Label them A and B. On normal exit expect B to be destroyed before A. Do not use this exercise to infer the lifetime of separately allocated objects."
      }
    ],
    "relatedArticleSlugs": [
      "how-to-choose-your-first-programming-language"
    ],
    "reference": "https://learn.microsoft.com/en-us/cpp/cpp/destructors-cpp?view=msvc-170",
    "checkpoint": {
      "question": "What prints if the inner braces are removed in this example?",
      "answer": "Both objects remain alive until the end of main. The dash prints first, then the two destructors run in reverse construction order, producing -BA."
    }
  },
  {
    "id": "g-learn-csharp",
    "slug": "how-to-learn-csharp",
    "title": "C# · Handling missing marks with nullable numbers",
    "summary": "Use nullable numbers in C# to separate missing marks from zeros and calculate an average when some grades are pending.",
    "readTime": "2 min read",
    "category": "Skill Guides",
    "tags": [
      "C#",
      ".NET",
      "Microsoft"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Keep absence distinct from zero",
        "body": "A nullable number can represent a recorded value or the absence of a value. With a collection of optional marks, decide which records belong in the denominator. Missing work might be pending, excused or scored as zero under different course rules. Preserve the original distinction until that rule is explicit."
      },
      {
        "heading": "Workshop · Handle optional values",
        "body": "Read a list of optional marks in C#. Preserve the difference between a missing mark and a recorded zero."
      },
      {
        "heading": "C# example",
        "body": "using System;\nusing System.Linq;\nint?[] marks = { 0, 10, null };\nConsole.WriteLine(marks.Average()); // 5"
      },
      {
        "heading": "Check your work",
        "body": "Calculate the mean of zero, ten and one missing result. Excluding only the missing result gives five. Explain why filtering zeros changes it."
      },
      {
        "heading": "A zero mark and an absent mark change different totals",
        "body": "A student has marks 80, 0 and a missing entry. Among recorded marks the average is 40. Treating the missing entry as zero gives about 26.67. Dropping the recorded zero gives 80. Each result tells a different story, and two of them invent a grading policy."
      },
      {
        "heading": "Define the all-missing case",
        "body": "Store marks as nullable numbers and count available values before calculating the average. Return a missing result if there are no recorded marks. Use a decimal or floating-point calculation when a fractional average matters. In the interface, show “Awaiting marks” beside the number of pending entries. Reserve an actual zero for an assessed result."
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-become-a-backend-developer"
    ],
    "faqs": [
      {
        "question": "What should a report display when every entry is missing?",
        "answer": "Report that no marks are available. A numerical zero would imply someone received a score. Include the number of recorded marks beside the average so two reports with different coverage remain distinguishable."
      }
    ],
    "relatedArticleSlugs": [
      "how-to-choose-your-first-programming-language"
    ],
    "reference": "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/nullable-value-types",
    "checkpoint": {
      "question": "One mark of 20 arrives for the missing entry. What is the revised average?",
      "answer": "The recorded values are now 0, 10 and 20. The denominator grows to three and the total reaches 30, giving an average of 10. A cached count of two would incorrectly give 15."
    }
  },
  {
    "id": "g-learn-go",
    "slug": "how-to-learn-go",
    "title": "Go · Returning useful errors from a seat counter",
    "summary": "Return seat availability and errors separately in Go. Test zero capacity, full rooms and inconsistent booking records.",
    "readTime": "2 min read",
    "category": "Skill Guides",
    "tags": [
      "Go",
      "Golang",
      "Cloud"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Separate conversion from a business rule",
        "body": "A seat count can fail because text cannot be converted to an integer or because a valid integer lies outside the allowed range. Return the conversion error with context and a separate explanation for an out-of-range value. The caller must check the error before using the number."
      },
      {
        "heading": "Workshop · Return useful errors",
        "body": "Write a Go function that parses a seat count from a string and returns an error for invalid input."
      },
      {
        "heading": "Go example",
        "body": "// In a Go package with fmt and strconv imported\nfunc seats(text string) (int, error) {\n    n, err := strconv.Atoi(text)\n    if err != nil { return 0, fmt.Errorf(\"seats: %w\", err) }\n    if n < 1 || n > 6 { return 0, fmt.Errorf(\"choose 1 to 6 seats\") }\n    return n, nil\n}"
      },
      {
        "heading": "Check your work",
        "body": "Use table-driven tests for an empty string, a word, zero and three. Callers must distinguish a rejected value from a successful result."
      },
      {
        "heading": "A seat count of zero can be a successful answer",
        "body": "A room with twelve seats and twelve bookings has no space left. A room with twelve seats and thirteen bookings has inconsistent records under a strict capacity policy. Returning zero alone makes the two cases indistinguishable. Use the error result to tell the caller when the calculation cannot be trusted."
      },
      {
        "heading": "Practice the calling code",
        "body": "Prepare a table with capacity, bookings, expected count and whether an error is expected. Include negative inputs, equal counts and one seat remaining. Check the error before displaying the number. If capacity is invalid, send the record for review. A message saying “Sold out” would conceal the data problem from the organizer."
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-become-a-backend-developer"
    ],
    "faqs": [
      {
        "question": "Can a zero value tell me whether parsing succeeded?",
        "answer": "Zero is also a legitimate integer. In another application it might mean no guests. The error result carries the distinction. Include a valid zero in a parser test and a separate test that rejects it under the booking rule."
      }
    ],
    "relatedArticleSlugs": [
      "how-to-choose-your-first-programming-language"
    ],
    "reference": "https://go.dev/tour/methods/19",
    "checkpoint": {
      "question": "Does a successful conversion of “8” mean a seat reservation is valid?",
      "answer": "No. Parsing answers whether the input represents an integer. The rule that only one to six seats may be requested is a separate check. Show the booking limit in the message for eight."
    }
  },
  {
    "id": "g-learn-php",
    "slug": "how-to-learn-php",
    "title": "PHP · Displaying a submitted title in HTML",
    "summary": "Display submitted titles in PHP while keeping original text reusable across HTML previews, confirmation pages and exports.",
    "readTime": "2 min read",
    "category": "Skill Guides",
    "tags": [
      "PHP",
      "Laravel",
      "Backend"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Distinguish validation from display",
        "body": "A title such as Research & Design is valid text. A length check decides whether the title fits the product. Encoding for its destination makes the text display as intended. For an HTML text node, use the language’s HTML escaping function when rendering."
      },
      {
        "heading": "Workshop · Display a submitted title",
        "body": "Build a local PHP form with a title field. Validate its length, then escape the value for display in an HTML text node."
      },
      {
        "heading": "PHP example",
        "body": "<?php\n$title = 'Research & Design';\necho htmlspecialchars($title, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');"
      },
      {
        "heading": "Check your work",
        "body": "Test a title containing an ampersand and quotation marks. The page should display those characters correctly and preserve the submitted text."
      },
      {
        "heading": "Trace a title through two displays",
        "body": "A writer submits “Tea & Coffee <Morning>” as a workshop title. A preview and a confirmation page should both show the literal characters. If one view displays &amp; on screen, it may be encoding text that was already prepared for HTML earlier in the process."
      },
      {
        "heading": "Keep the original value reusable",
        "body": "Store the intended text and encode it when inserting it into an HTML text node. In PHP, use htmlspecialchars with an explicit UTF-8 encoding and appropriate flags such as ENT_QUOTES and ENT_SUBSTITUTE. Export the original title to a plain text file and compare it with the visible preview. Other output contexts need their own handling."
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-become-a-backend-developer"
    ],
    "faqs": [
      {
        "question": "Why keep the original value for later editing?",
        "answer": "Saving an already encoded display string can lead to double encoding on the next render. It also ties storage to one output format. Test a save, edit and save cycle with an ampersand to catch this problem."
      }
    ],
    "relatedArticleSlugs": [
      "how-to-choose-your-first-programming-language"
    ],
    "reference": "https://www.php.net/manual/en/function.htmlspecialchars.php",
    "checkpoint": {
      "question": "Does HTML escaping enforce a maximum title length?",
      "answer": "No. Decide the maximum length while validating the original text. Encoding may add characters to represent symbols, so checking the encoded length could incorrectly reject a valid title."
    }
  },
  {
    "id": "g-learn-excel",
    "slug": "how-to-learn-excel",
    "title": "Excel · Reconciling a pivot table with its source",
    "summary": "Reconcile an Excel pivot table with its source by checking ranges, filters, value settings and offsetting monthly discrepancies.",
    "readTime": "2 min read",
    "category": "Skill Guides",
    "tags": [
      "Excel",
      "Data Analysis",
      "Business"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Check the source range first",
        "body": "A pivot table summarizes rows according to categories and filters. A total that looks plausible today may be incomplete after someone appends rows tomorrow. Use an Excel table as the source, keep numeric amounts consistent and record the active filters beside the report."
      },
      {
        "heading": "Workshop · Reconcile totals",
        "body": "Use a pivot table to summarize expenses by category. Keep the original rows and add a separate grand total using SUM."
      },
      {
        "heading": "Check your work",
        "body": "Append a new expense and refresh. If the totals disagree, inspect the source range and any active filters before changing the formula."
      },
      {
        "heading": "Find the missing amount by subtraction",
        "body": "Your source sheet totals 12,450 and the pivot reports 11,950. The difference is 500. Before searching for a single 500 transaction, group both views by month. If January is short by 800 and February is high by 300, the original difference hid two separate issues."
      },
      {
        "heading": "Check the range before editing the data",
        "body": "Compare the last included row with the last actual transaction. Refresh the pivot and note active filters. Check whether the value area is summing numbers or counting entries. Add a temporary row with a distinctive amount to a copy of the workbook. Verify it appears in the intended month after refresh, then remove it and reconcile again."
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-become-a-data-analyst"
    ],
    "faqs": [
      {
        "question": "How do I locate a missing amount quickly?",
        "answer": "If the expected sum is 940 and the pivot shows 875, look for a recently added 65 and inspect its category and data type. The difference is a clue, not proof. Two smaller exclusions could produce the same gap. Compare subtotals if the first hypothesis fails."
      }
    ],
    "relatedArticleSlugs": [
      "excel-analyst-to-data-analyst",
      "accountant-to-data-analyst"
    ],
    "reference": "https://support.microsoft.com/en-us/excel",
    "checkpoint": {
      "question": "Your pivot total changes when the region filter is cleared. Is the workbook wrong?",
      "answer": "A filtered subtotal and a whole-sheet sum describe different populations. Apply equivalent filters to the comparison or remove the filters on both sides. Then investigate any remaining gap."
    }
  },
  {
    "id": "g-learn-statistics",
    "slug": "how-to-learn-statistics",
    "title": "Statistics · Choosing between a mean and a median",
    "summary": "Calculate mean and median wait times and decide which summary answers a visitor’s question or a service manager’s concern.",
    "readTime": "2 min read",
    "category": "Skill Guides",
    "tags": [
      "Statistics",
      "Math",
      "Data Science"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Ask who bears the effect of a long delay",
        "body": "The median identifies the middle observation after sorting. The mean shares the total across every observation. A single unusually long journey can raise the mean sharply while leaving the middle trip unchanged. For a fleet paying for every minute, the total still matters."
      },
      {
        "heading": "Workshop · Compare mean and median",
        "body": "Compute both measures for travel times of 10, 11, 12, 13 and 54 minutes. Draw a dot plot."
      },
      {
        "heading": "Python example",
        "body": "from statistics import mean, median\ntimes = [10, 11, 12, 13, 54]\nprint(mean(times), median(times))  # 20 12"
      },
      {
        "heading": "Check your work",
        "body": "The mean is 20 and the median 12. Explain which value you would use for a typical trip and why the longest trip still matters."
      },
      {
        "heading": "One slow request changes the story",
        "body": "Five students wait 2, 3, 3, 4 and 38 minutes for support. The mean is 10 minutes and the median is 3. The median describes the middle visit well. The mean accounts for all 50 minutes of waiting, including the person who waited longer than the others combined."
      },
      {
        "heading": "Choose the summary for the decision",
        "body": "If a student asks what a typical visit looks like, show the median and the observed range. If a manager asks whether anyone exceeded a 15-minute target, report one out of five. Check whether 38 was recorded correctly before excluding it. A genuine long wait may reveal a service problem that the median barely notices."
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-become-a-data-analyst"
    ],
    "faqs": [
      {
        "question": "Should I remove the longest journey?",
        "answer": "First find out whether it represents a real delay or a recording error. A genuine delay belongs in a report about reliability. Present a second calculation without the point only if you explain the exclusion and keep the original result visible."
      }
    ],
    "relatedArticleSlugs": [
      "data-analyst-vs-data-scientist"
    ],
    "reference": "https://docs.python.org/3/library/statistics.html",
    "checkpoint": {
      "question": "What changes if the last trip took 104 minutes instead of 54?",
      "answer": "The total increases by 50 minutes. Across five trips the mean rises by ten to 30. The median remains 12 because the order of the three middle values has not changed."
    }
  },
  {
    "id": "g-learn-cloud-computing",
    "slug": "how-to-learn-cloud-computing",
    "title": "Cloud Computing Fundamentals · Designing a useful cloud fallback",
    "summary": "Design a fallback for a cloud transport dashboard that distinguishes cached schedules from stale live predictions.",
    "readTime": "2 min read",
    "category": "Skill Guides",
    "tags": [
      "Cloud Computing Fundamentals",
      "Cloud",
      "Infrastructure",
      "AWS"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Separate reads from writes",
        "body": "A cached course description can remain available even when its source is down. A file upload needs an acknowledgment from a durable destination. Drawing both actions on one diagram helps you spot where a reassuring success message would be misleading."
      },
      {
        "heading": "Workshop · Draw the failure path",
        "body": "Sketch a website using cached pages, an application server and storage. Choose which content can remain visible during an outage."
      },
      {
        "heading": "Check your work",
        "body": "Trace one cached request and one new upload. State what each user sees if storage is temporarily unavailable."
      },
      {
        "heading": "Decide what remains useful when updates stop",
        "body": "A transport dashboard usually refreshes every minute. At 08:10 the last successful update was 08:02. The regular route map may still help, while a claim that a bus is two minutes away could send someone to the wrong stop. Separate the published schedule from the latest observation."
      },
      {
        "heading": "Rehearse a stale response",
        "body": "Set the clock forward in a local test and leave the saved response unchanged. Display the time of the last real observation and remove live predictions after an agreed age. Bring the service back with a response older than the cached one. Confirm that the screen does not present that older record as fresh merely because it arrived recently."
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-become-a-cloud-engineer"
    ],
    "faqs": [
      {
        "question": "What should the person uploading a file see?",
        "answer": "If the application cannot confirm storage, display a pending or failed state, keep the local selection where possible and offer a safe retry. A cached success page cannot establish that a new upload exists."
      }
    ],
    "relatedArticleSlugs": [
      "it-support-to-cloud-engineer"
    ],
    "reference": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html",
    "checkpoint": {
      "question": "An upload is accepted and its confirmation email fails. Should you ask the user to upload again?",
      "answer": "Check the durable submission record first. If it exists, resend the notification or provide a receipt. Repeating the upload might create duplicates while leaving the notification problem unresolved."
    }
  },
  {
    "id": "g-learn-seo",
    "slug": "how-to-learn-seo",
    "title": "SEO · Matching a page title to search intent",
    "summary": "Match SEO titles to a reader’s task, test what each title promises and narrow a broad page to the problem it solves.",
    "readTime": "2 min read",
    "category": "Skill Guides",
    "tags": [
      "SEO",
      "Marketing",
      "Growth"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Write the answer before polishing the title",
        "body": "A page called SQL Joins promises a broad introduction. A page about counting customers with no orders solves a narrower task. Use the narrower title when the example genuinely teaches that outcome. Repeat the central idea naturally in the main heading and opening explanation."
      },
      {
        "heading": "Workshop · Audit a page title",
        "body": "Write two titles for a lesson about SQL joins. Include the actual task and a realistic outcome. Compare them with the opening paragraph."
      },
      {
        "heading": "Check your work",
        "body": "Ask a reader what they expect to learn from each title. Remove any promise the lesson does not deliver."
      },
      {
        "heading": "Write a title after looking at the answer",
        "body": "A page titled “Complete Excel Guide” contains one worked investigation of a pivot table that omits new sales. Someone searching for formulas may leave disappointed. Someone with the exact pivot problem might never recognize the useful result. Try “Why your Excel pivot table misses new rows” and put the range check near the beginning."
      },
      {
        "heading": "Check what a reader would expect next",
        "body": "Show three candidate titles without their descriptions to a classmate. Ask what they expect to do after reading each page. Compare their answer with the final exercise. If the page explains only one cause, narrow the title further or demonstrate how to distinguish an outdated range from a filter or refresh problem."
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-become-an-seo-specialist"
    ],
    "faqs": [
      {
        "question": "Why might a search result show a different title?",
        "answer": "Search systems can use headings and other signals when generating the displayed link. Keep the visible heading and metadata consistent. Check the indexed version and actual query before assuming a recent change failed."
      }
    ],
    "relatedArticleSlugs": [
      "seo-specialist-vs-digital-marketer"
    ],
    "reference": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
    "checkpoint": {
      "question": "A page promises a downloadable worksheet and only displays a definition. Which should change?",
      "answer": "Supply the promised worksheet or narrow the title and description to the explanation the page actually provides. Review the visible headline, search snippet and incoming links together."
    }
  },
  {
    "id": "g-learn-project-management",
    "slug": "how-to-learn-project-management",
    "title": "Project Management & Agile · Planning around the critical path",
    "summary": "Calculate parallel critical paths for an event and revise the schedule when two tasks need the same person.",
    "readTime": "2 min read",
    "category": "Skill Guides",
    "tags": [
      "Project Management & Agile",
      "Project Management",
      "Leadership",
      "Agile"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Find the sequence that sets the finish date",
        "body": "Suppose a prototype takes two days, testing takes one and revision takes two. Those tasks must follow each other. Recruiting participants takes one day and can happen while the prototype is built. The earliest finish is five days with separate people available for recruitment and design."
      },
      {
        "heading": "Workshop · Find the dependency",
        "body": "Schedule a prototype, user test and revision. Estimate each duration and identify which work can overlap."
      },
      {
        "heading": "Check your work",
        "body": "Delay the prototype by one day. Recalculate the earliest possible test date and explain which deadline must move."
      },
      {
        "heading": "Two parallel paths can become equally urgent",
        "body": "An event needs a venue booking taking two days followed by three days of setup. In parallel, approval takes four days and printing takes one. Both paths finish after five days. Saving a day on printing alone leaves the event date unchanged because setup still finishes on day five."
      },
      {
        "heading": "Add a shared person to the plan",
        "body": "Suppose the same coordinator must supervise printing and the final setup day. The original schedule now asks one person to be in two places. Try assigning a second supervisor or changing the sequence. Draw the revised finish date and record which resource assumption changed. A dependency diagram alone cannot settle a staffing conflict."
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-become-a-project-manager"
    ],
    "faqs": [
      {
        "question": "What if recruiting takes three days instead?",
        "answer": "Testing must wait for both a prototype and participants. It now starts after day three and the revised product finishes after day six. Shortening the prototype alone cannot recover that lost day. Negotiate an earlier start for recruitment."
      }
    ],
    "relatedArticleSlugs": [
      "product-manager-vs-project-manager",
      "business-analyst-interview-prep"
    ],
    "reference": "https://www.atlassian.com/agile/project-management",
    "checkpoint": {
      "question": "The prototype now takes four days and recruitment takes three. Testing and revision still take one and two days. What is the finish?",
      "answer": "The longer prerequisite lasts four days. Add one day of testing and two of revision to finish after seven days. Recruitment has one day of slack if both start together."
    }
  },
  {
    "id": "g-learn-communication",
    "slug": "how-to-learn-communication",
    "title": "Technical communication · Explaining a release delay",
    "summary": "Explain a release delay with a clear action, a concrete test result and a next update time that avoids an unsupported promise.",
    "readTime": "2 min read",
    "category": "Skill Guides",
    "tags": [
      "Technical communication",
      "Soft Skills",
      "Communication",
      "Collaboration"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Lead with the decision the reader faces",
        "body": "A developer needs a reproducible failure and an owner. A student needs to know whether an existing workflow still works. For a delayed export feature, keep the same release status in both notes. Change the detail and next action according to who reads it."
      },
      {
        "heading": "Workshop · Write a decision note",
        "body": "Describe a delayed release for a developer and for a student waiting for a feature. Keep the factual status identical."
      },
      {
        "heading": "Check your work",
        "body": "The developer should know what to investigate and the student should know when to expect an update. Remove unnecessary jargon from both."
      },
      {
        "heading": "Put the reader’s decision in the first line",
        "body": "A release scheduled for Thursday has failed an import test. An internal note might begin, “Please keep the current registration form open through Friday. The replacement imported 48 of our 50 sample registrations, and we are tracing the two omissions.” The administrator now knows what to keep running and why."
      },
      {
        "heading": "Separate an update time from a delivery promise",
        "body": "Follow with “I’ll report the result of the next import test by 14:00 on Thursday.” A passing result may permit scheduling the switch. Another failure requires a revised plan. Read the note from the support desk’s perspective. Can they explain which form students should use today without calling the engineering team?"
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-become-a-technical-writer"
    ],
    "faqs": [
      {
        "question": "What do useful messages sound like?",
        "answer": "For the team, write “Blank rows break CSV export. Sam will retest the corrected file by 3 pm.” For students, write “CSV export is delayed. You can still view grades online. We will update you at 3 pm.” Neither note promises a release time."
      }
    ],
    "relatedArticleSlugs": [
      "remote-work-tech-careers",
      "finding-tech-mentors-and-communities"
    ],
    "reference": "https://developers.google.com/tech-writing",
    "checkpoint": {
      "question": "The next update is due at 3 pm, but the fix is still being tested. What should the message say?",
      "answer": "Tell readers what remains unavailable, what still works and when the next decision will be communicated. An update deadline is a promise to share information. It is not a promise to release a fix."
    }
  },
  {
    "id": "g-learn-system-architecture",
    "slug": "how-to-learn-system-architecture",
    "title": "System Architecture & Design · Tracing a request through a system",
    "summary": "Trace request latency across a browser, application and database without double-counting nested or overlapping calls.",
    "readTime": "2 min read",
    "category": "Skill Guides",
    "tags": [
      "System Architecture & Design",
      "System Architecture",
      "System Design",
      "Backend"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Label each boundary by what crosses it",
        "body": "A browser sends a search term, a service validates it and a database returns matching rows. Decide where ordering and pagination happen. Sorting a single page in the browser cannot give a correct global ranking when the remaining results are still on the server."
      },
      {
        "heading": "Workshop · Trace one request",
        "body": "Sketch a course search from browser to service to database. Mark where filtering, validation and sorting occur."
      },
      {
        "heading": "Check your work",
        "body": "Explain how the response differs when no courses match and when the database is unreachable. A user should be able to distinguish the two."
      },
      {
        "heading": "Time the waiting between services",
        "body": "A page takes 900 milliseconds. The application reports 600 milliseconds, including a 400-millisecond database call. Adding all three gives 1,900 and counts the same time more than once. Draw each span beneath its parent. There are 200 milliseconds inside the application outside the database call and 300 outside the measured application interval."
      },
      {
        "heading": "Follow the same request end to end",
        "body": "Attach an invented request label to the browser, service and database timings in a rehearsal. Start two requests together and check that the events remain distinguishable. If two independent calls overlap, their durations cannot simply be added. Use the timeline to identify the work that actually delays the response."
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-become-a-solutions-architect"
    ],
    "faqs": [
      {
        "question": "How do I explain an empty list during an outage?",
        "answer": "A successful search with zero matches is evidence about the catalog. A failed search gives no such evidence. Keep separate response states so the interface can suggest a different query in the first case and a retry in the second."
      }
    ],
    "relatedArticleSlugs": [
      "system-design-interview-prep-guide"
    ],
    "reference": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status",
    "checkpoint": {
      "question": "A user sorts the second page by date. Should page one change too?",
      "answer": "If the product promises a global order, sort the entire matching set before pagination and return to the first page. Add a stable tie-breaker for records sharing a date."
    }
  },
  {
    "id": "g-learn-markdown",
    "slug": "how-to-learn-markdown",
    "title": "Markdown & Docs-as-Code · Writing a README someone else can follow",
    "summary": "Write and test README instructions from a clean checkout, including working folders, expected output and relative links.",
    "readTime": "2 min read",
    "category": "Skill Guides",
    "tags": [
      "Markdown & Docs-as-Code",
      "Markdown",
      "Documentation",
      "Git"
    ],
    "publishedAt": "2026-06-10",
    "sections": [
      {
        "heading": "Arrange instructions in execution order",
        "body": "A new contributor should know what success looks like before installing anything. Show the expected result, list prerequisites, then give one command per step. Keep optional configuration below the first working example. Use relative links so the instructions travel with a repository copy."
      },
      {
        "heading": "Workshop · Write a reproducible README",
        "body": "Use Markdown headings, a numbered setup list and a fenced example showing expected output. Include a relative link to a sample file."
      },
      {
        "heading": "Check your work",
        "body": "Preview the document and follow the steps in a fresh folder. Check that the code can be copied without line numbers."
      },
      {
        "heading": "Run the README from the wrong folder",
        "body": "A contributor clones a repository and runs the first command from its root. The instructions quietly assume a move into a subfolder. Add the folder change beside the command and include a short list of files the contributor should see before continuing. This gives a beginner a way to recover without guessing."
      },
      {
        "heading": "Make a documentation change testable",
        "body": "Name the file a successful run creates and show one line of expected output. Ask someone using a fresh copy to follow the steps and mark the first sentence where they needed outside knowledge. Correct that sentence in the same change as the code that introduced the requirement. Check relative links from the rendered README as well."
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
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-become-a-technical-writer"
    ],
    "faqs": [
      {
        "question": "Why does a command work for the author but fail for a reader?",
        "answer": "The author may already be in the correct folder or have an unmentioned dependency. Start in a clean directory with only the listed prerequisites. Mark the required working directory above each command and separate terminal output from text the reader should copy."
      }
    ],
    "relatedArticleSlugs": [
      "how-to-contribute-to-open-source",
      "github-profile-optimization-guide"
    ],
    "reference": "https://docs.github.com/en/get-started/writing-on-github",
    "checkpoint": {
      "question": "A relative link works locally and breaks after publication. What is worth checking?",
      "answer": "Confirm the file was committed, the capitalization is exact and the path is relative to the document in its published location. Test it from a fresh checkout or a rendered preview."
    }
  },
  {
    "id": "art-how-to-build-a-career-learning-plan",
    "slug": "how-to-build-a-career-learning-plan",
    "title": "A five-day study plan with a working demo",
    "summary": "Plan five days of coding around a small demo, from hand-calculated answers to a classmate testing unexpected inputs.",
    "readTime": "2 min read",
    "category": "Career Planning",
    "tags": [
      "Learning Plan",
      "Goal Setting",
      "Study Schedule"
    ],
    "publishedAt": "2026-06-15",
    "sections": [
      {
        "heading": "Start with Friday’s screen",
        "body": "By Friday a classmate should be able to search five courses and clear the result. On Monday sketch the screen and list example queries. Tuesday build the static list. Wednesday connect the input. Thursday test mixed case and empty input. Friday observe someone trying it without instructions."
      },
      {
        "heading": "Workshop · Plan backwards from a demonstration",
        "body": "Choose something you can show on Friday, such as a searchable list. Break the demonstration into the smallest skills needed to build it."
      },
      {
        "heading": "Check your work",
        "body": "Remove tasks that do not change the demonstration. Reserve the last session for testing with another person."
      },
      {
        "heading": "A second five-day plan for a different project",
        "body": "By Friday a classmate should be able to enter three study sessions and see the total for each subject. On Monday write down the three inputs and calculate the answers by hand. On Tuesday produce those answers from fixed records. Wednesday is for entering new records. Thursday is for a classmate who types something unexpected."
      },
      {
        "heading": "Protect Friday from unfinished features",
        "body": "If input still breaks on Thursday evening, keep a working sample dataset and show the reliable calculation first. Explain which inputs remain unsupported. Record a short demonstration that begins with a fresh launch and ends with a result someone can check. Move charts and login to a separate list after the demonstration works."
      }
    ],
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-build-a-consistent-learning-routine"
    ],
    "faqs": [
      {
        "question": "What should I cut if Wednesday goes badly?",
        "answer": "Keep one working search and a way to clear it. Remove optional sorting, saved searches or decoration. A smaller demonstration can still answer whether a person understands the interface. Carry unfinished extras into a separate list so they do not obscure the completed work."
      }
    ],
    "relatedArticleSlugs": [
      "tech-career-roadmap-for-beginners",
      "best-projects-for-beginners"
    ],
    "reference": "https://www.learningscientists.org/downloadable-materials",
    "checkpoint": {
      "question": "The search works but saved favorites do not. Is Friday’s demo ready?",
      "answer": "If the original goal was searching five courses and clearing the result, yes. Remove or clearly hide unfinished controls and list favorites as a future change. Do not advertise behavior the demo cannot deliver."
    }
  },
  {
    "id": "art-how-to-learn-programming",
    "slug": "how-to-learn-programming",
    "title": "Programming basics · Turning a policy into a function",
    "summary": "Turn an application deadline into a function and test inclusive boundaries, invalid days and changes to the closing rule.",
    "readTime": "2 min read",
    "category": "Learning Strategies",
    "tags": [
      "Learning Strategy",
      "Programming",
      "Mental Models"
    ],
    "publishedAt": "2026-06-15",
    "sections": [
      {
        "heading": "Start with examples on either side of a boundary",
        "body": "A library allows a book to be returned on the due date. If it is due on day 12, a return on day 11 incurs zero overdue days, day 12 also incurs zero and day 14 incurs two. The result is the larger of zero and the difference between return day and due day."
      },
      {
        "heading": "Workshop · Turn a rule into steps",
        "body": "Describe how a library calculates overdue days. Write examples for an early return, a return on time and a late return before coding."
      },
      {
        "heading": "Python example",
        "body": "def overdue(return_day, due_day):\n    return max(0, return_day - due_day)\n\nassert [overdue(day, 12) for day in (11, 12, 14)] == [0, 0, 2]"
      },
      {
        "heading": "Check your work",
        "body": "Trace each example on paper. A negative result should become zero rather than a credit."
      },
      {
        "heading": "Translate the word “through” carefully",
        "body": "A club accepts applications through day 10. One student writes day less than 10 and another writes day less than or equal to 10. Test days 9, 10 and 11 with an organizer. Only the middle case resolves the disagreement. Record the organizer’s expected answer next to that input."
      },
      {
        "heading": "Separate an invalid day from a late one",
        "body": "Day 0 falls below the deadline but is outside a calendar that starts on day 1. Validate the input range before deciding eligibility. If the club later sets a closing hour, a day number alone cannot answer the question. Change the function inputs before trying to repair the comparison."
      },
      {
        "heading": "Python example · Distinguish invalid and late days",
        "body": "def application(day, days_in_month):\n    if not 1 <= day <= days_in_month:\n        return \"invalid\"\n    return \"on time\" if day <= 10 else \"late\"\n\nassert application(0, 31) == \"invalid\"\nassert application(10, 31) == \"on time\"\nassert application(11, 31) == \"late\""
      }
    ],
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-become-a-software-developer"
    ],
    "faqs": [
      {
        "question": "Why does taking the absolute difference fail?",
        "answer": "It makes an early return look late. Day 11 and day 13 both lie one day from day 12, but the policy treats them differently. Keep an early example in your test list so an apparently tidy formula cannot silently change the rule."
      }
    ],
    "relatedArticleSlugs": [
      "best-projects-for-beginners"
    ],
    "reference": "https://cs50.harvard.edu/x/",
    "checkpoint": {
      "question": "A book is returned on day 2 of a new month after being due on day 30 of the previous month. Will the example work?",
      "answer": "No. The simple exercise assumes both numbers belong to the same continuous timeline. Use full calendar dates and calculate elapsed days before applying the rule for an early return."
    }
  },
  {
    "id": "art-how-to-practice-coding",
    "slug": "how-to-practice-coding",
    "title": "Learning from a second version of the same problem",
    "summary": "Practice changing a program one requirement at a time by moving from subject counts to grouped study minutes.",
    "readTime": "2 min read",
    "category": "Learning Strategies",
    "tags": [
      "Coding Practice",
      "Deliberate Practice"
    ],
    "publishedAt": "2026-06-15",
    "sections": [
      {
        "heading": "Change one rule between attempts",
        "body": "Count words in the sentence “Go go GO”. The simplest version treats each spelling as a separate key. A case-insensitive version counts three occurrences of one word. Add punctuation only after the capitalization rule works. That sequence lets you identify which new decision broke a test."
      },
      {
        "heading": "Workshop · Practice with one variation",
        "body": "Solve a small exercise to count repeated words. Close the solution and repeat it with punctuation and mixed case."
      },
      {
        "heading": "Check your work",
        "body": "Write down which assumption changed and whether your original examples still pass. Keep the smallest failing sentence."
      },
      {
        "heading": "Keep the rule and change the representation",
        "body": "First count how many times each subject appears in a list of names. Then replace the names with records containing subject and minutes. Ask for the number of sessions again. This small change tests whether you can find the grouping key without also changing the arithmetic."
      },
      {
        "heading": "Change one rule on the second attempt",
        "body": "Now total minutes rather than appearances. Use two SQL sessions of 10 and 35 minutes and one Java session of 20. The SQL result changes from 2 to 45. If the output still reads 2, inspect what you add to each group. A test with only one-minute sessions would have concealed the mistake."
      }
    ],
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "debugging-mindset-and-strategies"
    ],
    "faqs": [
      {
        "question": "How do I tell whether I understood the method?",
        "answer": "Explain what your dictionary stores after each word. Then predict the output for a new sentence before running the program. If you can only reproduce the old code, choose a variation that changes the output, such as returning the first word to reach three occurrences."
      }
    ],
    "relatedArticleSlugs": [
      "how-long-does-it-take-to-become-job-ready",
      "how-to-prepare-for-a-technical-interview"
    ],
    "reference": "https://cs50.harvard.edu/x/",
    "checkpoint": {
      "question": "How many keys should “Go, go” create?",
      "answer": "With case normalization alone, the comma makes the first token distinct. Removing the trailing punctuation as well gives one key with a count of two. Define the tokenization rule before judging either result."
    }
  },
  {
    "id": "art-how-to-learn-from-documentation",
    "slug": "how-to-learn-from-documentation",
    "title": "Reading a function reference with a prediction",
    "summary": "Read a Python method reference by predicting what sort and sorted return and what happens to the original list.",
    "readTime": "2 min read",
    "category": "Learning Strategies",
    "tags": [
      "Documentation",
      "Self Learning"
    ],
    "publishedAt": "2026-06-15",
    "sections": [
      {
        "heading": "Follow a question into the documentation",
        "body": "Suppose you want to look up a missing key in a Python dictionary. Compare square brackets with get. Write down what you think happens for a missing key, a key storing zero and one storing None. Then read the section about defaults. A default applies when the key is absent."
      },
      {
        "heading": "Workshop · Read one function deeply",
        "body": "Choose a standard library function. Locate its inputs, return value, example and documented error conditions."
      },
      {
        "heading": "Python example",
        "body": "marks = {\"Ali\": 0, \"Sara\": None}\nfor key in [\"Ali\", \"Sara\", \"Noor\"]:\n    print(key, marks.get(key, \"missing\"))"
      },
      {
        "heading": "Check your work",
        "body": "Predict what happens on empty input. Run the example and explain any difference using a specific sentence in the documentation."
      },
      {
        "heading": "Predict both the result and the original value",
        "body": "In Python, start with a list containing 3, 1 and 2. Predict what will be stored in result after result = numbers.sort(). Check the method reference for two separate promises. The list changes in place, and the call returns None. Printing only the list can convince you the assignment also worked."
      },
      {
        "heading": "Make a second prediction with sorted",
        "body": "Reset the list and use result = sorted(numbers). This time the original keeps its order and the result contains 1, 2 and 3. Write both observations in your notes. When comparing two unfamiliar functions, record what each returns, what it changes and which inputs the documentation says it accepts."
      },
      {
        "heading": "Python example · Check both promises",
        "body": "numbers = [3, 1, 2]\nresult = sorted(numbers)\nassert result == [1, 2, 3] and numbers == [3, 1, 2]\n\nresult = numbers.sort()\nassert result is None and numbers == [1, 2, 3]"
      }
    ],
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-learn-python"
    ],
    "faqs": [
      {
        "question": "Why is a single successful example weak evidence?",
        "answer": "Both forms can give the same result for a present key. The distinction appears when the key is missing. A test of only the happy path could leave you convinced the forms are equivalent. Record one example that separates them."
      }
    ],
    "relatedArticleSlugs": [
      "how-to-contribute-to-open-source"
    ],
    "reference": "https://docs.python.org/3/tutorial/datastructures.html",
    "checkpoint": {
      "question": "What happens if I request a present key storing None and supply a default value?",
      "answer": "The stored None is returned. The presence of the key determines whether the default is used. If your application needs to replace None as well, give that case its own explicit rule."
    }
  },
  {
    "id": "art-how-to-learn-a-new-technology",
    "slug": "how-to-learn-a-new-technology",
    "title": "Evaluating a new tool with a familiar task",
    "summary": "Compare software tools using a familiar expense report, a known correct answer and the cost of repeating the task.",
    "readTime": "2 min read",
    "category": "Learning Strategies",
    "tags": [
      "New Tech",
      "Fast Learning"
    ],
    "publishedAt": "2026-06-15",
    "sections": [
      {
        "heading": "Keep the outcome fixed",
        "body": "Take a monthly expense report you can already produce in a spreadsheet. Recreate it in SQL with the same five rows, date range and category labels. Record setup time separately from the time to generate the next report. A difficult first hour can still lead to an easier monthly process."
      },
      {
        "heading": "Workshop · Compare familiar behavior",
        "body": "Recreate an existing small task in a new tool. Use identical inputs and save expected results from the original version."
      },
      {
        "heading": "Check your work",
        "body": "Write a two-column comparison of setup, error handling and output. Identify one task where switching tools would cost more than it saves."
      },
      {
        "heading": "Give the new tool a task you can grade",
        "body": "Take a five-row expense sheet with a duplicate receipt, a missing category and one refund. Calculate the expected total by hand. Import it into the familiar tool and the candidate tool. Time the first correct report and note whether either silently treated the refund as a positive amount."
      },
      {
        "heading": "Try the less impressive second run",
        "body": "Add one row and regenerate the report without repeating setup. Record which steps were automatic and which depended on remembering a filter. Export the result and open it in a plain viewer. If a teammate cannot reproduce the calculation without a personal account or hidden settings, include that cost alongside the time saved."
      }
    ],
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-practice-coding"
    ],
    "faqs": [
      {
        "question": "When is switching worth the effort?",
        "answer": "Imagine setup takes 90 extra minutes but saves 15 minutes on each report. Six reports recover the initial time. Include future maintenance and whether someone else can run the process. A tool that only you can operate may create a new bottleneck."
      }
    ],
    "relatedArticleSlugs": [
      "best-skills-to-learn-for-modern-careers"
    ],
    "reference": "https://cs50.harvard.edu/x/",
    "checkpoint": {
      "question": "The new setup costs 90 minutes and the report runs four times. Is the switch worthwhile on time alone?",
      "answer": "Four runs save 60 minutes at 15 minutes each. You are still 30 minutes behind on time. Other benefits like fewer manual mistakes could justify the choice, but they require separate evidence."
    }
  },
  {
    "id": "art-how-to-build-a-consistent-learning-routine",
    "slug": "how-to-build-a-consistent-learning-routine",
    "title": "Building a study habit around a visible result",
    "summary": "Build a study habit around one runnable test, a clear stopping point and a small next action for a busy day.",
    "readTime": "2 min read",
    "category": "Learning Strategies",
    "tags": [
      "Habits",
      "Consistency",
      "Routine"
    ],
    "publishedAt": "2026-06-15",
    "sections": [
      {
        "heading": "Give each session an ending",
        "body": "A short session can start with yesterday’s unanswered question. Use five minutes to recall the last example, ten to change it and five to record the outcome. A saved test, corrected diagram or written prediction makes it easier to restart tomorrow than a bookmark halfway through a video."
      },
      {
        "heading": "Workshop · Make a short routine repeatable",
        "body": "Choose a fixed 20-minute practice period and prepare one small question before each session. End by writing the next question."
      },
      {
        "heading": "Check your work",
        "body": "After five sessions, count completed exercises and record what interrupted you. Adjust the session length before adding another topic."
      },
      {
        "heading": "Make the first action small enough for a busy day",
        "body": "Leave a file with one failing check for tomorrow. For a unit converter, that might be an expectation that zero kilometres produces zero metres. Start the next session by running it. The screen tells you what to investigate before you have to decide what to study."
      },
      {
        "heading": "Leave a useful stopping point",
        "body": "End by recording one result and the next unanswered question. “Zero works. What should a negative distance do?” is more useful than “Continue Python.” After a week, look for days when setup consumed the entire session. If that happens often, keep a smaller practice project ready for days when you have only ten minutes."
      }
    ],
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-build-a-career-learning-plan"
    ],
    "faqs": [
      {
        "question": "What if I miss a day?",
        "answer": "Resume with the smallest unfinished question. Doubling tomorrow’s plan can make the next session harder to start. After a week, inspect which time slots actually worked and move demanding tasks to those periods. Treat the schedule as an experiment you can revise."
      }
    ],
    "relatedArticleSlugs": [
      "how-long-does-it-take-to-become-job-ready"
    ],
    "reference": "https://www.learningscientists.org/downloadable-materials",
    "checkpoint": {
      "question": "You only have eight minutes today. How can you keep the session useful?",
      "answer": "Predict the outcome of one existing example, run it and note the first difference. Leave a question for the next session. Keeping the task bounded makes the result easy to revisit."
    }
  },
  {
    "id": "art-how-to-overcome-tutorial-hell",
    "slug": "how-to-overcome-tutorial-hell",
    "title": "Escaping tutorial dependence with a small change",
    "summary": "Move beyond coding tutorials by changing a task list to support reopening items and testing duplicate labels.",
    "readTime": "2 min read",
    "category": "Learning Strategies",
    "tags": [
      "Tutorial Hell",
      "Independent Building"
    ],
    "publishedAt": "2026-06-15",
    "sections": [
      {
        "heading": "Separate recall from design",
        "body": "A tutorial might demonstrate a list with one selected item. Close it and describe the behavior in three sentences. Now change the requirement to selecting several items. A single selected ID cannot represent the new state. Choosing a collection gives you a design decision the tutorial did not make for you."
      },
      {
        "heading": "Workshop · Rebuild from a blank folder",
        "body": "Watch one small feature being built, close the tutorial and write its required behavior from memory. Start with a minimal version."
      },
      {
        "heading": "Check your work",
        "body": "Change a requirement, such as allowing multiple selections. Document which decision you could make independently and where you needed the reference."
      },
      {
        "heading": "Change a requirement that the video never covers",
        "body": "A tutorial builds a list that removes a task when the user clicks it. Modify the app so a completed task stays visible and can be reopened. Before looking up code, describe which information disappears in the original design. Removing the row destroys the very item you need to reopen."
      },
      {
        "heading": "Prove you understand the new state",
        "body": "Create two tasks with identical labels. Complete only the second, switch to a list of unfinished tasks and return to the full list. Reopen the completed task. If the wrong row changes, trace the identifier you stored. This exercise tests state, filtering and identity with a single small feature."
      }
    ],
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-build-a-career-learning-plan"
    ],
    "faqs": [
      {
        "question": "Is consulting documentation a failure?",
        "answer": "Look up a specific operation after deciding what you need, such as removing an ID from a collection. Write down why you chose that operation and test it. You can still demonstrate independence if you know which decision you made and why."
      }
    ],
    "relatedArticleSlugs": [
      "best-projects-for-beginners"
    ],
    "reference": "https://cs50.harvard.edu/x/",
    "checkpoint": {
      "question": "The tutorial uses a single selected item. How can you prove the new version supports several?",
      "answer": "Select A and B, deselect A and confirm B remains selected. Then repeat in the opposite order. Checking only a single selection would allow the old version to pass unchanged."
    }
  },
  {
    "id": "art-active-recall-and-spaced-repetition-for-coding",
    "slug": "active-recall-and-spaced-repetition-for-coding",
    "title": "Spaced practice and active recall for coding",
    "summary": "Practice active recall with progressively harder SQL questions and separate syntax gaps from mistakes in your reasoning.",
    "readTime": "2 min read",
    "category": "Learning Strategies",
    "tags": [
      "Active Recall",
      "Anki",
      "Memory"
    ],
    "publishedAt": "2026-06-15",
    "sections": [
      {
        "heading": "Schedule a question rather than a reread",
        "body": "After learning a frequency counter, write a prompt that gives inputs and expected output without revealing the algorithm. The next day, sketch the state changes before opening the editor. A few days later, try counting whole phrases. Comparing the two attempts tells you what transferred to a new problem."
      },
      {
        "heading": "Workshop · Space out a coding exercise",
        "body": "Solve a short problem today. Reconstruct the approach tomorrow and again several days later without reading the original."
      },
      {
        "heading": "Check your work",
        "body": "Compare the mistakes from each attempt. Turn the recurring mistake into one question for your next session."
      },
      {
        "heading": "Recall a decision before recalling syntax",
        "body": "Close your notes and answer, “Which students should remain in a report when they have no loans?” Draw the expected rows, then write the join. If the query fails, mark whether you forgot the required rows, the join type or the counting expression. Each error calls for a different review."
      },
      {
        "heading": "Vary the next retrieval prompt",
        "body": "Return later with customers and orders. Include one customer with several orders and another with none. On the following attempt add a date range. Keep a prompt in rotation until you can explain why the zero survives when the date filter moves. Shorten the interval when you need the solution open throughout the attempt."
      }
    ],
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-practice-coding"
    ],
    "faqs": [
      {
        "question": "What should I review after a mistake?",
        "answer": "Identify the first incorrect prediction. If the count starts at zero every time a word appears, focus the next prompt on preserving previous state. Repeating an entire hour of material may miss the one decision that caused the error."
      }
    ],
    "relatedArticleSlugs": [
      "how-to-prepare-for-a-technical-interview"
    ],
    "reference": "https://www.learningscientists.org/downloadable-materials",
    "checkpoint": {
      "question": "You solved the question immediately after reading the answer. Does that show durable recall?",
      "answer": "It shows that you can follow a recent example. Try again after a delay with the answer hidden and one input changed. Compare which decisions you can reconstruct without hints."
    }
  },
  {
    "id": "art-how-to-read-other-peoples-code",
    "slug": "how-to-read-other-peoples-code",
    "title": "Reading unfamiliar code by following one record",
    "summary": "Follow one record through unfamiliar code and identify where filtering, conversion or duplicate keys cause records to disappear.",
    "readTime": "2 min read",
    "category": "Learning Strategies",
    "tags": [
      "Code Reading",
      "Open Source",
      "Debugging"
    ],
    "publishedAt": "2026-06-15",
    "sections": [
      {
        "heading": "Pick a question small enough to answer",
        "body": "Ask where the total on an invoice gets rounded. Find the displayed total and trace it back to the calculation. Record the function that creates each value and the point where it changes type. A conversion to formatted text can look like a change in the underlying amount."
      },
      {
        "heading": "Workshop · Follow one value",
        "body": "Choose a small open source program. Start at an input field and trace one value through validation, storage and display."
      },
      {
        "heading": "Check your work",
        "body": "Draw the functions in execution order. Predict the output for one example, then run it and correct the diagram."
      },
      {
        "heading": "Use a record you can recognize at a glance",
        "body": "Insert a fictional course with ID 417 and a distinctive title into a local fixture. Follow it from the file reader through validation, filtering and rendering. Record the shape at each point. An ID stored as text at import may be compared with a number in the filter."
      },
      {
        "heading": "Trace a second record that disappears",
        "body": "Give the second course the same title and a different ID. If only one row reaches the screen, compare the counts immediately before and after each transformation. A dictionary keyed by title can collapse the records before the renderer ever sees them. Save the smallest input that proves where the loss occurred."
      }
    ],
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-become-a-software-developer"
    ],
    "faqs": [
      {
        "question": "How can I confirm the order of operations?",
        "answer": "Use a small fictional input where rounding each line gives a different result from rounding the final sum. Compare the actual result with your prediction. The discrepancy tells you where to inspect next without reading unrelated files."
      }
    ],
    "relatedArticleSlugs": [
      "how-to-contribute-to-open-source"
    ],
    "reference": "https://docs.github.com/en/get-started/exploring-projects-on-github/contributing-to-a-project",
    "checkpoint": {
      "question": "The invoice screen rounds a displayed amount. Does that prove the stored value was rounded?",
      "answer": "No. A formatting function can change only the text. Trace the value immediately before and after formatting, then compare it with the record used for the next calculation."
    }
  },
  {
    "id": "art-debugging-mindset-and-strategies",
    "slug": "debugging-mindset-and-strategies",
    "title": "Reducing a bug to its smallest useful example",
    "summary": "Reduce a software bug to two inputs that differ in one detail and preserve the smallest failing case as a regression test.",
    "readTime": "2 min read",
    "category": "Learning Strategies",
    "tags": [
      "Debugging",
      "DevTools",
      "Troubleshooting"
    ],
    "publishedAt": "2026-06-15",
    "sections": [
      {
        "heading": "Preserve the failure while removing distractions",
        "body": "A report total looks wrong for a month of transactions. Remove half the records from a copy and check whether the discrepancy survives. Keep reducing until one refund and one purchase reproduce it. Now inspect how the program represents a negative amount. A tiny example lets someone else verify your observation quickly."
      },
      {
        "heading": "Workshop · Isolate a failing case",
        "body": "Reduce a bug to the smallest input that still fails. Write down your expected result and one hypothesis before editing anything."
      },
      {
        "heading": "Check your work",
        "body": "Change one variable at a time. Keep the original failing input as a regression test after the fix."
      },
      {
        "heading": "Remove a detail and predict what should change",
        "body": "An attendance chart drops a student after sorting. Begin with a copy of the failing input. Remove the chart and print the sorted rows. If a student is already missing, colors and labels can leave the investigation. If all rows remain, the rendering step is still relevant."
      },
      {
        "heading": "Keep a nearby case that works",
        "body": "Reduce the input to two students with the same surname. Change just one surname and repeat. If that restores both rows, you have a useful contrast. Record the two inputs and expected counts before correcting anything. A fix that disables sorting might hide the symptom while leaving the original requirement unmet."
      }
    ],
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-read-other-peoples-code"
    ],
    "faqs": [
      {
        "question": "What if neither half fails alone?",
        "answer": "The defect may depend on how two records interact. Restore the failing set and remove individual rows while preserving order. For a duplicated identifier, each half might contain only one copy. Keep a pair that demonstrates the interaction in the final test."
      }
    ],
    "relatedArticleSlugs": [
      "best-skills-to-learn-for-modern-careers",
      "coding-assessment-strategies"
    ],
    "reference": "https://cs50.harvard.edu/x/",
    "checkpoint": {
      "question": "You fixed the bug but the test also passes on the old version. What should you do?",
      "answer": "Revisit the fixture and assertion. A useful regression test distinguishes the original failure from the corrected behavior. Run the same case against both revisions and record the difference."
    }
  },
  {
    "id": "art-how-to-use-ai-tools-for-learning-code",
    "slug": "how-to-use-ai-tools-for-learning-code",
    "title": "Checking an AI explanation against a program",
    "summary": "Check an AI explanation of Python list copying with a nested-list counterexample and a second test that isolates the cause.",
    "readTime": "2 min read",
    "category": "Learning Strategies",
    "tags": [
      "AI Learning",
      "ChatGPT",
      "Copilot"
    ],
    "publishedAt": "2026-06-15",
    "sections": [
      {
        "heading": "Ask for a prediction you can disprove",
        "body": "Imagine an assistant claims that sorting a Python list with sorted changes the original. Create a list containing 3 and 1, call sorted and inspect both the return value and the original. The new list is ordered while the original remains unchanged. Contrast that with the list’s own sort method."
      },
      {
        "heading": "Workshop · Check a generated answer",
        "body": "Ask for an explanation of a short function you already understand. Remove private code and use fictional inputs."
      },
      {
        "heading": "Python example",
        "body": "numbers = [3, 1]\nordered = sorted(numbers)\nprint(numbers, ordered)  # [3, 1] [1, 3]\nresult = numbers.sort()\nprint(numbers, result)   # [1, 3] None"
      },
      {
        "heading": "Check your work",
        "body": "Check each claim against a test or official documentation. Rewrite the explanation in your own words and list one missing edge case."
      },
      {
        "heading": "Turn “always” into a testable claim",
        "body": "Suppose an assistant says Python list slicing creates a completely independent copy. Start with a list containing another list. Copy the outer list with a full slice and append a value to the inner list through the copy. Inspect both originals and copies. The outer lists differ in identity, yet they share the inner object."
      },
      {
        "heading": "Write a narrower explanation",
        "body": "Replace one whole entry in the copy and compare again. This change affects only the new outer list. The two observations support a more precise statement about shallow copying. Keep the counterexample alongside the explanation and check the language reference before using the rule in a project that edits nested records."
      },
      {
        "heading": "Python example · Observe a shallow copy",
        "body": "source = [[\"SQL\"]]\ncopy = source[:]\nassert copy is not source\nassert copy[0] is source[0]\ncopy[0].append(\"Python\")\nassert source[0] == [\"SQL\", \"Python\"]\ncopy[0] = [\"Java\"]\nassert source == [[\"SQL\", \"Python\"]]"
      }
    ],
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-practice-coding"
    ],
    "faqs": [
      {
        "question": "What belongs in a learning note?",
        "answer": "Write down the original claim, the tiny input, the observed values and a link to the relevant language reference. End with a rule you can explain without the assistant. Use invented inputs when a real program includes confidential material."
      }
    ],
    "relatedArticleSlugs": [
      "how-to-stay-relevant-in-ai-era"
    ],
    "reference": "https://www.nist.gov/itl/ai-risk-management-framework",
    "checkpoint": {
      "question": "The assistant’s code produces the expected output once. Is the explanation therefore correct?",
      "answer": "No. Two methods can produce identical printed values while changing different objects. Inspect the original value, returned value and side effects. Compare those observations with each claim separately."
    }
  },
  {
    "id": "art-building-in-public-for-accelerated-growth",
    "slug": "building-in-public-for-accelerated-growth",
    "title": "Writing a public update that invites useful feedback",
    "summary": "Write a public coding update that invites specific feedback and use the replies to improve a dashboard decision.",
    "readTime": "2 min read",
    "category": "Learning Strategies",
    "tags": [
      "Build In Public",
      "Growth",
      "Social Media"
    ],
    "publishedAt": "2026-06-15",
    "sections": [
      {
        "heading": "Show a decision in context",
        "body": "“I worked on my portfolio” gives a reviewer little to respond to. A more useful update explains that three testers missed the project link, that you moved it next to the title and that you want a reader to try finding it. Use fictional data in the screenshot and label informal observations honestly."
      },
      {
        "heading": "Workshop · Share a useful update",
        "body": "Draft a short note showing a problem, one screenshot using fictional data and a decision you made. End with a focused question."
      },
      {
        "heading": "Check your work",
        "body": "Ask a peer to describe the decision back to you. Remove any personal details or credentials before publishing."
      },
      {
        "heading": "Show the tradeoff in the update itself",
        "body": "A post that says “Finished my dashboard, thoughts?” gives a busy reader little direction. Try “I moved the attendance count above the chart because club organizers need to book a room. Can you tell how many chairs to arrange for Friday?” Attach an invented dataset with the date visible."
      },
      {
        "heading": "Decide how to interpret the replies",
        "body": "One reader may prefer a different color while another mistakes registrations for attendance. The second observation directly affects the decision you asked about. Label the two counts more clearly and ask a new reader the same question. In the next post, describe the misunderstanding and the change without publishing anyone’s private comments."
      }
    ],
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-learn-communication"
    ],
    "faqs": [
      {
        "question": "Which question should I ask readers?",
        "answer": "Ask someone to describe the first action they would take to open the demo. A request for a general rating mixes preferences about color, layout and content. An action gives you an observation that can change your next version."
      }
    ],
    "relatedArticleSlugs": [
      "finding-tech-mentors-and-communities",
      "how-to-build-a-developer-portfolio"
    ],
    "reference": "https://docs.github.com/en/get-started/writing-on-github",
    "checkpoint": {
      "question": "A reader recommends a different color when you asked about navigation. What can you learn?",
      "answer": "Ask what they noticed first and where they expected the control. The color suggestion might indicate a visibility issue. Test that hypothesis with a task before choosing a new color."
    }
  },
  {
    "id": "art-time-management-for-self-taught-developers",
    "slug": "time-management-for-self-taught-developers",
    "title": "Finding time lost between study tasks",
    "summary": "Track time lost restarting study tasks and test whether a short handoff note helps you reach useful work sooner.",
    "readTime": "2 min read",
    "category": "Learning Strategies",
    "tags": [
      "Time Management",
      "Self Taught",
      "Productivity"
    ],
    "publishedAt": "2026-06-15",
    "sections": [
      {
        "heading": "Measure the cost of a restart",
        "body": "Write down when you start studying, when the example first runs and when the session ends. Two half-hour sessions that each take ten minutes to set up leave forty minutes of working time. A single hour with one setup leaves fifty. That difference matters if practice requires a complicated environment."
      },
      {
        "heading": "Workshop · Measure time spent switching",
        "body": "Record one week of study sessions and mark when you switch tasks. Separate setup time from focused work."
      },
      {
        "heading": "Check your work",
        "body": "Group similar tasks in the next week. Compare completed examples for the same number of study hours."
      },
      {
        "heading": "Measure the cost of restarting",
        "body": "In a 90-minute session, a student spends 12 minutes finding the right branch, 8 reopening notes and 15 rebuilding sample data. That leaves 55 minutes for the actual exercise. Mark each interruption separately from the time needed to regain your place afterward."
      },
      {
        "heading": "Try one change for three sessions",
        "body": "End the previous evening with the branch name, a sample input and the exact next command in one short note. Compare time to the first useful output across similar tasks. If sample preparation still dominates, save a small reusable fixture. A shorter startup is valuable only if the fixture still represents the problem you are learning to solve."
      }
    ],
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-build-a-consistent-learning-routine"
    ],
    "faqs": [
      {
        "question": "What if I only have short breaks?",
        "answer": "Use the first break for predictions and examples on paper. Save a reproducible setup command and a note describing the next test. Reserve the longer session for running and debugging it. Judge the plan by completed exercises over a week."
      }
    ],
    "relatedArticleSlugs": [
      "coding-assessment-strategies",
      "remote-work-tech-careers"
    ],
    "reference": "https://www.learningscientists.org/downloadable-materials",
    "checkpoint": {
      "question": "How much time is left in three 20-minute sessions if each needs six minutes of setup?",
      "answer": "Each session leaves fourteen minutes, or forty-two in total. One uninterrupted hour with the same setup leaves fifty-four. Compare the difference against the convenience of shorter blocks."
    }
  },
  {
    "id": "art-how-to-handle-imposter-syndrome-in-tech",
    "slug": "how-to-handle-imposter-syndrome-in-tech",
    "title": "Imposter feelings in tech · Reviewing your own progress",
    "summary": "Review your programming progress using comparable attempts, the help you needed and specific questions for a study partner.",
    "readTime": "2 min read",
    "category": "Learning Strategies",
    "tags": [
      "Imposter Syndrome",
      "Mindset",
      "Mental Health"
    ],
    "publishedAt": "2026-06-15",
    "sections": [
      {
        "heading": "Compare two attempts at the same task",
        "body": "Consider an early project where you followed a video to build a form. Later, recreate the form from a written requirement and record the exact points where you consult a reference. You may still look up event syntax while independently choosing validation rules and testing error messages. Those are different skills."
      },
      {
        "heading": "Workshop · Keep a record of progress",
        "body": "Choose a task that used to require a tutorial. Repeat it and record exactly which parts you handled without help."
      },
      {
        "heading": "Check your work",
        "body": "Compare the attempt with your previous work. Identify one specific question for a peer instead of judging your whole ability from one mistake."
      },
      {
        "heading": "Compare two attempts at the same kind of task",
        "body": "A classmate finishes a feature quickly, and your first attempt took an evening. You cannot see how many similar features they built before today. Find an earlier exercise of your own instead. Compare the hints you needed, which errors you recognized and whether you could explain the final output."
      },
      {
        "heading": "Ask for feedback on a specific uncertainty",
        "body": "Bring a short function and one test to a study partner. Ask, “Which input would you add before trusting this?” Write their answer as a new test. A missed case gives you something concrete to practice. Record what you handled independently as well, so your review includes evidence of strengths alongside gaps."
      }
    ],
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-build-a-career-learning-plan"
    ],
    "faqs": [
      {
        "question": "How do I ask for feedback without a vague self-assessment?",
        "answer": "Show one decision and one uncertainty. For example, ask whether the error message explains how to recover when the form rejects a date. A peer can demonstrate a better alternative. Save that example for your next attempt rather than trying to judge your entire skill level."
      }
    ],
    "relatedArticleSlugs": [
      "finding-tech-mentors-and-communities"
    ],
    "reference": "https://www.learningscientists.org/downloadable-materials",
    "checkpoint": {
      "question": "You still need a reference for a function after several projects. What progress can you measure?",
      "answer": "Check whether you can choose the right operation, identify its inputs and explain a failing example before opening the reference. Remembering the exact spelling is only one part of that process."
    }
  },
  {
    "id": "art-note-taking-strategies-for-developers",
    "slug": "note-taking-strategies-for-developers",
    "title": "Taking programming notes you can test",
    "summary": "Write programming notes with a concrete input, a checkable result and a case where a familiar shortcut breaks a requirement.",
    "readTime": "2 min read",
    "category": "Learning Strategies",
    "tags": [
      "Note Taking",
      "Obsidian",
      "Notion"
    ],
    "publishedAt": "2026-06-15",
    "sections": [
      {
        "heading": "Use a question as the retrieval cue",
        "body": "“SQL joins” is a hard note to use during a particular bug. “Why did students with no loans disappear?” gives you a reason to open it. Include a tiny two-table example, the expected count and the query that preserved the missing student. Link the note to the larger project where the issue appeared."
      },
      {
        "heading": "Workshop · Make notes you can retrieve",
        "body": "Write one note with a question as its title, a short answer, an example and a source. Link it to a related problem."
      },
      {
        "heading": "Check your work",
        "body": "Return in two days and solve the problem using only the question. Revise the note where your explanation was incomplete."
      },
      {
        "heading": "Make a note that can prove itself wrong",
        "body": "Instead of writing “sets remove duplicates,” record an input such as A, B, A and predict that the resulting Python set contains two distinct members. Include the check that both A and B are present. Avoid making a promise about which member prints first."
      },
      {
        "heading": "Add the situation where the shortcut fails",
        "body": "Suppose a report must preserve the first appearance of each name. A set alone loses that requirement. Sketch a second approach that keeps an output list and a set of names already encountered. Try B, A, B and expect B followed by A. The note now explains both the technique and its boundary."
      },
      {
        "heading": "Python example · Keep the first occurrence",
        "body": "seen = set()\norder = []\nfor name in [\"B\", \"A\", \"B\"]:\n    if name not in seen:\n        seen.add(name)\n        order.append(name)\nassert order == [\"B\", \"A\"]"
      }
    ],
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-become-a-technical-writer"
    ],
    "faqs": [
      {
        "question": "How do I keep the notebook small?",
        "answer": "Merge two notes if they answer the same question using the same rule. Keep both examples if the second reveals a genuine exception. Revisit a note after a few days and remove instructions you no longer need to solve the task."
      }
    ],
    "relatedArticleSlugs": [
      "github-profile-optimization-guide"
    ],
    "reference": "https://www.learningscientists.org/downloadable-materials",
    "checkpoint": {
      "question": "A note has a perfect answer but you cannot find it during a bug. What should change?",
      "answer": "Add the symptom or error wording to the title and link it from the related project. Try searching with the words you used when the bug first appeared. A retrievable note is easier to improve."
    }
  },
  {
    "id": "art-how-to-master-computer-science-fundamentals",
    "slug": "how-to-master-computer-science-fundamentals",
    "title": "Computer science fundamentals through a course search",
    "summary": "Compare a linear scan with a dictionary lookup for course search and test what happens when an indexed record changes.",
    "readTime": "2 min read",
    "category": "Learning Strategies",
    "tags": [
      "CS Fundamentals",
      "Self Study",
      "Computer Science"
    ],
    "publishedAt": "2026-06-15",
    "sections": [
      {
        "heading": "Connect systems concepts with one action",
        "body": "When a student searches for “networks”, a browser sends a request, the operating system schedules server work and an application asks a database for results. An index can reduce the records examined for some query patterns. The program then builds a response and the browser displays it. Each handoff suggests a different subject to study."
      },
      {
        "heading": "Workshop · Connect the core subjects",
        "body": "Trace a course lookup from an HTTP request to a database index and back. Identify where the operating system schedules work and where data is held in memory."
      },
      {
        "heading": "Check your work",
        "body": "Explain how a cached lookup changes the path. Draw both versions and mark which disk or network operations may be avoided."
      },
      {
        "heading": "Count the work behind a course search",
        "body": "A catalog contains 1,000 courses. A simple scan can inspect every title for each query. That may be fine for one student. If many students repeatedly request an exact course code, a dictionary built once can avoid scanning all the titles for each lookup."
      },
      {
        "heading": "Keep the operation in view",
        "body": "An index keyed by CS101 finds that exact code. It cannot automatically answer “show titles containing design.” Compare the memory required to keep the index with the frequency of each query. Rename a course in your practice data and check both the list and the index. A quick answer based on stale data is still wrong."
      }
    ],
    "updatedAt": "2027-01-01",
    "relatedGuideSlugs": [
      "how-to-become-a-software-developer"
    ],
    "faqs": [
      {
        "question": "What changes if the same search is cached?",
        "answer": "Trace where the cache lives. A browser cache hit may avoid a network request, while an application cache hit still requires the browser to reach the server. Draw both paths. Explain how a recent course cancellation might make a cached answer misleading and when to refresh it."
      }
    ],
    "relatedArticleSlugs": [
      "bootcamp-vs-self-taught-vs-cs-degree"
    ],
    "reference": "https://cs50.harvard.edu/x/",
    "checkpoint": {
      "question": "A cached result appears instantly after a student changes class. Is that always a success?",
      "answer": "It might be stale. Decide which information must reflect the latest enrollment and how a change invalidates old entries. Measure correctness as well as response time."
    }
  }
];
