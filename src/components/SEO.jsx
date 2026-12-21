import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const BASE_URL = "https://csjmu-icscis2027.vercel.app";
const SITE_NAME = "ICSCIS 2027 | CSJMU Kanpur";

// Keep this list aligned with the routes declared in App.jsx.
// All public routes are indexable. Placeholder pages are intentionally
// omitted from sitemap.xml until they contain useful, complete content.
const pageSEO = {
  "/": {
    title: "ICSCIS 2027 | 2nd International Conference on Sustainable Computing and Intelligent Systems | CSJMU Kanpur",
    description: "Official website of the 2nd International Conference on Sustainable Computing and Intelligent Systems (ICSCIS 2027), organised by UIET, Chhatrapati Shahu Ji Maharaj University, Kanpur, India.",
  },
  "/about": {
    title: "About the Conference | ICSCIS 2027 | CSJMU Kanpur",
    description: "Learn about ICSCIS 2027, its objectives, scope and focus on sustainable computing and intelligent systems, organised by UIET, CSJMU Kanpur.",
  },
  "/call-for-papers": {
    title: "Call for Papers | ICSCIS 2027 | CSJMU Kanpur",
    description: "Explore the call for papers for ICSCIS 2027. Discover research areas and submission opportunities in sustainable computing and intelligent systems.",
  },
  "/important-dates": {
    title: "Important Dates | ICSCIS 2027 | CSJMU Kanpur",
    description: "Check important dates and conference schedules for ICSCIS 2027, the International Conference on Sustainable Computing and Intelligent Systems.",
  },
  "/author-info": {
    title: "Author Information | ICSCIS 2027 | CSJMU Kanpur",
    description: "Find author information and instructions for preparing and submitting research papers to ICSCIS 2027.",
  },
  "/registration": {
    title: "Registration Information Coming Soon | ICSCIS 2027 | CSJMU Kanpur",
    description: "Registration information for the 2nd International Conference on Sustainable Computing and Intelligent Systems (ICSCIS 2027) will be announced soon.",
  },
  "/publication": {
    title: "Publication Details | ICSCIS 2027 | CSJMU Kanpur",
    description: "Explore publication information and research publication opportunities associated with ICSCIS 2027.",
  },
  "/speakers": {
    title: "Keynote Speakers | ICSCIS 2027 | CSJMU Kanpur",
    description: "Discover keynote speakers and invited experts participating in ICSCIS 2027 at CSJMU Kanpur.",
  },
  "/keynote-sessions": {
    title: "Keynote Sessions Coming Soon | ICSCIS 2027 | CSJMU Kanpur",
    description: "Details of keynote sessions for the International Conference on Sustainable Computing and Intelligent Systems (ICSCIS 2027) will be announced soon.",
  },
  "/advisory-committee": {
    title: "Advisory Committee | ICSCIS 2027 | CSJMU Kanpur",
    description: "Meet the advisory committee members associated with the International Conference on Sustainable Computing and Intelligent Systems 2027.",
  },
  "/technical-committee": {
    title: "Technical Committee | ICSCIS 2027 | CSJMU Kanpur",
    description: "View the technical committee of ICSCIS 2027 and the experts supporting the conference.",
  },
  "/steering-committee": {
    title: "Steering Committee | ICSCIS 2027 | CSJMU Kanpur",
    description: "Meet the steering committee members of the 2nd International Conference on Sustainable Computing and Intelligent Systems.",
  },
  "/call-for-reviewers": {
    title: "Call for Reviewers | ICSCIS 2027 | CSJMU Kanpur",
    description: "Explore reviewer opportunities for ICSCIS 2027 and contribute to the peer review of research submissions.",
  },
  "/gallery": {
    title: "Conference Gallery Coming Soon | ICSCIS 2027 | CSJMU Kanpur",
    description: "Conference gallery updates for ICSCIS 2027 at Chhatrapati Shahu Ji Maharaj University, Kanpur, will be available soon.",
  },
  "/contact-us": {
    title: "Contact Us | ICSCIS 2027 | CSJMU Kanpur",
    description: "Contact the ICSCIS 2027 organizing committee at UIET, Chhatrapati Shahu Ji Maharaj University, Kanpur, India.",
  },
  "/submission-guidelines": {
    title: "Submission Guidelines | ICSCIS 2027 | CSJMU Kanpur",
    description: "Read the paper submission guidelines and manuscript preparation requirements for ICSCIS 2027.",
  },
  "/call-for-special-session": {
    title: "Call for Special Sessions | ICSCIS 2027 | CSJMU Kanpur",
    description: "Explore opportunities to propose special sessions for the International Conference on Sustainable Computing and Intelligent Systems 2027.",
  },
  "/call-for-sponsorship": {
    title: "Call for Sponsorship | ICSCIS 2027 | CSJMU Kanpur",
    description: "Explore sponsorship opportunities and partnership information for ICSCIS 2027 at CSJMU Kanpur.",
  },
  "/kanpur": {
    title: "Explore Kanpur | ICSCIS 2027 | CSJMU Kanpur",
    description: "Explore Kanpur, the host city of ICSCIS 2027, and find information about places around Chhatrapati Shahu Ji Maharaj University.",
  },
  "/peer-review-policy": {
    title: "Peer Review Policy | ICSCIS 2027 | CSJMU Kanpur",
    description: "Read the peer review policy and research evaluation process for submissions to ICSCIS 2027.",
  },
  "/download": {
    title: "Information Coming Soon | ICSCIS 2027 | CSJMU Kanpur",
    description: "Further information about ICSCIS 2027 will be published on the official conference website soon.",
  },
  // Retain metadata for this legacy route if it is still linked externally.
  "/willbe-soon": {
    title: "Information Coming Soon | ICSCIS 2027 | CSJMU Kanpur",
    description: "Further information about ICSCIS 2027 will be published on the official conference website soon.",
  },
  "/cmt-acknowledgement": {
    title: "CMT Acknowledgement | ICSCIS 2027 | CSJMU Kanpur",
    description: "Information about the Microsoft Conference Management Toolkit acknowledgement for ICSCIS 2027.",
  },
};


function setMetaTag(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

function setCanonical(url) {
  let canonical = document.head.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.rel = "canonical";
    document.head.appendChild(canonical);
  }
  canonical.href = url;
}

function SEO() {
  const location = useLocation();

  useEffect(() => {
    if (location.pathname === "/") {
      return;
    }

    // Keep your existing SEO logic below
    const path = location.pathname.replace(/\/+$/, "") || "/";
    const page = pageSEO[path] || {
      title: `ICSCIS 2027 | CSJMU Kanpur`,
      description: "Official website of the International Conference on Sustainable Computing and Intelligent Systems (ICSCIS 2027), organised by UIET, CSJMU Kanpur, India.",
    };
    const canonicalURL = `${BASE_URL}${path === "/" ? "/" : path}`;

    document.title = page.title;
    setMetaTag("name", "description", page.description);

    setMetaTag("name", "content", " c2gdGhua-iXxZj5WJCoUOY8gVCy8mZGlGohvS6AYCbQ")

    // No public route is intentionally blocked from indexing here.
    setMetaTag("name", "robots", "index, follow");
    setMetaTag("name", "googlebot", "index, follow");

    setCanonical(canonicalURL);
    setMetaTag("name", "keywords", "ICSCIS 2027, CSJMU Conference 2027, CSJM University Upcoming Conferences, ICSCIS, UIET Conference, CSE Conference, CSE Department UIET CSJM University Kanpur, CSJMU Conference, Emerging Computing, Communication Technologies, Sustainable Future, Artificial Intelligence, AI, Internet of Things, IoT, Cybersecurity, Research Conference, Academic Conference, CSJMU Upcoming Conferences, Sustainability Conference 2027, Intelligent Systems, Green Computing, Machine Learning, Data Science, Cloud Computing, Blockchain Technology, Sustainable Computing")

    setMetaTag("property", "og:type", "website");
    setMetaTag("property", "og:title", page.title);
    setMetaTag("property", "og:description", page.description);
    setMetaTag("property", "og:url", canonicalURL);
    setMetaTag("property", "og:site_name", SITE_NAME);
    setMetaTag("name", "twitter:card", "summary_large_image");
    setMetaTag("name", "twitter:title", page.title);
    setMetaTag("name", "twitter:description", page.description);
    setMetaTag("property", "og:image", "https://csjmu-icscis2027.vercel.app/og__ICSCIS.jpg")

  }, [location.pathname]);

  return null;
}

export default SEO;
