export const projectsData = [
  {
    id: 15,
    projectName: "DealPulse — Offer Discovery & Comparison",
    projectDesc: "Browse product offers with source links and recorded check times, so shoppers can inspect where an offer came from.",
    overview: "DealPulse brings product discovery and offer comparison into one web app. Offer records include retailer or business sources and the time they were checked.",
    problem: "Offers are spread across stores and channels, and shoppers need enough context to evaluate a listing before visiting its source.",
    solution: "Built a product discovery experience that presents offer observations with source links and check times.",
    features: ["Browse product offers", "Compare offer details", "Open the original source", "See when an offer was checked"],
    featuresLabel: "Available features",
    note: "Offer details are observations and may change. Availability and prices should be confirmed with the source before purchase.",
    tags: ["Product Discovery", "Price Comparison", "Web Application"],
    demo: "https://dealpulse.nestcraftsol.com",
    demoLabel: "Live project",
    image: "/images/projects/dealpulse-live.webp",
    slug: "dealpulse-offer-discovery",
    category: "Product Discovery",
    type: "Nestcraft Solutions · Live",
    status: "Live"
  },
  {
    id: 16,
    projectName: "Tripverse — Travel Discovery & Planning",
    projectDesc: "A Pakistan travel discovery and itinerary planning app with destination guides and explicit budget estimates.",
    overview: "Tripverse helps travelers explore destination guides and build editable itineraries. Missing or unverified prices stay clearly identified in budget comparisons.",
    problem: "Planning a trip means gathering destination ideas, activities, stays, and costs from separate sources, while some local information may be incomplete.",
    solution: "Created a travel guide and planner that combines a local destination catalog with editable itinerary and budget views.",
    features: ["Explore destination guides", "Build and edit day-by-day itineraries", "Save accommodation and stay estimates", "Review budget totals while planning"],
    featuresLabel: "Available features",
    note: "Some local guide entries and prices remain incomplete or unverified.",
    tags: ["React", "Node.js", "MongoDB", "Google Places APIs"],
    demo: "https://tripverse.nestcraftsol.com",
    demoLabel: "Live project",
    image: "/images/projects/tripverse-live.webp",
    slug: "tripverse-travel-planner",
    category: "Travel & Planning",
    type: "Nestcraft Solutions · Live",
    status: "Live · content in progress"
  },
  {
    id: 7,
    projectName: "Finora — Personal & Freelance Finance",
    projectDesc: "A finance workspace for personal cash flow and freelance accounts, budgets, clients, and invoices.",
    overview: "Finora separates personal and freelance finance into workspaces, with balances and activity organized by account and currency.",
    problem: "Personal spending and freelance income often need different views, while freelancers also need a practical place to track clients, invoices, and budgets.",
    solution: "Built a multi-workspace finance app with account transactions, budget tracking, recurring transaction templates, and invoice-to-income workflows.",
    features: ["Personal and freelance workspaces", "Accounts, balances, and transactions", "Budgets by month and category", "Recurring transaction templates", "Freelance clients and invoices"],
    featuresLabel: "Available features",
    tags: ["Next.js", "TypeScript", "MongoDB", "Personal Finance", "Freelance Tools"],
    demo: "https://finora-staging.nestcraftsol.com",
    demoLabel: "Open staging",
    image: "/images/projects/finora-live.webp",
    slug: "finora-personal-freelance-finance",
    category: "Financial Technology",
    type: "Nestcraft Solutions · Staging; account required",
    status: "Staging · sign-in required"
  },
  {
    id: 17,
    projectName: "CareerPilot — Job Search Workspace",
    projectDesc: "A private job-search workspace for tracking roles, reviewing CV details, checking ATS readiness, and preparing tailored CV versions.",
    overview: "CareerPilot keeps job applications and CV preparation in one workspace. Users review profile details and generated CV versions before using them.",
    problem: "Managing applications and adapting a CV for each role can become fragmented, while automated matching needs clear user review.",
    solution: "Built a job tracker with CV upload and editing, readiness feedback, tailored CV version review, and export options.",
    features: ["Track job applications", "Upload and review CV details", "See matched, missing, and weak skills", "Prepare tailored CV versions for review", "Export reviewed CVs"],
    featuresLabel: "Available features",
    note: "CareerPilot prepares materials for user review and does not auto-apply.",
    tags: ["React", "Symfony", "Python FastAPI", "PostgreSQL", "Redis"],
    demo: "https://careerpilot.nestcraftsol.com",
    demoLabel: "Open project",
    image: "/images/projects/careerpilot-live.webp",
    slug: "careerpilot-job-search-workspace",
    category: "Career Technology",
    type: "Nestcraft Solutions · Account required",
    status: "Live · sign-in required"
  },
  {
    id: 18,
    projectName: "Nestcraft Business Suite — Operations Platform",
    projectDesc: "A modular business operations platform for wholesale, retail, restaurant, and medical shop workflows.",
    overview: "A private product build bringing inventory, sales, returns, and location-aware stock into configurable business variants.",
    solution: "Developed variant-specific workflows for wholesale, small retail, restaurant, and medical shop use, with shared foundations for locations and inventory.",
    features: ["Business variants for different workflows", "Location-aware inventory and transfers", "Retail checkout and returns", "Restaurant menu and kitchen ticket flows", "Medical inventory batches and expiry handling"],
    featuresLabel: "Implemented product areas",
    tags: ["React", "Node.js", "SQLite", "PostgreSQL", "Business Software"],
    slug: "nestcraft-business-suite",
    category: "Business Applications",
    type: "Nestcraft Solutions · Private product build",
    status: "In development · private"
  },
  {
    id: 19,
    projectName: "ChatCraft AI — WhatsApp Lead Assistant",
    projectDesc: "A WhatsApp-first conversation assistant being developed for the Aabroo customer-support pilot.",
    overview: "ChatCraft AI handles inbound WhatsApp messages, keeps delivery status records, and prepares replies for human review in the pilot workflow.",
    solution: "Built a staging foundation for webhook-based message intake, conversation records, delivery status tracking, and human-reviewed reply drafts.",
    features: ["WhatsApp webhook intake", "Inbound conversation records", "Message delivery status tracking", "Reply drafts held for human review"],
    featuresLabel: "Pilot capabilities",
    note: "Customer auto-replies remain disabled or held for human review. The staging system has no public customer demo.",
    tags: ["Node.js", "PostgreSQL", "pgvector", "Ollama", "WhatsApp Cloud API"],
    slug: "chatcraft-ai-whatsapp-assistant",
    category: "AI & Messaging",
    type: "Aabroo pilot · Private staging",
    status: "Private staging · human review"
  },
  {
    id: 20,
    projectName: "CommitteeMate — Savings Committee Organizer",
    projectDesc: "An offline-first mobile organizer for rotating savings committees, commonly known as BCs or ROSCAs.",
    overview: "CommitteeMate helps organizers keep committee details and planned payout information accessible on a mobile device.",
    solution: "Developing a local-first mobile app with committee records and planned payout tracking. The app does not transfer or hold money.",
    features: ["Organize committee records", "Track planned payout order and dates", "Work with locally stored information"],
    featuresLabel: "Planned product areas",
    note: "A development build is available; production release preparation remains in progress. Planned payouts are not completed transfers.",
    tags: ["Expo", "React Native", "SQLite", "Mobile Applications"],
    slug: "committeemate-mobile-organizer",
    category: "Mobile Applications",
    type: "Nestcraft Solutions · In development",
    status: "In development"
  },

  {
    id: 5,
    projectName: "Zimmo - Real Estate Data Quality Platform",
    projectDesc:
      "Data-quality systems, backend applications, and internal monitoring tools for Zimmo, a Belgian real estate platform, through Zeropoint.HR.",
    overview:
      "Since February 2020, I have worked with Zimmo through Zeropoint.HR on data collection, validation, comparison, and operational monitoring.",
    problem:
      "Data collected from multiple property sources needs validation, comparison, and monitoring to support accurate and consistent data management.",
    solution:
      "Designed data-quality and monitoring systems, developed PHP/Symfony backend applications and APIs, and built internal dashboards and analytical tools.",
    features: [
      "Data validation and comparison systems",
      "PHP/Symfony backend applications and REST APIs",
      "Internal reporting and operational monitoring dashboards",
      "System design, testing, deployment, and maintenance"
    ],
    impact:
      "Supported data-quality checks and operational monitoring with automated systems and internal business tools.",
    techStack: {
      frontend: "JavaScript",
      backend: "PHP, Symfony",
      database: "MySQL",
      others: "REST APIs, Git, Linux"
    },
    tags: [
      "PHP",
      "Symfony",
      "MySQL",
      "Web Scraping",
      "Data Validation",
      "Real Estate Tech"
    ],
    demo: "https://zimmo.be",
    demoLabel: "Client website",
    featuresLabel: "My contributions",
    image:
      "https://img.static-rmg.be/a/view/q75/w1780/h875/5262255/capture-decran-2023-05-10-151553-jpg.jpg",
    slug: "zimmo-real-estate-data-quality",
    category: "Web Scraping & Data Engineering",
    date: "February 2020 – Present",
    type: "Zeropoint.HR · Zimmo",
  },

  {
    id: 11,
    projectName: "Real Estate Data Extraction",
    projectDesc: "Python/Scrapy crawlers for five real estate portals, retrieving millions of property records for Zimmo through Zeropoint.HR.",
    overview: "Automated data collection within the Zimmo engagement, alongside a broader ecosystem of crawlers, extraction templates, web services, and internal tools.",
    solution: "Developed automated crawlers and data extraction pipelines using Python and Scrapy, with PHP/Symfony backend development.",
    features: ["Crawlers for five real estate portals", "Automated Python/Scrapy extraction pipelines", "Contributions to hundreds of crawlers, templates, services, and tools"],
    featuresLabel: "My contributions",
    impact: "Retrieved millions of property records across the five portals. This is collection scale, not a claimed daily or monthly throughput.",
    tags: ["Python", "Scrapy", "PHP", "Symfony", "Web Scraping"],
    slug: "real-estate-data-extraction",
    category: "Web Scraping & Data Engineering",
    date: "February 2020 – Present",
    type: "Zeropoint.HR · Zimmo",
  },

  {
    id: 12,
    projectName: "Laravel & Shopify Integration",
    projectDesc: "Shopify integration with a Laravel-based application, delivered during a freelance engagement with Hybrid Mediaworks.",
    overview: "Freelance work on custom web applications, e-commerce solutions, and third-party integrations.",
    solution: "Integrated Shopify with a Laravel-based application and developed backend functionality and REST API integrations.",
    features: ["Shopify integration with Laravel", "Backend application development", "REST API integrations"],
    featuresLabel: "My contributions",
    tags: ["PHP", "Laravel", "Shopify", "REST APIs"],
    slug: "laravel-shopify-integration",
    category: "Backend & Integrations",
    date: "April 2025 – August 2025",
    type: "Hybrid Mediaworks · Freelance",
  },

  {
    id: 14,
    projectName: "Aabroo — Custom E-commerce Platform",
    projectDesc: "A custom e-commerce platform built with Craft CMS, PHP, Twig, and MySQL, covering product management, inventory, checkout, and orders.",
    overview: "Designed and developed Aabroo, a custom e-commerce platform with product catalogue and variant management, inventory controls, and a mobile-friendly administration experience.",
    solution: "Built the platform using Craft CMS, PHP, Twig, and MySQL, with automated testing and deployment. Used AI-assisted and agentic software development workflows during implementation.",
    features: [
      "Product catalogue and variant management",
      "Inventory and stock management",
      "Shopping cart and checkout",
      "Order management and tracking",
      "Mobile-friendly administration",
      "Automated testing and deployment",
      "AI-assisted and agentic software development workflows",
    ],
    featuresLabel: "Features & development workflows",
    techStack: {
      frontend: "Twig",
      backend: "PHP, Craft CMS",
      database: "MySQL",
    },
    tags: ["Craft CMS", "PHP", "Twig", "MySQL", "E-commerce", "AI-assisted Development"],
    demo: "https://aabroo.com.pk",
    demoLabel: "Visit website",
    slug: "aabroo-custom-ecommerce-platform",
    category: "E-commerce & Marketplaces",
  },

  {
    id: 13,
    projectName: "Custom Craft CMS Website",
    projectDesc: "A custom Craft CMS website developed from scratch as part of a freelance engagement with Hybrid Mediaworks.",
    overview: "CMS-based website development within an engagement covering custom web applications, e-commerce, and integrations.",
    solution: "Developed a custom Craft CMS website from scratch using PHP, JavaScript, and MySQL.",
    tags: ["PHP", "Craft CMS", "JavaScript", "MySQL"],
    slug: "custom-craft-cms-website",
    category: "CMS & Web Development",
    date: "April 2025 – August 2025",
    type: "Hybrid Mediaworks · Freelance",
  },

  {
    id: 1,
    projectName: "NewsHub - AI-Powered News Aggregation Platform",
    projectDesc:
      "AI-based personalized news assistant leveraging OpenAI GPT API and NLP for summarization, relevance detection, and sentiment analysis.",
    overview:
      "NewsHub gathers and organizes news from thousands of sources, automatically summarizing and categorizing them using AI to deliver personalized news feeds.",
    problem:
      "Users were overwhelmed by redundant and irrelevant articles and lacked concise summaries for quick reading.",
    solution:
      "Built a full-stack AI pipeline that ingests feeds, runs NLP/embedding-based deduplication and topic clustering, uses GPT for summaries, and serves personalized feeds.",
    features: [
      "AI summarization & sentiment scoring",
      "Topic clustering and de-duplication",
      "User preference driven personalization",
      "Responsive Next.js frontend with offline caching"
    ],
    impact:
      "Increased average session duration by 2.5x and CTR on recommendations significantly improved.",
    techStack: {
      frontend: "Next.js (React)",
      backend: "Node.js, Express",
      database: "MongoDB",
      ai: "OpenAI API, Python NLP scripts"
    },
    tags: [
      "Next.js",
      "Node.js",
      "Python",
      "OpenAI API",
      "MongoDB",
      "NLP",
      "Machine Learning"
    ],
    demo: "https://newshub.waqarlabs.online",
    image:
      "https://dl.dropboxusercontent.com/scl/fi/3xcottleevsiw73hzp4z7/newshub.png?rlkey=0hxqltp226k7gr7ggca3fy77i&st=3qictupl&dl=0",
    slug: "newshub-ai-news-platform",
    category: "AI & Machine Learning"
  },

  {
    id: 9,
    projectName: "Point of Sale (POS) - Retail Management System",
    projectDesc:
      "POS platform for retail businesses featuring inventory, billing, and reporting dashboards.",
    overview:
      "A lightweight POS system for SMB retailers that supports offline usage, fast billing, and simple inventory controls.",
    problem:
      "Retail shops needed a fast, offline-capable billing system without heavy infrastructure requirements.",
    solution:
      "Built a React Vite frontend with local-first data sync and Node.js backend using SQLite for quick deployment.",
    features: [
      "Fast billing & barcode scanning",
      "Inventory tracking and reorder alerts",
      "Printable invoices & sales reports",
      "Offline-first sync with conflict resolution"
    ],
    impact:
      "Reduced average checkout time by ~40% and improved stock accuracy for clients.",
    techStack: {
      frontend: "React (Vite)",
      backend: "Node.js",
      database: "SQLite (local-first)"
    },
    tags: [
      "React Vite",
      "Node.js",
      "SQLite",
      "Inventory Management",
      "Billing System"
    ],
    demo: "https://pos.waqarlabs.online",
    image:
      "https://dl.dropboxusercontent.com/scl/fi/l65l7ee3y4qx8ntppasua/pos.png?rlkey=5bdevfxyuw7xthilgf13abqlh&st=lwdmdb0x&dl=0",
    slug: "point-of-sale-retail-system",
    category: "Business Applications"
  },

  {
    id: 2,
    projectName: "Dupatta Store Pakistan - E-commerce Website",
    projectDesc:
      "Custom-built eCommerce platform for a traditional Pakistani clothing store. Full WordPress development with custom PHP themes, responsive Bootstrap design, and WooCommerce integration.",
    overview:
      "An eCommerce storefront designed for a small business selling traditional garments with local payment and shipping options.",
    problem:
      "The client needed a reliable store with mobile-first design and easy product management.",
    solution:
      "Custom WordPress theme with WooCommerce, performance optimizations, and responsive UI tuned for mobile shoppers.",
    features: [
      "Custom product pages & variants",
      "Mobile-first responsive design",
      "WooCommerce integration",
      "SEO & performance tuning"
    ],
    impact:
      "Increased monthly online orders and improved mobile conversion rates.",
    techStack: {
      frontend: "WordPress (PHP, Bootstrap)",
      backend: "PHP, MySQL",
      ecom: "WooCommerce"
    },
    tags: [
      "WordPress",
      "PHP",
      "HTML5",
      "CSS3",
      "Bootstrap",
      "JavaScript",
      "E-commerce",
      "WooCommerce"
    ],
    demo: "https://dupattastore.pk/",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdDGS05QN2TDQ_yoJBHzeivrRkRId2vzxYVA&s",
    slug: "dupatta-store-ecommerce",
    category: "E-commerce & Marketplaces"
  },

  {
    id: 3,
    projectName: "Digiebot - Automated Crypto Trading Platform",
    projectDesc:
      "Built an automated cryptocurrency trading platform with Binance API integration for smart trading, portfolio management, and market analytics.",
    overview:
      "Digiebot executes trading strategies, monitors positions and provides analytics for retail traders using exchange APIs.",
    problem:
      "Manual trading required constant monitoring and was prone to missed opportunities and slow executions.",
    solution:
      "Implemented algorithmic trading modules, real-time data pipelines and order management integrated with Binance APIs.",
    features: [
      "Autotrader strategies & backtesting",
      "Real-time market data feed",
      "Portfolio and risk dashboard",
      "Order management & alerts"
    ],
    impact:
      "Enabled automated strategy execution with reduced latency and centralized portfolio tracking.",
    techStack: {
      frontend: "Angular",
      backend: "Node.js, PHP",
      database: "MySQL / MongoDB",
      integrations: "Binance API"
    },
    tags: [
      "Angular",
      "PHP",
      "MySQL",
      "Express.js",
      "MongoDB",
      "Node.js",
      "Binance API"
    ],
    demo: "https://digiebot.com/",
    image:
      "https://miro.medium.com/v2/resize:fit:834/1*GnGqRTTWBhWqdwaVFUfCmg.jpeg",
    slug: "digiebot-crypto-trading",
    category: "Financial Technology"
  },

  {
    id: 10,
    projectName: "Sales Deals - AI-Powered Sales Aggregator",
    projectDesc:
      "Aggregates and classifies live eCommerce sales using scraping and ML-based categorization.",
    overview:
      "Sales Deals monitors merchants and surfaces the best promotions with ML-based classification and ranking.",
    problem:
      "Shoppers struggle to find relevant deals across many stores and channels in real time.",
    solution:
      "Built scraping pipelines, ML classifiers for deal relevance and caching layers for performance (Redis).",
    features: [
      "High-throughput scraping & deduplication",
      "ML-based category mapping",
      "Personalized deal recommendations",
      "Realtime feed with caching"
    ],
    impact:
      "Published 10K+ deals daily with high category accuracy and improved engagement for users.",
    techStack: {
      frontend: "Next.js",
      backend: "Python (scrapers), Flask",
      database: "Redis, MongoDB"
    },
    tags: [
      "Next.js",
      "Python",
      "Artificial Intelligence",
      "Web Scraping",
      "Redis",
      "Data Analysis"
    ],
    demo: "https://salesdeals.waqarlabs.online",
    image:
      "https://dl.dropboxusercontent.com/scl/fi/3y8y0h2hvs0ixebfgd4h3/salesdeals.png?rlkey=kr5a0thdxstnu4yj6p3ahwi9t&st=1hguffmo&dl=0",
    slug: "sales-deals-ai-aggregator",
    category: "AI & Machine Learning"
  },

  {
    id: 6,
    projectName: "Weather App - Real-time Weather Dashboard",
    projectDesc:
      "React-based weather application providing live weather data, forecasts, and interactive maps using open weather APIs.",
    overview:
      "Lightweight weather dashboard that provides current conditions and 7-day forecasts with a clean UI.",
    problem:
      "Users needed quick, glanceable weather info with minimal friction.",
    solution:
      "Built a responsive React app that consumes public weather APIs, with caching and graceful error handling.",
    features: [
      "Current conditions & 7-day forecast",
      "Location detection and saved locations",
      "Responsive UI & minimal animations",
      "Error handling & offline fallback"
    ],
    impact:
      "Delivered a small, fast UX for frequent weather checks and improved load times with caching.",
    techStack: {
      frontend: "React",
      backend: "Client-only (public APIs)",
      others: "OpenWeather / Weather APIs"
    },
    tags: [
      "React",
      "HTML5",
      "CSS3",
      "JavaScript",
      "Weather API",
      "REST API",
      "Responsive Design"
    ],
    code: "https://github.com/khanwaqar/weather-react",
    demo: "https://weather-react-wine.vercel.app/",
    image:
      "https://shots.codepen.io/Call_in/pen/pMYGbZ-1280.jpg?version=1565727814",
    slug: "weather-app-react",
    category: "Web Applications"
  },

  {
    id: 8,
    projectName: "Forex Converter - Real-time Currency Exchange",
    projectDesc:
      "Powerful currency conversion tool with real-time forex rates using live financial APIs.",
    overview:
      "A simple and accurate currency converter for quick conversions and historical rate lookups.",
    problem:
      "Users needed reliable, up-to-date conversions and historical rate context for decisions.",
    solution:
      "Built a React UI that fetches live exchange rates, caches responses, and provides a small history chart.",
    features: [
      "Real-time currency conversion",
      "Historical rate lookup",
      "Simple, accessible UI",
      "Rate caching to reduce API calls"
    ],
    impact:
      "Provided fast, dependable conversions with low latency and reduced API usage via caching.",
    techStack: {
      frontend: "React",
      backend: "Public Forex APIs",
      others: "Caching & lightweight charting"
    },
    tags: [
      "React",
      "HTML5",
      "CSS3",
      "JavaScript",
      "Forex API",
      "Financial Data"
    ],
    code: "https://github.com/khanwaqar/react-forex-project-simple",
    demo: "https://react-forex-project-simple.vercel.app/",
    image:
      "https://cdn.hashnode.com/res/hashnode/image/upload/v1610986305769/EL1msBdfz.png?w=1200&h=630&fit=crop&crop=entropy&auto=compress,format&format=webp&fm=png",
    slug: "forex-converter-react",
    category: "Financial Technology"
  },

  {
    id: 4,
    projectName: "My Better Deals - Location-Based Mobile App",
    projectDesc:
      "Cross-platform mobile application helping users discover local deals and discounts with map-based browsing, location services, and personalized recommendations.",
    overview:
      "A mobile-first deals discovery app that surfaces nearby promotions based on user location and preferences.",
    problem:
      "Shoppers missed local deals and had difficulty discovering nearby promotions.",
    solution:
      "Built a location-aware app with server-side APIs (CodeIgniter) to aggregate local offers and push personalized recommendations.",
    features: [
      "Map-based discovery of nearby deals",
      "Personalized recommendations and filters",
      "Push notifications for deals",
      "Merchant dashboard for submitting offers"
    ],
    impact:
      "Increased local merchant engagement and improved user discovery of nearby discounts.",
    techStack: {
      frontend: "Native mobile (Android/iOS) or hybrid",
      backend: "PHP (CodeIgniter)",
      database: "MySQL",
      others: "Location services, Push notifications"
    },
    tags: [
      "PHP",
      "CodeIgniter",
      "MySQL",
      "Android Development",
      "iOS Development",
      "Mobile App",
      "Location Services"
    ],
    image:
      "https://qph.cf2.quoracdn.net/main-qimg-3402ee04f534f4fb30516c885004bfb6-lq",
    slug: "my-better-deals-mobile-app",
    category: "Mobile Applications"
  }
];
