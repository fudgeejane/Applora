import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE_URL = "https://applora-seven.vercel.app";
const logoUrl = "/applora-logo.png";

const pages = {
  "/": {
    title: "Applora | Job Application Tracker & Career Organizer",
    description:
      "Organize your job search with Applora. Track job applications, manage resumes, plan interviews, and get AI-powered resume and career assistance in one workspace.",
  },
  "/contact": {
    title: "Contact Applora | Job Search Platform Support",
    breadcrumb: "Contact",
    description:
      "Contact Applora for help with the job application tracker, resume tools, interview planning, or your account.",
  },
  "/terms": {
    title: "Terms of Service | Applora",
    breadcrumb: "Terms of Service",
    description:
      "Read the terms that apply when you access or use Applora's job search and career management platform.",
  },
  "/privacy": {
    title: "Privacy Policy | Applora",
    breadcrumb: "Privacy Policy",
    description:
      "Learn how Applora collects, uses, stores, and protects personal information when you use the platform.",
  },
  "/signin": {
    title: "Sign In | Applora",
    description: "Sign in to your Applora account.",
    noindex: true,
  },
  "/signup": {
    title: "Create an Account | Applora",
    description: "Create an Applora account to organize your job search.",
    noindex: true,
  },
  "/forgot-password": {
    title: "Reset Your Password | Applora",
    description: "Reset your Applora account password.",
    noindex: true,
  },
  "/reset-password": {
    title: "Reset Your Password | Applora",
    description: "Reset your Applora account password.",
    noindex: true,
  },
  "/verify-email": {
    title: "Verify Your Email | Applora",
    description: "Verify the email address for your Applora account.",
    noindex: true,
  },
  "/complete-profile": {
    title: "Complete Your Profile | Applora",
    description: "Complete your Applora account profile.",
    noindex: true,
  },
  "/dashboard": {
    title: "Dashboard | Applora",
    description: "Review your Applora job search dashboard.",
    noindex: true,
  },
  "/applications": {
    title: "Job Applications | Applora",
    description: "Manage your saved job applications in Applora.",
    noindex: true,
  },
  "/resume": {
    title: "Resume Manager | Applora",
    description: "Manage resumes stored in your Applora account.",
    noindex: true,
  },
  "/resume/analyzer": {
    title: "AI Resume Analyzer | Applora",
    description: "Review resume suggestions in your Applora account.",
    noindex: true,
  },
  "/interviews": {
    title: "Interview Calendar | Applora",
    description: "Manage your interview schedule in Applora.",
    noindex: true,
  },
  "/lumi-assists": {
    title: "AI Career Assistant | Applora",
    description: "Use Applora's career assistant in your account.",
    noindex: true,
  },
  "/ai-assistant": {
    title: "AI Career Assistant | Applora",
    description: "Use Applora's career assistant in your account.",
    noindex: true,
  },
  "/settings": {
    title: "Account Settings | Applora",
    description: "Manage your Applora account settings.",
    noindex: true,
  },
  "/help-center": {
    title: "Help Center | Applora",
    description: "Find help and support resources in Applora.",
    noindex: true,
  },
};

function setMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

function getStructuredData(path, page) {
  if (!page || page.noindex) return null;

  const url = `${SITE_URL}${path}`;
  const graph = [
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: page.title,
      description: page.description,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      inLanguage: "en",
    },
  ];

  if (path === "/") {
    graph.push(
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Applora",
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}${logoUrl}`,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: "Applora",
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en",
      },
    );
    return { "@context": "https://schema.org", "@graph": graph };
  }

  graph.push({
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${SITE_URL}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: page.breadcrumb,
        item: url,
      },
    ],
  });

  return { "@context": "https://schema.org", "@graph": graph };
}

function SeoHead() {
  const { pathname } = useLocation();

  useEffect(() => {
    const page =
      pages[pathname] ||
      (pathname.startsWith("/applications/")
        ? {
            title: "Application Details | Applora",
            description: "Review a job application in your Applora account.",
            noindex: true,
          }
        : null);
    const title = page?.title || "Page Not Found | Applora";
    const description =
      page?.description || "The requested page could not be found.";
    const canonical = `${SITE_URL}${pathname}`;
    const noindex = !page || page.noindex;

    document.title = title;
    setMeta("name", "description", description);
    setMeta("name", "robots", noindex ? "noindex, follow" : "index, follow");
    setMeta("property", "og:type", "website");
    setMeta("property", "og:site_name", "Applora");
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", canonical);
    setMeta("property", "og:image", `${SITE_URL}${logoUrl}`);
    setMeta("name", "twitter:card", "summary");
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", `${SITE_URL}${logoUrl}`);

    let canonicalLink = document.head.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.rel = "canonical";
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonical;

    const structuredData = getStructuredData(pathname, page);
    let schemaScript = document.getElementById("applora-structured-data");
    if (structuredData) {
      if (!schemaScript) {
        schemaScript = document.createElement("script");
        schemaScript.id = "applora-structured-data";
        schemaScript.type = "application/ld+json";
        document.head.appendChild(schemaScript);
      }
      schemaScript.textContent = JSON.stringify(structuredData);
    } else {
      schemaScript?.remove();
    }
  }, [pathname]);

  return null;
}

export default SeoHead;
