/* Gerador dos CVs em PDF — 2 perfis (devops, fullstack) x 2 idiomas.
 *
 * Uso:
 *   PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 npm i playwright --no-save --legacy-peer-deps
 *   npx playwright install chromium-headless-shell   # opcional: sem ele, usa o Chrome instalado
 *   npm run cv
 *
 * O playwright fica fora do package.json de propósito: como devDependency, o
 * postinstall dele baixaria ~400MB de browsers em todo npm install (inclusive
 * no build do Cloudflare Pages). Instale local com --no-save quando precisar.
 *
 * Saída (em public/): o CV baixado pelo site segue o modo ativo do toggle —
 *   Samuel-Monteiro-PTBR.pdf             / Samuel-Monteiro-EN.pdf  (fullstack e os dois lados)
 *   samuel-monteiro-cv-devops-pt.pdf     / -devops-en.pdf
 */
import { chromium } from "playwright"

const OUT_DIR = new URL("../public/", import.meta.url).pathname

const CSS = `
  * { margin: 0; padding: 0; box-sizing: border-box; }
  html, body { font-family: Arial, 'Liberation Sans', 'Helvetica Neue', sans-serif; color: #1f2937; font-size: 9.6pt; line-height: 1.45; }
  .name { text-align: center; font-size: 20pt; font-weight: 700; color: #111827; }
  .role { text-align: center; font-size: 10.5pt; font-weight: 700; letter-spacing: 3px; color: #1d4ed8; margin-top: 3pt; text-transform: uppercase; }
  .contact { text-align: center; color: #4b5563; font-size: 8.8pt; margin-top: 7pt; }
  .contact .link { color: #1d4ed8; }
  h2 { background: #eef2f7; border-left: 3.5pt solid #1d4ed8; padding: 3.5pt 8pt; font-size: 10pt; letter-spacing: 1.6px; color: #111827; margin: 15pt 0 8pt; text-transform: uppercase; }
  .skill { margin-top: 5pt; }
  .skill b { color: #111827; }
  .head { display: flex; justify-content: space-between; align-items: baseline; margin-top: 10pt; }
  .head .title { font-weight: 700; font-size: 9.8pt; }
  .head .co { color: #1d4ed8; }
  .head .date { color: #6b7280; font-size: 8.8pt; white-space: nowrap; padding-left: 12pt; }
  .head .stack { font-family: 'Courier New', monospace; color: #1d4ed8; font-size: 8.3pt; white-space: nowrap; padding-left: 12pt; }
  ul { margin: 3pt 0 0 13pt; }
  li { margin-top: 2.5pt; }
  .ptext { margin-top: 2pt; }
  .org { color: #6b7280; font-size: 8.8pt; margin-top: 1pt; }
  .avoid-break { break-inside: avoid; }
`

function render(d) {
  const skills = d.skills.map((s) => `<p class="skill"><b>${s.label}:</b> ${s.text}</p>`).join("")
  const jobs = d.jobs
    .map(
      (j) => `<div class="avoid-break">
        <div class="head"><span class="title">${j.role} · <span class="co">${j.company}</span></span><span class="date">${j.date}</span></div>
        <ul>${j.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>
      </div>`,
    )
    .join("")
  const projects = d.projects
    .map(
      (p) => `<div class="avoid-break">
        <div class="head"><span class="title">${p.name}</span><span class="stack">${p.stack}</span></div>
        <p class="ptext">${p.text}</p>
      </div>`,
    )
    .join("")
  const education = d.education
    .map(
      (e) => `<div class="avoid-break">
        <div class="head"><span class="title">${e.title}</span><span class="date">${e.date}</span></div>
        <p class="org">${e.org}</p>
      </div>`,
    )
    .join("")
  return `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body>
    <div class="name">${d.name}</div>
    <div class="role">${d.role}</div>
    <div class="contact">${d.contact}</div>
    <div class="contact"><span class="link">${d.links.join('</span> • <span class="link">')}</span></div>
    <h2>${d.headings.profile}</h2><p>${d.profile}</p>
    <h2>${d.headings.skills}</h2>${skills}
    <h2>${d.headings.experience}</h2>${jobs}
    <h2>${d.headings.projects}</h2>${projects}
    <h2>${d.headings.education}</h2>${education}
  </body></html>`
}

/* ---------------------------------- base ---------------------------------- */

const LINKS = ["github.com/samuelmonteirotf", "linkedin.com/in/smonteiro-jr", "monteirotf.com"]

const BASE = {
  pt: {
    name: "Samuel Monteiro Junior",
    links: LINKS,
    contact: "Curitiba, PR • (13) 99757-5300 • samuel@monteirotf.com",
    headings: {
      profile: "Perfil Profissional",
      skills: "Habilidades Técnicas",
      experience: "Experiência Profissional",
      projects: "Projetos",
      education: "Formação Acadêmica",
    },
    jobs: [
      {
        role: "Desenvolvedor Full Stack",
        company: "Senha Digital",
        date: "Maio de 2026 até o presente",
        bullets: [
          "Construí o nf-auto, sistema de emissão de NF-e e NFS-e com Fastify, Vue, PostgreSQL com RLS, Cognito e KMS, com infraestrutura na AWS em Terraform.",
          "Conduzi uma auditoria de segurança interna e corrigi vulnerabilidades críticas nas aplicações.",
          "Implantei MFA, WAF e monitoramento com AWS CloudWatch, e atuei na resposta a um incidente de segurança em produção.",
        ],
      },
      {
        role: "CTO e Cofundador",
        company: "TessTrade",
        date: "Outubro de 2025 até o presente · meio período",
        bullets: [
          "Arquitetura e desenvolvimento de toda a plataforma de análise e backtest: backend em Rust (Axum, Tokio) com workers de backtest, otimização e Monte Carlo coordenados por fila no Redis.",
          "Estratégias em Python executadas dentro da engine via PyO3, ingestão de dados de mercado em TimescaleDB e integração de execução com o MetaTrader 5 via Expert Advisor.",
          "Front-end em React com Monaco Editor e PWA; infraestrutura própria em VPS Linux com Docker, Nginx e Cloudflare.",
        ],
      },
      {
        role: "Desenvolvedor Full Stack e Infraestrutura",
        company: "Freelancer",
        date: "2021 a Abril de 2026",
        bullets: [
          "6ID: backend de licenciamento em FastAPI e PostgreSQL com integração de pagamentos via webhook. Conduzi a resposta a um ataque em produção e blindei a infraestrutura (webhooks autenticados, portas fechadas, Cloudflare Tunnel). O cliente virou meu sócio na TessTrade.",
          "Front-ends em React, Next.js e Vue, APIs em Node.js e FastAPI, e servidores Linux com Docker, Caddy e Tailscale.",
        ],
      },
      {
        role: "Analista de Suporte Computacional",
        company: "CNI Tecnologia",
        date: "Janeiro a Dezembro de 2024",
        bullets: [
          "Suporte técnico especializado ao sistema Control iD de ponto eletrônico.",
          "Scripts e automações em Bash e Python para processos internos e rotinas de backup; manutenção de consultas em SQL Server e PostgreSQL.",
        ],
      },
      {
        role: "Administrador de Dados",
        company: "Vip Informática",
        date: "Fevereiro de 2017 a Janeiro de 2021",
        bullets: [
          "Projeto e manutenção de bancos de dados PostgreSQL e SQL Server, com rotinas automáticas de backup.",
          "Relatórios para a diretoria e desenvolvimento de sites e ferramentas internas.",
        ],
      },
    ],
    education: [
      { title: "Tecnólogo em Análise e Desenvolvimento de Sistemas", org: "PUCPR (EAD)", date: "2024, em andamento" },
      { title: "Bacharelado em Direito", org: "UNISEPE", date: "2016 a 2021" },
      { title: "CC50: Introdução à Ciência da Computação", org: "Harvard University / Fundação Estudar", date: "2023" },
    ],
  },
  en: {
    name: "Samuel Monteiro Junior",
    links: LINKS,
    contact: "Curitiba, PR, Brazil • +55 (13) 99757-5300 • samuel@monteirotf.com",
    headings: {
      profile: "Professional Profile",
      skills: "Technical Skills",
      experience: "Professional Experience",
      projects: "Projects",
      education: "Education",
    },
    jobs: [
      {
        role: "Full Stack Developer",
        company: "Senha Digital",
        date: "May 2026 to Present",
        bullets: [
          "Built nf-auto, an electronic invoicing system (NF-e and NFS-e) with Fastify, Vue, PostgreSQL with RLS, Cognito and KMS, on AWS infrastructure written in Terraform.",
          "Led an internal security audit and fixed critical vulnerabilities across the applications.",
          "Rolled out MFA, WAF and AWS CloudWatch monitoring, and worked on the response to a production security incident.",
        ],
      },
      {
        role: "CTO & Co-founder",
        company: "TessTrade",
        date: "October 2025 to Present · part-time",
        bullets: [
          "Architected and built the whole analysis and backtesting platform: Rust backend (Axum, Tokio) with backtest, optimization and Monte Carlo workers coordinated through a Redis queue.",
          "Python strategies running inside the engine via PyO3, market data ingestion into TimescaleDB, and order execution through MetaTrader 5 with an Expert Advisor.",
          "React front end with Monaco Editor, installable as a PWA; self-managed infrastructure on a Linux VPS with Docker, Nginx and Cloudflare.",
        ],
      },
      {
        role: "Full Stack & Infrastructure Developer",
        company: "Freelancer",
        date: "2021 to April 2026",
        bullets: [
          "6ID: licensing backend in FastAPI and PostgreSQL with webhook payment integration. Led the response to a production attack and hardened the infrastructure (authenticated webhooks, closed ports, Cloudflare Tunnel). The client became my business partner at TessTrade.",
          "React, Next.js and Vue front ends, Node.js and FastAPI APIs, and Linux servers with Docker, Caddy and Tailscale.",
        ],
      },
      {
        role: "Technical Support Analyst",
        company: "CNI Tecnologia",
        date: "January to December 2024",
        bullets: [
          "Specialized technical support for the Control iD time-tracking system.",
          "Bash and Python scripts automating internal processes and backup routines; query maintenance on SQL Server and PostgreSQL.",
        ],
      },
      {
        role: "Data Administrator",
        company: "Vip Informática",
        date: "February 2017 to January 2021",
        bullets: [
          "Designed and maintained PostgreSQL and SQL Server databases with automated backup routines.",
          "Built reports for leadership and developed websites and internal tools.",
        ],
      },
    ],
    education: [
      { title: "Associate's Degree in Systems Analysis and Development", org: "PUCPR (Distance Learning)", date: "2024, ongoing" },
      { title: "Bachelor of Laws (LL.B.)", org: "UNISEPE", date: "2016 to 2021" },
      { title: "CC50: Introduction to Computer Science", org: "Harvard University / Fundação Estudar", date: "2023" },
    ],
  },
}

/* ------------------------------ pools por idioma ------------------------------ */

const SKILLS = {
  pt: {
    infra: { label: "DevOps & Infraestrutura", text: "Docker, Docker Compose, Linux/Unix SysAdmin (Debian, Arch Linux, macOS), Caddy Server (Proxy Reverso, SSL Automático), VPN Mesh (Tailscale, WireGuard), SSH Hardening, Redes e Firewall (IPTables), Git" },
    edge: { label: "Edge & Serverless", text: "Cloudflare Workers, Durable Objects, KV Store, D1, DNS-over-HTTPS, heurísticas de segurança na edge" },
    dev: { label: "Desenvolvimento & Automação", text: "Python (FastAPI, Web Scraping, Scripts CLI), Node.js (APIs REST, WebSockets, BullMQ, Redis), Rust (Tokio, Axum, Hyper), n8n Workflows, Shell/Bash Scripting para automação de tarefas operacionais" },
    front: { label: "Frontend", text: "React, Next.js, TypeScript, Vite, Tailwind CSS, Zustand, TanStack Query, Zod, Shadcn UI, Three.js" },
    data: { label: "Bancos de Dados & Criptografia", text: "PostgreSQL, TimescaleDB, SQL Server, Redis Pub/Sub, SQLite, LUKS Full Disk Encryption, mTLS" },
    fsBack: { label: "Backend", text: "Node.js (TypeScript, Express, APIs RESTful, WebSockets), Java e Kotlin (Spring Boot), Python (FastAPI), Rust (Tokio, Axum)" },
    fsFront: { label: "Frontend", text: "React, Next.js, Vue.js, TypeScript, Vite, Tailwind CSS, Zustand, TanStack Query, Zod, Shadcn UI, design responsivo e UX/UI" },
    fsData: { label: "Bancos de Dados", text: "PostgreSQL, MongoDB, Redis (caching, Pub/Sub), TimescaleDB, SQL Server, SQLite, modelagem e otimização de queries" },
    fsArch: { label: "Arquitetura & Mensageria", text: "Microsserviços, APIs RESTful, arquitetura orientada a eventos, Apache Kafka, RabbitMQ, BullMQ, filas e processamento assíncrono" },
    fsCloud: { label: "Cloud & DevOps", text: "AWS (EC2, S3, RDS), Docker, Docker Compose, Kubernetes, CI/CD (GitHub Actions), Linux, Caddy, Cloudflare Workers, Tailscale, WireGuard" },
    fsQuality: { label: "Qualidade & Segurança", text: "testes automatizados (unitários, integração e e2e com Jest, Vitest, JUnit, Pytest), Clean Code, SOLID, code review, OWASP, autenticação JWT, mTLS, hardening, rate limiting" },
    fsAgile: { label: "Metodologias & Idiomas", text: "Scrum, Kanban, Git Flow • Português nativo, Inglês intermediário" },
  },
  en: {
    infra: { label: "DevOps & Infrastructure", text: "Docker, Docker Compose, Linux/Unix SysAdmin (Debian, Arch Linux, macOS), Caddy Server (Reverse Proxy, Automatic SSL), Mesh VPN (Tailscale, WireGuard), SSH Hardening, Networking & Firewalls (IPTables), Git" },
    edge: { label: "Edge & Serverless", text: "Cloudflare Workers, Durable Objects, KV Store, D1, DNS-over-HTTPS, edge security heuristics" },
    dev: { label: "Development & Automation", text: "Python (FastAPI, Web Scraping, CLI Scripts), Node.js (REST APIs, WebSockets, BullMQ, Redis), Rust (Tokio, Axum, Hyper), n8n Workflows, Shell/Bash Scripting for operational task automation" },
    front: { label: "Frontend", text: "React, Next.js, TypeScript, Vite, Tailwind CSS, Zustand, TanStack Query, Zod, Shadcn UI, Three.js" },
    data: { label: "Databases & Cryptography", text: "PostgreSQL, TimescaleDB, SQL Server, Redis Pub/Sub, SQLite, LUKS Full Disk Encryption, mTLS" },
    fsBack: { label: "Backend", text: "Node.js (TypeScript, Express, RESTful APIs, WebSockets), Java and Kotlin (Spring Boot), Python (FastAPI), Rust (Tokio, Axum)" },
    fsFront: { label: "Frontend", text: "React, Next.js, Vue.js, TypeScript, Vite, Tailwind CSS, Zustand, TanStack Query, Zod, Shadcn UI, responsive design and UX/UI" },
    fsData: { label: "Databases", text: "PostgreSQL, MongoDB, Redis (caching, Pub/Sub), TimescaleDB, SQL Server, SQLite, data modeling and query optimization" },
    fsArch: { label: "Architecture & Messaging", text: "Microservices, RESTful APIs, event-driven architecture, Apache Kafka, RabbitMQ, BullMQ, queues and asynchronous processing" },
    fsCloud: { label: "Cloud & DevOps", text: "AWS (EC2, S3, RDS), Docker, Docker Compose, Kubernetes, CI/CD (GitHub Actions), Linux, Caddy, Cloudflare Workers, Tailscale, WireGuard" },
    fsQuality: { label: "Quality & Security", text: "automated testing (unit, integration and e2e with Jest, Vitest, JUnit, Pytest), Clean Code, SOLID, code review, OWASP, JWT authentication, mTLS, hardening, rate limiting" },
    fsAgile: { label: "Methodologies & Languages", text: "Scrum, Kanban, Git Flow • Portuguese (native), English (intermediate)" },
  },
}

const PROJECTS = {
  pt: {
    tesstrade: {
      name: "TessTrade: Plataforma de Trading Algorítmico",
      stack: "Rust / React / Python / TimescaleDB",
      text: "Plataforma no ar em tesstrade.com, onde sou CTO e cofundador: backend em Rust com workers de backtest, otimização e Monte Carlo, estratégias em Python via PyO3, TimescaleDB, workspace em React com Monaco Editor e execução de ordens pelo MetaTrader 5.",
    },
    sixid: {
      name: "6ID: Ecossistema de Licenças para Trading",
      stack: "FastAPI / Next.js / C# WPF / PostgreSQL",
      text: "Ecossistema distribuído para gestão de licenças e autenticação em plataformas de trading: backend assíncrono em FastAPI (SQLAlchemy, Asyncpg), console de administração em Next.js com validação espelhada entre Pydantic e Zod, e cliente Windows em WPF no .NET 8, compilado com ReadyToRun num binário único.",
    },
    aegis: {
      name: "Aegis: Proxy Reverso e Rate Limiter",
      stack: "Rust / Tokio / Axum / Docker",
      text: "Proxy reverso em Rust com rate limit por IP em token bucket, timeouts em todas as etapas (incluindo proteção contra slowloris), recarga de configuração por SIGHUP sem derrubar conexões, métricas Prometheus em plano administrativo separado e imagem Docker FROM scratch rodando como usuário não-root.",
    },
    sentinel: {
      name: "Sentinel: Firewall de Bots na Edge",
      stack: "Cloudflare Workers / Durable Objects / JavaScript",
      text: "Firewall de bots executado na edge com Cloudflare Workers e Durable Objects: cada requisição recebe uma pontuação por assinaturas de TLS, versão de HTTP e headers do navegador, rate limit adaptativo por cliente e veredito na própria edge (libera, desafia ou bloqueia), com registro fora do caminho da resposta e dentro do free tier.",
    },
    cortex: {
      name: "Cortex-Vault: Infraestrutura de Conhecimento",
      stack: "Linux / Shell Script / Python / Tailscale",
      text: "Sistema de alto desempenho para ingestão de dados, sincronizado automaticamente via malha VPN Tailscale entre Arch Linux e macOS. Desenvolvi utilitários em Shell e Python para indexação e pesquisa local veloz.",
    },
    realscan: {
      name: "RealScan: Auditor Externo de Segurança",
      stack: "Cloudflare Workers / Serverless",
      text: "Scanner serverless que recebe um domínio e gera relatório com nota de A a F sobre HTTPS, headers de segurança, DNS de e-mail, subdomínios que expõem a origem e segredos vazados no código do cliente, com proteção anti-SSRF.",
    },
    boxopt: {
      name: "BoxOptimizer API",
      stack: ".NET 8 / JWT / Docker",
      text: "API de alta performance para cálculo logístico tridimensional (cubagem eficiente) usando algoritmo First Fit Decreasing (FFD), empacotada em imagem Docker e pronta para escalabilidade horizontal.",
    },
  },
  en: {
    tesstrade: {
      name: "TessTrade: Algorithmic Trading Platform",
      stack: "Rust / React / Python / TimescaleDB",
      text: "Live platform at tesstrade.com, where I am CTO and co-founder: Rust backend with backtest, optimization and Monte Carlo workers, Python strategies via PyO3, TimescaleDB, a React workspace with Monaco Editor, and order execution through MetaTrader 5.",
    },
    sixid: {
      name: "6ID: License Ecosystem for Trading Platforms",
      stack: "FastAPI / Next.js / C# WPF / PostgreSQL",
      text: "Distributed ecosystem for license management and user authentication on trading platforms: asynchronous FastAPI backend (SQLAlchemy, Asyncpg), Next.js administration console with validation mirrored between Pydantic and Zod, and a Windows WPF client on .NET 8, compiled with ReadyToRun into a single binary.",
    },
    aegis: {
      name: "Aegis: Reverse Proxy and Rate Limiter",
      stack: "Rust / Tokio / Axum / Docker",
      text: "Reverse proxy in Rust with per-IP token-bucket rate limiting, timeouts at every stage (including slowloris protection), SIGHUP configuration reload without dropping connections, Prometheus metrics on a separate admin plane, and a FROM scratch Docker image running as a non-root user.",
    },
    sentinel: {
      name: "Sentinel: Edge Bot Firewall",
      stack: "Cloudflare Workers / Durable Objects / JavaScript",
      text: "Edge bot firewall running on Cloudflare Workers and Durable Objects: each request is scored by TLS, HTTP version, and browser header signatures, a per-client adaptive rate limit, and a verdict right at the edge (allow, challenge, or block), with logging off the response path and within the free tier.",
    },
    cortex: {
      name: "Cortex-Vault: Knowledge Infrastructure",
      stack: "Linux / Shell Script / Python / Tailscale",
      text: "High-performance data ingestion system, automatically synchronized via Tailscale VPN mesh between Arch Linux and macOS. Developed Shell and Python utilities for fast local search and indexing.",
    },
    realscan: {
      name: "RealScan: External Security Auditor",
      stack: "Cloudflare Workers / Serverless",
      text: "Serverless scanner that takes a domain and returns an A to F graded report on HTTPS, security headers, email DNS, subdomains that expose the origin and secrets leaked in client-side code, with an SSRF guard.",
    },
    boxopt: {
      name: "BoxOptimizer API",
      stack: ".NET 8 / JWT / Docker",
      text: "High-performance API for three-dimensional logistics calculation (efficient box cubing) using the First Fit Decreasing (FFD) algorithm, packaged as a Docker image and ready for horizontal scaling.",
    },
  },
}

const PROFILES = {
  pt: {
    devops:
      "Engenheiro de software com foco em segurança e infraestrutura, CTO e cofundador da TessTrade. Na Senha Digital conduzi uma auditoria de segurança interna, corrigi vulnerabilidades críticas, implantei MFA, WAF e monitoramento no CloudWatch e atuei na resposta a um incidente em produção. No dia a dia trabalho com Docker, Kubernetes, Terraform e AWS, servidores Linux com hardening, Cloudflare Workers na edge e APIs em Python e Node.js.",
    fullstack:
      "Desenvolvedor Full Stack com foco em segurança, CTO e cofundador da TessTrade. Construo sistemas e cuido deles em produção, do backend ao deploy: na Senha Digital construí o nf-auto, sistema de emissão de NF-e e NFS-e (Fastify, Vue, PostgreSQL com RLS, Cognito, KMS, Terraform), e conduzi a auditoria de segurança que levou a MFA, WAF e monitoramento. Na TessTrade arquitetei a plataforma inteira em Rust, Python e React, com integração ao MetaTrader 5.",
  },
  en: {
    devops:
      "Software engineer focused on security and infrastructure, CTO and co-founder of TessTrade. At Senha Digital I led an internal security audit, fixed critical vulnerabilities, rolled out MFA, WAF and CloudWatch monitoring, and worked on the response to a production incident. Day to day I work with Docker, Kubernetes, Terraform and AWS, hardened Linux servers, Cloudflare Workers at the edge, and APIs in Python and Node.js.",
    fullstack:
      "Full Stack Developer focused on security, CTO and co-founder of TessTrade. I build systems and run them in production, from backend to deploy: at Senha Digital I built nf-auto, an electronic invoicing system (Fastify, Vue, PostgreSQL with RLS, Cognito, KMS, Terraform), and led the security audit that brought MFA, WAF and monitoring. At TessTrade I architected the whole platform in Rust, Python and React, with MetaTrader 5 integration.",
  },
}

const MODES = {
  devops: {
    role: { pt: "DevSecOps & Platform Engineer", en: "DevSecOps & Platform Engineer" },
    skills: ["infra", "edge", "dev", "data"],
    projects: ["aegis", "sentinel", "cortex", "boxopt"],
    file: { pt: "samuel-monteiro-cv-devops-pt.pdf", en: "samuel-monteiro-cv-devops-en.pdf" },
  },
  fullstack: {
    role: { pt: "Desenvolvedor Full Stack & DevSecOps", en: "Full Stack & DevSecOps Developer" },
    skills: ["fsBack", "fsFront", "fsData", "fsArch", "fsCloud", "fsQuality", "fsAgile"],
    projects: ["tesstrade", "sixid", "sentinel", "aegis", "realscan"],
    file: { pt: "Samuel-Monteiro-PTBR.pdf", en: "Samuel-Monteiro-EN.pdf" },
  },
}

/* --------------------------------- geração --------------------------------- */

// sem o Chromium do Playwright baixado, usa o Chrome instalado na máquina
const browser = await chromium.launch().catch(() => chromium.launch({ channel: "chrome" }))
for (const lang of ["pt", "en"]) {
  for (const [modeKey, mode] of Object.entries(MODES)) {
    const data = {
      ...BASE[lang],
      role: mode.role[lang],
      profile: PROFILES[lang][modeKey],
      skills: mode.skills.map((k) => SKILLS[lang][k]),
      projects: mode.projects.map((k) => PROJECTS[lang][k]),
    }
    const file = mode.file[lang]
    const page = await browser.newPage()
    await page.setContent(render(data), { waitUntil: "load" })
    await page.pdf({
      path: `${OUT_DIR}${file}`,
      format: "A4",
      printBackground: true,
      margin: { top: "13mm", bottom: "15mm", left: "13mm", right: "13mm" },
    })
    await page.close()
    console.log("gerado:", file)
  }
}
await browser.close()
