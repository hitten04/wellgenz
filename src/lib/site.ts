export const site = {
  name: "Wellgenz",
  url: "https://wellgenz.com",
  // Book a demo buttons land on the booking form itself.
  demoPath: "/book-a-demo#book",
  description: "Manage jobs, track applicants, match resumes with AI, schedule Meet or Zoom interviews, and automate hiring emails with Wellgenz recruitment software.",
  contactEmail: "hire@wellgenz.com",
  // Calendly event link for demo bookings. An event link (not the profile link) opens straight on the date picker.
  // NEXT_PUBLIC_CALENDLY_URL overrides it at build time.
  calendlyUrl: "https://calendly.com/wellgenz/30min",
  // Wellgenz social profiles, used in the footer and in search-engine data (sameAs).
  socials: {
    linkedin: "https://www.linkedin.com/company/walltran/",
    instagram: "https://www.instagram.com/wellgenz.hire/",
    facebook: "https://www.facebook.com/profile.php?id=61597496994299",
  },
};
export const navigation = [
  { label: "Features", href: "/#features" },
  { label: "How it works", href: "/how-it-works" },
  { label: "Why Wellgenz", href: "/why-wellgenz" },
  { label: "FAQs", href: "/faqs" },
  { label: "About us", href: "/about-us" },
];
export const faqs = [
  { question: "What is Wellgenz?", answer: "Wellgenz is an end-to-end recruitment platform for companies, HR teams, and recruiters. It brings job publishing, candidate profiles, AI-assisted matching, automatic shortlisting, Google Meet and Zoom interview scheduling, email applications, automated hiring communication, and hiring pipelines into one workspace." },
  { question: "How does AI candidate matching work?", answer: "Wellgenz parses resumes into candidate profiles and compares candidates with job-specific requirements. Matching rules can account for skills, experience, and education, with weights set for the role. Scores support a recruiter’s review; they do not replace a complete assessment of a candidate." },
  { question: "Can I control automatic shortlisting?", answer: "Yes. Set a job-specific matching threshold so qualifying applicants can enter the shortlist automatically. Your team can review candidate profiles and manage their next steps in the recruitment pipeline." },
  { question: "Can we create a branded careers page?", answer: "Yes. Company career portals support your company identity, logo, and a customized hero banner. Publish hiring positions in one click and automatically update the company career page, so your team does not have to edit the website for every opening." },
  { question: "Does Wellgenz support interview scheduling?", answer: "Yes. Schedule online interviews using Google Meet or Zoom. Choose the interviewer, date, time, and meeting link, then coordinate the details alongside candidate profiles and recruitment stages." },
  { question: "What candidate emails can Wellgenz automate?", answer: "Wellgenz supports hiring email automation for shortlisted candidates, interview communication, offer letter emails, and rejection messages. These capabilities help keep candidate communication connected with your company’s hiring process." },
  { question: "Can candidates submit resumes by email?", answer: "Yes. The recruitment product supports an email-based hiring process in which candidates send their resumes by email. Bring those applications into the hiring workflow alongside career portal applicants. This marketing website does not receive or process resumes." },
  { question: "How do we get started with Wellgenz?", answer: "Book a demo from this website. Share a few details about your team, pick a time, and we will walk you through the recruitment application and set up access for your company. Jobs, candidates, interviews, and company settings are managed in that application." },
];

// Homepage answers are concise introductions; the FAQ page keeps the detailed guidance.
export const homeFaqs = [
  { question: "What can our team manage with Wellgenz?", answer: "Use Wellgenz to publish roles, review applications, track hiring stages, arrange interviews, and send candidate updates. The workspace is built for company hiring teams and recruiters." },
  { question: "How does AI support candidate review?", answer: "AI extracts resume details and compares profiles with the criteria for an opening. Review the information behind a match before deciding how to proceed." },
  { question: "Is automatic shortlisting adjustable?", answer: "Set a matching threshold for each job to organize qualifying applicants for review. Your team chooses the criteria and decides the candidate’s next stage." },
  { question: "Can our careers page reflect new openings?", answer: "Publish positions from the workspace to your branded career page in one click. Share the careers link while recruiters maintain the available roles in Wellgenz." },
  { question: "Which online interview tools are supported?", answer: "Schedule conversations using Google Meet or Zoom, with the interviewer, date, time, and meeting link kept alongside the hiring workflow." },
  { question: "Which hiring updates can we email?", answer: "Hiring email automation covers shortlist updates, interview communication, offer-letter emails, and rejection messages, so candidates can be informed as their application progresses." },
  { question: "Do applications have to start on the career page?", answer: "No. Wellgenz also supports resumes submitted by email, alongside applications received through your company career portal." },
  { question: "How do we start using Wellgenz?", answer: "Select Book a demo, share a few details and choose a time. We will show you the workspace and set up access for your team." },
];
