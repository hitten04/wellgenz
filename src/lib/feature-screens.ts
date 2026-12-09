// Product screenshots for the feature pages, captured from the Wellgenz workspace with sample company data.
export type FeatureScreen = { src: string; width: number; height: number; alt: string; caption: string };
export type FeatureScreens = { heading: [string, string]; path: string; note: string; screens: [FeatureScreen, FeatureScreen, FeatureScreen] };

const shot = (slug: string, n: number, width: number, height: number, alt: string, caption: string): FeatureScreen => ({ src: `/images/product/${slug}-${n}.webp`, width, height, alt, caption });

export const featureScreens: Record<string, FeatureScreens> = {
  "job-management": {
    heading: ["Inside the workspace.", "Every opening in one place."],
    path: "app.wellgenz.com / jobs",
    note: "Each role shows its pipeline at a glance.",
    screens: [
      shot("job-management", 1, 2000, 1069, "Wellgenz jobs list with seven roles, each showing its department, candidates per stage, status and candidate total", "The jobs list, with the pipeline count for every stage."),
      shot("job-management", 2, 1400, 757, "New job form filled in for a Product Marketing Manager role with department, work mode, skills, salary range in rupees and two openings", "Set the skills, salary and openings in one form."),
      shot("job-management", 3, 1400, 1011, "Published Senior Full Stack Developer job with its description, responsibilities, salary range and required skills", "A published role keeps its details and skills together."),
    ],
  },
  "career-pages": {
    heading: ["Inside the workspace.", "Your careers page, live."],
    path: "walltran.wellgenz.com / careers",
    note: "Published roles appear here on their own.",
    screens: [
      shot("career-pages", 1, 2000, 1234, "Walltran Technologies branded careers page with a hiring banner, filters and open roles grouped by department", "A branded careers page, grouped by department."),
      shot("career-pages", 2, 1400, 623, "Public job page for a Senior Full Stack Developer with salary, experience level, work location and an Apply for this job button", "Each role gets its own page with an Apply button."),
      shot("career-pages", 3, 1400, 610, "Career page settings for the hero banner with a two-colour gradient, preset palettes and colour pickers", "Choose the banner colours or upload your own image."),
    ],
  },
  "applicant-tracking": {
    heading: ["Inside the workspace.", "Every applicant, every stage."],
    path: "app.wellgenz.com / pipeline",
    note: "Drag a card to move a candidate to the next stage.",
    screens: [
      shot("applicant-tracking", 1, 2000, 1250, "Pipeline board with candidate cards in Applied, Screening, Interview and Offer columns, each card showing role, experience and an AI match score", "The pipeline board, from applied to offer."),
      shot("applicant-tracking", 2, 1400, 1051, "Candidates table listing each person's role, stage, experience, application date, source and match score", "All candidates in one table, filtered by stage."),
      shot("applicant-tracking", 3, 1400, 998, "Hiring pipeline settings with six stages from Applied to Rejected and controls to reorder, rename or add stages", "Shape the stages to match how your team hires."),
    ],
  },
  "resume-parsing": {
    heading: ["Inside the workspace.", "From resume to profile."],
    path: "app.wellgenz.com / candidates",
    note: "Experience, skills and education, read from the resume.",
    screens: [
      shot("resume-parsing", 1, 2000, 1250, "Candidate profile for Jagat Varkey with an AI evaluation, work history, skills and education taken from the resume", "A candidate profile built from the uploaded resume."),
      shot("resume-parsing", 2, 1400, 659, "Careers application form filled in from an uploaded resume, with name, phone, email, location, experience, notice period and salary", "Upload a resume and the application form fills itself in."),
      shot("resume-parsing", 3, 812, 1108, "Parsed candidate details with current and expected salary, notice period, location, skills and education", "Salary, notice period, skills and education at a glance."),
    ],
  },
  "candidate-scoring": {
    heading: ["Inside the workspace.", "Scores with the reasons shown."],
    path: "app.wellgenz.com / candidates",
    note: "Sort by match to review the strongest fits first.",
    screens: [
      shot("candidate-scoring", 1, 2000, 889, "Candidates list with match scores from 94 percent down, beside each person's role, stage and experience", "Candidates sorted by their AI match score."),
      shot("candidate-scoring", 2, 1400, 631, "AI evaluation card for an 88 percent match with a summary, key strengths and identified gaps", "Every score comes with strengths and gaps to check."),
      shot("candidate-scoring", 3, 1206, 552, "Match quality chart splitting 89 active candidates into strong, good and low matches", "See how strong the whole pool is."),
    ],
  },
  "candidate-notes": {
    heading: ["Inside the workspace.", "Notes the whole team can use."],
    path: "app.wellgenz.com / candidates / notes",
    note: "Notes stay on the profile, with who wrote them and when.",
    screens: [
      shot("candidate-notes", 1, 2000, 1048, "Candidate notes tab with a new note being written and four earlier notes from two recruiters", "Add a note in a line; the history keeps every one."),
      shot("candidate-notes", 2, 1160, 1460, "Schedule interview panel with a private note for the interviewer and a message for the candidate", "Pass private notes to the interviewer when you book."),
      shot("candidate-notes", 3, 1400, 852, "Activity timeline showing stage moves, added notes and a scheduled interview, each with who did it and when", "The activity timeline records each step."),
    ],
  },
  "role-based-access": {
    heading: ["Inside the workspace.", "The right access for each role."],
    path: "app.wellgenz.com / settings / roles",
    note: "Switch a permission on or off for each role.",
    screens: [
      shot("role-based-access", 1, 2000, 1250, "Roles and access settings with switches for what Recruiters and Viewers can do across hiring, outreach, team and settings", "Decide what Recruiters and Viewers can do."),
      shot("role-based-access", 2, 1400, 741, "Team members list with each person's email, role, status and the date they were added", "See who is on the team and their role."),
      shot("role-based-access", 3, 1160, 740, "Add team member dialog with a name, a work email and the Recruiter role selected", "Invite a teammate with the role they need."),
    ],
  },
  "hiring-analytics": {
    heading: ["Inside the workspace.", "Today’s hiring, at a glance."],
    path: "app.wellgenz.com / dashboard",
    note: "Open jobs, new applications and interviews in one view.",
    screens: [
      shot("hiring-analytics", 1, 2000, 1250, "Hiring dashboard with counts for open jobs, new applications, candidates in the pipeline and interviews, an applications chart and jobs by status", "The dashboard your team opens each morning."),
      shot("hiring-analytics", 2, 1208, 912, "Candidates by stage chart for six open roles, coloured from applied to rejected", "Where each role’s candidates are right now."),
      shot("hiring-analytics", 3, 816, 1268, "Job funnel from 60 added to 20 interviewed, 5 selected, 4 offered and 1 joined, with time limits for each stage", "A job’s funnel and stage time limits."),
    ],
  },
};
