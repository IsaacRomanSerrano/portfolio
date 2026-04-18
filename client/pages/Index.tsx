const projects = [
  {
    title: "Portfolio Deployed on AWS",
    subtitle: "Static website hosted on S3 and distributed globally with CloudFront.",
    description:
      "Personal portfolio delivery focused on static hosting, CDN distribution, HTTPS, and custom-domain reliability.",
    image: "/media/projects/project-aws-portfolio.png",
    stack: ["S3", "CloudFront", "Route 53", "ACM"],
    focus: "Static delivery",
    href: "https://github.com/IsaacRomanSerrano/portfolio",
  },
  {
    title: "DevOps Infrastructure for E-Commerce",
    subtitle:
      "Docker-based microservices with observability and reverse proxy, deployable on AWS ECS Fargate.",
    description:
      "Infrastructure-oriented project combining containerization, service exposure, observability, and deployment patterns for production-ready workloads.",
    image: "/media/projects/project-ecommerce-devops.png",
    stack: ["Docker", "ECS Fargate", "Observability", "Reverse Proxy"],
    focus: "Container platform",
    href: "https://github.com/IsaacRomanSerrano/Dockerized-App-deployed-on-ECS-Fargate",
  },
  {
    title: "Infrastructure as Code",
    subtitle: "Terraform project covering VPC, EC2, and S3 foundations.",
    description:
      "Foundational infrastructure codified through Terraform to make core AWS resources repeatable, traceable, and easier to evolve.",
    image: "/media/projects/project-terraform.png",
    stack: ["Terraform", "VPC", "EC2", "S3"],
    focus: "IaC foundations",
    href: "https://github.com/IsaacRomanSerrano/Infrastructure-as-Code-con-Terraform-VPC-EC2-S3-",
  },
];

const contactLinks = [
  {
    label: "Download CV",
    href: "/media/cv/isaac-roman-serrano-cv-es.pdf",
    primary: true,
  },
  {
    label: "Email",
    href: "mailto:isaacromanserrano@gmail.com",
    primary: false,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/isaacromanserrano/",
    primary: false,
  },
  {
    label: "GitHub",
    href: "https://github.com/IsaacRomanSerrano/Isaac-Rom-n-Serrano",
    primary: false,
  },
];

const navigationItems = [
  { label: "Overview", href: "#overview" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Tech", href: "#technologies" },
  { label: "Contact", href: "#contact" },
];

const quickStats = [
  { label: "Experience", value: "10+ years" },
  { label: "Current focus", value: "Infrastructure & DevOps" },
  { label: "Cloud", value: "AWS · Azure · Microsoft 365" },
  { label: "Data & ops", value: "PostgreSQL · Grafana · Loki" },
];

const operatingPrinciples = [
  {
    title: "Production mindset",
    description:
      "I care about systems that remain maintainable, observable, and calm under real operational pressure.",
  },
  {
    title: "Architecture with intent",
    description:
      "I prefer clear technical foundations over accidental complexity, especially in infrastructure and delivery flows.",
  },
  {
    title: "Continuous improvement",
    description:
      "My goal is to replace fragile manual work with repeatable processes that teams can trust and extend.",
  },
];

const focusAreas = [
  "Infrastructure architecture",
  "Containers and orchestration",
  "Observability and logging",
  "Automation and continuous improvement",
];

const languagesAndOs = ["Python", "Bash", "Java", "Linux", "macOS", "Windows"];

const technologyGroups = [
  {
    title: "Cloud & Platform",
    items: [
      "AWS",
      "Azure",
      "Microsoft 365",
      "IAM",
      "EC2",
      "EKS",
      "ECS",
      "CloudFront",
      "S3",
      "Lambda",
      "API Gateway",
    ],
  },
  {
    title: "Containers & Delivery",
    items: ["Docker", "Kubernetes", "Terraform", "Git"],
  },
  {
    title: "Databases & Storage",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Veeam"],
  },
  {
    title: "Observability",
    items: ["Grafana", "Loki"],
  },
];

const trainingItems = [
  {
    title: "Docker Mastery: With Kubernetes + Swarm - Udemy Course",
    image: "/media/training/docker-mastery.webp",
  },
  {
    title: "Certified Kubernetes Administrator (CKA) - Udemy Course",
    image: "/media/training/cka-course.webp",
  },
  {
    title: "Automate the Boring Stuff with Python - Book",
    image: "/media/training/automate-python.jpeg",
  },
];

const bioParagraphs = [
  "I'm an Infrastructure and DevOps Engineer with more than ten years of experience across technical support leadership, systems administration, and modern platform operations.",
  "Today my work is centered on designing reliable environments, operating containerized workloads, improving observability, and turning manual processes into scalable delivery systems.",
  "At Linguaserve and through my own product work, I combine cloud services, backend platforms, databases, and operational discipline to build systems that are easier to run, monitor, and evolve.",
];

const experiences = [
  {
    company: "Personal Project",
    role: "Founder & Full-Stack / DevOps Engineer",
    location: "Madrid, Spain",
    period: "2026 - Present",
    summary:
      "Owning product direction, application logic, infrastructure, and deployment as a single technical lead.",
    highlights: [
      "Product ownership",
      "Backend architecture",
      "Containerized infrastructure",
      "Scalability",
    ],
    bullets: [
      "Design and development of a web application focused on the automated generation of training and nutrition systems.",
      "Implementation of business logic to provide personalized plans based on user parameters.",
      "Deployment and maintenance of the application infrastructure, including containerized environments and backend services.",
      "Definition of the technical architecture and optimization of system performance and scalability.",
      "End-to-end ownership of the project, from product concept to development and production rollout.",
    ],
  },
  {
    company: "Linguaserve S.A.",
    role: "IT Infrastructure Technician & Localization Systems Engineer",
    location: "Madrid, Spain",
    period: "2025 - Present",
    summary:
      "Operating across infrastructure, databases, internal tooling, localization engines, and observability in a production environment.",
    highlights: [
      "Docker & Kubernetes",
      "PostgreSQL",
      "Azure & Microsoft 365",
      "Grafana & Loki",
    ],
    bullets: [
      "Design, deployment, and administration of container-based infrastructures with Docker and orchestration in Kubernetes environments.",
      "Implementation and management of PostgreSQL databases, including configuration, deployment, and production maintenance.",
      "Development and containerization of internal applications to improve portability and deployment workflows.",
      "Development of localization engines in Java and user interfaces for their management and operation.",
      "Administration of Microsoft Azure environments, including identity management with Entra ID and services associated with Microsoft 365.",
      "Implementation of observability solutions with Grafana and Loki for log monitoring and system analysis.",
      "Design and development of an in-house pentesting system aimed at automating web and infrastructure security audits.",
      "Collaboration in technical architecture improvements and the adoption of DevOps best practices across the organization.",
    ],
  },
  {
    company: "IfixRapid, S.L. / TeslaMobile Baleares, S.L.",
    role: "IT Service Manager / Technical Support Lead",
    location: "Madrid, Spain",
    period: "2017 - 2025",
    summary:
      "Led technical operations, support processes, and on-premise systems with direct ownership of service quality and team coordination.",
    highlights: [
      "Team leadership",
      "SLA operations",
      "On-prem systems",
      "Apple escalations",
    ],
    bullets: [
      "Management and coordination of a technical team of more than 20 professionals.",
      "Resource planning, ticket management, and procedure implementation under SLA-driven operations.",
      "Administration of on-premise systems, including servers, networks, and backup operations.",
      "Management of IT assets such as hardware, licenses, repairs, inventory, and operational cost optimization.",
      "Direct coordination with Apple for escalation handling and advanced incident resolution.",
      "Implementation of technical protocols and continuous team training.",
      "Reduction of the average resolution time by 30% and improvement of customer satisfaction to above 95%.",
    ],
  },
  {
    company: "UniversoMac, S.L.",
    role: "Apple Certified Technician (Support)",
    location: "Madrid, Spain",
    period: "2015 - 2017",
    summary:
      "Hands-on support and repair work that built strong operational discipline, documentation habits, and customer-facing technical communication.",
    highlights: [
      "Apple hardware",
      "Remote support",
      "Backups",
      "Documentation",
    ],
    bullets: [
      "Diagnosis and repair of Apple hardware and software.",
      "Configuration of local networks, operating system installations, and backup management.",
      "On-site and remote technical support for corporate and private customers.",
      "Documentation and standardization of technical procedures.",
    ],
  },
];

const certifications = [
  {
    title: "AWS Certified Solutions Architect Associate",
    image: "/media/certifications/aws-solutions-architect.png",
  },
  {
    title: "AWS Certified Cloud Practitioner Foundational",
    image: "/media/certifications/aws-cloud-practitioner.png",
  },
  {
    title: "Cisco Certified CCNA",
    image: "/media/certifications/ccna.png",
  },
  {
    title: "Apple Certified",
    image: "/media/certifications/apple-certified.png",
  },
];

const sectionLabelClass =
  "font-mono text-[11px] uppercase tracking-[0.28em] text-[#797979]";
const surfaceCardClass =
  "rounded-[28px] border border-white/10 bg-[#111111]/95 p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.02)] backdrop-blur";
const subtlePanelClass =
  "rounded-[24px] border border-white/10 bg-[#141414] p-5 transition-[transform,border-color,background-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-white/15 hover:bg-[#171717] hover:shadow-[0_24px_80px_rgba(0,0,0,0.35)]";
const chipClass =
  "rounded-full border border-white/10 bg-[#181818] px-3 py-2 text-xs uppercase tracking-[0.16em] text-[#ededed] transition-colors duration-300 hover:border-[#0052ef]/40 hover:bg-[#0052ef]/10";
const primaryButtonClass =
  "rounded-full bg-[#f36458] px-4 py-2 text-sm text-white shadow-[0_12px_30px_rgba(243,100,88,0.18)] transition-[transform,background-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:bg-[#0052ef] hover:shadow-[0_18px_36px_rgba(0,82,239,0.22)]";
const secondaryButtonClass =
  "rounded-full border border-white/10 bg-[#151515] px-4 py-2 text-sm text-[#ededed] transition-[transform,border-color,background-color,color,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-[#0052ef] hover:bg-[#0052ef] hover:text-white hover:shadow-[0_18px_36px_rgba(0,82,239,0.18)]";

export default function Index() {
  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white">
      <div className="mx-auto max-w-[1480px] px-5 py-5 sm:px-6 lg:px-8 lg:py-8">
        <div className="sticky top-4 z-30 mb-6">
          <nav className="flex flex-col gap-4 rounded-[28px] border border-white/10 bg-[#0f0f0f]/85 px-4 py-4 shadow-[0_0_0_1px_rgba(255,255,255,0.02)] backdrop-blur lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#8fb6ff]">
                Isaac Román Serrano
              </p>
              <p className="mt-1 text-sm text-[#b9b9b9]">
                Infrastructure · DevOps · Cloud Operations
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {navigationItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="rounded-full border border-white/10 bg-[#151515] px-3 py-2 text-sm text-[#ededed] transition-[transform,border-color,background-color,color] duration-300 hover:-translate-y-0.5 hover:border-[#0052ef] hover:bg-[#0052ef] hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </nav>
        </div>

        <section
          id="overview"
          className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[#101010] p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.02)] scroll-mt-28 lg:p-8"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(0,82,239,0.22),transparent_34%),radial-gradient(circle_at_82%_12%,rgba(243,100,88,0.18),transparent_18%),linear-gradient(180deg,rgba(255,255,255,0.03),transparent_58%)]" />
          <div className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:72px_72px]" />

          <div className="relative grid gap-8 xl:grid-cols-[320px_minmax(0,1fr)]">
            <aside className="space-y-6 self-start xl:sticky xl:top-28">
              <div className={`${surfaceCardClass} p-6`}>
                <p className={sectionLabelClass}>Profile</p>

                <div className="mt-5 flex flex-col items-start gap-5">
                  <div className="h-28 w-28 overflow-hidden rounded-full border border-white/10 bg-[#1a1a1a]">
                    <img
                      src="/media/profile/isaac-roman-serrano.jpg"
                      alt="Isaac Román Serrano"
                      className="h-full w-full object-cover"
                      style={{ objectPosition: "calc(50% + 2px) center" }}
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = "none";
                      }}
                    />
                  </div>

                  <div className="space-y-3">
                    <div>
                      <h1 className="text-3xl font-medium leading-none tracking-[-0.06em] text-white">
                        Isaac Román Serrano
                      </h1>
                      <p className="mt-3 max-w-xs text-base leading-relaxed text-[#b9b9b9]">
                        Infrastructure and DevOps engineer building reliable
                        systems with a strong bias toward operations that scale.
                      </p>
                    </div>

                    <div className="space-y-3 border-t border-white/10 pt-4 text-sm text-[#b9b9b9]">
                      <div className="flex items-center justify-between gap-4">
                        <span className={sectionLabelClass}>Location</span>
                        <span className="text-right text-white">Madrid, Spain</span>
                      </div>
                      <div className="flex items-center justify-between gap-4">
                        <span className={sectionLabelClass}>Phone</span>
                        <span className="text-right text-white">
                          +34 608058551
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-4">
                        <span className={sectionLabelClass}>Email</span>
                        <span className="text-right text-white">
                          isaacromanserrano@gmail.com
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className={`${surfaceCardClass} p-6`}>
                <p className={sectionLabelClass}>Languages &amp; OS</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {languagesAndOs.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-[#161616] px-3 py-2 text-sm text-[#ededed]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className={`${surfaceCardClass} p-6`}>
                <p className={sectionLabelClass}>Current focus</p>
                <div className="mt-5 space-y-3">
                  {focusAreas.map((item) => (
                    <div
                      key={item}
                      className={subtlePanelClass}
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </aside>

            <div className="space-y-8">
              <div className={`${surfaceCardClass} p-7 lg:p-8`}>
                <p className={sectionLabelClass}>
                  Infrastructure · DevOps · Cloud · Observability
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  <span className={chipClass}>Currently at Linguaserve</span>
                  <span className={chipClass}>Building personal product</span>
                  <span className={chipClass}>Madrid-based</span>
                </div>

                <div className="mt-6 max-w-4xl">
                  <h2 className="text-5xl font-medium leading-[0.92] tracking-[-0.07em] text-white sm:text-6xl lg:text-[5.5rem]">
                    Infrastructure that scales. Operations that stay under
                    control.
                  </h2>
                  <p className="mt-6 max-w-3xl text-lg leading-8 text-[#b9b9b9] sm:text-xl">
                    I build and improve the technical foundations behind
                    products: infrastructure, container platforms, databases,
                    observability, and delivery workflows that make systems more
                    reliable and teams more effective.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  {contactLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                      rel={link.href.startsWith("mailto:") ? undefined : "noreferrer"}
                      className={link.primary ? primaryButtonClass : secondaryButtonClass}
                    >
                      {link.label}
                    </a>
                  ))}
                </div>

                <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                  {quickStats.map((stat) => (
                    <div
                      key={stat.label}
                      className={subtlePanelClass}
                    >
                      <p className={sectionLabelClass}>{stat.label}</p>
                      <p className="mt-3 text-base font-medium leading-relaxed text-white">
                        {stat.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className={`${surfaceCardClass} p-7 lg:p-8`}>
                <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
                  <div>
                    <p className={sectionLabelClass}>Profile</p>
                    <p className="mt-4 max-w-xl text-sm leading-7 text-[#797979]">
                      A career evolving from support leadership into modern
                      infrastructure, platform operations, and continuous
                      technical improvement.
                    </p>
                    <div className="mt-5 space-y-5">
                      {bioParagraphs.map((paragraph) => (
                        <p
                          key={paragraph}
                          className="text-lg leading-8 text-[#b9b9b9] lg:text-[1.2rem]"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-4">
                    {operatingPrinciples.map((principle) => (
                      <div
                        key={principle.title}
                        className={subtlePanelClass}
                      >
                        <p className={sectionLabelClass}>{principle.title}</p>
                        <p className="mt-4 text-base leading-8 text-[#b9b9b9]">
                          {principle.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="mt-8 grid gap-8 xl:grid-cols-[minmax(0,1.12fr)_minmax(340px,0.88fr)]">
          <div className="space-y-8">
            <section
              id="experience"
              className={`${surfaceCardClass} scroll-mt-28`}
            >
              <p className={sectionLabelClass}>Experience</p>
              <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
                <h3 className="text-3xl font-medium tracking-[-0.05em] text-white">
                  Roles shaped by operations, architecture, and delivery.
                </h3>
                <p className="max-w-xl text-sm leading-7 text-[#797979]">
                  Each stage adds a layer: support, service leadership,
                  systems, infrastructure, and product-minded DevOps work.
                </p>
              </div>
              <div className="mt-6 space-y-5">
                {experiences.map((experience) => (
                  <article
                    key={`${experience.company}-${experience.role}`}
                    className={`${subtlePanelClass} relative overflow-hidden p-5 lg:p-6`}
                  >
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#0052ef]/0 via-[#0052ef]/60 to-[#0052ef]/0 opacity-80" />
                    <div className="flex flex-col gap-4 border-b border-white/10 pb-5 lg:flex-row lg:items-start lg:justify-between">
                      <div>
                        <p className="text-xl font-medium tracking-[-0.04em] text-white lg:text-2xl">
                          {experience.role}
                        </p>
                        <p className="mt-2 text-base font-medium text-[#ededed]">
                          {experience.company}
                        </p>
                        <p className="mt-2 text-sm text-[#797979]">
                          {experience.location}
                        </p>
                      </div>
                      <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#8fb6ff]">
                        {experience.period}
                      </span>
                    </div>

                    <p className="mt-5 max-w-3xl text-sm leading-7 text-[#ededed] sm:text-base">
                      {experience.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {experience.highlights.map((item) => (
                        <span
                          key={item}
                          className={chipClass}
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <ul className="mt-5 space-y-3">
                      {experience.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex gap-3 text-sm leading-7 text-[#b9b9b9] sm:text-[0.98rem]"
                        >
                          <span className="mt-[0.85rem] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#0052ef]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>

            <section
              id="projects"
              className={`${surfaceCardClass} scroll-mt-28`}
            >
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className={sectionLabelClass}>Selected work</p>
                  <h3 className="mt-4 text-3xl font-medium tracking-[-0.05em] text-white">
                    Projects
                  </h3>
                </div>
                <p className="max-w-sm text-right text-sm leading-6 text-[#797979]">
                  Public work that reflects cloud infrastructure, deployment,
                  and technical foundations.
                </p>
              </div>

              <div className="mt-6 grid gap-5">
                {projects.map((project, index) => (
                  <a
                    key={project.title}
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group block rounded-[24px] border border-white/10 bg-[#141414] p-5 transition-[transform,border-color,background-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-[#0052ef]/70 hover:bg-[#15171c] hover:shadow-[0_24px_80px_rgba(0,0,0,0.35)]"
                  >
                    <div className="grid gap-5 lg:grid-cols-[220px_minmax(0,1fr)]">
                      <div className="overflow-hidden rounded-[18px] border border-white/10 bg-[#101010]">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="h-44 w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                          style={
                            index === 2
                              ? { objectPosition: "center 30%" }
                              : undefined
                          }
                        />
                      </div>

                      <div className="flex flex-col justify-between gap-4">
                        <div>
                          <div className="flex flex-wrap items-center gap-3">
                            <p className={sectionLabelClass}>
                              Project {index + 1}
                            </p>
                            <span className="rounded-full border border-[#0052ef]/30 bg-[#0052ef]/10 px-3 py-1 text-[11px] uppercase tracking-[0.24em] text-[#8fb6ff]">
                              {project.focus}
                            </span>
                          </div>
                          <h4 className="mt-3 text-2xl font-medium tracking-[-0.04em] text-white">
                            {project.title}
                          </h4>
                          <p className="mt-3 max-w-xl text-base leading-7 text-[#b9b9b9]">
                            {project.subtitle}
                          </p>
                          <p className="mt-3 max-w-2xl text-sm leading-7 text-[#797979]">
                            {project.description}
                          </p>
                          <div className="mt-4 flex flex-wrap gap-2">
                            {project.stack.map((item) => (
                              <span
                                key={item}
                                className={chipClass}
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>

                        <span className="inline-flex w-fit rounded-full border border-white/10 px-3 py-2 text-sm text-[#ededed] transition-colors group-hover:border-[#0052ef] group-hover:bg-[#0052ef] group-hover:text-white">
                          Open repository ↗
                        </span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </section>
          </div>

          <div className="space-y-8">
            <section
              id="technologies"
              className={`${surfaceCardClass} scroll-mt-28`}
            >
              <p className={sectionLabelClass}>Technology map</p>
              <h3 className="mt-4 text-3xl font-medium tracking-[-0.05em] text-white">
                Technologies
              </h3>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-[#797979]">
                Tools and platforms I use to design, operate, monitor, and
                improve real systems.
              </p>

              <div className="mt-6 space-y-4">
                {technologyGroups.map((group) => (
                  <div
                    key={group.title}
                    className={subtlePanelClass}
                  >
                    <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#8fb6ff]">
                      {group.title}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/10 bg-[#181818] px-3 py-2 text-sm text-[#ededed] transition-colors duration-300 hover:border-[#0052ef]/40 hover:bg-[#0052ef]/10"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className={surfaceCardClass}>
              <p className={sectionLabelClass}>Credentials</p>
              <h3 className="mt-4 text-3xl font-medium tracking-[-0.05em] text-white">
                Certifications
              </h3>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-[#797979]">
                Formal validation of cloud, networking, and vendor-specific
                technical foundations.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-4">
                {certifications.map((certification) => (
                  <div
                    key={certification.title}
                    className="flex min-h-[210px] flex-col items-center justify-center rounded-[22px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.02),rgba(255,255,255,0))] p-4 text-center transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-white/15 hover:shadow-[0_24px_80px_rgba(0,0,0,0.35)]"
                  >
                    <img
                      src={certification.image}
                      alt={certification.title}
                      className="max-h-[120px] max-w-full object-contain"
                    />
                    <p className="mt-4 text-sm leading-6 text-[#b9b9b9]">
                      {certification.title}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className={surfaceCardClass}>
              <p className={sectionLabelClass}>Continuous learning</p>
              <h3 className="mt-4 text-3xl font-medium tracking-[-0.05em] text-white">
                Additional Training
              </h3>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-[#797979]">
                Continuous study focused on containerization, Kubernetes, and
                practical automation.
              </p>

              <div className="mt-6 space-y-4">
                {trainingItems.map((item) => (
                  <div
                    key={item.title}
                    className="flex gap-4 rounded-[22px] border border-white/10 bg-[#141414] p-4 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-white/15 hover:shadow-[0_24px_80px_rgba(0,0,0,0.35)]"
                  >
                    <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-[16px] border border-white/10 bg-[#101010]">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.style.display = "none";
                        }}
                      />
                    </div>
                    <div>
                      <p className="text-base leading-7 text-[#ededed]">
                        {item.title}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        <footer
          id="contact"
          className={`${surfaceCardClass} mt-8 scroll-mt-28 p-7 lg:p-8`}
        >
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className={sectionLabelClass}>Contact</p>
              <h3 className="mt-4 text-3xl font-medium tracking-[-0.05em] text-white sm:text-4xl">
                Let&apos;s talk about infrastructure, platforms, and improving
                the way systems run.
              </h3>
              <p className="mt-4 max-w-2xl text-base leading-8 text-[#b9b9b9]">
                If your team needs stronger delivery flows, more reliable cloud
                operations, better observability, or cleaner technical
                foundations, I&apos;m always interested in the conversation.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={link.href.startsWith("mailto:") ? undefined : "noreferrer"}
                  className={link.primary ? primaryButtonClass : secondaryButtonClass}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-5 text-sm text-[#797979] lg:flex-row lg:items-center lg:justify-between">
            <p>Based in Madrid, Spain · Working across infrastructure, DevOps, and cloud operations.</p>
            <p className="font-mono uppercase tracking-[0.22em] text-[#8fb6ff]">
              Built for clarity, structure, and technical credibility
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
