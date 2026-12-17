export type Service = {
  slug: string;
  name: string;
  summary: string;
  title: string;
  description: string;
  heading: string;
  intro: string;
  includes: { title: string; body: string }[];
  example: { heading: string; body: string };
  tools: string;
};

export const services: Service[] = [
  {
    slug: "applications",
    name: "Web applications",
    summary:
      "Customer portals, back-office tools and complete products with accounts, billing and reporting.",
    title: "Custom Web Application Development | CodeVoss",
    description:
      "CodeVoss designs and builds custom web applications: back-office tools, customer portals and complete SaaS products.",
    heading: "Web applications built around how you work",
    intro:
      "When a spreadsheet has grown too many tabs, or an off-the-shelf tool fits only half the job, we build the application that fits all of it.",
    includes: [
      {
        title: "Back-office tools",
        body: "Scheduling, inventory, approvals and reporting in one place, with each person seeing only what their role allows.",
      },
      {
        title: "Customer portals",
        body: "A place for your customers to check a balance, update their details or download a receipt without calling you.",
      },
      {
        title: "Complete products",
        body: "Multi-customer software with sign-up, teams, permissions and billing, and each customer's data kept apart.",
      },
      {
        title: "Document reading",
        body: "AI that pulls dates, amounts and line items out of invoices and forms, for a person to check before saving.",
      },
    ],
    example: {
      heading: "We build our own this way",
      body: "Our storage platform, now in private development, handles rentals, billing and a tenant portal for self-storage operators. Atticfile keeps home records for homeowners and small landlords.",
    },
    tools: "Laravel in PHP or Rust, React, TypeScript, PostgreSQL and MySQL",
  },
  {
    slug: "websites",
    name: "Websites and online stores",
    summary:
      "Marketing sites and shops on WordPress, Shopify or Next.js that your team can update.",
    title: "Websites and Online Stores | CodeVoss",
    description:
      "CodeVoss builds marketing websites and online stores with WordPress, WooCommerce, Shopify and Next.js.",
    heading: "Websites and stores your team can run",
    intro:
      "We pick the platform by who will look after the site once it's live, then design and build it to load quickly and be easy to find.",
    includes: [
      {
        title: "Shopify",
        body: "The simplest way to run a store. Shopify handles checkout, payments and hosting, and we handle the design, setup and integrations.",
      },
      {
        title: "WordPress and WooCommerce",
        body: "A good fit when you publish often or need a store with unusual rules. We build themes your editors can work with.",
      },
      {
        title: "Next.js",
        body: "For sites that change less often and need to be fast. Pages are built ahead of time and cost very little to host.",
      },
      {
        title: "Search basics",
        body: "Clear titles, structured data, a sitemap and analytics are part of the build.",
      },
    ],
    example: {
      heading: "Built to be found",
      body: "Atticfile's public pages include a home maintenance guide that anyone can read without an account. It answers the questions homeowners already search for.",
    },
    tools: "WordPress, WooCommerce, Shopify, Next.js and React",
  },
  {
    slug: "apis",
    name: "APIs and integrations",
    summary:
      "Connections between the systems you already use, and documented APIs for the ones you build.",
    title: "API Development and Integrations | CodeVoss",
    description:
      "CodeVoss builds documented, secure APIs and connects the systems your business already uses.",
    heading: "APIs that connect the systems you rely on",
    intro:
      "If someone on your team copies data from one system to another, that work can usually be automated. We build the connection, or the API other systems connect to.",
    includes: [
      {
        title: "System integrations",
        body: "Orders, customers, payments and stock kept in step between your store, CRM, accounting and internal tools.",
      },
      {
        title: "APIs for your product",
        body: "Versioned and documented, so partners and customers can build against it without calling you.",
      },
      {
        title: "Access control",
        body: "Keys limited to what each integration needs, with rate limits and a log of what was changed and by whom.",
      },
      {
        title: "Background work",
        body: "Imports, syncs and emails that run on their own, retry when another service is down and report what failed.",
      },
    ],
    example: {
      heading: "One set of rules, two ways in",
      body: "In our storage platform, the staff screens and the public API run the same code. A rental made through either one follows the same rules and lands in the same audit log.",
    },
    tools: "Laravel, REST, OpenAPI, webhooks and queues",
  },
  {
    slug: "infrastructure",
    name: "Cloud infrastructure",
    summary:
      "AWS setups defined in code, with automated deploys, monitoring and bills you can explain.",
    title: "AWS and Terraform Infrastructure | CodeVoss",
    description:
      "CodeVoss sets up and manages AWS infrastructure with Terraform, automated deploys and monitoring.",
    heading: "Cloud infrastructure you can rebuild from code",
    intro:
      "We set up hosting so that deploying is routine, problems show up before customers report them, and nobody has to remember how the server was configured.",
    includes: [
      {
        title: "Infrastructure as code",
        body: "Your AWS setup written in Terraform and kept in version control, so every change can be reviewed and repeated.",
      },
      {
        title: "Automated deploys",
        body: "Changes are checked, built and released from your repository, with no manual steps on a server.",
      },
      {
        title: "Monitoring",
        body: "Errors and slow pages reported as they happen, with enough detail to fix them.",
      },
      {
        title: "Cost and traffic",
        body: "Caching, rate limits and right-sized servers, so bots and traffic spikes don't set your bill.",
      },
    ],
    example: {
      heading: "This site runs that way",
      body: "These pages are static files on Amazon S3 behind CloudFront. The setup is defined in Terraform, and each change to the main branch is checked, built and deployed automatically.",
    },
    tools: "AWS, Terraform, Docker, GitHub Actions and Sentry",
  },
];

export const getService = (slug: string) => {
  const service = services.find((s) => s.slug === slug);
  if (!service) throw new Error(`Unknown service: ${slug}`);
  return service;
};
