// All website copy lives here. Add a project, service, skill or certification by
// appending to the matching list; the pages pick it up automatically.

// Bundled with the site so it loads on any host (Lovable-hosted asset URLs only resolve on Lovable).
import portraitUrl from "@/assets/mandela-portrait.jpg";

import linkedinJobs from "@/assets/linkedin-job-workflow.jpg.asset.json";
import telegramCalendar from "@/assets/telegram-calendar-workflow.jpg.asset.json";
import whatsappSupport from "@/assets/whatsapp-support-workflow.png.asset.json";
import customerFeedback from "@/assets/customer-feedback-workflow.jpg.asset.json";

export interface Profile {
  name: string;
  shortName: string;
  initials: string;
  title: string;
  titles: string[];
  location: string;
  /** URL of the professional headshot; null shows the initials placeholder. */
  image: string | null;
  bio: string[];
}

export const profile: Profile = {
  name: "Isoughie Mandela Daniel",
  shortName: "Mandela",
  initials: "IMD",
  title: "AI & Automation Specialist | Senior Data Analyst",
  titles: ["AI & Automation Specialist", "Senior Data Analyst", "Data Analytics Instructor"],
  location: "Port Harcourt, Nigeria",
  image: portraitUrl,
  bio: [
    "I'm an AI & Automation Specialist focused on helping businesses work smarter, reduce repetitive tasks, and improve productivity through intelligent automation.",
    "I design and build no-code and low-code AI solutions that connect business processes, applications, data, and AI tools into seamless automated workflows. From AI agents and workflow automation to business process optimization, I turn complex manual operations into efficient, scalable systems.",
    "My approach combines AI, automation, business strategy, and practical problem-solving to create solutions that save time and allow teams to focus on what matters most—growth.",
  ],
};

export const navigation = [
  { label: "Home", hash: "home" },
  { label: "About", hash: "about" },
  { label: "Experience", hash: "experience" },
  { label: "Skills", hash: "skills" },
  { label: "Services", hash: "services" },
  { label: "Projects", hash: "projects" },
  { label: "Education", hash: "education" },
  { label: "Contact", hash: "contact" },
] as const;

export const hero = {
  headline: "Automating Business Processes. Turning Data Into Actionable Insights.",
  description:
    "I help businesses work smarter, reduce repetitive tasks, and improve productivity through intelligent automation, AI-powered workflows, and data-driven solutions.",
  ghostWord: "AUTOMATE",
  specializations: [
    "AI & Workflow Automation",
    "AI Agents",
    "Data Analytics",
    "Power BI Dashboards",
    "API Integration",
    "Business Process Optimization",
  ],
};

export const aboutHighlights = [
  {
    icon: "automation",
    title: "AI & Automation",
    description: "Designing intelligent workflows and automated business processes.",
  },
  {
    icon: "analytics",
    title: "Data Analytics",
    description: "Transforming raw data into useful insights and actionable reports.",
  },
  {
    icon: "optimization",
    title: "Business Optimization",
    description: "Helping organizations reduce repetitive work and improve operational efficiency.",
  },
] as const;

export const experience = [
  {
    jobTitle: "AI & Automation Specialist",
    company: "Savoir Faire Energy Limited",
    year: "2025",
    description:
      "Responsible for implementing AI-driven solutions and workflow automation to improve operational efficiency, streamline business processes, and reduce repetitive tasks. Developed and integrated automation workflows, data-driven solutions, and AI tools to support engineering, process technology, and oilfield service operations.",
    technologies: [
      "AI Automation",
      "Workflow Automation",
      "AI Tools",
      "Process Optimization",
      "Data-Driven Solutions",
      "Business Process Automation",
      "System Integration",
    ],
  },
  {
    jobTitle: "Senior Data Analyst",
    company: "Techrative Technology Limited",
    year: "2024",
    description:
      "Responsible for delivering data analytics training and mentoring as an instructor while providing professional data analysis services to Techrative Technology Limited and its partner organizations. Duties include data collection, cleaning, analysis, reporting, dashboard development, and generating actionable insights using Excel, SQL, Power BI, and Python to support data-driven business decisions.",
    technologies: [
      "Microsoft Excel",
      "SQL",
      "Power BI",
      "Python",
      "Data Visualization",
      "Data Analysis",
      "Reporting",
    ],
  },
];

export const skillGroups = [
  {
    icon: "automation",
    title: "AI & Automation",
    skills: [
      "Workflow Automation",
      "Business Process Automation",
      "AI Agents",
      "Intelligent Automation",
      "n8n",
      "Make",
      "Zapier",
      "Generative AI",
      "Large Language Models",
      "AI Assistants",
      "AI Chatbots",
    ],
  },
  {
    icon: "analytics",
    title: "Data & Analytics",
    skills: [
      "Data Analysis",
      "Data Visualization",
      "Microsoft Excel",
      "Power BI",
      "SQL",
      "Python",
      "Dashboard Development",
      "Automated Reporting",
    ],
  },
  {
    icon: "integration",
    title: "Programming & Integration",
    skills: [
      "Python Programming",
      "API Integration",
      "Webhooks",
      "Database Management",
      "System Integration",
      "Third-Party Application Integration",
    ],
  },
  {
    icon: "cloud",
    title: "Cloud & Technology",
    skills: ["Azure", "Cloud Technologies", "Data Engineering"],
  },
  {
    icon: "optimization",
    title: "Professional Expertise",
    skills: [
      "Process Optimization",
      "Problem Solving",
      "Technical Troubleshooting",
      "Digital Transformation",
      "Business Process Improvement",
    ],
  },
] as const;

export interface Service {
  icon: string;
  title: string;
  description: string;
  tagsLabel?: string;
  tags?: string[];
  cta: string;
}

export const services: Service[] = [
  {
    icon: "automation",
    title: "AI & Workflow Automation",
    description:
      "Design and implement automated workflows that eliminate repetitive manual processes and connect business applications.",
    tagsLabel: "Tools",
    tags: ["n8n", "Make", "Zapier", "APIs", "Webhooks", "AI Tools"],
    cta: "Start an Automation Project",
  },
  {
    icon: "agent",
    title: "AI Agents & Intelligent Solutions",
    description:
      "Build AI-powered assistants, agents, and intelligent workflows for business operations, customer service, information processing, and productivity.",
    cta: "Book a Consultation",
  },
  {
    icon: "analytics",
    title: "Data Analytics",
    description:
      "Transform raw business data into meaningful insights using Excel, SQL, Python, and Power BI.",
    cta: "Request Data Analytics Services",
  },
  {
    icon: "dashboard",
    title: "Power BI Dashboard Development",
    description:
      "Develop interactive dashboards for KPI monitoring, business performance analysis, and data-driven decision-making.",
    cta: "Request Data Analytics Services",
  },
  {
    icon: "training",
    title: "Data Analytics Training",
    description:
      "Provide practical training for individuals, teams, and organizations in Excel, Power BI, SQL, and Python for Data Analysis.",
    tagsLabel: "Training topics",
    tags: ["Excel for Data Analysis", "Power BI", "SQL", "Python for Data Analysis"],
    cta: "Request Training",
  },
];

export const CONSULTATION = "General Consultation";

/** Choices in the contact form's "Service Required" list. */
export const serviceOptions: string[] = [...services.map((s) => s.title), CONSULTATION, "Other"];

/** Quick links shown beside the contact form; each pre-selects a service. */
export const contactCtas = [
  { label: "Start an Automation Project", service: "AI & Workflow Automation" },
  { label: "Book a Consultation", service: CONSULTATION },
  { label: "Request Data Analytics Services", service: "Data Analytics" },
  { label: "Request Training", service: "Data Analytics Training" },
];

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  featured?: boolean;
  image?: { url: string; alt: string };
  /** Optional fields: shown on the card and case study only when filled in. */
  businessProblem?: string;
  solution?: string;
  keyOutcomes?: string[];
  projectUrl?: string;
  workflow: { step: number; title: string; description: string }[];
  diagram: string[];
  technologies: string[];
  note?: string;
}

export const projectsIntro = {
  title: "Featured Projects",
  description:
    "Explore practical projects involving AI agents, workflow automation, Power BI dashboards, data analytics, API integrations, and business process automation.",
};

export const projects: Project[] = [
  {
    slug: "emergency-rescue-notification-system",
    title: "Emergency Rescue Notification System",
    subtitle: "Automated Emergency Notification Workflow for Cossel Estate Occupants",
    category: "AI & Workflow Automation",
    featured: true,
    description:
      "An automated emergency notification workflow built for residents of a residential estate. The system provides a secondary rapid-alert layer that works alongside official emergency services.",
    workflow: [
      {
        step: 1,
        title: "Emergency Message",
        description:
          "An occupant in distress sends a WhatsApp message containing an emergency keyword.",
      },
      {
        step: 2,
        title: "Message Validation",
        description:
          "n8n receives the message and validates the emergency keyword and optionally the sender's phone number.",
      },
      {
        step: 3,
        title: "Contact Lookup",
        description:
          "The system reads a Google Sheet containing pre-approved law-enforcement and rescue contacts and selects only contacts marked Active.",
      },
      {
        step: 4,
        title: "Location and Incident Details",
        description:
          "The resident's fixed house address and additional information from the WhatsApp message are inserted into the alert.",
      },
      {
        step: 5,
        title: "Automated Alert",
        description:
          "A clear emergency email is automatically sent to every matching active contact.",
      },
      {
        step: 6,
        title: "Confirmation and Logging",
        description:
          "The resident can optionally receive a WhatsApp confirmation while the incident is logged for audit purposes.",
      },
    ],
    diagram: [
      "WhatsApp",
      "n8n",
      "Google Sheets",
      "Emergency Contacts",
      "Email/WhatsApp",
      "Incident Log",
    ],
    technologies: [
      "n8n",
      "WhatsApp",
      "Google Sheets",
      "Automated Email",
      "Workflow Automation",
      "Webhooks",
      "Data Validation",
      "API Integration",
    ],
    note: "The system operates as a supplementary notification layer and does not replace official emergency services.",
  },
  {
    slug: "telegram-ai-calendar-assistant",
    title: "Telegram AI Calendar Assistant",
    subtitle: "Telegram text and voice scheduling assistant",
    category: "AI Agents & Intelligent Solutions",
    description:
      "An n8n AI assistant that accepts Telegram text messages and voice notes, maintains conversation context, and uses Google Calendar tools to create, retrieve, update and delete events. It sends the assistant’s response back through Telegram.",
    workflow: [
      {
        step: 1,
        title: "Telegram Trigger",
        description: "Start when a new Telegram message arrives.",
      },
      {
        step: 2,
        title: "Switch",
        description: "Route voice notes to the audio path and text messages to the text path.",
      },
      {
        step: 3,
        title: "Get a File",
        description: "Download the Telegram voice note using its file ID.",
      },
      {
        step: 4,
        title: "Transcribe a Recording",
        description: "Convert the downloaded audio to text using OpenAI.",
      },
      {
        step: 5,
        title: "Edit Fields",
        description: "Prepare the incoming text message for the AI agent.",
      },
      {
        step: 6,
        title: "AI Agent",
        description:
          "Process prepared text or transcribed audio with OpenAI, conversation memory and Google Calendar tools.",
      },
      {
        step: 7,
        title: "OpenAI Chat Model",
        description: "Supply the language model used by the AI agent.",
      },
      {
        step: 8,
        title: "Simple Memory",
        description: "Maintain conversation context for the assistant.",
      },
      {
        step: 9,
        title: "Create an Event",
        description: "Create a Google Calendar event from the instruction.",
      },
      {
        step: 10,
        title: "Get Many Events",
        description: "Retrieve Google Calendar events for scheduling information.",
      },
      {
        step: 11,
        title: "Update an Event",
        description: "Update an existing Google Calendar event.",
      },
      {
        step: 12,
        title: "Delete an Event",
        description: "Delete a Google Calendar event.",
      },
      {
        step: 13,
        title: "Send a Text Message",
        description: "Send the assistant’s response to the user through Telegram.",
      },
    ],
    diagram: [
      "Telegram",
      "Text / Voice Note",
      "AI Agent + Memory",
      "Google Calendar",
      "Telegram Response",
    ],
    technologies: ["n8n", "Telegram", "OpenAI", "Google Calendar", "Simple Memory"],
    image: { url: telegramCalendar.url, alt: "Telegram AI Calendar Assistant workflow screenshot" },
  },
  {
    slug: "linkedin-job-scraper-resume-generator",
    title: "AI-Powered LinkedIn Job Scraper and Resume Generator",
    subtitle: "Job discovery, tailored resumes and email notifications",
    category: "AI & Workflow Automation",
    description:
      "A manually triggered n8n workflow that reads job-search parameters from Google Sheets, collects LinkedIn listings through Apify, and generates tailored resume content with OpenAI. It creates Google Docs resumes, emails notifications through Gmail, and saves document URLs to Google Sheets.",
    workflow: [
      {
        step: 1,
        title: "Get Job Title",
        description: "Read job-search parameters from Google Sheets.",
      },
      {
        step: 2,
        title: "LinkedIn Jobs Scraper",
        description: "Run the Apify actor using the job-search parameters.",
      },
      {
        step: 3,
        title: "Get LinkedIn Jobs",
        description: "Retrieve job records from the scraper’s Apify dataset.",
      },
      {
        step: 4,
        title: "LinkedIn Jobs",
        description: "Append the collected job listings to Google Sheets.",
      },
      {
        step: 5,
        title: "Limit",
        description: "Limit the number of jobs passed to resume generation.",
      },
      {
        step: 6,
        title: "Resume Generator",
        description: "Generate tailored resume content for the selected jobs using OpenAI.",
      },
      {
        step: 7,
        title: "Wait",
        description: "Pause before continuing to document creation.",
      },
      {
        step: 8,
        title: "Create a Document",
        description: "Create a new Google Docs resume document.",
      },
      {
        step: 9,
        title: "Update a Document",
        description: "Insert the AI-generated resume content into the document.",
      },
      {
        step: 10,
        title: "Send Resume Notification",
        description: "Send a Gmail notification containing the resume document URL.",
      },
      {
        step: 11,
        title: "Resume Document URL",
        description: "Save the resume document URL to Google Sheets.",
      },
      {
        step: 12,
        title: "No Operation",
        description: "End the workflow without performing another action.",
      },
    ],
    diagram: [
      "Google Sheets",
      "Apify LinkedIn Scraper",
      "OpenAI Resume Generator",
      "Google Docs",
      "Gmail + URL Tracking",
    ],
    technologies: ["n8n", "Google Sheets", "Apify", "OpenAI", "Google Docs", "Gmail"],
    image: {
      url: linkedinJobs.url,
      alt: "AI-Powered LinkedIn Job Scraper and Resume Generator workflow screenshot",
    },
  },
  {
    slug: "whatsapp-ai-customer-support-agent",
    title: "WhatsApp AI Customer Support Agent",
    subtitle: "AI-generated replies to incoming customer messages",
    category: "AI Agents & Intelligent Solutions",
    description:
      "An n8n workflow that receives incoming WhatsApp messages, checks a condition, and routes matching messages to an AI agent powered by an OpenAI chat model. The generated reply is sent back to the original sender on WhatsApp.",
    workflow: [
      {
        step: 1,
        title: "WhatsApp Trigger",
        description: "Start when an incoming WhatsApp message is received.",
      },
      {
        step: 2,
        title: "If",
        description:
          "Evaluate the incoming message. Only the true branch continues to the AI agent; the false branch is unused.",
      },
      {
        step: 3,
        title: "AI Agent",
        description:
          "Process the customer message with the connected OpenAI chat model and generate a reply.",
      },
      {
        step: 4,
        title: "OpenAI Chat Model",
        description: "Supply the language model used by the AI agent.",
      },
      {
        step: 5,
        title: "Send Message",
        description: "Send the AI-generated reply to the original sender on WhatsApp.",
      },
    ],
    diagram: ["WhatsApp Message", "Conditional Check", "AI Agent + OpenAI", "WhatsApp Reply"],
    technologies: ["n8n", "WhatsApp", "OpenAI", "n8n AI Agent"],
    image: {
      url: whatsappSupport.url,
      alt: "WhatsApp AI Customer Support Agent workflow screenshot",
    },
  },
  {
    slug: "customer-feedback-analysis-email-notification",
    title: "AI-Powered Customer Feedback Analysis and Email Notification",
    subtitle: "Customer feedback processing with Zapier AI",
    category: "AI & Workflow Automation",
    description:
      "A Zapier automation triggered by a new Google Forms response. It formats customer feedback, processes it with AI by Zapier, and sends the AI-generated feedback response to a configured email address through Gmail.",
    workflow: [
      {
        step: 1,
        title: "New Form Response",
        description: "Start when a customer submits a new Google Forms response.",
      },
      {
        step: 2,
        title: "Formatter by Zapier",
        description: "Format the customer feedback text for AI processing.",
      },
      {
        step: 3,
        title: "AI by Zapier",
        description: "Process the formatted feedback and generate a feedback response.",
      },
      {
        step: 4,
        title: "Send Email",
        description: "Send the AI-generated results to the configured email address through Gmail.",
      },
    ],
    diagram: ["Google Forms", "Formatter by Zapier", "AI by Zapier", "Gmail Notification"],
    technologies: ["Zapier", "Google Forms", "Formatter by Zapier", "AI by Zapier", "Gmail"],
    image: {
      url: customerFeedback.url,
      alt: "AI-Powered Customer Feedback Analysis and Email Notification workflow screenshot",
    },
  },
];

export const education = [
  {
    course: "AI and Automation",
    institution: "Techrative Technology Limited",
    year: "2025",
    tools: ["Zapier", "n8n", "Make"],
  },
  {
    course: "Data Engineering with Azure",
    institution: "Techrative Technology Limited",
    year: "2025",
    tools: [],
  },
  {
    course: "Data Analysis with Excel, Power BI and SQL",
    institution: "Techrative Technology Limited",
    year: "2024",
    tools: [],
  },
  {
    course: "Data Analysis with Python",
    institution: "Loctech Training Institute",
    year: "2023",
    tools: [],
  },
];

export const contact = {
  title: "Let's Build Smarter Systems Together",
  description:
    "Have a business process to automate, a data challenge to solve, or a training requirement? Let's discuss how technology can help you achieve your goals.",
  email: "mandelaisoughie@gmail.com",
  phone: "+2347037525495",
  phoneDisplay: "+234 703 752 5495",
  whatsappUrl: "https://wa.me/2347037525495",
  location: "Port Harcourt, Nigeria",
  github: "https://github.com/Mandywise13",
  linkedin: "https://www.linkedin.com/in/isoughie-mandela-daniel-64b550111",
};

export const footer = {
  tagline: "Automating processes. Unlocking insights. Enabling smarter business.",
  copyright: "© 2026 Isoughie Mandela Daniel. All Rights Reserved.",
};
