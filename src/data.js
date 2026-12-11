export const me = {
  name: "Noreen Safdar", email: "noreensafder504@gmail.com", phone: "0326 6982055", tel: "+923266982055",
  linkedin: "https://www.linkedin.com/in/noreen-safder-08682a370", city: "Islamabad, Pakistan",
};
export const summary = [
  "Information Technology graduate with strong hands-on experience in full stack web development: Python, Django, Node.js, REST APIs and PostgreSQL on the backend, and HTML, CSS, JavaScript, TypeScript and React on the frontend.",
  "I completed a 2-month internship in Full Stack Development and QA at Solutionave, gaining real-world experience in testing, CI/CD and mobile app development, and I have built two end-to-end projects that integrate AI, multi-modal chatbots and intelligent recommendation engines.",
  "I’m looking for a role as a Full Stack Developer or Python/Django Developer, where I can deliver impactful, real-world solutions.",
];
export const tech = ["Python","Django","Django REST Framework","React.js","TypeScript","Node.js","PostgreSQL","REST APIs","JWT Auth","Docker","CI/CD","Expo","Git & GitHub","Postman","Nodemailer","Prompt Engineering"];
export const stats = [
  { n: 2, label: "Months of full stack & QA internship" },
  { n: 3, label: "Real products tested" },
  { n: 5, label: "Projects built, 2 of them AI-powered" },
  { n: 2, label: "Languages: English & Urdu" },
];
export const pillars = [
  ["Build", "Full stack apps with React, TypeScript, Node.js and PostgreSQL, including REST APIs, rate limiting and Nodemailer email flows."],
  ["Test", "Server-level (API) and user-level test cases, with bugs reported with clear steps to reproduce and re-tested after fixes."],
  ["Ship", "CI/CD pipelines that test, build and deploy on every push to GitHub, with credentials kept safe in GitHub Secrets."],
  ["Collaborate", "Agile sprint planning, daily updates, Git branching and pull requests for code review."],
];
export const projects = [
  { n: "01", kind: "Personal project", title: "Restaurant QR Ordering", sub: "QR Ordering & Kitchen Display System", cls: "v3", private: true,
    stack: ["TypeScript","Monorepo","Live updates","Expo mobile app","Docker Compose","GitHub Actions","Playwright","Render"],
    points: [
      "A QR-code ordering and kitchen display system for restaurants, built as a TypeScript monorepo (apps, shared package, menus and tests).",
      "Customers scan a table QR code, order from the menu and follow their order live: received, being prepared, ready, served, with subtotal, tax and total.",
      "Kitchen screen with New / Preparing / Ready columns and prep timers, plus a waiter screen with orders ready to serve and table bills.",
      "Admin panel with a sales dashboard, categories, menu items with photos, reusable size and extras groups, and printable table QR codes.",
      "Table billing with equal bill splitting and payments, protected with rate limiting.",
      "Expo mobile app, Docker Compose setup, GitHub Actions workflows, Playwright tests and deployment on Render.",
    ],
    shots: [
      { src: "/projects/restaurant/01-dashboard.webp", alt: "Admin dashboard", cap: "Admin dashboard: orders today, revenue, average order value and open orders, with 7, 14 and 30-day views." },
      { src: "/projects/restaurant/02-menu-items.webp", alt: "Menu items", cap: "Menu management: categories, prices, photos and size or extras options per item." },
      { src: "/projects/restaurant/03-size-extras.webp", alt: "Size and extras", cap: "Reusable size and extras groups with their own prices, applied to many menu items." },
      { src: "/projects/restaurant/04-qr-sheet.webp", alt: "Printable QR sheet", cap: "Printable sheet with one QR code per table." },
      { src: "/projects/restaurant/07-customer-order-tracking.webp", alt: "Customer order tracking on a phone", phone: true, cap: "Customer view on a phone: live order progress from received to served, with subtotal, tax and total." },
      { src: "/projects/restaurant/05-kitchen.webp", alt: "Kitchen screen", cap: "Live kitchen screen with New, Preparing and Ready columns, prep timers and status buttons." },
      { src: "/projects/restaurant/06-waiter.webp", alt: "Waiter screen", cap: "Waiter screen: orders ready to serve and running table bills." },
    ] },
  { n: "02", kind: "Personal project", title: "Website Monitor", sub: "Scraper automation: automatic change & update tracking", cls: "v4",
    link: "https://github.com/noreensafder504-droid/scraper-automation-Tool", stack: ["Python","Streamlit","Web scraping","Scheduler","Notifications"],
    points: [
      "Monitors websites, apps and games automatically and detects new records and changes.",
      "Track App Store apps, Steam game news and patch notes, or any RSS/Atom feed without writing selectors, or add any website to monitor.",
      "Scheduled checks at a chosen interval, with alerts through the dashboard, desktop notifications or email.",
      "Streamlit dashboard with an overview, a searchable and filterable scraped-data table with export, and a notification inbox.",
    ],
    shots: [
      { src: "/projects/scraper/01-overview.webp", alt: "Website Monitor overview", cap: "Overview: websites, active tasks, records collected, new records detected and unread notifications." },
      { src: "/projects/scraper/02-websites.webp", alt: "Add a website to monitor", cap: "Add what to monitor: iOS apps and games, Steam news and patch notes, or an RSS/Atom feed, with a check interval and alert channels (dashboard, desktop, email)." },
      { src: "/projects/scraper/03-scraped-data.webp", alt: "Scraped data", cap: "Scraped data: search, filter by website and date, show only new records, and export." },
      { src: "/projects/scraper/04-notifications.webp", alt: "Notifications", cap: "Notification inbox for new records and changes found by the monitors." },
    ] },
  { n: "03", kind: "Personal project", title: "Email Auto-Reply", sub: "Automatic replies to incoming email, with a control dashboard", cls: "v5",
    stack: ["React","Node.js","IMAP (Gmail)","Dashboard"],
    points: [
      "A React and Node.js app that checks an inbox over IMAP and automatically replies to incoming email.",
      "Dashboard with Start, Stop and Check inbox now, replies sent, skipped and errors in the last 24 hours, and an activity log.",
      "A dry-run mode and an inbox preview show what the bot would do with each email before anything is sent.",
      "Editable reply message that uses the sender’s name, plus safeguards: one reply per sender every set number of hours, a never-reply list, and an option to answer unread mail only.",
    ],
    shots: [
      { src: "/projects/email/01-dashboard.webp", alt: "Email Auto-Reply dashboard", cap: "Dashboard: start or stop the bot, check the inbox on demand, dry-run mode, 24-hour stats, activity log and inbox preview." },
      { src: "/projects/email/02-settings.webp", alt: "Email Auto-Reply settings", cap: "Settings: reply message with the sender’s name, check interval, one reply per sender every N hours, look-back window and a never-reply list." },
    ] },
  { n: "04", kind: "Academic project", title: "IntelliShop", sub: "AI-Powered Multi-Modal Product Discovery Chatbot", cls: "v1",
    shots: [
      { src: "/projects/intellishop/01-home.webp", alt: "IntelliShop home page", cap: "Home page with featured banner, product categories and trending gadgets." },
      { src: "/projects/intellishop/02-shop.webp", alt: "IntelliShop product listing", cap: "Product listing with category tabs and filters for price, brand, system and condition." },
      { src: "/projects/intellishop/03-compare.webp", alt: "Product comparison table", cap: "Side-by-side comparison of laptop specifications and prices." },
    ],
    stack: ["Python","Django","PostgreSQL","REST APIs","Machine Learning","NLP","Prompt Engineering"],
    points: [
      "Designed and built a multi-modal AI chatbot that understands both text and image inputs to give intelligent, context-aware product recommendations.",
      "Integrated an AI-driven recommendation engine analysing user preferences, purchase intent and product attributes to deliver personalised suggestions in real time.",
      "Developed a conversational interface that handles follow-up queries and guides users through product discovery.",
      "Applied prompt engineering techniques to keep responses accurate and user-friendly across diverse product categories.",
    ] },
  { n: "05", kind: "Academic project", title: "RishtaConnect", sub: "AI-Powered Matrimonial Platform", cls: "v2",
    shots: [
      { src: "/projects/rishta/01-landing.webp", alt: "RishtaConnect landing page", cap: "Landing page of the AI-powered matrimonial platform." },
      { src: "/projects/rishta/02-signup.webp", alt: "Sign-up page", cap: "Sign-up with options to create a profile for yourself or for a family member." },
      { src: "/projects/rishta/03-matches.webp", alt: "Top matches dashboard", cap: "Personalised top matches with a match score, search filters and an AI chat assistant. Other users’ details are blurred." },
    ],
    stack: ["Django REST Framework","OpenAI GPT-4o-mini","PostgreSQL","Python","JWT Auth"],
    points: [
      "Designed and built a bilingual (Urdu/English) matrimonial platform with a custom AI scoring engine that matches profiles across sect, education, city and compatibility factors.",
      "Integrated OpenAI GPT-4o-mini to power a conversational chatbot that handles queries in both languages with context-aware responses.",
      "Implemented an automated photo moderation pipeline, secure JWT-based authentication and email verification for safe onboarding.",
      "Designed a normalised PostgreSQL schema with optimised queries for fast profile searching and filtering.",
    ] },
];
export const experience = [
  { role: "Full Stack Development & QA Intern", org: "Solutionave", meta: "Islamabad · IT System Custom Software Development", when: "2 months",
    points: [
      "Built full stack web applications using React, TypeScript, Node.js and PostgreSQL, including REST APIs, rate limiting, and Nodemailer email flows for welcome emails, verification codes and password resets.",
      "Wrote server-level (API) and user-level test cases and tested three real products, reporting bugs with clear steps to reproduce and re-testing after fixes.",
      "Worked with CI/CD pipelines that automatically test, build and deploy on every push to GitHub, and used GitHub Secrets to keep API keys and credentials secure.",
      "Built Expo mobile app screens connected to backend APIs, tested them on a phone, and generated an APK for installation on Android devices.",
      "Followed Agile practices including sprint planning and daily updates, used Git branching and pull requests for code review, and learned MCP (Model Context Protocol) for connecting AI models with tools and data.",
    ] },
  { role: "Member", org: "Computer Students Society (CSS)", meta: "Islamia University of Bahawalpur", when: "",
    points: ["Actively participated in tech events, workshops and society activities, contributing to a collaborative learning community for CS and IT students."] },
];
export const skills = [
  ["Backend Development", ["Python (Advanced)","Django","Django REST Framework","REST APIs","JWT Authentication"]],
  ["Frontend Development", ["HTML","CSS","JavaScript","TypeScript","React.js","Responsive Design"]],
  ["Backend (Node.js)", ["Node.js","TypeScript","REST APIs","Nodemailer","Rate Limiting"]],
  ["Database", ["PostgreSQL","SQL"]],
  ["Testing & QA", ["API Testing","User-Level Testing","Test Cases","Bug Reporting & Re-testing"]],
  ["DevOps & Deployment", ["Docker","CI/CD","GitHub Secrets","Environment Variables"]],
  ["Mobile Development", ["Expo","Mobile App Screens","APK Generation"]],
  ["Tools & Platforms", ["Git & GitHub","VS Code","Postman","MS Excel (Advanced)","MS Office Suite","Agile / Sprint Planning"]],
  ["Other", ["Data Entry & Reporting","Technical Documentation","Bilingual Communication (English & Urdu)"]],
];
export const cert = { name: "Google AI Essentials", by: "Google / Coursera", id: "GK9MNRX2AYES", date: "Nov 2025",
  courses: ["Introduction to AI","Maximize Productivity With AI Tools","Discover the Art of Prompting","Use AI Responsibly","Stay Ahead of the AI Curve"] };
export const topics = ["Job opportunity","Freelance project","Collaboration","Just saying hi"];
