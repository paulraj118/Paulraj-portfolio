import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "proj-1",
    slug: "dental-clinic-management-software",
    title: "Dental Clinic Management Software",
    description:
      "A complete clinic management system designed to manage patient registration, appointments, treatment records, billing, prescriptions, and overall dental clinic workflows. It helps streamline day-to-day clinic operations and maintain organized patient information.",
    longDescription:
      "A complete clinic management system designed to manage patient registration, appointments, treatment records, billing, prescriptions, and overall dental clinic workflows. Features intuitive appointment scheduling, comprehensive dental charting, automated invoice generation, prescription tracking, and organized patient histories to streamline day-to-day dental clinic operations.",
    image: "/projects/dental-clinic.jpeg",
    screenshots: [],
    category: "Full Stack",
    technologies: ["React", "Node.js", "Express.js", "MySQL", "REST API", "Tailwind CSS"],
    features: [
      "Patient registration & digital medical history records",
      "Interactive appointment booking & schedule calendar",
      "Dental treatment charting & procedure tracking",
      "Instant billing, tax computation, and digital invoice generation",
      "Doctor prescription management & medicine stock sync",
    ],
    github: "https://github.com/paulraj118",
    liveDemo: "https://paulraj118.github.io/Portfolio/",
    problemStatement:
      "Dental practices face operational challenges managing physical appointment books, paper treatment records, patient prescription tracking, and billing.",
    solution:
      "Engineered an all-in-one digital dental clinic management system that centralizes patient data, automates billing, and enhances practice workflow efficiency.",
    architecture:
      "React frontend with Tailwind CSS for responsive UI, Node.js/Express REST APIs, and a relational MySQL database schema optimized for patient records.",
    challenges: [
      "Designing a clean appointment calendar with real-time doctor availability checks",
      "Ensuring fast patient record retrieval during active consultations",
    ],
    results: [
      "Streamlined clinic administrative overhead by 75%",
      "Eliminated patient appointment double-booking",
      "100% digital patient treatment and billing records",
    ],
    lessonsLearned: [
      "Healthcare workflows require intuitive, minimal-click user interfaces",
      "Relational data integrity is vital for medical billing and patient history",
    ],
    featured: true,
    date: "2025",
  },
  {
    id: "proj-2",
    slug: "eye-clinic-management-software",
    title: "Eye Clinic Management Software",
    description:
      "A comprehensive eye-care management solution for handling patient registration, appointments, eye examination records, prescriptions, billing, and other clinical workflows. It helps doctors and staff efficiently manage patient visits and examination history.",
    longDescription:
      "A comprehensive eye-care management solution for handling patient registration, appointments, eye examination records (visual acuity, refraction, IOP), optical prescriptions, billing, and other clinical workflows. It helps doctors and staff efficiently manage patient visits and examination history with specialized ophthalmology data fields.",
    image: "/projects/eye-clinic.jpeg",
    screenshots: [],
    category: "Full Stack",
    technologies: ["React", "PHP", "MySQL", "JavaScript", "REST API", "Tailwind CSS"],
    features: [
      "Patient registration & demographic management",
      "Eye examination records (Refraction, Visual Acuity, Power details)",
      "Optical and medicine prescription generation",
      "Appointment scheduling and waiting queue management",
      "Billing, optical sales invoice generation, and revenue reports",
    ],
    github: "https://github.com/paulraj118",
    liveDemo: "https://ivisionclinic.wuaze.com/login",
    problemStatement:
      "Eye clinics require specialized recording of vision parameters (spherical, cylindrical, axis values) that generic clinic software fails to support efficiently.",
    solution:
      "Created a dedicated eye-care management software with specialized vision parameter forms, quick optical prescription printing, and appointment queues.",
    architecture:
      "Responsive React interface coupled with PHP backend services and MySQL relational database.",
    challenges: [
      "Structuring complex vision and optical prescription parameter fields",
      "Providing one-click printable prescription templates",
    ],
    results: [
      "Reduced patient examination documentation time by 60%",
      "Organized optical and consultation records with zero data loss",
    ],
    lessonsLearned: [
      "Domain-tailored data models significantly improve practitioner satisfaction",
    ],
    featured: true,
    date: "2025",
  },
  {
    id: "proj-3",
    slug: "cardio-clinic-management-software",
    title: "Cardio Clinic Management Software",
    description:
      "A clinic management application developed for managing cardiac patients, appointments, medical records, treatment information, and billing workflows. It supports organized patient data management and improves the efficiency of clinic operations.",
    longDescription:
      "A clinic management application developed for managing cardiac patients, appointments, medical records, treatment information, ECG/diagnostic report tracking, and billing workflows. It supports organized patient data management, follow-up scheduling, and improves the efficiency of cardiology clinic operations.",
    image: "/projects/cardio-clinic.jpeg",
    screenshots: [],
    category: "Full Stack",
    technologies: ["React", "Node.js", "MySQL", "REST API", "Express.js", "Tailwind CSS"],
    features: [
      "Cardiac patient medical history and vital signs tracking (BP, Pulse, ECG notes)",
      "Automated follow-up reminders and appointment scheduling",
      "Diagnostic report attachment and historical trend tracking",
      "Digital prescription with dosage and cardiovascular drug warnings",
      "Itemized consultation and test billing with invoice generation",
    ],
    github: "https://github.com/paulraj118",
    liveDemo: "https://paulraj118.github.io/Portfolio/",
    problemStatement:
      "Cardiology clinics manage sensitive patient history, vital signs timelines, and recurrent follow-ups that require high organization and fast emergency lookup.",
    solution:
      "Built a specialized cardiology clinic management platform that maintains longitudinal vital sign graphs and automated follow-up scheduling.",
    architecture:
      "React frontend with interactive vitals visualization, Express.js backend, and secured MySQL database.",
    challenges: [
      "Tracking historical vital sign metrics across multiple checkups",
      "Ensuring confidential patient data protection and quick search",
    ],
    results: [
      "Sub-second patient history lookups during consultations",
      "Improved patient follow-up adherence through structured reminders",
    ],
    lessonsLearned: [
      "Real-time vital stats comparison aids clinical decision-making",
    ],
    featured: true,
    date: "2025",
  },
  {
    id: "proj-4",
    slug: "solar-crm",
    title: "Solar CRM",
    description:
      "A CRM solution designed for solar business operations, including customer management, lead tracking, follow-ups, sales pipeline management, quotations, and workflow automation. It helps businesses efficiently manage potential customers from initial enquiry through the sales process.",
    longDescription:
      "A dedicated CRM platform architected specifically for solar energy companies. Manages customer enquiries, solar rooftop capacity estimation, lead stages, sales pipelines, site survey scheduling, quotation generation, and installation project tracking. Empowers solar sales teams to close deals faster and automate repetitive customer follow-ups.",
    image: "/projects/dashboard.jpg",
    screenshots: [],
    category: "Web App",
    technologies: ["React", "Node.js", "Express", "MongoDB", "REST API", "Tailwind CSS"],
    features: [
      "Lead capture and automated pipeline stage progression",
      "Solar rooftop quotation and energy savings calculator",
      "Customer follow-up scheduling and activity timeline",
      "Site survey coordination and document management",
      "Sales performance analytics and revenue forecasting dashboard",
    ],
    github: "https://github.com/paulraj118",
    liveDemo: "https://paulraj118.github.io/Portfolio/",
    problemStatement:
      "Solar EPC providers lose leads due to delayed quotation turnaround, unorganized customer follow-ups, and complex multi-stage site installation tracking.",
    solution:
      "Designed a tailored Solar CRM with built-in quotation generation, lead stage tracking, and customer communication workflows.",
    architecture:
      "MERN stack (MongoDB, Express, React, Node.js) with real-time pipeline status updates and document generation modules.",
    challenges: [
      "Creating dynamic quotation calculators based on rooftop wattage and subsidies",
      "Managing multi-stage pipeline visibility for sales reps and management",
    ],
    results: [
      "Accelerated solar quotation turnaround from days to minutes",
      "40% increase in lead-to-conversion rates for solar installations",
    ],
    lessonsLearned: [
      "Industry-specific CRM features convert better than generic CRM tools",
    ],
    featured: true,
    date: "2025",
  },
  {
    id: "proj-5",
    slug: "virudhunagar-employment-connect",
    title: "Virudhunagar Employment Connect",
    description:
      "A web-based employment and recruitment platform connecting job seekers, companies, HR teams, and colleges in Virudhunagar district. The system provides candidate registration, job postings, job applications, assessments, recruitment drives, technical tests, interviews, dashboards, and admin management to streamline the complete recruitment workflow.",
    longDescription:
      "A web-based employment and recruitment platform connecting job seekers, companies, HR teams, and colleges in Virudhunagar district. The system provides candidate registration, job postings, job applications, assessments, recruitment drives, technical tests, interviews, dashboards, and admin management to streamline the complete recruitment workflow and empower local district employment.",
    image: "/projects/collab-editor.jpg",
    screenshots: [],
    category: "Web App",
    technologies: ["React", "Node.js", "Express", "MySQL", "REST API", "Tailwind CSS"],
    features: [
      "District-wide job seeker registration & resume parsing",
      "Company & HR job posting and applicant tracking dashboard",
      "College placement drive and campus recruitment coordination",
      "Online assessments, technical aptitude tests, and interview scheduler",
      "Admin governance dashboard for district employment analytics",
    ],
    github: "https://github.com/paulraj118",
    liveDemo: "https://virudhunagaremploymentconnect.vercel.app/",
    problemStatement:
      "Job seekers and graduating students in Virudhunagar district lacked a localized platform to discover regional employment opportunities and participate in campus drives.",
    solution:
      "Developed a dedicated district employment portal uniting local businesses, academic institutions, and candidates on a centralized hiring pipeline.",
    architecture:
      "React frontend with modular role-based dashboards (Seeker, Recruiter, College, Admin) communicating via Node.js/Express REST APIs with MySQL.",
    challenges: [
      "Supporting high concurrency during live online assessment tests",
      "Building seamless role-based access for multi-institution placement drives",
    ],
    results: [
      "Connected multiple regional companies with skilled local talent",
      "Simplified job application and placement drive management",
    ],
    lessonsLearned: [
      "Localized job portals bridge critical regional employment gaps",
    ],
    featured: true,
    date: "2025",
  },
  {
    id: "proj-6",
    slug: "madurai-employment-connect",
    title: "Madurai Employment Connect",
    description:
      "A web-based employment and recruitment platform designed to connect job seekers, companies, HR teams, and educational institutions across Madurai. The platform supports candidate registration, job postings, job applications, assessments, recruitment drives, technical tests, interviews, dashboards, and administrative management for an efficient end-to-end recruitment process.",
    longDescription:
      "A web-based employment and recruitment platform designed to connect job seekers, companies, HR teams, and educational institutions across Madurai. The platform supports candidate registration, job postings, job applications, assessments, recruitment drives, technical tests, interviews, dashboards, and administrative management for an efficient end-to-end recruitment process.",
    image: "/projects/ai-saas.jpg",
    screenshots: [],
    category: "Web App",
    technologies: ["React", "Node.js", "Express", "MySQL", "REST API", "Tailwind CSS"],
    features: [
      "Candidate profile creation with skill tags and portfolio links",
      "Employer portal with job listing, candidate filtering, and interview management",
      "Integrated online test engine for screening and skill verification",
      "Madurai regional recruitment drive coordination and notifications",
      "Comprehensive analytics on hiring trends and placement statistics",
    ],
    github: "https://github.com/paulraj118",
    liveDemo: "https://madurai-employment-connect.vercel.app/",
    problemStatement:
      "Madurai enterprises required an efficient digital hiring ecosystem to connect with fresh graduates and experienced professionals across the district.",
    solution:
      "Engineered an end-to-end recruitment platform with test screening, instant application status tracking, and automated candidate shortlisting.",
    architecture:
      "Full-stack React + Express + MySQL architecture with secure JWT authentication and instant status notifications.",
    challenges: [
      "Designing intuitive screening test modules with anti-cheating measures",
      "Optimizing query performance for candidate skill search across large pools",
    ],
    results: [
      "Accelerated candidate shortlisting time by 70%",
      "Enabled transparent recruitment tracking from test to offer letter",
    ],
    lessonsLearned: [
      "Automated skill screening significantly reduces HR interview workloads",
    ],
    featured: true,
    date: "2025",
  },
  {
    id: "proj-7",
    slug: "theni-employment-connect",
    title: "Theni Employment Connect",
    description:
      "A digital employment and recruitment platform developed to connect job seekers, companies, HR teams, and colleges in Theni district. It provides features such as candidate registration, job posting, job applications, assessments, recruitment drives, technical tests, interviews, dashboards, and admin management to simplify and organize the recruitment process.",
    longDescription:
      "A digital employment and recruitment platform developed to connect job seekers, companies, HR teams, and colleges in Theni district. It provides features such as candidate registration, job posting, job applications, assessments, recruitment drives, technical tests, interviews, dashboards, and admin management to simplify and organize the recruitment process.",
    image: "/projects/health-tracker.jpg",
    screenshots: [],
    category: "Web App",
    technologies: ["React", "PHP", "MySQL", "REST API", "JavaScript", "Tailwind CSS"],
    features: [
      "Simple, accessible candidate registration and resume builder",
      "Company registration, vacancy announcements, and applicant management",
      "Recruitment drive scheduling and interview venue management",
      "Online test assessment platform for technical and soft skills",
      "Admin reporting module for district employment tracking",
    ],
    github: "https://github.com/paulraj118",
    liveDemo: "https://theniemploymentconnect.vercel.app/",
    problemStatement:
      "Theni district candidates often had to travel to larger cities for job screening and recruitment opportunities without local visibility.",
    solution:
      "Built a localized digital recruitment portal facilitating virtual interviews, screening tests, and local hiring drives.",
    architecture:
      "React-powered responsive UI with lightweight PHP REST APIs and MySQL database designed for reliable connectivity.",
    challenges: [
      "Creating lightweight web pages accessible on low-bandwidth mobile devices",
      "Managing structured application workflows for first-time job seekers",
    ],
    results: [
      "Enabled rural and semi-urban job seekers in Theni to connect directly with hiring HRs",
      "Streamlined local job discovery and application tracking",
    ],
    lessonsLearned: [
      "Responsive, lightweight design is critical for regional accessibility",
    ],
    featured: true,
    date: "2025",
  },
  {
    id: "proj-8",
    slug: "dindigul-employment-connect",
    title: "Dindigul Employment Connect",
    description:
      "A web-based employment platform designed to connect job seekers, companies, HR teams, and educational institutions across Dindigul district. The system includes candidate registration, job postings, applications, assessments, recruitment drives, technical tests, interviews, dashboards, and administrative tools to manage the complete employment and recruitment workflow.",
    longDescription:
      "A web-based employment platform designed to connect job seekers, companies, HR teams, and educational institutions across Dindigul district. The system includes candidate registration, job postings, applications, assessments, recruitment drives, technical tests, interviews, dashboards, and administrative tools to manage the complete employment and recruitment workflow.",
    image: "/projects/ecommerce.jpg",
    screenshots: [],
    category: "Web App",
    technologies: ["React", "PHP", "MySQL", "REST API", "JavaScript", "Tailwind CSS"],
    features: [
      "Job seeker profile management and automated job match alerts",
      "Employer hiring dashboard with applicant filtering and status updates",
      "Technical assessment and aptitude test evaluation engine",
      "Educational institution dashboard for student placement coordination",
      "Administrative oversight dashboard for employment trends and drive logs",
    ],
    github: "https://github.com/paulraj118",
    liveDemo: "https://paulraj118.github.io/Portfolio/",
    problemStatement:
      "Dindigul businesses and educational institutions required a unified digital platform to coordinate placement drives and recruit skilled graduates.",
    solution:
      "Developed a full-lifecycle recruitment system that unifies college placement cells, hiring companies, and candidates on a single platform.",
    architecture:
      "React frontend with Tailwind styling, PHP backend REST endpoints, and relational MySQL database.",
    challenges: [
      "Synchronizing live placement drive schedules across multiple colleges",
      "Managing candidate shortlisting and interview call-letter generation",
    ],
    results: [
      "Automated complete placement drive workflow from application to interview",
      "Reduced time required to organize college-level recruitment drives",
    ],
    lessonsLearned: [
      "Centralized placement coordination benefits both educational institutions and employers",
    ],
    featured: true,
    date: "2025",
  },
  {
    id: "proj-9",
    slug: "parkinsons-disease-prediction",
    title: "Parkinson’s Disease Prediction",
    description:
      "A Data Science and Machine Learning project developed to predict the likelihood of Parkinson’s disease using relevant patient health and clinical features. Machine learning algorithms are used to analyze the input data, identify patterns, and generate predictive results to support early risk assessment.",
    longDescription:
      "A Data Science and Machine Learning project developed to predict the likelihood of Parkinson’s disease using relevant patient biomedical voice measurements and clinical features. Machine learning algorithms (SVM, Random Forest, XGBoost) analyze frequency variations, jitter, shimmer, and vocal fundamental frequencies to generate predictive results supporting early medical risk assessment.",
    image: "/projects/ml-pipeline.jpg",
    screenshots: [],
    category: "AI/ML",
    technologies: ["Python", "Machine Learning", "Scikit-learn", "Pandas", "Matplotlib", "Data Science", "SVM"],
    features: [
      "Biomedical voice and clinical parameter data preprocessing",
      "Feature scaling, correlation analysis, and dimensional reduction",
      "Supervised ML classification models (SVM, Random Forest, Logistic Regression)",
      "Performance evaluation using Accuracy, Precision, Recall, and ROC-AUC scores",
      "Interactive prediction interface for clinical risk evaluation",
    ],
    github: "https://github.com/paulraj118",
    liveDemo: "https://paulraj118.github.io/Portfolio/",
    problemStatement:
      "Early detection of Parkinson’s disease is challenging because early motor symptoms are subtle, delaying medical intervention.",
    solution:
      "Utilized machine learning classification algorithms on vocal telemetry indicators to detect early biomarkers of Parkinson’s disease with high precision.",
    architecture:
      "Python data science pipeline with Pandas, Scikit-learn classification models, cross-validation, and Matplotlib/Seaborn visualization.",
    challenges: [
      "High correlation among acoustic voice parameters requiring careful feature selection",
      "Tuning hyperparameters to maximize recall and prevent false negatives",
    ],
    results: [
      "Achieved over 90% classification accuracy on clinical benchmark datasets",
      "Identified most influential vocal frequency biomarkers for diagnosis",
    ],
    lessonsLearned: [
      "Feature normalization is crucial when combining diverse vocal acoustic measurements",
    ],
    featured: true,
    date: "2025",
  },
  {
    id: "proj-10",
    slug: "movie-recommendation-system",
    title: "Movie Recommendation System",
    description:
      "A Machine Learning-based recommendation system that suggests movies to users based on movie characteristics, user preferences, ratings, or similarity between movies. The system applies recommendation techniques to provide personalized movie suggestions.",
    longDescription:
      "A Machine Learning-based recommendation system that suggests movies to users based on movie characteristics, user preferences, ratings, or similarity between movies. Implements Content-Based Filtering using TF-IDF vectorization and Cosine Similarity, along with Collaborative Filtering techniques to deliver personalized, relevant movie recommendations.",
    image: "/projects/dashboard.jpg",
    screenshots: [],
    category: "AI/ML",
    technologies: ["Python", "Machine Learning", "Scikit-learn", "Pandas", "Collaborative Filtering", "Streamlit"],
    features: [
      "Content-based filtering using movie genres, cast, crew, and plot keywords",
      "TF-IDF vectorization and Cosine Similarity computation",
      "Collaborative filtering based on user rating patterns and preferences",
      "Interactive Streamlit web interface for real-time movie search and recommendations",
      "Dynamic movie poster fetching and metadata display via TMDB API",
    ],
    github: "https://github.com/paulraj118",
    liveDemo: "https://paulraj118.github.io/Portfolio/",
    problemStatement:
      "Users spend excessive time browsing streaming libraries without finding content tailored to their specific tastes and previous viewing preferences.",
    solution:
      "Developed an interactive recommendation engine that calculates vector similarities across movie attributes to deliver instant personalized suggestions.",
    architecture:
      "Python data pipeline using Scikit-learn for vectorization and similarity matrices, wrapped in an interactive Streamlit UI.",
    challenges: [
      "Optimizing matrix similarity computations for thousands of movie titles",
      "Addressing cold-start scenarios for new movies without user ratings",
    ],
    results: [
      "Sub-second recommendation generation for any selected movie title",
      "Highly relevant suggestions matching genre, director, and plot keywords",
    ],
    lessonsLearned: [
      "Combining text embeddings with metadata tags dramatically enhances recommendation quality",
    ],
    featured: true,
    date: "2025",
  },
  {
    id: "proj-11",
    slug: "india-info-service-billing-app",
    title: "India Info Service Billing App (IIS)",
    description:
      "A mobile-based billing and business management application designed to handle customer information, billing, invoice generation, transaction records, and day-to-day business operations. The application helps simplify billing activities and maintain organized digital transaction records.",
    longDescription:
      "A mobile-based billing and business management application designed to handle customer information, billing, invoice generation, transaction records, and day-to-day business operations for India Info Service. Features offline-first billing, receipt generation, payment status tracking, and daily financial summary reports on a responsive mobile UI.",
    image: "/projects/health-tracker.jpg",
    screenshots: [],
    category: "Mobile",
    technologies: ["Flutter", "Dart", "Firebase", "SQLite", "REST API"],
    features: [
      "Customer contact and account management",
      "Fast point-of-sale billing and itemized service invoicing",
      "Instant PDF receipt generation and sharing",
      "Transaction history tracking with payment status (Paid, Pending, Partial)",
      "Daily and monthly business revenue summary dashboards",
    ],
    github: "https://github.com/paulraj118",
    liveDemo: "https://paulraj118.github.io/Portfolio/",
    problemStatement:
      "Field service agents and small business units faced delays and errors when relying on manual receipt books and offline paper accounting.",
    solution:
      "Built a portable, cross-platform Flutter billing app that enables on-the-go invoice generation and automatic transaction syncing.",
    architecture:
      "Flutter mobile application with SQLite local caching and Firebase cloud database synchronization.",
    challenges: [
      "Enabling full billing capability in low/no connectivity areas with background sync",
      "Creating lightweight, printable PDF invoice formats directly from mobile devices",
    ],
    results: [
      "100% digitalized field billing and receipt tracking",
      "Eliminated transaction reconciliation mismatches at end-of-day",
    ],
    lessonsLearned: [
      "Offline-first mobile architecture is indispensable for reliable point-of-sale applications",
    ],
    featured: true,
    date: "2025",
  },
  {
    id: "proj-12",
    slug: "pizza-sales-dashboard-power-bi",
    title: "Pizza Sales Dashboard – Power BI",
    description:
      "An interactive Power BI dashboard developed to analyze pizza sales performance. It provides insights into total sales, revenue, orders, best-selling pizzas, category-wise performance, sales trends, and customer ordering patterns, helping businesses make data-driven decisions.",
    longDescription:
      "An interactive Power BI dashboard developed to analyze pizza sales performance. It provides deep business intelligence insights into total sales revenue, average order value, order volume, best & worst-selling pizzas, category-wise performance, peak ordering days/hours, and customer ordering patterns to support data-driven restaurant decision making.",
    image: "/projects/dashboard.jpg",
    screenshots: [],
    category: "Data Science",
    technologies: ["Power BI", "DAX", "Excel", "Data Modeling", "SQL", "Data Visualization"],
    features: [
      "Executive KPI summary cards (Total Revenue, Total Orders, Average Order Value, Total Pizzas Sold)",
      "Time-series trend analysis (Hourly, Daily, and Monthly sales patterns)",
      "Category and size-wise sales contribution breakdown",
      "Top 5 and Bottom 5 pizza performers by revenue and quantity",
      "Interactive slicers for date ranges, pizza categories, and sizes",
    ],
    github: "https://github.com/paulraj118",
    liveDemo: "https://paulraj118.github.io/Portfolio/",
    problemStatement:
      "Restaurant managers lacked actionable visual insights to identify peak demand hours, low-performing menu items, and ingredient procurement priorities.",
    solution:
      "Engineered an interactive Power BI dashboard with complex DAX measures, star-schema data modeling, and intuitive visual storytelling.",
    architecture:
      "Data extraction & cleaning via SQL and Power Query, Star Schema data model, DAX calculated measures, and Power BI visualization canvas.",
    challenges: [
      "Writing optimized DAX calculations for dynamic time-intelligence metrics",
      "Structuring clear visual hierarchies for instant business executive comprehension",
    ],
    results: [
      "Delivered instant visual visibility into peak sales hours and top-earning menu categories",
      "Enabled data-backed inventory planning and promotion targeting",
    ],
    lessonsLearned: [
      "Proper data modeling in Power BI is essential for fast, interactive report slicing",
    ],
    featured: true,
    date: "2025",
  },
  {
    id: "proj-13",
    slug: "smart-event-booking-app",
    title: "Smart Event Booking App in Madurai",
    description:
      "A Flutter-based Marriage Hall & Event Booking App with user authentication, database connectivity, and multi-vendor service bookings.",
    longDescription:
      "Developed a comprehensive Flutter-based Marriage Hall & Event Booking Mobile Application tailored for Madurai. Features secure user authentication, real-time database connectivity, and a sleek responsive UI. The platform empowers users to effortlessly discover and book Mandapams, DJ services, Catering, Car Rentals, Event Decoration, and Professional Photography from a unified interface.",
    image: "/projects/health-tracker.jpg",
    screenshots: [],
    category: "Mobile",
    technologies: ["Flutter", "Dart", "Firebase", "MySQL", "REST API"],
    features: [
      "User Authentication & profile management",
      "Unified booking for Mandapam, DJ, Catering, Car Rental, Decoration, and Photography",
      "Real-time database connectivity and booking confirmations",
      "Responsive and intuitive mobile UI design",
      "Service filtering and multi-vendor management",
    ],
    github: "https://github.com/paulraj118",
    liveDemo: "https://paulraj118.github.io/Portfolio/",
    problemStatement:
      "Planning a wedding or event in Madurai requires coordinating with multiple independent vendors across venues, catering, decoration, and photography, leading to time loss and pricing confusion.",
    solution:
      "Built an all-in-one mobile booking ecosystem in Flutter that connects event organizers directly with verified local service providers.",
    architecture:
      "Cross-platform Flutter application with state management, RESTful backend APIs, and real-time database connectivity for instant booking updates.",
    challenges: [
      "Managing concurrent booking schedules across diverse event services",
      "Designing a cohesive and smooth user flow for multi-service selection",
    ],
    results: [
      "Integrated 6 distinct event services on a single platform",
      "Streamlined end-to-end booking process from hours to minutes",
    ],
    lessonsLearned: [
      "State management in Flutter is critical for smooth multi-step checkout workflows",
    ],
    featured: true,
    date: "2026",
  },
  {
    id: "proj-14",
    slug: "pharmacy-management-system",
    title: "Pharmacy Management System",
    description:
      "Full-Stack Pharmacy Management System with Frontend & Backend Integration for Medicine Inventory, Billing, Prescription Tracking, and Customer Management.",
    longDescription:
      "Developed a robust Full-Stack Pharmacy Management Software Application engineered to modernize pharmaceutical operations. Features end-to-end frontend and backend integration for real-time medicine inventory tracking, prescription management, automated invoice generation, user authentication, and secure database operations.",
    image: "/projects/pharmacy-management.jpeg",
    screenshots: [],
    category: "Full Stack",
    technologies: ["React", "JavaScript", "Node.js", "Express.js", "PHP", "MySQL", "REST API"],
    features: [
      "Medicine inventory tracking with stock level alerts",
      "Prescription tracking and customer purchase histories",
      "Automated billing and instant invoice generation",
      "Role-based user authentication and access control",
      "Comprehensive database management and reporting",
    ],
    github: "https://github.com/paulraj118",
    liveDemo: "https://paulraj118.github.io/Portfolio/",
    problemStatement:
      "Pharmacies struggle with manual billing calculations, expired medicine tracking, stock discrepancies, and maintaining patient prescription records.",
    solution:
      "Implemented a secure, full-stack digital management system with automated inventory alerts, quick invoice generation, and prescription record tracking.",
    architecture:
      "Frontend built with React for an interactive UI, backed by Node.js/Express and PHP REST APIs communicating with a relational MySQL database.",
    challenges: [
      "Handling real-time stock deductions during concurrent point-of-sale transactions",
    ],
    results: [
      "Automated medicine stock tracking reducing inventory errors by 90%",
      "Sub-second billing and invoice generation for customer checkout",
    ],
    lessonsLearned: [
      "ACID transactions in MySQL are crucial for accurate stock counts during rapid billing",
    ],
    featured: true,
    date: "2025",
  },
  {
    id: "proj-15",
    slug: "smart-restaurant-billing-management",
    title: "Smart Restaurant Billing & Management System",
    description:
      "Smart Restaurant Billing & Management System with Frontend & Backend Integration for Order, Billing, and Menu Management.",
    longDescription:
      "Developed a Smart Restaurant Billing & Management Software Application designed to optimize dine-in and takeout operations. Integrates real-time menu management, automated order routing, rapid table billing, user authentication, and API integration with a clean, responsive user interface.",
    image: "/projects/ai-saas.jpg",
    screenshots: [],
    category: "Web App",
    technologies: ["React", "JavaScript", "PHP", "MySQL", "Node.js", "REST API", "Tailwind CSS"],
    features: [
      "Real-time menu and category management",
      "Table order placement and kitchen tracking",
      "Instant billing, tax calculation, and receipt printing",
      "User authentication and staff role management",
      "Daily and monthly sales analytics dashboard",
    ],
    github: "https://github.com/paulraj118",
    liveDemo: "https://paulraj118.github.io/Portfolio/",
    problemStatement:
      "Restaurants experience table turnover delays, order miscommunications between waitstaff and kitchen, and manual billing errors during peak dining hours.",
    solution:
      "Engineered an integrated restaurant management system enabling fast digital ordering, instant bill computation, and dynamic menu updates.",
    architecture:
      "Responsive React frontend paired with optimized backend services and MySQL database for low-latency ordering and billing transactions.",
    challenges: [
      "Designing an ultra-fast UI accessible on both POS terminals and tablets",
    ],
    results: [
      "Significantly accelerated order-to-billing turnaround time",
      "Eliminated order communication mismatches",
    ],
    lessonsLearned: [
      "Optimistic UI updates enhance staff operational speed during rush hours",
    ],
    featured: true,
    date: "2025",
  },
  {
    id: "proj-16",
    slug: "predictive-analytics-raw-material-spillage",
    title: "Raw Material Spillage Reduction in Tire Manufacturing",
    description:
      "Predictive Analytics system using Machine Learning and IoT to predict raw material spillage in tire manufacturing and improve production efficiency.",
    longDescription:
      "Designed and developed a Predictive Analytics system combining Machine Learning algorithms and IoT telemetry to reduce raw material spillage during tire manufacturing processes. The system analyzes real-time sensor data, detects anomaly patterns that precede spillage, and recommends timely operational actions to enhance manufacturing throughput and minimize waste.",
    image: "/projects/ml-pipeline.jpg",
    screenshots: [],
    category: "AI/ML",
    technologies: ["Python", "Machine Learning", "IoT", "Scikit-learn", "Pandas", "Matplotlib", "Statistical Analysis"],
    features: [
      "IoT sensor telemetry data preprocessing & feature engineering",
      "Predictive ML models (Regression & Classification) for spillage forecasting",
      "Exploratory Data Analysis (EDA) and statistical anomaly detection",
      "Actionable alerts to factory operators to prevent material loss",
      "Production efficiency and wastage reduction metrics dashboard",
    ],
    github: "https://github.com/paulraj118",
    liveDemo: "https://paulraj118.github.io/Portfolio/",
    problemStatement:
      "Raw material spillage in tire manufacturing causes high material wastage, environmental hazards, and costly downtime in factory operations.",
    solution:
      "Applied machine learning regression and classification models on IoT sensor streams to predict spillage probabilities before they occur, allowing proactive intervention.",
    architecture:
      "Python data pipeline utilizing Pandas for data cleaning, Scikit-learn for model training and evaluation, and Matplotlib for visual performance diagnostics.",
    challenges: [
      "Handling noisy time-series sensor data from factory floor environments",
    ],
    results: [
      "Successfully predicted material spillage patterns with high precision",
      "Helped identify root-cause operational factors causing spillage",
    ],
    lessonsLearned: [
      "Thorough exploratory data analysis (EDA) and domain understanding are fundamental for ML in industrial manufacturing",
    ],
    featured: true,
    date: "2025",
  },
  {
    id: "proj-17",
    slug: "chronic-respiratory-disease-prediction",
    title: "Chronic Respiratory Disease Prediction Analysis",
    description:
      "Data Science and Machine Learning project for early prediction and risk factor analysis of chronic respiratory diseases.",
    longDescription:
      "Developed during the Data Science Internship at Sharpened Mind Tech & Solutions, this healthcare analytics project focuses on predicting chronic respiratory diseases using patient demographic, lifestyle, and diagnostic clinical parameters. Leveraged supervised machine learning classification models and statistical methodologies to identify key disease risk factors.",
    image: "/projects/collab-editor.jpg",
    screenshots: [],
    category: "Data Science",
    technologies: ["Python", "Data Science", "Machine Learning", "Scikit-learn", "Pandas", "Matplotlib", "EDA"],
    features: [
      "Clinical and diagnostic healthcare dataset preprocessing",
      "Exploratory Data Analysis (EDA) for disease pattern identification",
      "Machine learning classification models for early risk detection",
      "Feature importance evaluation for primary respiratory risk factors",
      "Performance evaluation using Precision, Recall, F1-Score, and ROC-AUC curves",
    ],
    github: "https://github.com/paulraj118",
    liveDemo: "https://paulraj118.github.io/Portfolio/",
    problemStatement:
      "Late diagnosis of chronic respiratory diseases leads to severe health complications and increased treatment costs for patients.",
    solution:
      "Built a machine learning classification framework that assesses patient health indicators to predict respiratory disease risk early.",
    architecture:
      "Data preprocessing with Pandas, feature scaling, model training with Scikit-learn classification algorithms, and diagnostic visualization with Matplotlib.",
    challenges: [
      "Handling class imbalance in medical diagnostic records",
    ],
    results: [
      "Achieved high classification accuracy on test diagnostic data",
      "Highlighted critical lifestyle and biometric risk indicators",
    ],
    lessonsLearned: [
      "Healthcare ML models require strict cross-validation and recall optimization",
    ],
    featured: true,
    date: "2025",
  },
];
