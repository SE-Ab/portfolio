export const profile = {
  name: "Abhishek Kumar Singh",
  role: "Full Stack Software Engineer · AI Trainer",
  employer: "Chapterfeed Learning Space Private Limited",
  aiCompany: "Invisible Technologies",
  email: "abhishek22021@gmail.com",
  phone: "+91 9504983374",
  whatsapp: "https://wa.me/919504983374",
  github: "https://github.com/SE-Ab",
  linkedin: "https://linkedin.com/in/se-avi",
  location: "Danapur, Patna, Bihar, India",
  site: "https://se-ab.github.io/portfolio/",
  toonscode: "https://www.toonscode.com/",
};

export const projects = [
  {
    id: "muvagain", name: "MuvAgain Physiotherapy", mark: "MA", category: "Healthcare · Full stack", status: "Live website", color: "purple",
    description: "Built the complete clinic website, its appointment request system, and the blog. Visitors can explore services, read clinic articles, and request a preferred date and time.",
    highlight: "Appointment requests with WhatsApp or callback follow-up",
    capabilities: ["Clinic website", "Appointment system", "Blog management"],
    links: [
      { label: "Visit clinic site", href: "https://www.muvagainphysio.com/" },
      { label: "Booking page", href: "https://www.muvagainphysio.com/book" },
      { label: "Read the blog", href: "https://www.muvagainphysio.com/blog" },
    ],
  },
  {
    id: "physiosaarthi", name: "Physio Saarthi", mark: "PS", category: "Clinical training · Full stack", status: "Live website", color: "yellow",
    description: "Built the website and management tools for an in-person physiotherapy training centre. Staff can manage courses, videos, blog posts, and inquiries. Learners can browse course details, watch short clips, and apply for a batch.",
    highlight: "Course, video, blog, and inquiry management",
    capabilities: ["Course management", "Video management", "Blog management", "Inquiries"],
    links: [
      { label: "Visit training site", href: "https://www.physiosaarthi.com/" },
      { label: "Browse courses", href: "https://www.physiosaarthi.com/courses" },
      { label: "Video library", href: "https://www.physiosaarthi.com/videos" },
      { label: "Read the blog", href: "https://www.physiosaarthi.com/blog" },
    ],
  },
  {
    id: "vp-dental", name: "VP Dental Hospital", mark: "VP", category: "Healthcare", status: "Public website", color: "yellow",
    description: "A clinic management platform that connects patient records, appointments, billing and content management, plus a public website for patients.",
    highlight: "8 Spring Boot services behind an API gateway",
    stack: ["Java 17", "Spring Boot", "Angular", "MongoDB", "Redis"],
    links: [{ label: "Visit clinic site", href: "https://vpdentalhospital.com/" }],
  },
  {
    id: "trulymentor", name: "Truly Mentor Academy", mark: "TM", category: "Education", status: "Web and Android", color: "mint",
    description: "A web and mobile platform for academic operations, with attendance, fees, study content and real-time chat backed by six Spring Boot modules.",
    highlight: "Shared authorization across six backend modules",
    stack: ["Java 17", "Spring Boot", "React", "React Native", "WebSockets"],
    links: [{ label: "Visit website", href: "https://trulymentoracademy.com/" }, { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.chapterfeed.TMA" }],
  },
  {
    id: "inappcode", name: "InAppCode", mark: "IC", category: "AI learning", status: "Web and Android", color: "mint",
    description: "A coding-practice platform with guided exercises, provider fallback, backend tests and release tooling.",
    highlight: "AI-generated exercises with Groq and Gemini fallback",
    stack: ["FastAPI", "Next.js", "TypeScript", "Redis"],
    links: [{ label: "Try it online", href: "https://inappcode.com/" }, { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.inappcode.app" }],
  },
  {
    id: "smartraseed", name: "Smart Raseed", mark: "SR", category: "Small business", status: "Android app", color: "blue",
    description: "A mobile tool for creating branded receipts, tracking transactions and sharing PDFs with customers.",
    highlight: "Server-generated PDF receipts and QR sharing",
    stack: ["Spring Boot", "React Native", "Expo", "MongoDB"],
    links: [{ label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.chapterfeed.SmartRaseedMobileApp" }],
  },
  {
    id: "college-bazaar", name: "College Bazaar", mark: "CB", category: "Admissions", status: "Public website", color: "yellow",
    description: "A college-discovery and admissions platform with search, comparisons, scholarship content and an admin interface.",
    highlight: "Async search and admissions workflows",
    stack: ["React", "FastAPI", "MongoDB", "Groq"],
    links: [{ label: "Visit website", href: "https://collegebazaar.in/" }],
  },
];

export const selectedProjects = ["muvagain", "physiosaarthi", "trulymentor", "smartraseed", "vp-dental"]
  .map(id => projects.find(project => project.id === id));

export const workflows = [
  { id: "physio-booking", project: "muvagain", title: "Physiotherapy appointment requests", description: "See how visitors go from finding clinic information to requesting an appointment.", steps: [["Explore the clinic", "The website brings together services, clinic hours, location, and blog articles."], ["Request a time", "The appointment form collects a preferred date and time window. Visitors can choose a WhatsApp follow-up or request a callback."], ["Confirm with the clinic", "The clinic receives the request and confirms availability directly with the visitor."]] },
  { id: "clinical-training", project: "physiosaarthi", title: "Clinical training inquiries", description: "See how the training site connects course content to an inquiry or application.", steps: [["Explore courses", "Visitors can review course details, batch information, short video clips, and training articles."], ["Submit an inquiry", "Interested learners can ask a question or use the application form to register interest in a batch."], ["Follow up", "The centre can manage incoming inquiries and follow up with the learner."]] },
  { id: "appointments", project: "vp-dental", title: "Clinic appointments", description: "Follow a booking from the Angular interface through the gateway to the appointments service.", steps: [["Choose a slot", "The Angular interface collects the appointment details and sends the request to the backend."], ["Check access", "Spring Cloud Gateway routes the request. Spring Security and role checks protect restricted operations."], ["Save the booking", "The appointments service handles the scheduling workflow and stores its data in MongoDB."]] },
  { id: "academy", project: "trulymentor", title: "Academic operations", description: "See how a shared backend serves web and mobile academic workflows.", steps: [["Sign in", "The authentication module issues credentials for the web or mobile app."], ["Load the student view", "Academic, fees and study content modules provide the data for each view."], ["Check permissions", "Shared security and method-level authorization limit what each user role can access."]] },
  { id: "practice", project: "inappcode", title: "AI coding practice", description: "See how the exercise service handles generation and provider fallback.", steps: [["Request an exercise", "The Next.js interface sends the practice request to FastAPI."], ["Generate the exercise", "The generation layer uses Groq or Gemini with provider fallback and retries."], ["Return the result", "The learner receives the exercise. Rate limiting and Redis support the request flow."]] },
  { id: "receipts", project: "smartraseed", title: "Digital receipt flow", description: "Follow receipt creation from the mobile app to a shareable PDF.", steps: [["Enter the sale", "The mobile interface collects the receipt and business details."], ["Generate the PDF", "The Spring Boot backend produces a branded PDF and stores the receipt record."], ["Share with a customer", "The app supports sharing the receipt and opening it through a public link or QR flow."]] },
  { id: "discovery", project: "college-bazaar", title: "College discovery", description: "Explore the path from a search query to college comparisons and inquiries.", steps: [["Start a search", "The React interface sends the selected criteria to the async FastAPI backend."], ["Find matches", "The API reads college and admissions data from MongoDB."], ["Compare options", "Visitors can compare colleges, read about exams and scholarships, or submit an inquiry."]] },
  { id: "chat", project: "trulymentor", title: "Real-time school chat", description: "Follow a message through the authenticated WebSocket connection.", steps: [["Connect", "The app opens an authenticated WebSocket connection using STOMP."], ["Authorize", "Shared security checks the user session and access to the conversation."], ["Deliver", "The chat module delivers updates to the authorized recipients."]] },
];

export const experience = [
  { location: "Patna, Bihar", dates: "April 2023 – Present", current: true, title: profile.employer, role: "Full Stack Software Engineer", engagement: "Full-time", points: ["Build and operate software across education, healthcare, admissions and small-business workflows.", "Ship backend services and role-based web and mobile interfaces."], stack: ["Spring Boot", "React", "Angular", "React Native", "Docker"] },
  { location: "Danapur, Patna", current: true, title: "ToonsCode", role: "Software Trainer", engagement: "Part-time freelance", points: ["Teach programming and full-stack development through hands-on exercises, debugging, and guided projects."], stack: ["Java", "Python", "C / C++", "Full-stack development"], href: profile.toonscode },
  { location: "Remote", current: true, title: profile.aiCompany, role: "AI Trainer", engagement: "Part-time freelance", points: ["Evaluate and refine coding solutions and AI reasoning tasks across backend and full-stack domains."], stack: ["AI training", "Code evaluation", "Software engineering"], href: "https://invisibletech.ai/" },
];

export const questions = [
  ["Who is Abhishek Kumar Singh?", "I’m a full-time Full Stack Software Engineer at " + profile.employer + ". I also freelance part-time as a Software Trainer at ToonsCode and as an AI Trainer at " + profile.aiCompany + "."],
  ["What is your core tech stack?", "Java and Spring Boot for service-oriented backends, Python and FastAPI for APIs and AI features, React and Angular for the web, and React Native with Expo for mobile. I also work with MongoDB, Redis, Docker and Nginx."],
  ["Are you open to remote roles or freelance projects?", "Yes. I’m open to remote Java backend and full-stack roles, AI engineering collaborations, and custom product builds."],
  ["What AI and RAG solutions do you build?", "I work on LLM features such as practice generation, retrieval over a defined set of documents, and automation. For an example of a shipped AI feature, explore the InAppCode exercise walkthrough."],
  ["What do you do at ToonsCode?", "I teach software development as a part-time freelance trainer. My work includes guiding learners through programming exercises, debugging, and full-stack projects."],
  ["Where are you based, and can you work across time zones?", "I’m based in Danapur, Patna, India, on India Standard Time (UTC+5:30). Email me with your time zone and preferred hours so we can agree on overlap."],
];
