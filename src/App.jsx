const ExternalLink = ({ size = 14 }) => <span style={{ fontSize: size }}>↗</span>;
const PHONE = ({ size = 22 }) => <span style={{ fontSize: size }}>Phone</span>;
const Linkedin = ({ size = 22 }) => <span style={{ fontSize: size }}>LinkedIn</span>;
const Mail = ({ size = 22 }) => <span style={{ fontSize: size }}>Email</span>;
const experiences = [
  {
    period: "Oct 2024 — Present",
    role: "Senior Software Developer",
    company: "Snowflake",
    location: "Bellevue, Washington",
    description:
      "Architected cloud-native microservices and serverless event-driven platforms using Node.js, TypeScript, AWS Lambda, DynamoDB, SNS/SQS, and React dashboards for enterprise analytics workflows.",
    skills: ["React", "TypeScript", "Node.js", "AWS Lambda", "DynamoDB", "SNS/SQS"],
  },
  {
    period: "Oct 2022 — Aug 2024",
    role: "Senior Software Developer",
    company: "Valon",
    location: "New York, New York",
    description:
      "Built secure fintech and mortgage servicing platforms with React, Node.js, PostgreSQL, AWS, CI/CD pipelines, observability, and high-volume transaction workflows.",
    skills: ["React", "Node.js", "PostgreSQL", "AWS", "Jenkins", "Datadog"],
  },
  {
    period: "Jun 2019 — Sep 2022",
    role: "Tech Lead",
    company: "Snap Inc.",
    location: "New York, New York",
    description:
      "Led engineering teams building scalable full-stack platforms, distributed systems, data processing services, and revenue-generating products serving millions of daily active users.",
    skills: ["Leadership", "Microservices", "React", "Node.js", "AWS", "System Design"],
  },
  {
    period: "Aug 2017 — Jun 2019",
    role: "Software Developer",
    company: "Snap Inc.",
    location: "New York, New York",
    description:
      "Developed customer-facing web applications, reusable frontend component libraries, backend microservices, REST APIs, and deployment automation.",
    skills: ["JavaScript", "React", "REST APIs", "Node.js", "AWS"],
  },
];

const projects = [
  {
    title: "Cloud-Native Analytics Platform",
    description:
      "A serverless analytics dashboard with event-driven data processing, real-time monitoring, automated validation, and scalable AWS infrastructure.",
    skills: ["React", "TypeScript", "AWS Lambda", "DynamoDB", "CloudWatch"],
  },
  {
    title: "Mortgage Processing Platform",
    description:
      "A secure fintech workflow platform for loan processing, transaction handling, reporting dashboards, compliance support, and CI/CD automation.",
    skills: ["React", "Node.js", "PostgreSQL", "AWS", "Jenkins"],
  },
  {
    title: "AI Resume Tailoring Tool",
    description:
      "An AI-powered application that analyzes job descriptions, extracts ATS keywords, and generates tailored resume content for job seekers.",
    skills: ["React", "Node.js", "PostgreSQL", "LLM", "AI Automation"],
  },
];

function Sidebar() {
  return (
    <aside className="lg:fixed lg:left-0 lg:top-0 lg:h-screen lg:w-1/2 px-8 sm:px-16 lg:px-24 py-16 flex flex-col justify-between">
      <div>
        <h1 className="text-5xl sm:text-6xl font-bold text-slate-100 tracking-tight">
          Evan Lin
        </h1>

        <h2 className="mt-4 text-xl font-semibold text-slate-200">
          Senior Full Stack Software Engineer
        </h2>

        <p className="mt-5 max-w-sm text-lg text-slate-400 leading-relaxed">
          I build scalable cloud-native applications, microservices, serverless
          platforms, and AI-powered engineering workflows.
        </p>

        <nav className="hidden lg:block mt-20">
          <a href="#about" className="group flex items-center py-3">
            <span className="mr-4 h-px w-8 bg-slate-600 group-hover:w-16 group-hover:bg-slate-200 transition-all" />
            <span className="text-xs font-bold uppercase tracking-widest text-slate-500 group-hover:text-slate-200">
              About
            </span>
          </a>

          <a href="#experience" className="group flex items-center py-3">
            <span className="mr-4 h-px w-8 bg-slate-600 group-hover:w-16 group-hover:bg-slate-200 transition-all" />
            <span className="text-xs font-bold uppercase tracking-widest text-slate-500 group-hover:text-slate-200">
              Experience
            </span>
          </a>
        </nav>
      </div>

      <div className="flex gap-5 mt-10 text-slate-400">
        <a href="+1 (254) 284 8938" className="hover:text-teal-300">
          <PHONE size={22} />
        </a>
        <a href="https://www.linkedin.com/in/evanlin1/" target="_blank" className="hover:text-teal-300">
          <Linkedin size={22} />
        </a>
        <a href="mailto:evanlin03261995@outlook.com" className="hover:text-teal-300">
          <Mail size={22} />
        </a>
      </div>
    </aside>
  );
}

function About() {
  return (
    <section id="about" className="mb-24 scroll-mt-24">
      <h2 className="lg:hidden text-sm font-bold uppercase tracking-widest text-slate-200 mb-8">
        About
      </h2>

      <div className="space-y-5 text-slate-400 leading-relaxed">
        <p>
          I’m a senior full stack software engineer with 9+ years of experience
          building cloud-native applications using React, TypeScript, Node.js,
          AWS, microservices, and serverless architecture.
        </p>

        <p>
          Recently, I’ve worked on enterprise analytics, fintech platforms,
          event-driven data pipelines, infrastructure automation, monitoring,
          and high-availability distributed systems.
        </p>

        <p>
          I enjoy owning products end-to-end, collaborating with product and
          design teams, mentoring engineers, and using AI-assisted workflows to
          improve engineering productivity.
        </p>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="mb-24 scroll-mt-24">
      <h2 className="lg:hidden text-sm font-bold uppercase tracking-widest text-slate-200 mb-8">
        Experience
      </h2>

      <div className="space-y-12">
        {experiences.map((item) => (
          <div
            key={`${item.company}-${item.period}`}
            className="group grid sm:grid-cols-8 gap-4 rounded-lg transition hover:bg-slate-800/50 lg:p-4"
          >
            <div className="sm:col-span-2 text-xs font-bold uppercase tracking-wide text-slate-500">
              {item.period}
            </div>

            <div className="sm:col-span-6">
              <h3 className="font-semibold text-slate-100">
                {item.role} · {item.company}
                <ExternalLink className="inline ml-1 mb-1" size={14} />
              </h3>

              <p className="text-sm text-slate-500 mt-1">{item.location}</p>

              <p className="mt-3 text-slate-400 leading-relaxed">
                {item.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-4">
                {item.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium text-teal-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <a
        href="/resume.pdf"
        target="_blank"
        className="inline-flex items-center mt-10 font-semibold text-slate-100 hover:text-teal-300"
      >
        View Full Résumé <ExternalLink className="ml-1" size={16} />
      </a>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="mb-24 scroll-mt-24">
      <h2 className="lg:hidden text-sm font-bold uppercase tracking-widest text-slate-200 mb-8">
        Projects
      </h2>

      <div className="space-y-10">
        {projects.map((project) => (
          <div
            key={project.title}
            className="group grid sm:grid-cols-8 gap-4 rounded-lg transition hover:bg-slate-800/50 lg:p-4"
          >
            <div className="sm:col-span-2">
              <div className="h-24 rounded border border-slate-700 bg-slate-800 flex items-center justify-center text-xs text-slate-500">
                Project
              </div>
            </div>

            <div className="sm:col-span-6">
              <h3 className="font-semibold text-slate-100 group-hover:text-teal-300">
                {project.title}
                <ExternalLink className="inline ml-1 mb-1" size={14} />
              </h3>

              <p className="mt-3 text-slate-400 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-4">
                {project.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium text-teal-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="pb-20">
      <h2 className="text-2xl font-bold text-slate-100 mb-4">
        Let’s build something great.
      </h2>

      <p className="text-slate-400 mb-6 max-w-xl">
        I’m open to senior full stack, frontend, backend, cloud, and AI-powered
        software engineering opportunities.
      </p>

      <a
        href="mailto:evanlin03261995@outlook.com"
        className="inline-block rounded border border-teal-300 px-6 py-3 text-teal-300 hover:bg-teal-300/10 transition"
      >
        Contact Me
      </a>
    </section>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Sidebar />

      <main className="lg:ml-[50%] px-8 sm:px-16 lg:px-24 py-16 lg:py-24 max-w-3xl">
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>
    </div>
  );
}