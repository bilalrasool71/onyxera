/* Copy from the client's document, one entry per page. */
export type DocButton = { label: string; href: string };
export type DocSection = {
  id: string;
  title: string;
  intro: string[];
  cards: { title: string; body: string; href?: string; cta?: string }[];
  steps: { duration: string; title: string; body: string }[];
  after: string[];
  buttons: DocButton[];
};
export type DocPageData = {
  key: string;
  path: string;
  crumbs: { label: string; path: string }[];
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string[];
  buttons: DocButton[];
  shortcuts: DocButton[];
  sections: DocSection[];
  faqs: { q: string; a: string }[];
  cta: { title: string; text: string; buttons: DocButton[] };
};

export const docPages: DocPageData[] = [
  {
    "key": "services",
    "path": "/services",
    "crumbs": [
      {
        "label": "Services",
        "path": "/services"
      }
    ],
    "metaTitle": "Digital Services & Technology Solutions | Onyxera Tech",
    "metaDescription": "Explore Onyxera Tech’s software development, ERP and CRM, AI automation, SEO, digital marketing and cybersecurity services. Find the right solution.",
    "eyebrow": "OUR SERVICES",
    "h1": "Complete Digital Services Designed to Help Your Business Grow",
    "intro": [
      "Technology should help your business solve problems, not create new ones. Onyxera Tech brings software development, ERP and CRM, AI automation, SEO, digital marketing and cybersecurity together to help organisations build better digital experiences, connect business operations and grow with confidence.",
      "Whether you need one specialist service or a complete solution that connects multiple disciplines, we start with your goals and existing systems. Explore our capabilities to find the right starting point for your business."
    ],
    "buttons": [
      {
        "label": "Discuss Your Requirements",
        "href": "/contact"
      },
      {
        "label": "Explore Our Services",
        "href": "#software-and-application-development"
      }
    ],
    "shortcuts": [
      {
        "label": "Software & Application Development",
        "href": "/services/software-application-development"
      },
      {
        "label": "ERP, CRM & Business Systems",
        "href": "/services/erp-crm-business-systems"
      },
      {
        "label": "AI, Automation & Integration",
        "href": "/services/ai-automation-integration"
      },
      {
        "label": "SEO & Search Visibility",
        "href": "/services/seo-search-visibility"
      },
      {
        "label": "Digital Marketing & Growth",
        "href": "/services/digital-marketing-growth"
      },
      {
        "label": "Cybersecurity & Data Protection",
        "href": "/services/cybersecurity-data-protection"
      }
    ],
    "sections": [
      {
        "id": "software-and-application-development",
        "title": "Software & Application Development",
        "intro": [
          "Build digital products that support the way your business operates. Our software development services combine practical engineering, user experience and a clear understanding of your requirements to deliver maintainable websites, applications and connected software. Whether you are modernising existing technology or starting a new project, we help you choose an approach that fits your goals."
        ],
        "cards": [
          {
            "title": "Web Development",
            "body": "Work with a web development agency that understands both customer experience and business functionality. We build responsive websites, portals and web applications with clear navigation, appropriate content management and reliable performance.",
            "href": "/services/software-application-development/web-development"
          },
          {
            "title": "Mobile App Development",
            "body": "Our mobile app development services turn business requirements into usable mobile experiences, with attention to device needs, application functionality, integration with existing systems and maintainability as requirements evolve.",
            "href": "/services/software-application-development/mobile-app-development"
          },
          {
            "title": "Custom Software Development",
            "body": "When off-the-shelf tools do not fit your operations, custom software development can address specific requirements. We design business applications, dashboards and internal tools around your users, workflows and existing technology.",
            "href": "/services/software-application-development/custom-software-development"
          },
          {
            "title": "Ecommerce Development",
            "body": "Create an online store that supports the entire shopping journey. Our ecommerce website development approach considers product discovery, catalogue management, checkout usability, payment options and connections with relevant operational systems.",
            "href": "/services/software-application-development/ecommerce-development"
          },
          {
            "title": "API & Software Integration",
            "body": "Our API integration services help applications exchange information reliably. We design and connect software interfaces around defined data requirements, authentication, error handling and the technical capabilities of the systems involved.",
            "href": "/services/software-application-development/api-software-integration"
          }
        ],
        "steps": [],
        "after": [],
        "buttons": [
          {
            "label": "Explore Software Development Services",
            "href": "/services/software-application-development"
          }
        ]
      },
      {
        "id": "erp-crm-and-business-systems",
        "title": "ERP, CRM & Business Systems",
        "intro": [
          "Disconnected software makes it difficult to understand what is happening across a business. Our business software solutions help bring customer information, operational processes, finance and reporting into a more connected environment. We assess your existing tools and requirements before recommending an implementation, configuration or integration that supports day-to-day work."
        ],
        "cards": [
          {
            "title": "ERP Implementation",
            "body": "Plan ERP implementation around your business processes, not just software features. We help evaluate requirements, select suitable modules, configure workflows, migrate relevant data and connect the systems needed for rollout.",
            "href": "/services/erp-crm-business-systems/erp-implementation"
          },
          {
            "title": "Odoo ERP",
            "body": "Our Odoo implementation services help connect sales, inventory, accounting, projects and other operations through appropriate modules. We configure and customise Odoo around requirements, with integrations where existing tools need to remain.",
            "href": "/services/erp-crm-business-systems/odoo-erp"
          },
          {
            "title": "Frappe ERPNext",
            "body": "Implement and extend Frappe ERPNext around your operational needs. We help configure open-source business applications, adapt workflows and connect relevant data across finance, inventory, sales, HR and other functions.",
            "href": "/services/erp-crm-business-systems/frappe-erpnext"
          },
          {
            "title": "CRM Solutions",
            "body": "Improve how your team manages customer relationships with CRM implementation and integration. Organise customer records, lead capture, sales pipelines and reporting so enquiries can be handled more consistently across the customer journey.",
            "href": "/services/erp-crm-business-systems/crm-solutions"
          },
          {
            "title": "GoHighLevel",
            "body": "Configure GoHighLevel CRM, funnels, pipelines and follow-up workflows to support your customer acquisition process. Connect lead sources and suitable existing tools so your team can manage opportunities within a clearer system.",
            "href": "/services/erp-crm-business-systems/gohighlevel"
          },
          {
            "title": "Business Management Systems",
            "body": "Choose business management software that supports the way teams work across departments. We help connect approvals, tasks, project information and reporting, reducing reliance on fragmented records and disconnected administrative tools.",
            "href": "/services/erp-crm-business-systems/business-management-systems"
          }
        ],
        "steps": [],
        "after": [],
        "buttons": [
          {
            "label": "Explore ERP & CRM Solutions",
            "href": "/services/erp-crm-business-systems"
          }
        ]
      },
      {
        "id": "ai-automation-and-integration",
        "title": "AI, Automation & Integration",
        "intro": [
          "Give your team more time for work that needs their judgement. Our automation services begin with understanding existing processes, their frequency, exceptions and business value. We combine AI, rules-based automation and system connectivity where appropriate, with attention to data quality, reliability and human oversight rather than introducing unnecessary complexity."
        ],
        "cards": [
          {
            "title": "AI Automation",
            "body": "Our AI automation services help businesses assess and implement AI-assisted tasks such as document interpretation, information extraction and customer support workflows, with suitable checks and human review where needed.",
            "href": "/services/ai-automation-integration/ai-automation"
          },
          {
            "title": "Business Process Automation",
            "body": "Improve end-to-end operations through business process automation. We review handoffs, approvals, data entry and recurring tasks to identify opportunities for more consistent execution and reduced administrative effort.",
            "href": "/services/ai-automation-integration/business-process-automation"
          },
          {
            "title": "RPA",
            "body": "Robotic process automation (RPA) can handle repetitive, rules-based tasks across suitable applications. We assess process stability and exception handling before designing automation that reduces repeated manual interactions with software.",
            "href": "/services/ai-automation-integration/rpa"
          },
          {
            "title": "Workflow Automation",
            "body": "Connect triggers, notifications, approvals and task routing through workflow automation. Where appropriate, AI workflow automation can assist with interpreting inputs, while defined rules and review steps support reliable execution.",
            "href": "/services/ai-automation-integration/workflow-automation"
          },
          {
            "title": "System Integration",
            "body": "Our system integration and data integration services connect existing business applications, ERP, CRM and operational workflows. The focus is on consistent information exchange and practical coordination between systems.",
            "href": "/services/ai-automation-integration/system-integration"
          },
          {
            "title": "Customer Engagement Automation",
            "body": "Streamline lead routing, follow-ups and customer service automation around your existing customer journey. We help define when a workflow should respond automatically and when enquiries should reach the appropriate team member.",
            "href": "/services/ai-automation-integration/customer-engagement-automation"
          }
        ],
        "steps": [],
        "after": [],
        "buttons": [
          {
            "label": "Explore AI & Automation Services",
            "href": "/services/ai-automation-integration"
          }
        ]
      },
      {
        "id": "seo-and-search-visibility",
        "title": "SEO & Search Visibility",
        "intro": [
          "Make your business easier to discover when customers search for relevant products, services and answers. Our SEO services connect technical website foundations, useful content and search intent with a long-term approach to organic visibility. We consider traditional search and emerging AI discovery experiences without promising rankings or guaranteed inclusion."
        ],
        "cards": [
          {
            "title": "Technical SEO",
            "body": "Our technical SEO services identify issues that can affect crawling, indexing and website performance. We review site architecture, canonical signals, redirects, sitemaps and other technical requirements to support search accessibility.",
            "href": "/services/seo-search-visibility/technical-seo"
          },
          {
            "title": "On-Page SEO",
            "body": "Make each page more useful and relevant through on-page SEO services. We align headings, metadata, copy and contextual internal links with the questions and search intent of your intended audience.",
            "href": "/services/seo-search-visibility/on-page-seo"
          },
          {
            "title": "Off-Page SEO",
            "body": "Develop authority beyond your website through relevant outreach, reputation-building and link building services. We prioritise genuine relationships and relevant references rather than relying on manipulative or indiscriminate link acquisition.",
            "href": "/services/seo-search-visibility/off-page-seo"
          },
          {
            "title": "Local SEO",
            "body": "Our local SEO services help businesses improve geographically relevant visibility through accurate business information, appropriate Google Business Profile optimisation, locally relevant pages and approaches that support genuine customer reviews.",
            "href": "/services/seo-search-visibility/local-seo"
          },
          {
            "title": "Ecommerce SEO",
            "body": "Our ecommerce SEO services focus on product and category discoverability, catalogue architecture, useful product information and technical issues such as duplicate content, helping customers find the right shopping pages.",
            "href": "/services/seo-search-visibility/ecommerce-seo"
          },
          {
            "title": "AI SEO & AEO/GEO",
            "body": "AI SEO services incorporate answer engine optimisation (AEO) and generative engine optimisation (GEO). We improve information clarity, entity consistency and evidence-led content to support discoverability across AI-powered search experiences.",
            "href": "/services/seo-search-visibility/ai-seo-aeo-geo"
          },
          {
            "title": "International SEO",
            "body": "Plan international SEO around the markets and audiences your business serves. We consider regional or multilingual content, localisation, appropriate URL structures and hreflang signals where applicable.",
            "href": "/services/seo-search-visibility/international-seo"
          }
        ],
        "steps": [],
        "after": [],
        "buttons": [
          {
            "label": "Explore SEO & Search Visibility Services",
            "href": "/services/seo-search-visibility"
          }
        ]
      },
      {
        "id": "digital-marketing-and-growth",
        "title": "Digital Marketing & Growth",
        "intro": [
          "Connect your marketing investment with the outcomes that matter to your business. Our digital marketing services bring audience understanding, campaigns, content, customer journeys and performance measurement together. Rather than focusing on clicks alone, we examine how people discover your business, interact with your website and move towards a meaningful enquiry or purchase."
        ],
        "cards": [
          {
            "title": "Paid Advertising",
            "body": "Reach relevant audiences through Google Ads management, Meta advertising and paid campaign strategies. We connect targeting, creative, landing pages, budget decisions and tracking to the objectives of your campaigns.",
            "href": "/services/digital-marketing-growth/paid-advertising"
          },
          {
            "title": "Social Media Marketing",
            "body": "Our social media marketing services help businesses communicate with relevant audiences through planned organic content, platform management and consistent brand messaging informed by audience interests and performance data.",
            "href": "/services/digital-marketing-growth/social-media-marketing"
          },
          {
            "title": "Content Marketing",
            "body": "Use content marketing services to answer customer questions, explain your expertise and support the buying journey. We connect editorial planning, content creation and distribution with your wider marketing and search strategy.",
            "href": "/services/digital-marketing-growth/content-marketing"
          },
          {
            "title": "Email & SMS Marketing",
            "body": "Build permission-based customer communication through email and SMS marketing services. Develop relevant campaigns, audience segments and lifecycle messages with attention to consent, unsubscribe requirements and appropriate performance measurement.",
            "href": "/services/digital-marketing-growth/email-sms-marketing"
          },
          {
            "title": "Conversion Rate Optimization",
            "body": "Identify what prevents website visitors from taking the next step. Our conversion rate optimisation approach examines landing pages, messaging, navigation, forms and customer journeys to prioritise practical improvements.",
            "href": "/services/digital-marketing-growth/conversion-rate-optimization"
          },
          {
            "title": "Performance Marketing",
            "body": "Our performance marketing services connect cross-channel measurement with business objectives. We assess campaign outcomes, attribution limitations and conversion data to guide optimisation priorities and more informed marketing investment decisions.",
            "href": "/services/digital-marketing-growth/performance-marketing"
          }
        ],
        "steps": [],
        "after": [],
        "buttons": [
          {
            "label": "Explore Digital Marketing Services",
            "href": "/services/digital-marketing-growth"
          }
        ]
      },
      {
        "id": "cybersecurity-and-data-protection",
        "title": "Cybersecurity & Data Protection",
        "intro": [
          "Understand the risks within your digital environment and prioritise the work that helps reduce them. Our cybersecurity services consider applications, infrastructure, business information and access controls within an agreed scope. We help organisations identify weaknesses, strengthen appropriate safeguards and prepare for security incidents through practical, clearly explained recommendations."
        ],
        "cards": [
          {
            "title": "Security Assessment",
            "body": "A security risk assessment helps identify weaknesses in your systems, configurations and controls. We evaluate relevant exposure and explain the findings so your team can prioritise remediation based on risk.",
            "href": "/services/cybersecurity-data-protection/security-assessment"
          },
          {
            "title": "Penetration Testing",
            "body": "Our penetration testing services assess authorised applications, networks or systems within an agreed scope. Documented findings, risk prioritisation and agreed retesting help your team understand and address identified vulnerabilities.",
            "href": "/services/cybersecurity-data-protection/penetration-testing"
          },
          {
            "title": "Application Security",
            "body": "Our application security services consider secure development, code review and appropriate security testing. We help identify application weaknesses and recommend practical improvements to support safer software delivery and operation.",
            "href": "/services/cybersecurity-data-protection/application-security"
          },
          {
            "title": "Cloud Security",
            "body": "Our cloud security services review relevant configurations, permissions and exposed resources. We help identify unnecessary exposure and prioritise appropriate controls for the cloud environment and its operational requirements.",
            "href": "/services/cybersecurity-data-protection/cloud-security"
          },
          {
            "title": "Identity & Access Management",
            "body": "Review how users and services access business applications and information. We help assess authentication, roles, permissions and access governance, with attention to least privilege and the needs of legitimate users.",
            "href": "/services/cybersecurity-data-protection/identity-access-management"
          },
          {
            "title": "Governance & Compliance",
            "body": "Our IT compliance services support policy development, control reviews and readiness for relevant requirements. We help identify gaps and organise improvement priorities without implying that an assessment guarantees certification or compliance.",
            "href": "/services/cybersecurity-data-protection/governance-compliance"
          },
          {
            "title": "Monitoring & Incident Response",
            "body": "Our cybersecurity incident response services support agreed monitoring requirements, incident readiness, triage and response planning. We help define responsibilities and appropriate next steps for detecting, assessing and responding to security events.",
            "href": "/services/cybersecurity-data-protection/monitoring-incident-response"
          }
        ],
        "steps": [],
        "after": [],
        "buttons": [
          {
            "label": "Explore Cybersecurity Services",
            "href": "/services/cybersecurity-data-protection"
          }
        ]
      },
      {
        "id": "digital-solutions-that-work-as-one-system",
        "title": "Digital Solutions That Work As One System",
        "intro": [
          "A website, marketing campaign, CRM and business application can each work well on their own but still leave gaps between teams. We consider how the services your business needs fit together, so improvements in one area support the rest."
        ],
        "cards": [
          {
            "title": "Build It Right, Then Make It Visible",
            "body": "Connect development and search requirements from the beginning. A website rebuild can address usability, technical structure, content and migration planning together, instead of leaving search visibility as a separate problem after launch."
          },
          {
            "title": "Turn Traffic Into Business Opportunities",
            "body": "Connect campaigns with relevant landing pages, conversion optimisation and CRM workflows. This helps your team understand which enquiries arrive, how they are handled and where opportunities are being lost."
          },
          {
            "title": "Build Workflows Around the Way You Operate",
            "body": "Connect your ERP, CRM and applications around the information people actually need. Automate suitable handoffs, reduce repeated data entry and provide clear exception handling so the workflow supports the people using it."
          },
          {
            "title": "Build Security Into Every Relevant Solution",
            "body": "Consider application security, infrastructure and access permissions during planning and implementation. Appropriate assessments and testing can help identify risks earlier and inform decisions about protective controls."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "not-sure-which-service-you-need",
        "title": "Not Sure Which Service You Need?",
        "intro": [
          "Start with the business challenge, rather than choosing a technology before you understand the problem. The following guide helps identify which area of expertise may be most relevant."
        ],
        "cards": [
          {
            "title": "Our website or software is holding us back.",
            "body": "",
            "href": "/services/software-application-development",
            "cta": "Software & Application Development"
          },
          {
            "title": "Our business data is scattered across different systems.",
            "body": "",
            "href": "/services/erp-crm-business-systems",
            "cta": "ERP, CRM & Business Systems"
          },
          {
            "title": "Our team spends too much time on repetitive work.",
            "body": "",
            "href": "/services/ai-automation-integration",
            "cta": "AI, Automation & Integration"
          },
          {
            "title": "Customers are struggling to find us online.",
            "body": "",
            "href": "/services/seo-search-visibility",
            "cta": "SEO & Search Visibility"
          },
          {
            "title": "Our campaigns attract attention but not enough customers.",
            "body": "",
            "href": "/services/digital-marketing-growth",
            "cta": "Digital Marketing & Growth"
          },
          {
            "title": "We need to understand and reduce our digital risks.",
            "body": "",
            "href": "/services/cybersecurity-data-protection",
            "cta": "Cybersecurity & Data Protection"
          }
        ],
        "steps": [],
        "after": [
          "Your challenge may involve more than one service. Tell us what is happening and we can discuss a suitable combination, or recommend a simpler starting point."
        ],
        "buttons": [
          {
            "label": "Talk Through Your Requirements",
            "href": "/contact"
          }
        ]
      },
      {
        "id": "from-discovery-to-delivery",
        "title": "From Discovery to Delivery",
        "intro": [
          "Every engagement needs clear expectations. Our delivery approach helps translate business requirements into agreed work, whether you need a standalone service or a connected project."
        ],
        "cards": [],
        "steps": [
          {
            "duration": "Step 01",
            "title": "Understand",
            "body": "Review your business goals, existing technology, challenges, users and constraints. Establish what needs to change and the outcomes that will guide the project."
          },
          {
            "duration": "Step 02",
            "title": "Plan",
            "body": "Discuss the approach, define scope, deliverables, dependencies and estimated timelines. Agree the responsibilities and decisions needed before implementation."
          },
          {
            "duration": "Step 03",
            "title": "Build & Execute",
            "body": "The relevant specialists carry out the agreed work, with appropriate reviews, testing and communication. We consider how changes affect the systems and teams involved."
          },
          {
            "duration": "Step 04",
            "title": "Launch & Grow",
            "body": "Prepare the work for launch, review deliverables and arrange the agreed documentation, handover and support. Where ongoing work is in scope, assess results and identify the next priorities."
          }
        ],
        "after": [],
        "buttons": []
      },
      {
        "id": "real-projects-across-our-services",
        "title": "Real Projects Across Our Services",
        "intro": [
          "Explore how our approach translates into practical work across different industries and technology requirements. Each engagement starts with a particular business problem, and the solution is shaped around that context."
        ],
        "cards": [
          {
            "title": "SnowAds — Software & Application Development",
            "body": "An advertising publishing platform combined responsive publisher dashboards, website submissions, earnings and payment management with administrative controls and account verification. The platform connected several operational functions within one application.",
            "href": "/our-portfolio/snowads"
          },
          {
            "title": "ERP Integration Automation — Business Systems",
            "body": "An existing ERP was extended through modular integrations for shipping, Microsoft 365 and document-processing workflows, allowing the business to retain its core system while connecting additional operational capabilities.",
            "href": "/our-portfolio/erp-integration-automation"
          },
          {
            "title": "Tax Document Automation — AI & Automation",
            "body": "A tax and accounting workflow was redesigned to extract structured information from documents and transfer it into tax software. This project illustrates how automation can address a specific, repetitive business process.",
            "href": "/our-portfolio/tax-document-automation"
          },
          {
            "title": "Southern Clinic — SEO & Search Visibility",
            "body": "Technical recovery and content optimisation addressed indexing, canonical, redirection and sitemap issues. The project also improved page structure and internal linking to strengthen the healthcare website’s search foundation.",
            "href": "/our-portfolio/southern-clinic"
          },
          {
            "title": "IoT Hardware Social Growth — Digital Marketing",
            "body": "A specialist hardware brand needed content that resonated with an engineering audience. The engagement combined social media strategy, content production and account management around relevant technical topics.",
            "href": "/our-portfolio/iot-hardware-social-growth"
          },
          {
            "title": "Customer Portal Security Assessment — Cybersecurity",
            "body": "A professional services business preparing to expand its customer portal needed to understand existing security risks. The assessment reviewed areas including authentication, permissions and application exposure to inform remediation priorities.",
            "href": "/our-portfolio/customer-portal-security-assessment"
          }
        ],
        "steps": [],
        "after": [],
        "buttons": [
          {
            "label": "Explore Our Case Studies",
            "href": "/our-portfolio"
          }
        ]
      },
      {
        "id": "platforms-we-work-with",
        "title": "Platforms We Work With",
        "intro": [
          "The right platform depends on your processes, data, integration requirements and long-term objectives. We help businesses evaluate, implement and customise established platforms where they are appropriate for the work."
        ],
        "cards": [
          {
            "title": "GoHighLevel (GHL)",
            "body": "CRM, sales pipelines, funnels and customer follow-up workflows."
          },
          {
            "title": "Odoo ERP",
            "body": "Connected business applications for sales, finance, inventory and operations."
          },
          {
            "title": "Frappe ERPNext",
            "body": "Open-source business systems that can be configured and extended around operational requirements."
          },
          {
            "title": "Shopify",
            "body": "Ecommerce store design, development, migration and ongoing optimisation."
          }
        ],
        "steps": [],
        "after": [
          "Not sure which platform fits your business? We can discuss your requirements and evaluate whether a new platform or improvements to existing systems make more sense."
        ],
        "buttons": [
          {
            "label": "Discuss Your Platform Requirements",
            "href": "/contact"
          }
        ]
      },
      {
        "id": "more-questions",
        "title": "Have Another Question?",
        "intro": [
          "Have a question that is not covered here? Email [info@onyxeratech.com](mailto:info@onyxeratech.com) to discuss your requirements."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      }
    ],
    "faqs": [
      {
        "q": "Can you work with the systems we already have, or do we need to replace everything?",
        "a": "We begin by reviewing what already works and where gaps are affecting the business. Where practical, we retain existing systems and improve or integrate them. Replacement is recommended when there is a clear reason to consider it."
      },
      {
        "q": "How can a website rebuild protect existing search visibility?",
        "a": "We consider existing URLs, important content, search performance and technical requirements before migration. Redirect mapping, canonical signals, internal linking and post-launch checks help reduce avoidable disruption, although search performance cannot be guaranteed."
      },
      {
        "q": "How do we know whether automation will save our team time?",
        "a": "We assess the current process, its frequency, time requirements, errors and exceptions. These factors help identify where automation could deliver value, and provide a basis for measuring whether the implemented workflow is achieving the intended improvement."
      },
      {
        "q": "Can you connect our website, CRM, ERP and other business systems?",
        "a": "Yes, where the systems support suitable integration. We review the available interfaces, data requirements, permissions and business workflows to determine how information can move reliably between applications."
      },
      {
        "q": "How do you decide whether we need a website, web application, CRM or custom software?",
        "a": "We review the people using the solution, the work they need to complete and the information involved. We then recommend an approach based on functionality, maintainability and business requirements, rather than assuming custom development is always necessary."
      },
      {
        "q": "Can security be considered before launching a digital product?",
        "a": "Yes. We can discuss security requirements during planning, including access controls, data handling and appropriate testing. The specific checks and remediation activities depend on the application, infrastructure and agreed scope."
      },
      {
        "q": "Can we combine several services into one project?",
        "a": "Yes. For example, a website redevelopment may also involve search migration, lead tracking and CRM integration. We identify the relevant disciplines and dependencies so the work can be planned together around clear business objectives."
      },
      {
        "q": "How are scope, cost and ongoing support agreed?",
        "a": "We discuss requirements and constraints before defining deliverables, responsibilities, estimated timelines and pricing. Ongoing maintenance, optimisation or support is agreed separately or included in the project scope where appropriate."
      }
    ],
    "cta": {
      "title": "Let's Find the Right Solution",
      "text": "Tell us what you want to build, improve or connect. You do not need a final specification or a preferred platform. We can help you understand your options, identify the relevant expertise and discuss a practical way forward.",
      "buttons": [
        {
          "label": "Discuss Your Requirements",
          "href": "/contact"
        },
        {
          "label": "View Our Portfolio",
          "href": "/our-portfolio"
        }
      ]
    }
  },
  {
    "key": "software",
    "path": "/services/software-application-development",
    "crumbs": [
      {
        "label": "Services",
        "path": "/services"
      },
      {
        "label": "Software & Application Development",
        "path": "/services/software-application-development"
      }
    ],
    "metaTitle": "Software Development Company & Services | Onyxera Tech",
    "metaDescription": "Build reliable websites, mobile apps and custom software with Onyxera Tech. Explore software development services, ecommerce and API integration.",
    "eyebrow": "SOFTWARE & APPLICATION DEVELOPMENT",
    "h1": "A Software Development Company Built Around Your Business",
    "intro": [
      "Your business needs technology that works for the people who use it. Onyxera Tech is a software development company that brings planning, design, engineering and integration together to build digital products around real requirements. From customer-facing websites and mobile applications to internal software, we focus on usability, reliability and long-term maintainability.",
      "Our software development services cover new builds, targeted improvements and modernisation of existing systems. We start by understanding the problem, the users and the technology you already have, so you can invest in a solution that fits rather than rebuilding everything by default."
    ],
    "buttons": [
      {
        "label": "Discuss Your Development Project",
        "href": "/contact"
      },
      {
        "label": "View Our Portfolio",
        "href": "/our-portfolio"
      }
    ],
    "shortcuts": [],
    "sections": [
      {
        "id": "build-the-right-product-not-just-more-software",
        "title": "Build the Right Product, Not Just More Software",
        "intro": [
          "A new application is not always the answer. Understanding what is limiting your business helps establish whether you need a better website, a dedicated product, an integration or a targeted upgrade."
        ],
        "cards": [
          {
            "title": "Outdated technology and slow experiences",
            "body": "Legacy code, difficult content management and poor performance can make everyday changes expensive. Review what should be retained, improved or replaced before committing to a rebuild."
          },
          {
            "title": "Requirements standard tools cannot meet",
            "body": "When generic software forces teams to work around its limitations, a tailored solution may be appropriate. Define actual user tasks and business rules before selecting technology."
          },
          {
            "title": "Disconnected applications and duplicate data",
            "body": "Separate customer systems, portals and operational tools can create inconsistent records. Identify the interfaces, data flows and permissions needed to connect them reliably."
          },
          {
            "title": "Unclear priorities and development costs",
            "body": "A defined scope, architecture and phased release plan distinguish essential features from later improvements, reducing uncertainty before development begins."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "software-development-services-for-every-stage-of-growth",
        "title": "Software Development Services for Every Stage of Growth",
        "intro": [
          "Choose the capability that matches your project. Each service has a dedicated approach, and our specialists can combine them when your requirements call for more than one discipline."
        ],
        "cards": [
          {
            "title": "Web Development",
            "body": "Work with a web development agency that connects user experience with dependable engineering. We deliver responsive websites, business portals and web application development projects with suitable content management, clear navigation, performance checks and integration requirements. We can also improve existing sites without discarding working functionality.",
            "href": "/services/software-application-development/web-development"
          },
          {
            "title": "Mobile App Development",
            "body": "Our mobile app development services support customer-facing and internal applications for relevant mobile environments. We plan device requirements, interfaces, authentication and backend connections, prioritising usability and maintenance rather than simply adding features.",
            "href": "/services/software-application-development/mobile-app-development"
          },
          {
            "title": "Custom Software Development",
            "body": "Custom software development addresses workflows, data or functionality that standard products cannot meet. We design tailored business applications, SaaS platforms, dashboards and modernisation projects, considering architecture, user roles and future changes as part of the requirements.",
            "href": "/services/software-application-development/custom-software-development"
          },
          {
            "title": "Ecommerce Development",
            "body": "Our ecommerce website development services help build stores around the buying journey, from product discovery to checkout and order management. We consider catalogue structure, payments, store performance and platforms such as Shopify, with improvements informed by customer needs.",
            "href": "/services/software-application-development/ecommerce-development"
          },
          {
            "title": "API & Software Integration",
            "body": "Our API integration services connect applications through defined interfaces and dependable data exchange. We consider authentication, validation, error handling and integration testing so systems communicate clearly. This engineering work supports enterprise application integration without unnecessary duplication of software.",
            "href": "/services/software-application-development/api-software-integration"
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "what-a-well-planned-development-project-includes",
        "title": "What a Well-Planned Development Project Includes",
        "intro": [
          "Deliverables depend on scope, but these engineering considerations help create software that is useful beyond its initial launch."
        ],
        "cards": [
          {
            "title": "Architecture and technical planning",
            "body": "Document system structure, application boundaries, data requirements and integration dependencies. Select technology against the business case, maintainability and existing environment."
          },
          {
            "title": "Design and usable experiences",
            "body": "Define user journeys, interfaces and reusable components. Consider responsive behaviour, accessibility and clarity across devices and tasks relevant to the project."
          },
          {
            "title": "Development, testing and release readiness",
            "body": "Build agreed functionality, with appropriate code review, automated or manual tests, staging and deployment arrangements. Identify performance and security considerations before release."
          },
          {
            "title": "Documentation, ownership and handover",
            "body": "Provide agreed technical documentation, repository and account handover, and guidance for operating the product. Discuss monitoring, error tracking and support where required."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "from-product-discovery-to-a-working-release",
        "title": "From Product Discovery to a Working Release",
        "intro": [],
        "cards": [],
        "steps": [
          {
            "duration": "Step 01",
            "title": "Understand the users and business",
            "body": "Review existing software, operational needs, target users and problems the product should solve. Agree which requirements are essential."
          },
          {
            "duration": "Step 02",
            "title": "Define architecture and scope",
            "body": "Map features, design, integrations, deliverables and dependencies. Select a practical technology approach and agree an implementation plan."
          },
          {
            "duration": "Step 03",
            "title": "Build, review and test",
            "body": "Develop agreed features in manageable stages. Review progress with relevant stakeholders, test functionality and address issues before release."
          },
          {
            "duration": "Step 04",
            "title": "Launch and improve",
            "body": "Prepare the product for deployment, complete agreed checks and handover, and discuss maintenance or improvement."
          }
        ],
        "after": [],
        "buttons": []
      },
      {
        "id": "development-experience-in-practice",
        "title": "Development Experience in Practice",
        "intro": [],
        "cards": [
          {
            "title": "SnowAds — Advertising Technology Platform",
            "body": "An ad publishing platform combined a responsive frontend with a PHP and MySQL backend. Publisher dashboards, website submissions, earnings, payments and administrative controls brought previously separate functions into a connected product.",
            "href": "/our-portfolio/snowads"
          },
          {
            "title": "ERP Integration Automation — Modular Software Engineering",
            "body": "An existing PHP ERP was extended with Python microservices and structured interfaces for shipping, Microsoft 365 and document extraction. This demonstrates how integrations can expand capabilities without replacing a useful core system.",
            "href": "/our-portfolio/erp-integration-automation"
          }
        ],
        "steps": [],
        "after": [],
        "buttons": [
          {
            "label": "Explore Our Portfolio",
            "href": "/our-portfolio"
          }
        ]
      },
      {
        "id": "engineering-with-the-business-in-mind",
        "title": "Engineering With the Business in Mind",
        "intro": [
          "As a software development agency, we work from the problem and requirements, rather than choosing a framework before understanding the project. Our developers can coordinate with search, automation and security specialists when a release has wider implications. We emphasise clear decisions, documented scope and maintainable delivery.",
          "[Learn more about Onyxera Tech](/about) and the business-first philosophy behind our work."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "connect-your-product-with-the-rest-of-your-business",
        "title": "Connect Your Product With the Rest of Your Business",
        "intro": [
          "A development project may also need business systems, workflow automation, search migration or security assessment. Our connected digital capabilities support the product throughout its lifecycle.",
          "Explore [all services](/services) or visit the [Onyxera Tech homepage](/) to discover how our digital capabilities work together."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": [
          {
            "label": "ERP, CRM & Business Systems",
            "href": "/services/erp-crm-business-systems"
          },
          {
            "label": "AI, Automation & Integration",
            "href": "/services/ai-automation-integration"
          },
          {
            "label": "SEO & Search Visibility",
            "href": "/services/seo-search-visibility"
          },
          {
            "label": "Cybersecurity & Data Protection",
            "href": "/services/cybersecurity-data-protection"
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "How do I know whether I need a website, mobile app or custom software?",
        "a": "Start with what users need to accomplish and where existing tools fall short. A website may be enough for information and enquiries, while a dedicated application may suit complex workflows. We review requirements before recommending a development approach."
      },
      {
        "q": "Can you modernise an existing application?",
        "a": "Yes. We assess the current code, functionality, data and dependencies to determine what can be retained. Targeted improvements, integration or phased modernisation may be more practical than replacing the entire product."
      },
      {
        "q": "How much does software development cost?",
        "a": "Cost depends on functionality, integrations, design requirements, existing technology and scope. We discuss requirements before agreeing deliverables and pricing. A phased approach can help prioritise essential functionality."
      },
      {
        "q": "Can you integrate software with our CRM or ERP?",
        "a": "Where suitable interfaces and permissions are available, we design integrations around required data and workflows. We assess compatibility and dependencies before agreeing the integration scope."
      },
      {
        "q": "Will we own the software and accounts created for our project?",
        "a": "Ownership, licensing and handover arrangements should be clarified in the project agreement. We discuss the source code, repositories, accounts, third-party licences and documentation included in the scope."
      },
      {
        "q": "Do you offer support after launch?",
        "a": "We can discuss maintenance, monitoring, technical improvements and support as part of the engagement. Responsibilities, service arrangements and ongoing costs are agreed before handover."
      }
    ],
    "cta": {
      "title": "Ready to Build the Right Digital Product?",
      "text": "Tell us what you need to build, improve or connect. We will help you explore the options and identify a practical development plan.",
      "buttons": [
        {
          "label": "Discuss Your Development Project",
          "href": "/contact"
        },
        {
          "label": "View Our Portfolio",
          "href": "/our-portfolio"
        }
      ]
    }
  },
  {
    "key": "web-development",
    "path": "/services/software-application-development/web-development",
    "crumbs": [
      {
        "label": "Services",
        "path": "/services"
      },
      {
        "label": "Software & Application Development",
        "path": "/services/software-application-development"
      },
      {
        "label": "Web Development",
        "path": "/services/software-application-development/web-development"
      }
    ],
    "metaTitle": "Web Development Agency & Website Services | Onyxera Tech",
    "metaDescription": "Build a reliable website or web application with Onyxera Tech. Our web development agency connects design, engineering, SEO and ongoing improvements.",
    "eyebrow": "WEB DEVELOPMENT",
    "h1": "A Web Development Agency That Builds Around Your Business",
    "intro": [
      "Your website is often the first place customers experience your business. It also needs to support the people who manage content, respond to enquiries and connect your digital systems. Onyxera Tech is a web development agency that combines design, engineering and business understanding to create websites and web applications with a clear purpose.",
      "Whether you need a new corporate website, a customer portal or improvements to an existing platform, our website development services start with your audience, requirements and technology. We plan the experience around what users need to achieve, how your team works and how the website can evolve."
    ],
    "buttons": [
      {
        "label": "Discuss Your Website Project",
        "href": "/contact"
      },
      {
        "label": "View Our Portfolio",
        "href": "/our-portfolio"
      }
    ],
    "shortcuts": [],
    "sections": [
      {
        "id": "when-your-website-needs-more-than-a-visual-refresh",
        "title": "When Your Website Needs More Than a Visual Refresh",
        "intro": [
          "A new design alone does not solve slow pages, complicated publishing or disconnected lead management. We identify the underlying issues before deciding what needs to change."
        ],
        "cards": [
          {
            "title": "Slow or difficult customer journeys",
            "body": "A visitor should be able to find the right information, understand your offer and take action without unnecessary steps. We review page structure, navigation, mobile usability and enquiry paths."
          },
          {
            "title": "Outdated technology and difficult maintenance",
            "body": "When updates depend on repeated developer intervention or old software creates recurring problems, a review of the content management system, code and dependencies can help prioritise improvements."
          },
          {
            "title": "Unconnected forms and business tools",
            "body": "Enquiries may arrive in inboxes without clear ownership or reporting. We consider form functionality, CRM connectivity and relevant tracking as part of the website's requirements."
          },
          {
            "title": "A rebuild that could disrupt existing visibility",
            "body": "Established pages may already attract search traffic and links. We plan URL mapping, redirects, content migration and post-launch checks with the search team where migration is included."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "website-development-services-for-different-business-needs",
        "title": "Website Development Services for Different Business Needs",
        "intro": [
          "We help you select the right type of web product instead of treating every request as the same website build."
        ],
        "cards": [
          {
            "title": "Business and corporate websites",
            "body": "Present your services, expertise and contact information through an organised website with a clear navigation system, maintainable content and purposeful calls to action."
          },
          {
            "title": "Custom website design and development",
            "body": "Translate business requirements and brand identity into an appropriate interface and build. Reusable layouts and components help maintain consistency as new pages are added."
          },
          {
            "title": "Web application development",
            "body": "Build interactive browser-based tools that support specific tasks, such as customer dashboards, account management, booking workflows or internal operational interfaces. Our web application development services consider data, roles and backend functionality."
          },
          {
            "title": "Customer portals and dashboards",
            "body": "Create appropriate access-controlled experiences that help customers or staff view records, submit information and manage tasks. We define permissions and relevant data requirements before development."
          },
          {
            "title": "CMS development and content management",
            "body": "Help your team manage website pages and resources through a suitable content management approach. We consider editorial roles, templates, ease of publishing and the requirements of the wider site."
          },
          {
            "title": "Website redesign and migration",
            "body": "Retain valuable content and functioning features where practical while improving structure, performance and maintainability. Agree migration scope, redirects, validation and launch responsibilities before changing the live website."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "website-or-web-application-what-do-you-actually-need",
        "title": "Website or Web Application: What Do You Actually Need?",
        "intro": [
          "An informational website is designed primarily to communicate and guide visitors. A web application supports interactive tasks, often with user accounts, structured data and business logic. An ecommerce store combines a storefront with transactional capabilities. The right choice depends on your customers, internal workflows and technical requirements."
        ],
        "cards": [
          {
            "title": "A website for communication and enquiries",
            "body": "If your goal is to explain services, publish useful content and receive enquiries, a clear website with appropriate content management may be the best starting point."
          },
          {
            "title": "An application for ongoing user tasks",
            "body": "If users need to sign in, access records, complete transactions or work through complex processes, a web application may provide functionality a standard website cannot."
          },
          {
            "title": "A connected experience for both",
            "body": "A public site can lead into a portal, CRM or store. We plan the boundary between these components and how information should move between them."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "what-we-consider-before-selecting-a-technology",
        "title": "What We Consider Before Selecting a Technology",
        "intro": [
          "A website development company should be able to explain why a particular technical approach is appropriate. We consider requirements, publishing needs, hosting, integrations and the skills needed to maintain the site."
        ],
        "cards": [
          {
            "title": "Frontend and responsive interfaces",
            "body": "Plan layouts, components and interactions around relevant screen sizes, browsers and accessibility needs. Aim for readable content, keyboard usability and predictable behaviour."
          },
          {
            "title": "Backend functionality and data",
            "body": "When a project needs accounts, custom forms, dashboards or integrations, define the data model, business rules, permissions and appropriate interfaces."
          },
          {
            "title": "Performance and search readiness",
            "body": "Consider image delivery, caching, rendering, page structure and crawl accessibility. Coordinate with technical SEO requirements without promising rankings or fixed performance scores."
          },
          {
            "title": "Quality and security",
            "body": "Test agreed journeys, form validation, device behaviour and access requirements. Where appropriate, incorporate code review, security assessment and release checks before deployment."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "our-web-development-process",
        "title": "Our Web Development Process",
        "intro": [
          "A clear sequence of decisions helps your team understand what is being built, why and how it will be reviewed."
        ],
        "cards": [],
        "steps": [
          {
            "duration": "Step 01",
            "title": "Discover and define",
            "body": "Review goals, users, existing pages, business systems and requirements. Identify the important journeys and decide whether a site, portal or web application is appropriate."
          },
          {
            "duration": "Step 02",
            "title": "Design and plan",
            "body": "Agree information architecture, content requirements, user flows, interface direction and technical scope. Establish acceptance criteria and relevant dependencies."
          },
          {
            "duration": "Step 03",
            "title": "Build and validate",
            "body": "Develop the agreed experience, CMS and backend functionality. Review working features and test relevant devices, forms, integrations and user journeys."
          },
          {
            "duration": "Step 04",
            "title": "Launch and support",
            "body": "Plan migration and deployment, complete agreed launch checks, provide documentation and discuss monitoring, maintenance and further improvements."
          }
        ],
        "after": [],
        "buttons": []
      },
      {
        "id": "what-you-can-expect-at-handover",
        "title": "What You Can Expect at Handover",
        "intro": [
          "Depending on your agreed scope, deliverables may include page layouts and reusable components, a functioning website or application, configured content management, tested integrations, launch checks, relevant source code or account handover and written guidance. We discuss ownership, hosting, licences and support responsibilities before launch."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "web-development-experience-in-practice",
        "title": "Web Development Experience in Practice",
        "intro": [
          "Our portfolio illustrates how digital engineering can support real business requirements, not just visual presentation."
        ],
        "cards": [
          {
            "title": "SnowAds — Web Application and Publisher Dashboard",
            "body": "SnowAds needed a platform for website submissions, ad publishing, earnings and payments, with administrative controls. The project combined a responsive frontend and PHP/MySQL backend with authentication, email verification and publisher access controls. It demonstrates the importance of connecting interface design with the business logic behind it.",
            "href": "/our-portfolio/snowads"
          },
          {
            "title": "Ecommerce Product Discovery — A More Useful Shopping Journey",
            "body": "A recommendation layer was connected to a shopping experience to provide contextual product suggestions while considering responsiveness and delivery performance. This project demonstrates how targeted web development can improve an existing experience without replacing the whole platform.",
            "href": "/our-portfolio/ecommerce-product-discovery"
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "why-work-with-onyxera-tech-for-web-development",
        "title": "Why Work With Onyxera Tech for Web Development?",
        "intro": [
          "Our approach connects website decisions with the business beyond the browser. Our development team can coordinate with search visibility, marketing, automation and cybersecurity specialists when those capabilities are relevant. We emphasise appropriate technology, a clear scope and understandable handover. Learn more about our business-first approach and collective expertise.",
          "[Learn more about Onyxera Tech](/about) and our approach."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "connect-your-website-to-your-wider-digital-strategy",
        "title": "Connect Your Website to Your Wider Digital Strategy",
        "intro": [
          "Your website may be one part of a larger project. Explore our related services when you need a store, custom business software, application connections or better search visibility."
        ],
        "cards": [
          {
            "title": "Ecommerce Development",
            "body": "Build a transactional online shopping experience.",
            "href": "/services/software-application-development/ecommerce-development"
          },
          {
            "title": "Custom Software Development",
            "body": "Create dedicated business functionality beyond a standard website.",
            "href": "/services/software-application-development/custom-software-development"
          },
          {
            "title": "API & Software Integration",
            "body": "Connect your website with business applications.",
            "href": "/services/software-application-development/api-software-integration"
          },
          {
            "title": "SEO & Search Visibility",
            "body": "Plan organic discoverability and migration requirements.",
            "href": "/services/seo-search-visibility"
          }
        ],
        "steps": [],
        "after": [
          "Explore our [Software & Application Development services](/services/software-application-development), [all services](/services) or the [Onyxera Tech homepage](/)."
        ],
        "buttons": []
      }
    ],
    "faqs": [
      {
        "q": "How much does website development cost?",
        "a": "Cost depends on page types, content, design, interactive functionality, integrations, migration and ongoing requirements. We discuss the project scope and priorities before providing a proposal. A phased approach can help separate essential requirements from later enhancements."
      },
      {
        "q": "How long does it take to develop a website?",
        "a": "The timeline depends on complexity, content readiness, approvals, integrations and testing. We agree a practical schedule after discovery, with dependencies and review stages identified in advance."
      },
      {
        "q": "Can you redesign our existing website without losing its SEO value?",
        "a": "We can plan a rebuild with existing URLs, relevant content and search performance in mind. Redirect mapping, canonical checks, internal links and post-launch validation help reduce migration risks. Search rankings cannot be guaranteed."
      },
      {
        "q": "Can you build a customer portal or web application?",
        "a": "Yes. Our web application development services can support browser-based workflows, accounts, dashboards and integrations when appropriate. We define roles, data requirements and functionality before agreeing the build."
      },
      {
        "q": "Will our team be able to update the website?",
        "a": "Where content management is included, we plan suitable editing workflows, permissions and reusable page templates. Handover can include guidance for the content tasks your team needs to complete."
      },
      {
        "q": "Can our website connect to our CRM, ERP or existing software?",
        "a": "Where suitable interfaces are available, we can plan integrations for enquiries, customer information or other agreed workflows. We review data ownership, permissions and technical dependencies before implementation."
      },
      {
        "q": "Do you provide maintenance and support after launch?",
        "a": "We can discuss ongoing updates, monitoring, fixes and improvement work according to the agreed support scope. Hosting, third-party fees and maintenance responsibilities should be clear before handover."
      },
      {
        "q": "Will the website be mobile-friendly and accessible?",
        "a": "We consider responsive layout, navigation and accessibility requirements during design and validation. Specific accessibility standards and testing requirements should be agreed within the project scope."
      }
    ],
    "cta": {
      "title": "Build a Website That Supports the Way Your Business Works",
      "text": "Tell us what you want to launch, improve or connect. As your web development company, we can help you understand the options, define the right scope and plan a practical way forward.",
      "buttons": [
        {
          "label": "Discuss Your Website Project",
          "href": "/contact"
        },
        {
          "label": "Explore Our Portfolio",
          "href": "/our-portfolio"
        }
      ]
    }
  },
  {
    "key": "mobile-app-development",
    "path": "/services/software-application-development/mobile-app-development",
    "crumbs": [
      {
        "label": "Services",
        "path": "/services"
      },
      {
        "label": "Software & Application Development",
        "path": "/services/software-application-development"
      },
      {
        "label": "Mobile App Development",
        "path": "/services/software-application-development/mobile-app-development"
      }
    ],
    "metaTitle": "Mobile App Development Company | Onyxera Tech",
    "metaDescription": "Work with Onyxera Tech for custom mobile app development. Plan iOS, Android and cross-platform apps with practical design, integration and testing.",
    "eyebrow": "MOBILE APP DEVELOPMENT",
    "h1": "A Mobile App Development Company Built Around Your Users",
    "intro": [
      "A useful mobile application solves a problem that people need to address on their devices. Onyxera Tech is a mobile app development company that brings product planning, interface design, application engineering and backend integration together around the needs of your business and the people using the app.",
      "Our mobile app development services support iOS, Android and cross-platform requirements, from validating an initial idea to improving an existing application. We begin with the user journey, the features that create real value and the technical dependencies, helping you choose an approach that makes sense before you commit to development."
    ],
    "buttons": [
      {
        "label": "Discuss Your Mobile App Idea",
        "href": "/contact"
      },
      {
        "label": "View Our Portfolio",
        "href": "/our-portfolio"
      }
    ],
    "shortcuts": [],
    "sections": [
      {
        "id": "start-with-the-problem-your-app-needs-to-solve",
        "title": "Start With the Problem Your App Needs to Solve",
        "intro": [
          "Not every business needs a native mobile application. The decision should be based on recurring user tasks, device requirements, customer expectations and the value of the experience."
        ],
        "cards": [
          {
            "title": "A customer journey that is difficult on the web",
            "body": "If customers regularly need to access accounts, complete tasks or receive updates on their phones, evaluate whether a dedicated application can offer a more appropriate experience."
          },
          {
            "title": "Internal work that happens away from a desk",
            "body": "Staff may need information or task functionality while travelling, working on-site or supporting customers. Consider connectivity, device capabilities and access requirements."
          },
          {
            "title": "An app idea without a validated scope",
            "body": "A large feature list can increase cost without proving that users need the product. Start with the critical user journey and assess which capabilities belong in the initial release."
          },
          {
            "title": "An existing app that needs improvement",
            "body": "Performance issues, inconsistent interfaces or difficult updates can limit adoption. Review the application, backend and user feedback before deciding whether to refactor, extend or rebuild."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "mobile-app-development-services",
        "title": "Mobile App Development Services",
        "intro": [
          "Choose a delivery approach suited to your product, devices and existing systems. Each project starts with requirements rather than a fixed technology stack."
        ],
        "cards": [
          {
            "title": "iOS app development",
            "body": "Plan applications for Apple devices with appropriate interface conventions, device capabilities, permissions and release requirements. We consider the functionality and backend connectivity required for the intended users."
          },
          {
            "title": "Android app development",
            "body": "Develop Android experiences around the relevant devices, screen sizes, operating system requirements and user tasks. Appropriate testing helps identify differences in behaviour across supported environments."
          },
          {
            "title": "Cross-platform app development",
            "body": "A shared codebase can be useful when an application needs to support both iOS and Android. We assess the native features, performance requirements, maintenance needs and platform differences before recommending cross-platform app development."
          },
          {
            "title": "Custom mobile app development",
            "body": "Design mobile functionality around particular business processes, from customer access and notifications to internal tasks. We define the essential workflows, roles, data requirements and backend dependencies for each project."
          },
          {
            "title": "MVP and product prototyping",
            "body": "Validate the core concept with a focused feature set and an appropriate prototype. Review the user experience before building more complex functionality, and use early feedback to prioritise the next release."
          },
          {
            "title": "App modernisation and ongoing improvement",
            "body": "Review an existing app, its dependencies, integration points and user experience. Plan targeted improvements or migration where appropriate, with consideration for existing users and future maintenance."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "native-vs-cross-platform-choosing-the-right-app-architecture",
        "title": "Native vs Cross-Platform: Choosing the Right App Architecture",
        "intro": [
          "The development approach affects release effort, device-specific functionality and long-term maintenance. A native implementation may suit demanding platform-specific experiences, while a shared approach can reduce duplication for suitable products. A responsive web application may be sufficient where installation and native device features are unnecessary."
        ],
        "cards": [
          {
            "title": "Device requirements",
            "body": "Define whether the app needs camera access, location, notifications, offline workflows or other device capabilities. Consider user consent and the permissions actually required."
          },
          {
            "title": "Backend and shared data",
            "body": "Plan how the application accesses business information, authenticates users and handles connectivity interruptions. Identify which functionality belongs in the app and which belongs on the server."
          },
          {
            "title": "Future maintenance and release cycles",
            "body": "Consider supported operating systems, libraries, testing devices, developer skills and the frequency of updates. Select an approach that your product can maintain as requirements change."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "from-idea-validation-to-a-release-ready-product",
        "title": "From Idea Validation to a Release-Ready Product",
        "intro": [
          "Our mobile app developers consider the whole product lifecycle rather than just the screens. The agreed deliverables depend on the audience, complexity and stage of the product."
        ],
        "cards": [
          {
            "title": "Product discovery and user experience",
            "body": "Map key user journeys, business objectives and initial features. Use wireframes or prototypes where agreed to validate navigation and interactions before committing to a full build."
          },
          {
            "title": "Application architecture and integration",
            "body": "Define client and server responsibilities, data models, application interfaces, user roles and appropriate integrations. Plan relevant privacy requirements and handling of sensitive information."
          },
          {
            "title": "Quality assurance and release readiness",
            "body": "Test important user journeys, supported devices, permissions, connectivity and relevant failure cases. Prepare required release information, account access and submission arrangements for the relevant app stores."
          },
          {
            "title": "Product feedback and ongoing maintenance",
            "body": "Consider crash reporting, analytics, user feedback and operating system updates where appropriate. Discuss post-launch responsibilities, dependency updates and improvements based on product usage."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "our-mobile-app-development-process",
        "title": "Our Mobile App Development Process",
        "intro": [
          "A staged process helps you review the product before investing in additional features."
        ],
        "cards": [],
        "steps": [
          {
            "duration": "Step 01",
            "title": "Understand and validate",
            "body": "Clarify users, tasks, business objectives, existing software and important device requirements. Agree what a useful initial product needs to accomplish."
          },
          {
            "duration": "Step 02",
            "title": "Prototype and plan",
            "body": "Map user flows, review design direction and define functionality, platform approach, backend requirements and acceptance criteria."
          },
          {
            "duration": "Step 03",
            "title": "Develop and test",
            "body": "Implement the agreed features and integrations, review working builds and test relevant device environments and critical journeys."
          },
          {
            "duration": "Step 04",
            "title": "Release and evolve",
            "body": "Prepare distribution and release arrangements, complete agreed checks and documentation, and plan maintenance or further features as required. App store acceptance depends on the platform's review."
          }
        ],
        "after": [],
        "buttons": []
      },
      {
        "id": "what-influences-app-development-cost",
        "title": "What Influences App Development Cost?",
        "intro": [
          "App development cost depends on the number of user journeys, platform choices, design complexity, accounts and permissions, backend requirements, third-party integrations and testing scope. Hosting, third-party subscriptions, distribution fees and ongoing maintenance also need consideration. A focused initial release can help validate requirements before extending the product. We discuss these factors during scoping rather than quoting a generic price that may not reflect your project."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "connected-application-engineering-experience",
        "title": "Connected Application Engineering Experience",
        "intro": [
          "Our broader application portfolio demonstrates relevant capabilities in responsive interfaces, backend engineering, authentication and connected business functionality. These are useful foundations for mobile product planning."
        ],
        "cards": [
          {
            "title": "SnowAds — Responsive Application and Backend Engineering",
            "body": "The SnowAds web application combined publisher dashboards, administration, authentication and payment-related workflows in a responsive interface backed by PHP and MySQL. This is an example of web application engineering across devices, not a standalone native app release.",
            "href": "/our-portfolio/snowads"
          },
          {
            "title": "ERP Integration Automation — Connected Backend Systems",
            "body": "A modular integration layer connected an existing ERP to external shipping, email and document services. It demonstrates relevant backend and interface engineering for products that need to interact with established business software.",
            "href": "/our-portfolio/erp-integration-automation"
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "why-choose-onyxera-tech-for-your-mobile-product",
        "title": "Why Choose Onyxera Tech for Your Mobile Product?",
        "intro": [
          "We work from the business problem and user experience before selecting a platform. Our connected engineering capabilities help account for backend systems, integrations, data requirements and appropriate security considerations. We aim to explain the technical choices and agreed ownership, so you understand what is being delivered and what the product will require after release.",
          "[Learn more about Onyxera Tech](/about) and our approach."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "build-your-app-as-part-of-a-connected-digital-experience",
        "title": "Build Your App as Part of a Connected Digital Experience",
        "intro": [
          "Your mobile product may need a web portal, a custom backend, a CRM or secure application interfaces. Explore the services that can support your project where needed."
        ],
        "cards": [
          {
            "title": "Web Development",
            "body": "Build browser-based interfaces, portals and companion websites.",
            "href": "/services/software-application-development/web-development"
          },
          {
            "title": "Custom Software Development",
            "body": "Develop business-specific application and backend functionality.",
            "href": "/services/software-application-development/custom-software-development"
          },
          {
            "title": "API & Software Integration",
            "body": "Connect app functionality to appropriate business systems.",
            "href": "/services/software-application-development/api-software-integration"
          },
          {
            "title": "Application Security",
            "body": "Review the security requirements of applications and interfaces.",
            "href": "/services/cybersecurity-data-protection/application-security"
          }
        ],
        "steps": [],
        "after": [
          "Explore our [Software & Application Development services](/services/software-application-development), [all services](/services) or the [Onyxera Tech homepage](/)."
        ],
        "buttons": []
      }
    ],
    "faqs": [
      {
        "q": "Do I need a mobile app or a responsive website?",
        "a": "A responsive website may be sufficient for public information and occasional enquiries. A dedicated application may be appropriate for repeated interactions, device-specific features or account-based tasks. We review the user journey and business case before recommending a route."
      },
      {
        "q": "Can you develop an app for both iOS and Android?",
        "a": "Yes, we can discuss both environments as part of the requirements. The choice between native and cross-platform development depends on functionality, device access, performance and maintenance needs."
      },
      {
        "q": "What is a minimum viable product (MVP)?",
        "a": "An MVP is a focused initial version of a product built to test the essential user need. The goal is to learn from real use and make informed decisions about future features, without treating necessary quality or security requirements as optional."
      },
      {
        "q": "How much does mobile app development cost?",
        "a": "Cost depends on the agreed functionality, design, platforms, backend, integrations and testing requirements. We review these factors and discuss the scope before pricing. Ongoing infrastructure and maintenance costs should also be considered."
      },
      {
        "q": "Can you connect the app to our existing systems?",
        "a": "Where appropriate interfaces and permissions are available, we can plan connections to relevant business systems. We assess data flows, authentication, connectivity and integration dependencies before agreeing the scope."
      },
      {
        "q": "Will you help with Apple App Store and Google Play submission?",
        "a": "Release preparation and submission assistance can be included in the agreed scope. We discuss developer account ownership, required information, testing and review responsibilities. Approval remains subject to each store's requirements."
      },
      {
        "q": "Can you take over and improve our existing application?",
        "a": "We can review the code, dependencies, architecture, backend and available documentation to identify a suitable approach. Access to the current repositories and accounts is important for assessing what can be retained."
      },
      {
        "q": "What support is available after the app goes live?",
        "a": "We can discuss agreed support for fixes, operating system compatibility, dependency updates and new features. The specific maintenance and response arrangements depend on the product and engagement."
      }
    ],
    "cta": {
      "title": "Turn Your Mobile App Idea Into a Practical Product Plan",
      "text": "Share the problem you want to solve, the people who will use the app and any existing systems. We can help you assess the options and decide what should be built first.",
      "buttons": [
        {
          "label": "Discuss Your Mobile App Idea",
          "href": "/contact"
        },
        {
          "label": "Explore Our Portfolio",
          "href": "/our-portfolio"
        }
      ]
    }
  },
  {
    "key": "custom-software-development",
    "path": "/services/software-application-development/custom-software-development",
    "crumbs": [
      {
        "label": "Services",
        "path": "/services"
      },
      {
        "label": "Software & Application Development",
        "path": "/services/software-application-development"
      },
      {
        "label": "Custom Software Development",
        "path": "/services/software-application-development/custom-software-development"
      }
    ],
    "metaTitle": "Custom Software Development Services | Onyxera Tech",
    "metaDescription": "Build custom software around your business workflows. Onyxera Tech delivers tailored applications, enterprise software, modernisation and integrations.",
    "eyebrow": "CUSTOM SOFTWARE DEVELOPMENT",
    "h1": "Custom Software Development Built Around the Way You Work",
    "intro": [
      "Standard software can be a good fit until your processes, data or customers need something it cannot support. Onyxera Tech delivers custom software development services for businesses that need applications designed around specific requirements, rather than forcing teams to work around unnecessary limitations.",
      "From internal business tools and customer-facing platforms to enterprise software development and legacy modernisation, we start by understanding the problem, existing systems and the people using the solution. We help you decide what to build, what to retain and what to integrate, with a practical approach to delivery and ongoing maintenance."
    ],
    "buttons": [
      {
        "label": "Discuss Your Custom Software Project",
        "href": "/contact"
      },
      {
        "label": "View Our Portfolio",
        "href": "/our-portfolio"
      }
    ],
    "shortcuts": [],
    "sections": [
      {
        "id": "when-does-your-business-need-custom-software",
        "title": "When Does Your Business Need Custom Software?",
        "intro": [
          "A custom application should have a clear reason to exist. We assess whether existing products can meet the requirements before recommending a dedicated build."
        ],
        "cards": [
          {
            "title": "Business processes that do not fit standard software",
            "body": "Repeated workarounds, duplicated spreadsheets and manual steps may indicate a gap between a tool and the work it needs to support. Document the actual tasks, business rules and exceptions to understand what needs to change."
          },
          {
            "title": "Fragmented information and limited visibility",
            "body": "Teams can struggle to make decisions when records sit in separate applications or reports are assembled manually. A tailored application may provide useful access to the right information and integrate with the systems that already hold it."
          },
          {
            "title": "Legacy applications that are difficult to maintain",
            "body": "Outdated dependencies, fragile functionality and missing documentation can make even small changes risky. Review the existing architecture, code and important workflows to determine whether targeted modernisation or replacement is justified."
          },
          {
            "title": "A digital product with unique requirements",
            "body": "When your customers need a specific experience, subscription model or workflow, a generic application may be too restrictive. Define the functionality that distinguishes the product and prioritise it in the development plan."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "custom-software-development-services",
        "title": "Custom Software Development Services",
        "intro": [
          "Our custom application development capabilities cover business-specific functionality, new digital products and improvements to existing software. The project scope is shaped around your users, data and operational needs."
        ],
        "cards": [
          {
            "title": "Custom business applications",
            "body": "Create tools around the processes your teams need to complete, including operational records, approvals, task management, internal interfaces and reporting. We define user roles and business rules so the application supports everyday work."
          },
          {
            "title": "Enterprise software development",
            "body": "Plan applications that work within an existing enterprise environment, with attention to multiple teams, access requirements, data ownership, integration dependencies and long-term maintenance. Larger projects can be structured into manageable implementation stages."
          },
          {
            "title": "SaaS and digital product engineering",
            "body": "Develop software products for business or consumer audiences around their core value proposition. Where required, scope account management, subscription or billing integrations, administration, tenant boundaries and usage reporting."
          },
          {
            "title": "Custom dashboards and operational reporting",
            "body": "Make useful operational information accessible through role-appropriate dashboards and reporting tools. We assess source data, refresh requirements, calculations and permissions before defining the reporting experience."
          },
          {
            "title": "Legacy software modernisation",
            "body": "Review the applications, components and dependencies that are becoming difficult to support. Plan targeted refactoring, interface replacement, data migration or phased redevelopment around the functionality that must remain available."
          },
          {
            "title": "Bespoke software development and integration",
            "body": "Design functionality that is not available in suitable off-the-shelf tools, and connect it to relevant applications through appropriate interfaces. We consider the reliability, data validation and error handling needed to support a connected solution."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "custom-software-or-an-off-the-shelf-product",
        "title": "Custom Software or an Off-the-Shelf Product?",
        "intro": [
          "A useful technology decision considers total cost, requirements, business risk and the ability to maintain the solution. Custom development is not always the most appropriate choice."
        ],
        "cards": [
          {
            "title": "Use existing software when the fit is strong",
            "body": "If an established product supports the essential workflows, configuring it may be faster and easier to maintain than creating a new application. Consider licensing, data access and integration options as part of the comparison."
          },
          {
            "title": "Extend existing systems when the gap is specific",
            "body": "A custom module, portal, integration or reporting layer can address a defined limitation while retaining a useful core platform. This can reduce the scope of change and preserve familiar processes."
          },
          {
            "title": "Build custom software when requirements justify it",
            "body": "A dedicated application may be appropriate when the business rules, customer experience or product model cannot be supported by available tools. We clarify the requirements and ongoing responsibilities before recommending this route."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "engineering-for-maintainability-security-and-future-change",
        "title": "Engineering for Maintainability, Security and Future Change",
        "intro": [
          "Reliable software requires more than a working demonstration. We consider the technical decisions that affect how the application is operated, changed and supported."
        ],
        "cards": [
          {
            "title": "Architecture and data modelling",
            "body": "Define application boundaries, business entities, workflows and integration contracts. Choose an architecture suited to the expected workload, requirements and maintenance needs rather than adding unnecessary complexity."
          },
          {
            "title": "User roles, permissions and data protection",
            "body": "Identify the information users need, the actions they can perform and the access boundaries between roles. Discuss relevant security and privacy requirements, with appropriate testing within the agreed scope."
          },
          {
            "title": "Quality assurance and acceptance criteria",
            "body": "Agree what successful functionality looks like before development. Review important user journeys, data validation, integration behaviour and failure cases, and involve relevant stakeholders in acceptance testing."
          },
          {
            "title": "Deployment, documentation and ongoing ownership",
            "body": "Plan environments, release steps, monitoring and handover according to the project. Clarify repository access, third-party licences, technical documentation and responsibility for maintaining the system after launch."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "our-custom-software-development-process",
        "title": "Our Custom Software Development Process",
        "intro": [
          "The delivery process connects technical decisions to agreed business requirements, making progress and change easier to review."
        ],
        "cards": [],
        "steps": [
          {
            "duration": "Step 01",
            "title": "Discover and scope",
            "body": "Review the problem, current applications, users, data and dependencies. Identify the essential business capabilities and agree the initial scope."
          },
          {
            "duration": "Step 02",
            "title": "Design the solution",
            "body": "Define the user experience, architecture, integrations, development priorities and acceptance criteria. Review the approach and relevant trade-offs before implementation."
          },
          {
            "duration": "Step 03",
            "title": "Develop in manageable stages",
            "body": "Build and review agreed functionality, test important workflows and address issues as they arise. Assess proposed scope changes against business value, cost and dependencies."
          },
          {
            "duration": "Step 04",
            "title": "Launch, hand over and improve",
            "body": "Prepare the application for release, complete agreed validation and provide relevant documentation and training. Discuss maintenance, further development and monitoring according to the engagement."
          }
        ],
        "after": [],
        "buttons": []
      },
      {
        "id": "what-is-included-in-a-custom-software-engagement",
        "title": "What Is Included in a Custom Software Engagement?",
        "intro": [
          "Depending on scope, the deliverables may include a requirements specification, application designs, architecture and data models, functioning software, relevant integrations, test results, deployment arrangements and technical documentation. A clear project agreement should identify which deliverables are included, how they will be accepted and what ongoing support is required."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "custom-software-experience-in-practice",
        "title": "Custom Software Experience in Practice",
        "intro": [
          "Our archived projects demonstrate how software engineering can address specific operational and product requirements."
        ],
        "cards": [
          {
            "title": "SnowAds — Custom Advertising Technology Platform",
            "body": "A publisher platform was developed around website submissions, advertising, earnings and payments, supported by administration tools and account access controls. The responsive frontend and PHP/MySQL backend illustrate how a custom application can bring distinctive business rules and user journeys into a connected product.",
            "href": "/our-portfolio/snowads"
          },
          {
            "title": "ERP Integration Automation — Extending a Legacy Business System",
            "body": "An existing PHP ERP was extended with Python microservices and structured JSON interfaces for shipping, Microsoft 365 and document-processing requirements. Rather than replace the ERP, the project introduced a modular connection layer around specific operational needs.",
            "href": "/our-portfolio/erp-integration-automation"
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "why-choose-onyxera-tech-as-your-custom-software-development-company",
        "title": "Why Choose Onyxera Tech as Your Custom Software Development Company?",
        "intro": [
          "Our custom software developers approach projects from business requirements, user needs and existing technology. We bring together application engineering, business systems, automation and security capabilities where relevant, and aim to explain the choices that affect the scope, reliability and future maintenance of your product. We prioritise functionality that serves a defined purpose, with clear ownership and handover arrangements.",
          "[Learn more about Onyxera Tech](/about) and our approach."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "connect-your-custom-software-with-your-wider-technology",
        "title": "Connect Your Custom Software With Your Wider Technology",
        "intro": [
          "A tailored application often depends on a customer-facing experience, suitable system interfaces or coordinated business workflows. Explore the capabilities that can complement a custom software project."
        ],
        "cards": [
          {
            "title": "Web Development",
            "body": "Build browser-based interfaces and customer portals.",
            "href": "/services/software-application-development/web-development"
          },
          {
            "title": "Mobile App Development",
            "body": "Plan mobile functionality connected to your application.",
            "href": "/services/software-application-development/mobile-app-development"
          },
          {
            "title": "API & Software Integration",
            "body": "Connect custom software to existing applications and data.",
            "href": "/services/software-application-development/api-software-integration"
          },
          {
            "title": "ERP, CRM & Business Systems",
            "body": "Review whether established business platforms can support some of your requirements.",
            "href": "/services/erp-crm-business-systems"
          },
          {
            "title": "Cybersecurity & Data Protection",
            "body": "Consider relevant security assessments and access requirements.",
            "href": "/services/cybersecurity-data-protection"
          }
        ],
        "steps": [],
        "after": [
          "Explore our [Software & Application Development services](/services/software-application-development), [all services](/services) or the [Onyxera Tech homepage](/)."
        ],
        "buttons": []
      }
    ],
    "faqs": [
      {
        "q": "What is custom software development?",
        "a": "It is the process of designing and building software around specific business or user requirements. It may involve a new application, tailored functionality within an existing system or an integration layer. The approach depends on what existing products can support."
      },
      {
        "q": "How do I know if my business needs custom software?",
        "a": "Look for important requirements that suitable existing tools cannot meet, recurring workarounds, manual processes or a product experience that needs distinctive functionality. We assess these needs and compare practical alternatives before recommending a build."
      },
      {
        "q": "How much does custom software development cost?",
        "a": "Cost depends on functionality, complexity, integrations, data migration, security requirements and ongoing support. A discovery phase helps establish the scope and dependencies. A staged release can help prioritise essential features within an agreed budget."
      },
      {
        "q": "Can you modernise our existing legacy software?",
        "a": "We can review the current application, source code, dependencies and data to assess what can be retained. Depending on the findings, the approach may involve targeted changes, modular extensions or a phased rebuild."
      },
      {
        "q": "Can you build software that integrates with our current ERP or CRM?",
        "a": "Yes, where suitable interfaces and permissions are available. We assess data ownership, compatibility, business rules and failure handling before defining the integration."
      },
      {
        "q": "How do you handle changes to project requirements?",
        "a": "We review new requirements against the agreed scope, business value, dependencies, cost and timeline. Any changes that affect the engagement should be discussed and approved before they are implemented."
      },
      {
        "q": "Will we have access to source code and documentation?",
        "a": "Repository access, source code ownership, licences and documentation are clarified in the project agreement. We discuss handover arrangements and the information your team needs to operate and maintain the solution."
      },
      {
        "q": "Can you provide ongoing maintenance after launch?",
        "a": "We can discuss support for agreed fixes, updates, monitoring and enhancements. The scope, responsibilities, response arrangements and costs should be agreed according to the needs of the application."
      }
    ],
    "cta": {
      "title": "Build Custom Software With a Clear Business Purpose",
      "text": "Tell us what is missing from your existing technology, which processes need improvement or what product you want to create. We can help you evaluate custom software solutions and define a practical first stage.",
      "buttons": [
        {
          "label": "Discuss Your Custom Software Project",
          "href": "/contact"
        },
        {
          "label": "Explore Our Portfolio",
          "href": "/our-portfolio"
        }
      ]
    }
  },
  {
    "key": "ecommerce-development",
    "path": "/services/software-application-development/ecommerce-development",
    "crumbs": [
      {
        "label": "Services",
        "path": "/services"
      },
      {
        "label": "Software & Application Development",
        "path": "/services/software-application-development"
      },
      {
        "label": "Ecommerce Development",
        "path": "/services/software-application-development/ecommerce-development"
      }
    ],
    "metaTitle": "Ecommerce Website Development Services | Onyxera Tech",
    "metaDescription": "Build an online store with Onyxera Tech’s ecommerce website development services. Explore Shopify, store migration, integrations and shopping UX.",
    "eyebrow": "ECOMMERCE DEVELOPMENT",
    "h1": "Ecommerce Website Development Built Around the Shopping Journey",
    "intro": [
      "An online store needs to do more than display products. Customers must be able to find the right item, understand the offer and complete a purchase, while your team needs a dependable way to manage products, inventory and orders. Onyxera Tech provides ecommerce website development services that connect these customer and operational requirements.",
      "Whether you are launching a new store, improving an existing shopping experience or moving to a more suitable platform, we start with your catalogue, audience, order workflows and business goals. Our ecommerce development approach considers design, functionality, performance and the systems that support the store."
    ],
    "buttons": [
      {
        "label": "Discuss Your Ecommerce Project",
        "href": "/contact"
      },
      {
        "label": "View Our Portfolio",
        "href": "/our-portfolio"
      }
    ],
    "shortcuts": [],
    "sections": [
      {
        "id": "is-your-online-store-making-it-harder-to-sell",
        "title": "Is Your Online Store Making It Harder to Sell?",
        "intro": [
          "A store may attract visitors without providing the experience or operational foundations needed to support growth. We examine the journey from discovery to fulfilment before recommending changes."
        ],
        "cards": [
          {
            "title": "Customers cannot easily find products",
            "body": "Unclear categories, difficult navigation or incomplete product information can make shopping frustrating. Review how customers search, browse and compare items across relevant devices."
          },
          {
            "title": "Visitors abandon important steps",
            "body": "Unclear costs, complicated forms, slow pages or checkout problems may discourage shoppers. Identify where friction occurs and which improvements are practical for the chosen platform."
          },
          {
            "title": "Orders and inventory are difficult to manage",
            "body": "Disconnected product, stock, payment and fulfilment systems can create extra work. Establish which tools should own each record and which information needs to move between them."
          },
          {
            "title": "The current platform is becoming restrictive",
            "body": "A store may outgrow its theme, extensions or operational setup. Review the existing environment and the business requirements to decide whether targeted improvements or a migration makes more sense."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "ecommerce-development-services-for-your-business",
        "title": "Ecommerce Development Services for Your Business",
        "intro": [
          "Choose the capabilities that fit your current stage. Our ecommerce web developers consider the store experience alongside the operational functionality needed to support it."
        ],
        "cards": [
          {
            "title": "Custom ecommerce web design services",
            "body": "Plan layouts, product pages, category navigation and mobile shopping experiences around your brand and customers. Reusable design components and clear content structures help support future catalogue changes."
          },
          {
            "title": "Shopify store development",
            "body": "Configure and develop Shopify stores around appropriate product, theme and checkout requirements. We help evaluate theme customisation, apps, third-party connections and platform constraints before defining the build."
          },
          {
            "title": "Theme customisation and store functionality",
            "body": "Adapt store interfaces and relevant functionality to support your products and buying journey. We review theme structure, extensions and integration dependencies to choose maintainable solutions rather than unnecessary custom code."
          },
          {
            "title": "Store migration and redevelopment",
            "body": "Plan the movement of agreed products, collections, content and other supported records from an existing store. Review URL changes, redirects, data quality, platform limitations and testing requirements before launch."
          },
          {
            "title": "Product discovery and shopping experience",
            "body": "Improve the way customers find relevant products through category organisation, search, filtering and suitable recommendation functionality. Consider product attributes, available data and the usefulness of suggestions to the shopper."
          },
          {
            "title": "Ecommerce integrations and order workflows",
            "body": "Connect the store with appropriate payment, inventory, shipping, CRM or ERP systems. We define record ownership, data mapping, order states and exception handling so the store fits the wider operation."
          },
          {
            "title": "Store maintenance and performance improvements",
            "body": "Review existing themes, apps, page delivery and customer journeys to identify targeted improvements. Discuss updates, monitoring, support and further development according to the agreed scope."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "choosing-the-right-platform-for-your-online-store",
        "title": "Choosing the Right Platform for Your Online Store",
        "intro": [
          "Platform selection is a business decision as well as a technical one. We review catalogue requirements, payment and shipping needs, operational integrations, budget, ongoing maintenance and the flexibility your team needs."
        ],
        "cards": [
          {
            "title": "A hosted commerce platform",
            "body": "Shopify can be a practical option for many stores that need managed commerce infrastructure and configurable store functionality. Consider available features, plans, extensions, checkout constraints and relevant integration requirements."
          },
          {
            "title": "A tailored ecommerce experience",
            "body": "Some businesses need distinctive product logic, specialist purchasing workflows or a custom storefront. Assess whether platform extensions or more bespoke development are justified by the requirements and ongoing costs."
          },
          {
            "title": "Improving the store you already have",
            "body": "A complete migration may not be necessary. Targeted changes to product navigation, templates, integrations or performance can address specific problems while retaining the platform and functionality that work."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "build-for-the-complete-customer-and-order-journey",
        "title": "Build for the Complete Customer and Order Journey",
        "intro": [
          "An effective shopping experience connects the storefront with the work that happens after a purchase. Our ecommerce web development approach considers these dependencies before delivery."
        ],
        "cards": [
          {
            "title": "Discover and compare",
            "body": "Organise products through relevant categories, filters, search and helpful product information. Make important buying details easy to find and use a responsive layout across the relevant devices."
          },
          {
            "title": "Add to cart and complete payment",
            "body": "Plan the cart and checkout around clear costs, supported payment methods, shipping options and appropriate validation. Consider platform limitations and relevant security responsibilities."
          },
          {
            "title": "Process orders and maintain inventory",
            "body": "Define how orders, stock and fulfilment information are recorded and shared. Where integrations are needed, plan data mapping, status updates, duplicate prevention and operational exceptions."
          },
          {
            "title": "Review performance and improve",
            "body": "Where measurement is included, define useful events and conversion indicators, review performance and identify opportunities for improvement. Avoid unnecessary tracking and consider applicable privacy and consent requirements."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "search-visibility-and-migration-readiness",
        "title": "Search Visibility and Migration Readiness",
        "intro": [
          "A new store or platform migration should account for the product and category pages customers already use. Where included in the project, we plan URL mapping, relevant redirects, content preservation, indexing checks and post-launch validation with the search team. We also consider site structure, mobile usability, image delivery and appropriate product information. Search rankings and sales outcomes cannot be guaranteed, but migration risks can be addressed through careful planning."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "our-ecommerce-website-development-process",
        "title": "Our Ecommerce Website Development Process",
        "intro": [
          "We coordinate design, development and operational requirements so the store can be reviewed against agreed business needs before release."
        ],
        "cards": [],
        "steps": [
          {
            "duration": "Step 01",
            "title": "Discover and assess",
            "body": "Review the business model, catalogue, customer journey, existing platform, fulfilment process and relevant data. Identify essential functionality and migration or integration requirements."
          },
          {
            "duration": "Step 02",
            "title": "Design and plan",
            "body": "Define store structure, design direction, platform approach, templates and customer journeys. Agree how product information, orders, payments and other systems should work."
          },
          {
            "duration": "Step 03",
            "title": "Develop, integrate and test",
            "body": "Build the agreed store experience and connections. Test relevant browsing journeys, checkout functionality, order handling and data migration within the defined scope."
          },
          {
            "duration": "Step 04",
            "title": "Launch and optimise",
            "body": "Complete agreed release and migration checks, prepare the team to manage the store and discuss ongoing monitoring, support and improvement priorities."
          }
        ],
        "after": [],
        "buttons": []
      },
      {
        "id": "what-you-can-expect-from-your-ecommerce-project",
        "title": "What You Can Expect From Your Ecommerce Project",
        "intro": [
          "Depending on scope, deliverables may include store designs, product and category templates, configured commerce functionality, theme or app customisation, agreed integrations, migration records, functional test results and operational handover guidance. We clarify platform subscriptions, third-party fees, account ownership and maintenance arrangements before launch."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "ecommerce-experience-in-practice",
        "title": "Ecommerce Experience in Practice",
        "intro": [
          "Explore how a focused engineering improvement can make a shopping experience more useful."
        ],
        "cards": [
          {
            "title": "Ecommerce Product Discovery — Contextual Product Recommendations",
            "body": "The project introduced a behaviour-driven recommendation layer directly into an ecommerce shopping experience. Suggestions used customer browsing context, category information and product attributes, while caching and progressive loading were considered to support responsiveness. The modular design allowed future development of the recommendation capability. This is an example of a targeted store experience improvement rather than a claim of guaranteed conversion growth.",
            "href": "/our-portfolio/ecommerce-product-discovery"
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "why-choose-onyxera-tech-for-ecommerce-development",
        "title": "Why Choose Onyxera Tech for Ecommerce Development?",
        "intro": [
          "As an ecommerce development company, we look at the complete business requirement, from a customer's first interaction with a product to the systems that support fulfilment. Our web engineering, search, marketing and integration capabilities can support connected projects where the scope calls for them. We aim to recommend the approach that fits your store, rather than choosing a platform or feature before understanding your needs.",
          "[Learn more about Onyxera Tech](/about) and our approach."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "connect-your-store-with-search-marketing-and-business-systems",
        "title": "Connect Your Store With Search, Marketing and Business Systems",
        "intro": [
          "A store build can be complemented by other specialist services, particularly when search visibility, campaign journeys and operational data need attention."
        ],
        "cards": [
          {
            "title": "Ecommerce SEO",
            "body": "Plan product and category discoverability and technical search improvements.",
            "href": "/services/seo-search-visibility/ecommerce-seo"
          },
          {
            "title": "Conversion Rate Optimization",
            "body": "Identify shopping journey friction and prioritise measurable improvements.",
            "href": "/services/digital-marketing-growth/conversion-rate-optimization"
          },
          {
            "title": "API & Software Integration",
            "body": "Connect inventory, payment, shipping or other applications.",
            "href": "/services/software-application-development/api-software-integration"
          },
          {
            "title": "ERP, CRM & Business Systems",
            "body": "Plan business systems around orders, customers and operational information.",
            "href": "/services/erp-crm-business-systems"
          }
        ],
        "steps": [],
        "after": [
          "Explore our [Software & Application Development services](/services/software-application-development), [all services](/services) or the [Onyxera Tech homepage](/)."
        ],
        "buttons": []
      }
    ],
    "faqs": [
      {
        "q": "How much does an ecommerce website cost?",
        "a": "Cost depends on platform choice, catalogue, design, functionality, integrations, migration and testing requirements. Ongoing platform, extension and service costs should also be considered. We review the scope before discussing a proposal."
      },
      {
        "q": "Can you build or customise a Shopify store?",
        "a": "Yes. We can discuss Shopify design, theme customisation, relevant app connections and store functionality. The available options depend on the store's plan, platform capabilities and agreed requirements."
      },
      {
        "q": "Can you migrate our current store to another platform?",
        "a": "We can plan an agreed migration, including relevant catalogue and content data, supported records, URL mapping and validation. Some data or functionality may be constrained by the source and destination platforms, so these limitations should be identified during discovery."
      },
      {
        "q": "Can you improve our existing store without rebuilding it?",
        "a": "Yes. A review can identify whether navigation, product templates, performance, extensions or other specific improvements will address the issue. Rebuilding is recommended only when the requirements justify it."
      },
      {
        "q": "Can the store integrate with our inventory, ERP or shipping software?",
        "a": "Where suitable interfaces and permissions are available, we can plan integrations. We review data ownership, stock and order update requirements, error handling and the capabilities of each system."
      },
      {
        "q": "Will our store work well on mobile devices?",
        "a": "Responsive layout, product discovery and important purchasing journeys are considered during design and testing. We agree the relevant device coverage and functional requirements as part of the project."
      },
      {
        "q": "Will the new store increase sales?",
        "a": "A clearer shopping experience and dependable functionality can support the business, but sales depend on the offer, pricing, audience, traffic, competition and other factors. We do not guarantee sales or conversion improvements."
      },
      {
        "q": "Do you offer post-launch ecommerce support?",
        "a": "We can discuss ongoing maintenance, theme or app updates, performance checks and further improvements. The scope and responsibilities are agreed according to your store's needs."
      }
    ],
    "cta": {
      "title": "Build an Online Store That Supports Your Business and Customers",
      "text": "Tell us about your products, current store, sales channels and operational requirements. We can help you choose a practical ecommerce website development approach and plan the next steps.",
      "buttons": [
        {
          "label": "Discuss Your Ecommerce Project",
          "href": "/contact"
        },
        {
          "label": "Explore Our Portfolio",
          "href": "/our-portfolio"
        }
      ]
    }
  },
  {
    "key": "api-software-integration",
    "path": "/services/software-application-development/api-software-integration",
    "crumbs": [
      {
        "label": "Services",
        "path": "/services"
      },
      {
        "label": "Software & Application Development",
        "path": "/services/software-application-development"
      },
      {
        "label": "API & Software Integration",
        "path": "/services/software-application-development/api-software-integration"
      }
    ],
    "metaTitle": "Enterprise Application Integration & API | Onyxera Tech",
    "metaDescription": "Connect existing software with enterprise application integration and API integration services. Onyxera Tech plans reliable interfaces and data flows.",
    "eyebrow": "API & SOFTWARE INTEGRATION",
    "h1": "Enterprise Application Integration That Connects Your Software",
    "intro": [
      "Your applications should be able to share the information needed to support your business without relying on repeated manual transfers. Onyxera Tech provides enterprise application integration and API integration services to help connect existing software, third-party platforms and custom applications through clearly defined interfaces.",
      "Whether a website needs to communicate with a CRM, an internal application needs access to ERP data or an existing platform requires a new connection, we assess the systems and their technical capabilities before designing the integration. Our focus is on dependable data exchange, appropriate access controls and interfaces your team can understand and maintain."
    ],
    "buttons": [
      {
        "label": "Discuss Your Integration Requirements",
        "href": "/contact"
      },
      {
        "label": "View Our Portfolio",
        "href": "/our-portfolio"
      }
    ],
    "shortcuts": [],
    "sections": [
      {
        "id": "why-disconnected-applications-become-a-technical-problem",
        "title": "Why Disconnected Applications Become a Technical Problem",
        "intro": [
          "Integrations need to account for more than moving data from one application to another. The underlying interfaces, data requirements and failure conditions determine whether the connection is useful over time."
        ],
        "cards": [
          {
            "title": "Repeated manual data transfers",
            "body": "Staff may copy customer, order or other records between applications because the systems do not share information. Identify the records that need to move and which application should own them before designing a connection."
          },
          {
            "title": "Inconsistent records across software",
            "body": "Different applications may use different identifiers, formats or definitions for the same information. Mapping, validation and reconciliation requirements help determine how records should be exchanged."
          },
          {
            "title": "Legacy platforms with limited connectivity",
            "body": "Older applications may not expose the same interfaces as modern software. Assess available APIs, supported exports or other authorised methods, and establish whether the core system can be extended safely."
          },
          {
            "title": "Connections that fail without clear recovery",
            "body": "An integration can encounter unavailable services, invalid data or duplicate events. Agree what should happen when a transfer cannot complete, how failures will be identified and who is responsible for resolving them."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "api-integration-services-for-connected-applications",
        "title": "API Integration Services for Connected Applications",
        "intro": [
          "Our software integration capabilities focus on the technical interfaces and application connectivity that make data exchange possible. We assess feasibility and scope before committing to a specific implementation."
        ],
        "cards": [
          {
            "title": "Custom API development",
            "body": "Design application interfaces around defined business functions and data requirements. We consider request and response formats, validation, versioning, authentication and documentation so other authorised applications can interact with the service."
          },
          {
            "title": "Third-party API integration",
            "body": "Connect existing software to supported external services, such as shipping, communication, payment or business platforms. Review available endpoints, permissions, rate limits, expected responses and provider dependencies before implementing the connection."
          },
          {
            "title": "Enterprise application integration",
            "body": "Plan interfaces between established ERP, CRM, SaaS and custom business applications. Define the data that needs to move, the systems responsible for each record and the expected behaviour when information changes."
          },
          {
            "title": "Legacy application connectivity",
            "body": "Where appropriate, create a modular integration layer around useful existing applications instead of replacing the core platform. Assess available access methods, compatibility, technical constraints and maintainability."
          },
          {
            "title": "Web and mobile backend integration",
            "body": "Connect customer-facing websites, portals and mobile applications to the business services they depend on. Define secure access, data requirements and interface behaviour so the frontend can support the intended user tasks."
          },
          {
            "title": "Data synchronisation and interface modernisation",
            "body": "Review existing connectors, data formats and synchronisation requirements. Plan improvements to interface reliability, record matching, validation and the handling of schema or API changes, with appropriate migration and testing."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "how-do-we-choose-an-integration-approach",
        "title": "How Do We Choose an Integration Approach?",
        "intro": [
          "The right integration depends on how quickly information needs to move, the interfaces available and the risks of inconsistency. No single interface pattern suits every project."
        ],
        "cards": [
          {
            "title": "Request-and-response interfaces",
            "body": "Where an application needs to obtain information or perform an agreed action on demand, an API can provide a defined interface. Evaluate supported protocols, response behaviour, latency requirements and permissions."
          },
          {
            "title": "Event-driven connections",
            "body": "Where a system supports events or webhooks, the integration can react to relevant changes, such as a status update or a newly created record. Plan event validation, duplicate handling and appropriate recovery."
          },
          {
            "title": "Scheduled or batch transfers",
            "body": "Where immediate synchronisation is unnecessary or interfaces are limited, agreed scheduled transfers may be more suitable. Consider data freshness, record volumes, reconciliation and reporting of exceptions."
          },
          {
            "title": "A modular connection layer",
            "body": "For multiple external systems or legacy dependencies, a separate integration layer may reduce direct coupling. Evaluate the maintenance cost and complexity before recommending this approach."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "reliability-data-integrity-and-security-by-design",
        "title": "Reliability, Data Integrity and Security by Design",
        "intro": [
          "An interface needs defined behaviour under both normal and unexpected conditions. We consider these engineering requirements according to the systems, data sensitivity and agreed scope."
        ],
        "cards": [
          {
            "title": "Source of truth and data contracts",
            "body": "Establish which system owns each type of information, how fields and identifiers are mapped and what changes should trigger a transfer. Define the expected formats and validation rules."
          },
          {
            "title": "Authentication and authorised access",
            "body": "Review the credentials, tokens, access permissions and available security controls required for each connection. Use appropriate secret handling and limit permissions to the agreed integration tasks."
          },
          {
            "title": "Retries, duplicate prevention and failure handling",
            "body": "Where appropriate, design retry behaviour, idempotency and error handling to manage temporary failures without repeating unintended actions. Identify cases that need reconciliation or manual review."
          },
          {
            "title": "Monitoring, documentation and version management",
            "body": "Plan useful logs, alerts and operational guidance, taking care not to expose sensitive data. Document interface contracts, dependencies and changes so the integration can be maintained as applications evolve."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "our-api-and-software-integration-process",
        "title": "Our API and Software Integration Process",
        "intro": [
          "A structured integration project helps identify technical limitations early and establishes how the connection will be tested and operated."
        ],
        "cards": [],
        "steps": [
          {
            "duration": "Step 01",
            "title": "Assess systems and interfaces",
            "body": "Review the applications, available APIs, data requirements, permissions and operational constraints. Identify compatibility issues, provider dependencies and the feasibility of the connection."
          },
          {
            "duration": "Step 02",
            "title": "Define contracts and data flows",
            "body": "Agree interface behaviour, record ownership, field mapping, security requirements and error handling. Choose the integration pattern and establish acceptance criteria."
          },
          {
            "duration": "Step 03",
            "title": "Implement and validate",
            "body": "Build or configure the agreed connectors and interfaces. Test representative records, expected responses, data validation, duplicate handling and relevant failure scenarios."
          },
          {
            "duration": "Step 04",
            "title": "Deploy, document and maintain",
            "body": "Plan the release, monitor agreed indicators, provide interface documentation and explain how failures or changes should be handled. Discuss maintenance and responsibilities for third-party API changes."
          }
        ],
        "after": [],
        "buttons": []
      },
      {
        "id": "what-you-can-expect-from-an-integration-engagement",
        "title": "What You Can Expect From an Integration Engagement",
        "intro": [
          "Depending on scope, deliverables may include an interface inventory, data flow diagrams, mapping rules, documented API contracts, functioning connectors, test results, agreed error-handling arrangements and operational guidance. Before implementation, clarify access responsibilities, provider subscription costs, rate limits and ongoing support for changes to external services."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "enterprise-application-integration-in-practice",
        "title": "Enterprise Application Integration in Practice",
        "intro": [
          "Our portfolio includes a project where a useful core platform needed to connect with external software without being replaced."
        ],
        "cards": [
          {
            "title": "ERP Integration Automation — Connecting an Existing PHP ERP",
            "body": "A US-based business needed to retain its PHP ERP while connecting shipping, Microsoft 365 and document-processing workflows. A modular integration layer using Python microservices and structured JSON interfaces connected FedEx and UPS services, Microsoft Graph and an OCR workflow. The archived project describes token management, retry logic, idempotency and error handling as part of its reliability approach. This illustrates why integration design must consider the behaviour of both the existing system and the external interfaces.",
            "href": "/our-portfolio/erp-integration-automation"
          },
          {
            "title": "SnowAds — Frontend and Backend Connectivity",
            "body": "The SnowAds platform combined a responsive frontend with a PHP/MySQL backend, supporting publisher and administration functionality with account controls. It provides a relevant example of coordinated application interfaces and backend requirements within a custom product.",
            "href": "/our-portfolio/snowads"
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "why-work-with-onyxera-tech-for-api-integration",
        "title": "Why Work With Onyxera Tech for API Integration?",
        "intro": [
          "Our integration approach starts with the systems that already support your business and the specific connection you need. We consider data requirements, compatibility, access and the work required to maintain the interface. Our application engineering and business systems capabilities help us assess whether a custom interface, existing connector or more suitable alternative fits the requirements. We aim to document the decisions that affect ownership, reliability and future change.",
          "[Learn more about Onyxera Tech](/about) and our approach."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "api-integration-and-workflow-automation-related-capabilities",
        "title": "API Integration and Workflow Automation: Related Capabilities",
        "intro": [
          "An API provides a defined way for software to exchange information or request functionality. A connected business workflow may then use those interfaces to coordinate tasks, approvals or system updates. These capabilities complement each other, but interface engineering and operational workflow design are separate scopes."
        ],
        "cards": [
          {
            "title": "System Integration",
            "body": "Connect wider business processes and operational data flows across applications.",
            "href": "/services/ai-automation-integration/system-integration"
          },
          {
            "title": "Workflow Automation",
            "body": "Design triggers, actions and exception handling around recurring business tasks.",
            "href": "/services/ai-automation-integration/workflow-automation"
          },
          {
            "title": "Custom Software Development",
            "body": "Build tailored functionality where existing applications cannot meet the requirements.",
            "href": "/services/software-application-development/custom-software-development"
          },
          {
            "title": "ERP, CRM & Business Systems",
            "body": "Assess how business platforms should manage customer and operational information.",
            "href": "/services/erp-crm-business-systems"
          },
          {
            "title": "Application Security",
            "body": "Consider appropriate security reviews of applications and exposed interfaces.",
            "href": "/services/cybersecurity-data-protection/application-security"
          }
        ],
        "steps": [],
        "after": [
          "Explore our [Software & Application Development services](/services/software-application-development), [all services](/services) or the [Onyxera Tech homepage](/)."
        ],
        "buttons": []
      }
    ],
    "faqs": [
      {
        "q": "What is enterprise application integration?",
        "a": "It is the process of connecting business applications so they can exchange relevant information or functionality. It may involve APIs, event-driven interfaces, scheduled transfers or a modular integration layer, depending on the available interfaces and business requirements."
      },
      {
        "q": "What is the difference between API integration and system integration?",
        "a": "API integration focuses on connecting software through defined application interfaces. System integration can encompass a wider set of connections, data flows and operational workflows. The two often work together, but each project should define its technical and business responsibilities."
      },
      {
        "q": "Can you integrate software that does not have a public API?",
        "a": "It depends on the software's supported access methods, licensing, permissions and technical constraints. We assess authorised alternatives, such as supported exports or a suitable extension, before recommending a connection. Some platforms cannot be integrated reliably."
      },
      {
        "q": "Can you connect our website with an existing ERP or CRM?",
        "a": "Yes, where suitable interfaces are available. We define the required information and actions, identify which system owns the records and plan authentication, mapping and failure handling before implementation."
      },
      {
        "q": "How much does an API integration cost?",
        "a": "Cost depends on the number of systems, interface quality, data complexity, authentication, transformation requirements, testing and support needs. Third-party subscriptions and API usage costs may also apply. Discovery helps establish the scope."
      },
      {
        "q": "How do you handle duplicate records or failed API requests?",
        "a": "We define relevant validation, record identifiers and expected failure behaviour during planning. Depending on the interface, appropriate techniques may include duplicate prevention, retry logic, logging and reconciliation or manual review."
      },
      {
        "q": "How do you protect information exchanged between applications?",
        "a": "We review authorised access, credentials, data requirements and relevant transport and storage controls. The exact measures depend on the systems and data involved. Security testing and additional reviews can be scoped where appropriate."
      },
      {
        "q": "What happens when an external API changes?",
        "a": "External providers may update interfaces, limits or authentication requirements. We discuss documentation, version management, monitoring and maintenance responsibilities. Ongoing support for changes can be agreed separately."
      }
    ],
    "cta": {
      "title": "Connect Your Applications Without Unnecessary Rebuilding",
      "text": "Tell us which systems need to communicate, what information needs to move and where the current connection is failing. We can help assess the feasibility of your enterprise application integration and plan the right technical approach.",
      "buttons": [
        {
          "label": "Discuss Your Integration Requirements",
          "href": "/contact"
        },
        {
          "label": "Explore Our Portfolio",
          "href": "/our-portfolio"
        }
      ]
    }
  },
  {
    "key": "erp-crm",
    "path": "/services/erp-crm-business-systems",
    "crumbs": [
      {
        "label": "Services",
        "path": "/services"
      },
      {
        "label": "ERP, CRM & Business Systems",
        "path": "/services/erp-crm-business-systems"
      }
    ],
    "metaTitle": "Business Software Solutions, ERP & CRM | Onyxera Tech",
    "metaDescription": "Connect sales, finance and operations with business software solutions from Onyxera Tech. Explore ERP implementation, CRM, Odoo, ERPNext and GoHighLevel.",
    "eyebrow": "ERP, CRM & BUSINESS SYSTEMS",
    "h1": "Business Software Solutions That Connect Your Operations",
    "intro": [
      "When teams rely on separate spreadsheets, inboxes and business applications, important information can become difficult to find or trust. Onyxera Tech delivers business software solutions that help connect customer management, finance, inventory, projects and operational reporting around the way your business works.",
      "We help organisations evaluate, implement, customise and integrate ERP and CRM systems, including Odoo, Frappe ERPNext and GoHighLevel. Whether you need a new platform or better connectivity between existing tools, our approach begins with your processes and data requirements, not a predetermined software package."
    ],
    "buttons": [
      {
        "label": "Discuss Your Business Systems",
        "href": "/contact"
      },
      {
        "label": "View Our Portfolio",
        "href": "/our-portfolio"
      }
    ],
    "shortcuts": [],
    "sections": [
      {
        "id": "are-disconnected-systems-making-your-business-harder-to-run",
        "title": "Are Disconnected Systems Making Your Business Harder to Run?",
        "intro": [
          "A growing organisation needs reliable information across departments. Before choosing new software, identify where information is being duplicated, delayed or lost."
        ],
        "cards": [
          {
            "title": "Multiple versions of the same information",
            "body": "Separate customer, order and inventory records can lead to inconsistencies. Establish which system should own each record and how information should be shared."
          },
          {
            "title": "Manual administration between departments",
            "body": "Repeated data entry, approvals and reconciliation consume staff time. Identify steps that can be simplified through configuration, integration or automation."
          },
          {
            "title": "Limited visibility into operations",
            "body": "When reporting depends on collecting spreadsheets from different teams, decisions can be delayed. Define the information and metrics needed for clearer operational visibility."
          },
          {
            "title": "Systems that no longer fit the business",
            "body": "An ERP or CRM should support the processes it is intended to manage. Review workflow gaps, integrations and user requirements before replacing or extending it."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "erp-crm-and-enterprise-software-solutions",
        "title": "ERP, CRM and Enterprise Software Solutions",
        "intro": [
          "Our business systems capabilities cover platform selection, configuration, implementation and integration. Choose the service that matches the area you need to improve, or combine several within a coordinated rollout."
        ],
        "cards": [
          {
            "title": "ERP Implementation",
            "body": "Our ERP implementation approach covers discovery, module selection, configuration, data migration, integration and rollout planning. We consider the operational requirements of finance, inventory, sales and other relevant teams so the system supports their work rather than forcing unnecessary process changes.",
            "href": "/services/erp-crm-business-systems/erp-implementation"
          },
          {
            "title": "Odoo ERP",
            "body": "Odoo implementation services bring connected business applications into a configuration suited to your organisation. We help evaluate modules for sales, CRM, accounting, inventory, manufacturing, projects and workforce needs, including customisation and integration where required.",
            "href": "/services/erp-crm-business-systems/odoo-erp"
          },
          {
            "title": "Frappe ERPNext",
            "body": "Implement Frappe ERPNext around your requirements using its open-source business management capabilities. We help configure relevant applications, workflows and reports, consider customisation needs, and connect the platform with existing systems where suitable interfaces are available.",
            "href": "/services/erp-crm-business-systems/frappe-erpnext"
          },
          {
            "title": "CRM Solutions",
            "body": "Our CRM implementation and CRM integration services help teams manage customer records, leads, sales pipelines and follow-up activities. We design the setup around customer journeys, reporting needs and clear ownership of enquiries, with connections to relevant marketing and operational tools.",
            "href": "/services/erp-crm-business-systems/crm-solutions"
          },
          {
            "title": "GoHighLevel",
            "body": "Configure GoHighLevel CRM around lead sources, sales pipelines, forms, funnels and customer follow-up. We assess how the platform fits your wider marketing and sales systems, then plan the workflows and connections that support consistent lead management.",
            "href": "/services/erp-crm-business-systems/gohighlevel"
          },
          {
            "title": "Business Management Systems",
            "body": "Choose business management software that supports everyday tasks, approvals, projects and reporting across your teams. We assess how information moves through the organisation and help configure or integrate tools to improve operational coordination and reduce duplicated administration.",
            "href": "/services/erp-crm-business-systems/business-management-systems"
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "erp-vs-crm-choosing-the-right-system-for-the-right-job",
        "title": "ERP vs CRM: Choosing the Right System for the Right Job",
        "intro": [
          "ERP and CRM solve different but often connected business needs. Choosing between them depends on processes that need improvement, rather than which platform has the longest feature list."
        ],
        "cards": [
          {
            "title": "ERP for core business operations",
            "body": "An enterprise resource planning system can connect accounting, inventory, purchasing and order management. A suitable ERP setup helps teams work from consistent operational information."
          },
          {
            "title": "CRM for customer relationships",
            "body": "A customer relationship management system focuses on leads, interactions, pipelines and follow-up. It helps teams manage opportunities and understand customer activity."
          },
          {
            "title": "Connected systems when both are needed",
            "body": "A sale managed in CRM may need to create an order or update records in ERP. Identify integration requirements, data ownership and permissions so both systems work together reliably."
          },
          {
            "title": "Implementation deliverables and adoption",
            "body": "Depending on scope, implementation may include process and module mapping, configuration, migration, integration testing, role permissions, user training, documentation and staged rollout. Discuss ongoing support and responsibilities before go-live."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "a-structured-business-systems-implementation",
        "title": "A Structured Business Systems Implementation",
        "intro": [],
        "cards": [],
        "steps": [
          {
            "duration": "Step 01",
            "title": "Understand how your organisation operates",
            "body": "Map existing systems, processes, users and reporting requirements. Identify gaps and distinguish essential workflows from optional improvements."
          },
          {
            "duration": "Step 02",
            "title": "Plan the platform and implementation",
            "body": "Evaluate software, modules, migration, integrations, responsibilities and project stages. Agree rollout and acceptance requirements."
          },
          {
            "duration": "Step 03",
            "title": "Configure, integrate and validate",
            "body": "Configure agreed modules and workflows. Test transfers, role permissions and operational tasks with relevant teams before release."
          },
          {
            "duration": "Step 04",
            "title": "Launch, train and improve",
            "body": "Prepare for go-live, provide agreed documentation and training, and review how the system supports everyday work. Plan improvements as needs evolve."
          }
        ],
        "after": [],
        "buttons": []
      },
      {
        "id": "connected-business-systems-in-practice",
        "title": "Connected Business Systems in Practice",
        "intro": [],
        "cards": [
          {
            "title": "ERP Integration Automation — Extending an Existing ERP",
            "body": "For a US-based business, a modular integration layer connected its existing ERP with shipping services, Microsoft 365 and document extraction. The project retained the core platform while adding useful external connections.",
            "href": "/our-portfolio/erp-integration-automation"
          },
          {
            "title": "Tax Document Automation — Connected Financial Workflows",
            "body": "A tax and accounting workflow extracted information from documents and transferred structured data into tax software. It shows how targeted automation and integration can complement established operational systems.",
            "href": "/our-portfolio/tax-document-automation"
          }
        ],
        "steps": [],
        "after": [],
        "buttons": [
          {
            "label": "Explore Our Portfolio",
            "href": "/our-portfolio"
          }
        ]
      },
      {
        "id": "a-business-first-approach-to-erp-and-crm",
        "title": "A Business-First Approach to ERP and CRM",
        "intro": [
          "We look at the work people actually do before recommending a platform. Our systems specialists consider operational requirements, data quality, integration dependencies and user adoption. Connected expertise across software, automation and security helps identify wider implications of implementation. Recommendations are shaped by the business case, rather than a particular platform affiliation.",
          "Learn more [about Onyxera Tech](/about) and the business-first philosophy behind our work."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "make-your-business-systems-part-of-a-connected-digital-operation",
        "title": "Make Your Business Systems Part of a Connected Digital Operation",
        "intro": [
          "ERP and CRM rarely operate alone. A new system may need application integrations, customer-facing experiences, automated workflows or access-control review. Explore related capabilities when planning your project.",
          "Explore [all services](/services) or visit the [Onyxera Tech homepage](/) to discover how our digital capabilities work together."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": [
          {
            "label": "Software & Application Development",
            "href": "/services/software-application-development"
          },
          {
            "label": "AI, Automation & Integration",
            "href": "/services/ai-automation-integration"
          },
          {
            "label": "Digital Marketing & Growth",
            "href": "/services/digital-marketing-growth"
          },
          {
            "label": "Cybersecurity & Data Protection",
            "href": "/services/cybersecurity-data-protection"
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "What is the difference between ERP and CRM?",
        "a": "ERP helps manage core operations such as finance, inventory and purchasing. CRM manages customer information, interactions and sales opportunities. Some platforms offer both, and separate systems can be connected where appropriate."
      },
      {
        "q": "How do I choose between Odoo, Frappe ERPNext and other ERP options?",
        "a": "We compare requirements, available modules, integration needs, licensing and maintenance. The right choice depends on processes you need to support and resources available to implement and manage the system."
      },
      {
        "q": "Can you migrate our data into a new business system?",
        "a": "Migration can be included in scope. Data sources, quality, mapping, permissions and validation need review before transfer. A staged migration and testing plan can help reduce disruption."
      },
      {
        "q": "Can we keep existing software and connect it to ERP or CRM?",
        "a": "Often, yes, where suitable APIs or interfaces are available. We assess compatibility, ownership of records and workflows before recommending integration."
      },
      {
        "q": "How long does an ERP or CRM implementation take?",
        "a": "The timeline depends on modules, users, data sources, customisations and integrations. Discovery and planning help establish an appropriate schedule and phased rollout."
      },
      {
        "q": "Do you provide training and ongoing support?",
        "a": "Training, documentation, handover and support can be included according to scope. We discuss user adoption and ongoing responsibilities as part of the implementation plan."
      }
    ],
    "cta": {
      "title": "Connect the Systems Your Business Depends On",
      "text": "Tell us which processes, platforms or information flows are causing difficulty. We will help you explore business software solutions that fit your organisation.",
      "buttons": [
        {
          "label": "Discuss Your Business Systems",
          "href": "/contact"
        },
        {
          "label": "View Our Portfolio",
          "href": "/our-portfolio"
        }
      ]
    }
  },
  {
    "key": "erp-implementation",
    "path": "/services/erp-crm-business-systems/erp-implementation",
    "crumbs": [
      {
        "label": "Services",
        "path": "/services"
      },
      {
        "label": "ERP, CRM & Business Systems",
        "path": "/services/erp-crm-business-systems"
      },
      {
        "label": "ERP Implementation",
        "path": "/services/erp-crm-business-systems/erp-implementation"
      }
    ],
    "metaTitle": "ERP Implementation Services Australia | Onyxera Tech",
    "metaDescription": "Plan an ERP implementation with Onyxera Tech. Compare platforms, migrate data and test finance, purchasing and stock workflows before going live.",
    "eyebrow": "ERP IMPLEMENTATION",
    "h1": "ERP Implementation Services for Australian Businesses",
    "intro": [
      "A customer orders 50 units. You have 35 in stock. Can sales promise a date for the balance, can the warehouse ship what’s available and can finance see exactly what to invoice?",
      "Onyxera Tech uses questions like these to plan your ERP implementation. We help you choose software, move records and test how teams will handle real orders, purchases and payments before you switch systems."
    ],
    "buttons": [
      {
        "label": "Plan Your ERP Rollout",
        "href": "/contact"
      },
      {
        "label": "See How We Extended an Existing ERP",
        "href": "/our-portfolio/erp-integration-automation"
      }
    ],
    "shortcuts": [],
    "sections": [
      {
        "id": "what-does-erp-implementation-involve",
        "title": "What Does ERP Implementation Involve?",
        "intro": [
          "Enterprise resource planning (ERP) software brings activities such as purchasing, inventory, production and finance into a shared system. Implementation is the work of agreeing how those activities fit together, configuring the software and preparing people to use it.",
          "A useful starting point is a transaction your team currently has to check by hand. Walk it from the first entry to the final report. Where does the information change? Who approves it? Which figure does finance trust? Those answers become the requirements for your ERP system."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "should-you-replace-your-erp-or-improve-it",
        "title": "Should You Replace Your ERP or Improve It?",
        "intro": [],
        "cards": [
          {
            "title": "Keep the system and fix the connection",
            "body": "If the stock count is right in your ERP but wrong on your website, check how the store receives updates. A missing product code or a delayed transfer may explain the difference. Replacing the ERP would leave that question unanswered."
          },
          {
            "title": "Reconfigure the modules you already own",
            "body": "When staff export purchase requests to a spreadsheet for approval, first check whether the existing software can handle spending limits, substitute approvers and exceptions. A configuration change may solve the problem with less disruption."
          },
          {
            "title": "Plan a new implementation",
            "body": "A replacement becomes worth exploring when essential workflows depend on unsupported workarounds, the software can no longer be maintained or each new location needs a separate set of records. We compare the cost of keeping those arrangements with the cost and effort of moving."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "erp-implementation-services-from-selection-to-support",
        "title": "ERP Implementation Services From Selection to Support",
        "intro": [],
        "cards": [
          {
            "title": "ERP consulting and platform selection",
            "body": "We turn business requirements into demonstration tasks. Ask each vendor to process a return against a part-delivered order, show the remaining stock and produce the document your customer receives. Use the same test to compare [Odoo ERP](/platforms/odoo-erp), [Frappe ERPNext](/platforms/frappe-erpnext) and your current software."
          },
          {
            "title": "Module configuration and approvals",
            "body": "We configure the agreed company structure, warehouses, units of measure, purchasing limits and user roles. Your finance lead confirms account mappings and reporting requirements. Supervisors check that staff can complete routine work and refer exceptions to the right person."
          },
          {
            "title": "Data migration and reconciliation",
            "body": "We separate active records, opening balances and outstanding transactions from history you only need to look up. Trial imports reveal duplicate suppliers, inconsistent item codes and missing fields. We compare totals with the source and give unresolved differences to a named owner."
          },
          {
            "title": "ERP integration and automation",
            "body": "We map how orders, deliveries and invoices move between the ERP, ecommerce store, CRM and other applications. For each connection we define the record owner, the update frequency and how staff can spot a failed transfer. Our [automation services](/services/ai-automation-integration) can cover repetitive steps once these rules are clear."
          },
          {
            "title": "Training and ongoing support",
            "body": "Buyers practise receiving a short delivery. Finance staff check a supplier invoice against the receipt. Managers review the exception report. We agree who handles questions after launch and which changes can wait until the first reporting cycle is complete."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "how-we-test-an-erp-solution-against-your-industry",
        "title": "How We Test an ERP Solution Against Your Industry",
        "intro": [],
        "cards": [
          {
            "title": "Manufacturing and distribution",
            "body": "When comparing manufacturing ERP software, take a product with a component shortage. Ask the supplier to show what can be built now, what needs ordering and how a late delivery changes the production schedule. Include wastage and substitutions if they affect your costs."
          },
          {
            "title": "Construction and project delivery",
            "body": "For construction ERP software, follow a purchase from an approved job budget to a supplier invoice. Can the project manager see committed spend before the invoice arrives? Can finance trace a variation back to the person who approved it?"
          },
          {
            "title": "Professional services",
            "body": "Take a fixed-fee engagement with additional work requested halfway through. Check how staff record the change, where the client’s approval sits and whether the project report separates the original fee from the extra work."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "your-erp-system-implementation-plan",
        "title": "Your ERP System Implementation Plan",
        "intro": [],
        "cards": [],
        "steps": [
          {
            "duration": "Step 01",
            "title": "Agree on the first release",
            "body": "Choose the teams, locations and transactions that must work on day one. We produce a process map, a list of decisions and a rollout plan. [Oracle’s ERP implementation guide](https://www.oracle.com/anz/erp/what-is-erp/implementation/) offers useful background for teams preparing their first project."
          },
          {
            "duration": "Step 02",
            "title": "Build and rehearse",
            "body": "We configure a test environment, load a sample of approved records and run typical transactions with the people who perform them. Each issue gets an owner and a retest before sign-off."
          },
          {
            "duration": "Step 03",
            "title": "Decide when to switch",
            "body": "For the 50-unit order above, the team should be able to account for all 50 units, see 15 outstanding and invoice the correct quantity under the agreed terms. If stock or balances do not reconcile, the launch plan sets out who can pause the move and how work continues."
          },
          {
            "duration": "Step 04",
            "title": "Review the first operating cycle",
            "body": "After launch, we review discrepancies, unprocessed orders and the first reporting close with your team. The handover can include configuration notes, reconciliation results, training guides and a support contact for each part of the system."
          }
        ],
        "after": [],
        "buttons": []
      },
      {
        "id": "how-a-us-business-kept-its-existing-erp",
        "title": "How a US Business Kept Its Existing ERP",
        "intro": [
          "A US business needed to connect its existing PHP-based ERP to shipping providers, Microsoft 365 and documents arriving as PDFs. Onyxera Tech built a separate integration layer so the business could keep its core system. The [ERP integration case study](/our-portfolio/erp-integration-automation) explains how the team handled shipping labels, tracking and document capture.",
          "For a similar decision, start by identifying the part of the transaction that fails. If the core records are sound, [custom development](/services/software-application-development) around the existing platform may be enough."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      }
    ],
    "faqs": [
      {
        "q": "How much does ERP implementation cost?",
        "a": "Ask for separate estimates for software, hosting, configuration, migration, integrations, training and support. A low ERP price per user can hide a substantial migration effort. For a useful quote, share user roles, sites, required modules and the number of data sources."
      },
      {
        "q": "How long does an ERP rollout take?",
        "a": "The critical dates are often when staff can test, when accounts close and when stock can be counted. We use those dates and a trial migration to plan the switch. Adding another company or warehouse can change the schedule."
      },
      {
        "q": "How should we compare cloud ERP solutions in Australia?",
        "a": "Check what the provider manages, where data is held, how exports work and who handles updates. Ask your finance adviser to validate local reporting needs in a demonstration using your own transaction types."
      },
      {
        "q": "Is ERP suitable for a small business?",
        "a": "It can be, particularly when the same order is entered into several tools. If only one task causes delays, price a smaller change first. Compare ongoing administration as well as subscription costs."
      },
      {
        "q": "Do we need to migrate every historical transaction?",
        "a": "Often you can move active records and retain older information in an accessible archive. Confirm retention, reporting and audit requirements with your advisers before deciding what stays behind."
      },
      {
        "q": "Can we roll out one department at a time?",
        "a": "Yes, if the teams can agree how shared records will be updated during the transition. For example, purchasing and stock receipts may need to move together so buyers can see what has already arrived."
      }
    ],
    "cta": {
      "title": "Bring One Difficult Transaction to the First Conversation",
      "text": "Tell us which system you use, who touches the transaction and where the numbers stop matching. We’ll help you decide whether to configure, connect or replace the software.",
      "buttons": [
        {
          "label": "Discuss Your ERP Implementation",
          "href": "/contact"
        },
        {
          "label": "Explore Our Portfolio",
          "href": "/our-portfolio"
        }
      ]
    }
  },
  {
    "key": "odoo-erp",
    "path": "/services/erp-crm-business-systems/odoo-erp",
    "crumbs": [
      {
        "label": "Services",
        "path": "/services"
      },
      {
        "label": "ERP, CRM & Business Systems",
        "path": "/services/erp-crm-business-systems"
      },
      {
        "label": "Odoo ERP",
        "path": "/services/erp-crm-business-systems/odoo-erp"
      }
    ],
    "metaTitle": "Odoo Implementation Services Australia | Onyxera Tech",
    "metaDescription": "Choose the right Odoo apps, hosting and integrations. Onyxera Tech configures sales, inventory and invoicing around the way your Australian business trades.",
    "eyebrow": "ODOO ERP",
    "h1": "Odoo Implementation for Sales, Stock and Invoicing",
    "intro": [
      "A customer accepts a quote for ten items. You dispatch six today and four next week. Should the first invoice cover six or ten? The answer affects how you set up Sales, Inventory and Accounting in Odoo.",
      "Onyxera Tech provides Odoo implementation services for Australian businesses that want one order to carry the right information from the sales desk to dispatch and finance. We also help teams improve an existing Odoo database when staff still need spreadsheets to finish the job."
    ],
    "buttons": [
      {
        "label": "Discuss Your Odoo Setup",
        "href": "/contact"
      },
      {
        "label": "Compare Business Platforms",
        "href": "/platforms"
      }
    ],
    "shortcuts": [],
    "sections": [
      {
        "id": "which-odoo-apps-should-you-start-with",
        "title": "Which Odoo Apps Should You Start With?",
        "intro": [
          "Odoo ERP is a suite of business applications that can share customer, product and transaction records. The best starting point is usually a whole piece of work a team can complete, such as turning an accepted quote into a paid invoice."
        ],
        "cards": [
          {
            "title": "Sales teams managing quotes and follow-up",
            "body": "Start with CRM and Sales if salespeople lose track of revisions, promised dates or discounts. We define when an opportunity becomes a quotation, who can approve a price change and what the customer sees when a new version goes out."
          },
          {
            "title": "Wholesalers buying and selling stock",
            "body": "Combine Purchase and Inventory with Sales. Map pack sizes, supplier references, warehouse locations and backorders. A supplier might sell in cartons while your customers buy individual units. We test the conversion at receipt, sale and return."
          },
          {
            "title": "Manufacturers assembling products",
            "body": "Bring Manufacturing into scope when you need to plan components and record production. Start with a representative bill of materials. Check what happens to available stock when the team records a partial build or substitutes a component."
          },
          {
            "title": "Service businesses delivering projects",
            "body": "Connect Sales and Project where a quote needs to create work for a delivery team. Decide which milestones, approved hours or fixed fees should be available for invoicing. Your finance lead reviews the billing rules before release."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "one-odoo-setting-that-can-change-an-invoice",
        "title": "One Odoo Setting That Can Change an Invoice",
        "intro": [
          "For the order above, a business that bills on delivery would expect six units to be available for invoicing after the first dispatch. A business that bills on order confirmation may invoice all ten at the start. Odoo supports both approaches through its [invoicing policies](https://www.odoo.com/documentation/19.0/applications/sales/sales/invoicing/invoicing_policy.html).",
          "There’s a detail worth checking during a migration. Changing the default policy applies to new products. Existing products need a separate review. We test an imported item alongside a newly created one so a clean demonstration doesn’t hide a problem in your catalogue."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "odoo-community-enterprise-and-hosting-options",
        "title": "Odoo Community, Enterprise and Hosting Options",
        "intro": [],
        "cards": [
          {
            "title": "Choose the edition by the work it supports",
            "body": "Odoo Community is the open-source edition. Enterprise adds commercially licensed features and services. Use the [Odoo edition comparison](https://www.odoo.com/page/editions) to check essential functions, then demonstrate them with your own roles and documents. Include the effort of maintaining any add-ons."
          },
          {
            "title": "Choose hosting before approving custom code",
            "body": "Odoo Online can suit a configuration that uses standard apps. If you need custom server modules or third-party apps, we assess Odoo.sh or a suitable self-managed deployment. [Odoo’s hosting comparison](https://www.odoo.com/page/hosting-types) explains the trade-offs and maintenance responsibilities."
          },
          {
            "title": "Check which system starts each integration",
            "body": "A store that calls Odoo to create orders has different requirements from an Odoo app that calls a delivery provider. We check the direction of each connection against the plan’s API terms before you approve a subscription or connector."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "what-our-odoo-erp-implementation-covers",
        "title": "What Our Odoo ERP Implementation Covers",
        "intro": [],
        "cards": [],
        "steps": [
          {
            "duration": "Step 01",
            "title": "Demonstrate the proposed configuration",
            "body": "We map your current process and show how much of it works with standard settings. You receive a list of required apps, open decisions and any gaps that would need an extension. If you’re still comparing open-source platforms, we can also assess [Frappe ERPNext](/platforms/frappe-erpnext)."
          },
          {
            "duration": "Step 02",
            "title": "Prepare the database and import records",
            "body": "We configure access, price lists, product categories, units and document templates. A sample import helps us check contact matching, product variants and outstanding orders. Your team reviews counts and opening figures against the previous system."
          },
          {
            "duration": "Step 03",
            "title": "Connect the store and operational tools",
            "body": "For an online retailer, we identify who owns prices, stock and order status. Our [Shopify development team](/platforms/shopify-development-services) can help map the storefront side. We test a sale, cancellation and refund so a returned item only goes back into available stock when it should."
          },
          {
            "duration": "Step 04",
            "title": "Train users and plan the switch",
            "body": "Staff run their own transactions in a test database. We record the results, resolve issues and agree when to stop entering data in the old system. Handover can include a configuration register, task guides, import results and a plan for future upgrades."
          }
        ],
        "after": [],
        "buttons": []
      },
      {
        "id": "how-to-get-more-from-an-existing-odoo-database",
        "title": "How to Get More From an Existing Odoo Database",
        "intro": [
          "If your sales report and warehouse figures disagree, bring one order number to the review. We’ll trace the quote, picking record, delivery and invoice with you. Sometimes the difference comes from an unvalidated delivery or a product setting. That finding changes the scope of the fix.",
          "Where a genuine gap remains, our [software development team](/services/software-application-development) can scope the smallest extension that meets the requirement. We document its purpose, dependencies and the checks to repeat when you upgrade."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      }
    ],
    "faqs": [
      {
        "q": "How much does Odoo implementation cost in Australia?",
        "a": "Start with [Odoo’s current pricing](https://www.odoo.com/pricing) for subscriptions. Budget separately for discovery, data preparation, configuration, training, additional hosting and any custom development. For comparable quotes, give each provider the same user count, transaction examples and migration scope."
      },
      {
        "q": "How do I choose an Odoo implementation company?",
        "a": "Ask who will configure your database, what happens if a trial import fails and who maintains custom modules. If official Odoo partner status is a procurement requirement, verify the provider in [Odoo’s Australian partner directory](https://www.odoo.com/partners/country/australia-14)."
      },
      {
        "q": "Can we keep our current accounting software?",
        "a": "Potentially. We check what needs to pass between systems and where invoices, credits and payments will be recorded. Your accountant should confirm how the proposed arrangement reconciles at month end."
      },
      {
        "q": "Can we use Odoo ERP software for Australian operations?",
        "a": "We review your company structure, invoicing and local reporting needs against the proposed edition and apps. Include your Australian finance or payroll adviser in testing wherever local requirements affect the setup."
      },
      {
        "q": "Will a custom module make upgrades harder?",
        "a": "It adds something you need to test and maintain. Before commissioning a module, ask what standard configuration can do, which versions the extension supports and who will update it when Odoo changes."
      },
      {
        "q": "Can we add more apps later?",
        "a": "Yes. Start with shared customer and product records that future teams can reuse. Before adding another app, check whether it changes existing permissions, document numbering, reporting or the staff responsible for a transaction."
      }
    ],
    "cta": {
      "title": "Show Us an Order That’s Difficult to Process",
      "text": "Tell us which Odoo apps you use, where the order slows down and what your customer should receive. A redacted quote and delivery example can help us identify the settings or integrations worth reviewing first.",
      "buttons": [
        {
          "label": "Request an Odoo Implementation Review",
          "href": "/contact"
        },
        {
          "label": "Meet Onyxera Tech",
          "href": "/about"
        }
      ]
    }
  },
  {
    "key": "frappe-erpnext",
    "path": "/services/erp-crm-business-systems/frappe-erpnext",
    "crumbs": [
      {
        "label": "Services",
        "path": "/services"
      },
      {
        "label": "ERP, CRM & Business Systems",
        "path": "/services/erp-crm-business-systems"
      },
      {
        "label": "Frappe ERPNext",
        "path": "/services/erp-crm-business-systems/frappe-erpnext"
      }
    ],
    "metaTitle": "ERPNext Implementation & Frappe Development | Onyxera Tech",
    "metaDescription": "Set up Frappe ERPNext for purchasing, stock and manufacturing. Get help with approvals, data imports, custom apps, hosting and user training in Australia.",
    "eyebrow": "FRAPPE ERPNEXT",
    "h1": "ERPNext Implementation Services and Frappe Development",
    "intro": [
      "Your buyer raises a purchase order, a manager approves it by email and the supplier sends a revised price. Which version did the manager approve? If the answer lives in an inbox, your purchasing team has work to do every time the price changes.",
      "Onyxera Tech helps Australian organisations configure ERPNext so the request, approval and resulting transaction stay connected. We plan the rollout with your users, migrate the records they need and build Frappe extensions where a standard form or workflow falls short."
    ],
    "buttons": [
      {
        "label": "Plan Your ERPNext Implementation",
        "href": "/contact"
      },
      {
        "label": "Compare ERPNext With Odoo",
        "href": "/platforms/odoo-erp"
      }
    ],
    "shortcuts": [],
    "sections": [
      {
        "id": "what-s-the-difference-between-frappe-and-erpnext",
        "title": "What’s the Difference Between Frappe and ERPNext?",
        "intro": [
          "[ERPNext](https://frappe.io/erpnext) is an open-source ERP application for work such as selling, buying, accounting, stock control and manufacturing. Frappe Framework is the technology underneath it. That distinction matters when you ask for a change.",
          "An extra supplier reference can often live on an existing form. An equipment inspection with its own checklist, photographs, approval history and follow-up dates may deserve a separate record. Our ERPNext consulting work starts by finding the simplest place to keep that information."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "what-we-configure-in-erpnext",
        "title": "What We Configure in ERPNext",
        "intro": [],
        "cards": [
          {
            "title": "Purchasing and approval workflows",
            "body": "We map who can request a purchase, who can approve it and what happens when the value changes. ERPNext’s [workflow documentation](https://docs.frappe.io/erpnext/workflows) describes how states and transitions control approvals. We test rejection, amendment and cancellation as carefully as approval."
          },
          {
            "title": "Stock and warehouse operations",
            "body": "We configure item codes, units, warehouses and stock movements. If goods arrive at a receiving location before inspection, we can separate received stock from stock available for use. Staff practise transfers, returns and adjustments with a sample delivery."
          },
          {
            "title": "Manufacturing and material planning",
            "body": "We work through a [bill of materials](https://docs.frappe.io/erpnext/bill-of-materials) with production staff, including subassemblies and quantities. A pilot work order helps identify missing parts, incorrect units and differences between expected and actual consumption before the full product range is loaded."
          },
          {
            "title": "Sales, accounts and reporting",
            "body": "We connect quotations and orders with deliveries and invoices. Finance reviews opening balances, outstanding amounts and account mappings. Managers can then check the reports against familiar orders and investigate discrepancies before relying on the figures."
          },
          {
            "title": "Other Frappe applications",
            "body": "A separate team may need Frappe CRM for sales, Frappe Helpdesk for support, Frappe HR for people processes or Insights for analysis. We check where records overlap, which apps work together on the planned versions and who will maintain them."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "a-practical-approval-test-before-go-live",
        "title": "A Practical Approval Test Before Go-Live",
        "intro": [
          "Imagine a business where a team leader can approve purchases up to $5,000 and a department manager must approve anything higher. These are example limits. Your organisation sets its own rules."
        ],
        "cards": [
          {
            "title": "The original request",
            "body": "A buyer raises a $4,800 order. The team leader can review it. The buyer should be able to see the decision without being able to approve their own request."
          },
          {
            "title": "The supplier changes the price",
            "body": "The revised order totals $5,300. We test that the old approval cannot carry over to the higher amount and that the correct manager receives the updated request. If the standard workflow needs extra validation, we identify that before release."
          },
          {
            "title": "The manager sends it back",
            "body": "The buyer needs to see why the order was returned, amend it and resubmit it. The purchasing report should distinguish an order awaiting a decision from one the supplier is authorised to fulfil."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "when-is-custom-frappe-development-worth-it",
        "title": "When Is Custom Frappe Development Worth It?",
        "intro": [],
        "cards": [
          {
            "title": "Configure an existing record",
            "body": "Fields, print formats and reports can address many requests. We start here when you need another reference on a purchase order or a clearer view of items waiting for inspection."
          },
          {
            "title": "Create a DocType for a distinct process",
            "body": "Frappe calls the definition of a record a [DocType](https://docs.frappe.io/framework/user/en/basics/doctypes). For an inspection, we can define the equipment, inspector, result and next review date, then link the record to the relevant item. Permissions determine who can enter a result and who can release the stock."
          },
          {
            "title": "Build a separate application or integration",
            "body": "When a feature involves several records, specialist calculations or another system, our [custom development team](/services/software-application-development) can scope an extension. We document its dependencies, expected behaviour and upgrade tests so a future maintainer can see why it exists."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "from-first-import-to-handover",
        "title": "From First Import to Handover",
        "intro": [],
        "cards": [],
        "steps": [
          {
            "duration": "Step 01",
            "title": "Select a pilot workflow",
            "body": "Choose one team and a small set of representative transactions. We agree on the roles, reports and exceptions the pilot must cover and specify what stays in your current software."
          },
          {
            "duration": "Step 02",
            "title": "Prepare and validate the records",
            "body": "We use the [ERPNext Data Import tool](https://docs.frappe.io/erpnext/data-import) where appropriate. Before loading transactions, we check the suppliers, items and warehouses they refer to. A trial import lets users correct mismatched references and verify opening quantities."
          },
          {
            "duration": "Step 03",
            "title": "Rehearse the changeover",
            "body": "We test the complete workflow with user accounts for each role. Your team reviews the results, signs off balances and agrees when to stop changes in the old system. Unresolved issues stay visible in a shared action list."
          },
          {
            "duration": "Step 04",
            "title": "Agree who runs the system",
            "body": "Whether you choose Frappe Cloud or self-hosting, agree who monitors capacity, checks backups, tests restores and applies updates. Handover can include a deployment record, administrator guide, training sessions and a maintenance schedule."
          }
        ],
        "after": [],
        "buttons": []
      }
    ],
    "faqs": [
      {
        "q": "Is ERPNext free to use?",
        "a": "The ERPNext software is open source. A working deployment still needs hosting, implementation, maintenance and support. Include staff time, additional apps and custom development when comparing total costs."
      },
      {
        "q": "How do we choose between Frappe Cloud and self-hosting?",
        "a": "Review your technical capacity, required extensions and support arrangements. Ask who can restore your site, how you obtain a copy of your data and how an upgrade will be tested. Check the answers against the hosting plan you are considering."
      },
      {
        "q": "Can ERPNext connect to our website or existing software?",
        "a": "Where both systems offer suitable interfaces, yes. We define which records move, what identifies them and how to resolve mismatches. In a separate [integration project for a PHP-based ERP](/our-portfolio/erp-integration-automation), we connected shipping providers and Microsoft 365 while keeping the client’s existing software."
      },
      {
        "q": "Can you take over an existing ERPNext installation?",
        "a": "We first review versions, installed apps, custom scripts, deployment access and outstanding issues. A test copy helps separate a configuration problem from an issue in custom code before changes reach users."
      },
      {
        "q": "Does ERPNext suit Australian accounting and payroll needs?",
        "a": "That depends on your requirements, the available local features and the apps in scope. We recommend having your finance and payroll advisers validate representative transactions, reports and exports before you commit."
      },
      {
        "q": "How long will the first release take?",
        "a": "A single purchasing workflow has a different schedule from a multi-warehouse manufacturing rollout. A sample import and pilot transaction give us a sounder basis for estimating the work, including the time your team needs for testing."
      }
    ],
    "cta": {
      "title": "Start With the Record Your Team Keeps Outside ERPNext",
      "text": "Describe the spreadsheet, paper form or email approval you want to bring into the system. We’ll help you assess whether you need a setting, a workflow or a Frappe application.",
      "buttons": [
        {
          "label": "Discuss Your Frappe Project",
          "href": "/contact"
        },
        {
          "label": "Learn About Onyxera Tech",
          "href": "/about"
        }
      ]
    }
  },
  {
    "key": "crm-solutions",
    "path": "/services/erp-crm-business-systems/crm-solutions",
    "crumbs": [
      {
        "label": "Services",
        "path": "/services"
      },
      {
        "label": "ERP, CRM & Business Systems",
        "path": "/services/erp-crm-business-systems"
      },
      {
        "label": "CRM Solutions",
        "path": "/services/erp-crm-business-systems/crm-solutions"
      }
    ],
    "metaTitle": "CRM Implementation & Integration Australia | Onyxera Tech",
    "metaDescription": "Give every enquiry an owner and a next step. Onyxera Tech helps Australian teams choose a CRM, migrate records, connect lead sources and improve reporting.",
    "eyebrow": "CRM SOLUTIONS",
    "h1": "CRM Implementation for Australian Sales and Service Teams",
    "intro": [
      "Open your sales pipeline and pick a quote that went out last week. Can you see who sent it, what the customer asked for and when someone is due to follow up? If you need the salesperson’s inbox to answer, the CRM is missing part of the story.",
      "Onyxera Tech helps you design the sales process, select CRM software and move your existing records into a system your team can use during a customer conversation. We connect enquiry forms, email and operational tools so the person taking the next call has the context they need."
    ],
    "buttons": [
      {
        "label": "Discuss Your CRM Implementation",
        "href": "/contact"
      },
      {
        "label": "Compare CRM and Business Platforms",
        "href": "/platforms"
      }
    ],
    "shortcuts": [],
    "sections": [
      {
        "id": "what-should-a-crm-do-for-your-business",
        "title": "What Should a CRM Do for Your Business?",
        "intro": [
          "Customer relationship management (CRM) software keeps a history of customers, conversations and sales opportunities. As the [Australian Government’s guide to customer relationships](https://business.gov.au/people/customers/manage-customer-relationships) explains, those records can help a team understand a customer’s needs over time.",
          "For sales, the useful view is a list of opportunities that need action today. For marketing, it’s a way to see which campaigns produce qualified enquiries. For service staff, it’s the ability to pick up a conversation where a colleague left off."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "where-does-your-pipeline-lose-good-enquiries",
        "title": "Where Does Your Pipeline Lose Good Enquiries?",
        "intro": [],
        "cards": [
          {
            "title": "New leads arrive without an owner",
            "body": "We map each source to a person, team or queue. If the usual owner is away or a postcode falls outside a territory, an agreed fallback route keeps the enquiry visible. Managers can review anything still unassigned."
          },
          {
            "title": "Every salesperson uses a different definition of “qualified”",
            "body": "We agree what a rep needs to know before moving an opportunity forward. A site inspection business might require a serviceable address, a clear job type and a customer who wants a quote. The stages should reflect decisions the team can explain."
          },
          {
            "title": "Repeat customers appear as new leads",
            "body": "Two enquiries from the same customer can represent two legitimate jobs. We define when to update a contact and when to create a new opportunity. Shared office numbers and generic email addresses go through a separate matching check."
          },
          {
            "title": "Won deals disappear into email",
            "body": "Once a customer accepts a quote, delivery staff need the agreed scope, dates and contact details. We decide which information passes to the job or ERP system, who checks the handover and what the salesperson can see afterwards."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "crm-implementation-services",
        "title": "CRM Implementation Services",
        "intro": [],
        "cards": [
          {
            "title": "CRM consulting and platform selection",
            "body": "Our CRM consultants review the steps between first contact and repeat business. We compare cloud CRM options against the activities your team actually performs, including a mobile update after a visit, a team handover and a manager’s forecast review."
          },
          {
            "title": "Pipeline and permission design",
            "body": "We configure stages, activity types, ownership rules, essential fields and views by role. A sales rep can focus on their calls and quotes while a team lead reviews overdue actions and stalled opportunities. We keep mandatory fields to information staff can reasonably know at each stage."
          },
          {
            "title": "Migration and record quality",
            "body": "We profile exports, match contacts to companies, preserve agreed notes and carry across communication preferences. We test a sample before a full transfer and reconcile open deals by owner, stage and value. Any records we cannot match go into a review list."
          },
          {
            "title": "CRM integration and follow-up",
            "body": "We connect supported website forms, calendars and business applications. When a quotation is accepted, an [automated handover](/services/ai-automation-integration) can create an internal task and alert the appropriate team. We check what happens when the same form is submitted twice or the destination is unavailable."
          },
          {
            "title": "Reporting and coaching",
            "body": "We build reports around decisions a manager can act on. Which quotes have no next activity? Which channels bring in customers who buy? Staff practise using these views in their regular sales meeting so reporting becomes part of the job."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "how-to-compare-crm-solutions-for-your-sales-process",
        "title": "How to Compare CRM Solutions for Your Sales Process",
        "intro": [],
        "cards": [
          {
            "title": "Enquiries lead to appointments",
            "body": "If your typical sale begins with an ad or a website form and leads to a consultation, [GoHighLevel CRM](/platforms/gohighlevel) is worth evaluating. Test booking, rescheduling and follow-up with your own calendars and response rules."
          },
          {
            "title": "Quotes lead to orders and deliveries",
            "body": "If a sales rep needs to see stock or pass an order to fulfilment, compare [Odoo’s sales and inventory apps](/platforms/odoo-erp) with [Frappe ERPNext](/platforms/frappe-erpnext). Demonstrate what happens to the quote after acceptance and how an amended order appears to the sales team. Our work with [Master Plumbers South Australia](/) brought customer records, HR and project management together in an ERP. It’s a useful example for teams whose customer relationship continues long after the sale."
          },
          {
            "title": "You already have a CRM",
            "body": "Look at the last ten lost or delayed deals before switching. A missing owner, a confusing stage or an unconnected form may be repairable in the software you already pay for."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "measure-which-leads-turn-into-customers",
        "title": "Measure Which Leads Turn Into Customers",
        "intro": [
          "Suppose one campaign generates 100 enquiries and five sales, while another generates 40 enquiries and eight sales. The first converts at 5% and the second at 20%. The smaller campaign wins more customers, but you still need advertising costs and deal values to judge the return.",
          "We preserve the original lead source and agree how to count repeat enquiries, reopened deals and sales still in progress. That gives your [digital marketing team](/services/digital-marketing-growth) a way to compare acquisition cost per customer for campaigns that have had the same amount of time to convert."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "how-we-roll-out-your-crm",
        "title": "How We Roll Out Your CRM",
        "intro": [],
        "cards": [],
        "steps": [
          {
            "duration": "Step 01",
            "title": "Set a baseline",
            "body": "Agree on your CRM strategy and record current measures such as time to first human response, quotes without a next activity and conversion from qualified opportunity to sale."
          },
          {
            "duration": "Step 02",
            "title": "Pilot with a small team",
            "body": "We configure one pipeline and import a representative sample. Users run a new lead, a repeat customer and a lost opportunity through it. We refine the setup where staff still need a separate spreadsheet."
          },
          {
            "duration": "Step 03",
            "title": "Migrate and check",
            "body": "Agree the final export time, move the approved data and verify totals. Test ownership, visibility and communications using test records before switching on live workflows."
          },
          {
            "duration": "Step 04",
            "title": "Hand over and review",
            "body": "We provide the agreed field definitions, routing rules, training and report guides. At the first review, we identify where staff are skipping steps and whether those steps still serve a useful purpose."
          }
        ],
        "after": [],
        "buttons": []
      }
    ],
    "faqs": [
      {
        "q": "How much does CRM implementation cost?",
        "a": "User licences are one part of the budget. Migration, data clean-up, pipeline design, integrations and training affect the project cost. A sample export with personal details removed helps us estimate the work involved."
      },
      {
        "q": "What is the difference between CRM and ERP?",
        "a": "A CRM follows relationships, opportunities and conversations. An ERP coordinates activities such as purchasing, fulfilment and finance. They can share a customer reference while keeping different teams responsible for sales and financial records."
      },
      {
        "q": "Can we bring our customer history across?",
        "a": "We check what the source can export and what the destination can import. Notes, attachments and historical activities may need separate handling. Where full migration is impractical, we can plan access to an archive."
      },
      {
        "q": "How do you handle customer privacy?",
        "a": "We map what information is collected, who needs access and how corrections and communication preferences are handled. Australian organisations can review the [Australian Privacy Principles](https://www.oaic.gov.au/privacy/australian-privacy-principles) with their adviser to determine which obligations apply to them."
      },
      {
        "q": "Can marketing and sales use the same CRM?",
        "a": "Yes, if the teams agree on shared definitions and permissions. Marketing can track the original source and communication preferences. Sales can record qualification, deal value and the reason a customer declined."
      },
      {
        "q": "How do we know the CRM is being used properly?",
        "a": "Look beyond logins. Check whether active deals have a next action, whether old quotes are being resolved and whether a colleague can answer a customer’s question from the record alone."
      }
    ],
    "cta": {
      "title": "Start With a Lead That Went Quiet",
      "text": "Tell us how the enquiry arrived, who should have followed up and where the history became difficult to find. We’ll help identify the first change worth making.",
      "buttons": [
        {
          "label": "Talk to a CRM Consultant",
          "href": "/contact"
        },
        {
          "label": "Explore Onyxera Tech’s Work",
          "href": "/our-portfolio"
        }
      ]
    }
  },
  {
    "key": "gohighlevel",
    "path": "/services/erp-crm-business-systems/gohighlevel",
    "crumbs": [
      {
        "label": "Services",
        "path": "/services"
      },
      {
        "label": "ERP, CRM & Business Systems",
        "path": "/services/erp-crm-business-systems"
      },
      {
        "label": "GoHighLevel",
        "path": "/services/erp-crm-business-systems/gohighlevel"
      }
    ],
    "metaTitle": "GoHighLevel Setup & CRM Automation | Onyxera Tech",
    "metaDescription": "Connect lead forms, pipelines, calendars and SMS in GoHighLevel. Onyxera Tech sets up and tests booking workflows for Australian businesses and agencies.",
    "eyebrow": "GOHIGHLEVEL",
    "h1": "GoHighLevel Setup Services for Lead Follow-Up and Bookings",
    "intro": [
      "A prospect books a consultation at 9 am. At 10 am, your system sends a text asking them to choose a time. By lunchtime, someone on the team has called to ask the same question.",
      "Onyxera Tech sets up GoHighLevel CRM so a booking changes what happens next. We connect the form, sales pipeline and calendar, define when follow-up should stop and make it clear when a person needs to take over."
    ],
    "buttons": [
      {
        "label": "Discuss Your GoHighLevel Setup",
        "href": "/contact"
      },
      {
        "label": "Explore Our Automation Services",
        "href": "/services/ai-automation-integration"
      }
    ],
    "shortcuts": [],
    "sections": [
      {
        "id": "what-is-gohighlevel-and-who-is-it-for",
        "title": "What Is GoHighLevel and Who Is It For?",
        "intro": [
          "GoHighLevel, also known as HighLevel or GHL, brings lead capture, contact records, sales opportunities, conversations and appointments into one platform. It’s especially useful when the next step after an enquiry is a call, quote or booking."
        ],
        "cards": [
          {
            "title": "Service businesses",
            "body": "A trade business can collect the job type and suburb, route the enquiry to the right team and give the estimator a record of what the customer requested. Staff can call back with the details in front of them."
          },
          {
            "title": "Appointment-based teams",
            "body": "A consultancy can offer the appropriate calendar for each service, let staff see booking history and give customers a clear way to change their appointment. A cancelled consultation then has a different follow-up from a completed one."
          },
          {
            "title": "Agencies managing multiple clients",
            "body": "Agencies can reuse tested GoHighLevel workflows across client sub-accounts. We review the sender identity, team access, domains, time zone, calendar and links for each client before activating a copied setup."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "what-our-gohighlevel-implementation-includes",
        "title": "What Our GoHighLevel Implementation Includes",
        "intro": [],
        "cards": [
          {
            "title": "Forms, funnels and source tracking",
            "body": "We connect compatible website and campaign forms to the correct pipeline. We capture the service requested and the original campaign where available. Our [digital marketing services](/services/digital-marketing-growth) can help align the landing page with the offer and the questions your sales team needs answered."
          },
          {
            "title": "Contacts and sales pipelines",
            "body": "We define when an enquiry creates a new contact, updates an existing one or opens another opportunity. Each stage has a clear meaning, an owner and a next action. We keep tags for useful distinctions such as service interest and avoid using them as a second pipeline."
          },
          {
            "title": "Appointment calendars",
            "body": "We configure staff availability, appointment length, buffers and time zones. Test bookings cover busy periods, a last-minute change and an appointment made from a different time zone. Staff check the result in the calendars they use every day."
          },
          {
            "title": "Email, SMS and internal notifications",
            "body": "We write the sequence around the action you want the customer to take. A message can invite an eligible lead to book, a reminder can help them attend and an internal notification can ask a team member to respond. Each has a defined trigger and stopping point."
          },
          {
            "title": "AI chat and voice handover",
            "body": "For routine questions, we can scope an assistant that uses approved service information and offers a next step. A pricing exception, complaint or question outside that information should reach a team member. We test what the person taking over can see."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "five-checks-before-a-booking-workflow-goes-live",
        "title": "Five Checks Before a Booking Workflow Goes Live",
        "intro": [],
        "cards": [],
        "steps": [
          {
            "duration": "Step 01",
            "title": "The same person submits twice",
            "body": "We submit the form twice using a test contact. The team should see the new activity without receiving two identical follow-up tasks. A genuinely different service request should still be visible."
          },
          {
            "duration": "Step 02",
            "title": "The prospect replies before booking",
            "body": "HighLevel’s [Stop on Response setting](https://help.gohighlevel.com/support/solutions/articles/48001239875) applies to the workflow that sent the message. We also check other active sequences, pause conflicting follow-up and assign the conversation to someone who can answer."
          },
          {
            "duration": "Step 03",
            "title": "The prospect books a time",
            "body": "We check that the invitation sequence ends, the opportunity moves to the intended stage and the confirmation contains the correct time and location. The assigned team member should see the booking without needing to re-enter it."
          },
          {
            "duration": "Step 04",
            "title": "The appointment changes",
            "body": "We reschedule a test appointment, then cancel it. The old reminder should never go out. Appointment-based triggers can run again for a new appointment, so we check each booking separately, including two valid appointments for the same customer."
          },
          {
            "duration": "Step 05",
            "title": "The contact opts out",
            "body": "We test the unsubscribe route and confirm the affected marketing stops. For Australian campaigns, we map consent records, sender details and unsubscribe handling against [ACMA’s guidance on commercial messages](https://www.acma.gov.au/avoid-sending-spam). We keep booking information separate from promotional offers."
          }
        ],
        "after": [],
        "buttons": []
      },
      {
        "id": "how-we-set-up-or-repair-an-account",
        "title": "How We Set Up or Repair an Account",
        "intro": [],
        "cards": [
          {
            "title": "Review what is running",
            "body": "For an existing account, we trace one test enquiry through forms, workflows, calendars and conversation history. We record which actions fire, where they overlap and where an opportunity is left waiting. For a new setup, we map the same journey before building it."
          },
          {
            "title": "Pilot one lead source",
            "body": "Start with a single service and calendar. We test the full journey with internal contacts, review message wording with your team and check that replies arrive in a monitored inbox. Wider rollout follows once the pilot behaves as agreed."
          },
          {
            "title": "Hand over the controls",
            "body": "The handover can include a workflow map, trigger and exit rules, message templates, test results and instructions for pausing a sequence. We agree who owns future changes and which issues are covered by ongoing GoHighLevel support."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "find-the-biggest-gap-between-enquiry-and-sale",
        "title": "Find the Biggest Gap Between Enquiry and Sale",
        "intro": [
          "Imagine 80 eligible enquiries lead to 32 bookings, 24 attended calls and six sales. The booking rate is 40%, the attendance rate is 75% and the close rate on attended calls is 25%. Each points to a different question.",
          "If people book but miss the appointment, inspect reminder timing and rescheduling. If people attend but rarely buy, review the offer and qualification questions with the sales team. Decide which step to improve before spending more on traffic."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      }
    ],
    "faqs": [
      {
        "q": "How much does GoHighLevel cost in Australia?",
        "a": "[GoHighLevel pricing](https://www.gohighlevel.com/pricing) covers the platform plans. Allow for applicable messaging, phone, AI and add-on charges, plus implementation and support. Check the billing currency and expected usage before comparing monthly costs."
      },
      {
        "q": "Can we keep our website?",
        "a": "Yes, where the site supports the required forms, embeds or connections. We can assess your existing enquiry form and test the information it sends before recommending any change to the page."
      },
      {
        "q": "Can you fix duplicate messages without rebuilding the account?",
        "a": "Often. We check the contact’s workflow history, re-entry settings and other campaigns that could send the same message. Testing a single change at a time makes it easier to isolate the cause."
      },
      {
        "q": "Can we migrate from another CRM?",
        "a": "We review available exports, contact identifiers, open opportunities and communication preferences. An import should preserve suppression choices. Any records with unclear marketing permission stay out of promotional sequences while they are reviewed."
      },
      {
        "q": "Will GoHighLevel replace our ERP?",
        "a": "It can manage the enquiry and booking process. For stock, purchasing or production, we assess whether a connection to [Odoo ERP](/platforms/odoo-erp) or [ERPNext](/platforms/frappe-erpnext) would serve the operational team better."
      },
      {
        "q": "Do you offer support after setup?",
        "a": "We can agree a support scope for workflow changes, calendar issues, staff onboarding and performance reviews. We identify which changes your team can make directly and which issues may need the platform provider."
      }
    ],
    "cta": {
      "title": "Show Us the Message That Should Have Stopped",
      "text": "Tell us which form a lead used, what they did next and which message arrived at the wrong time. A redacted example is enough to start tracing the workflow.",
      "buttons": [
        {
          "label": "Request a GoHighLevel Workflow Review",
          "href": "/contact"
        },
        {
          "label": "See Our Client Projects",
          "href": "/our-portfolio"
        }
      ]
    }
  },
  {
    "key": "business-management-systems",
    "path": "/services/erp-crm-business-systems/business-management-systems",
    "crumbs": [
      {
        "label": "Services",
        "path": "/services"
      },
      {
        "label": "ERP, CRM & Business Systems",
        "path": "/services/erp-crm-business-systems"
      },
      {
        "label": "Business Management Systems",
        "path": "/services/erp-crm-business-systems/business-management-systems"
      }
    ],
    "metaTitle": "Business Management Software Australia | Onyxera Tech",
    "metaDescription": "Choose business management software for jobs, scheduling and approvals. Onyxera Tech connects your teams, field records and invoicing in Australia.",
    "eyebrow": "BUSINESS MANAGEMENT SYSTEMS",
    "h1": "Business Management Software for Jobs, Projects and Approvals",
    "intro": [
      "Your team finished the job on Friday. It’s now Wednesday and the invoice is still waiting for a signed worksheet, a parts list and someone to confirm the extra hour on site.",
      "Onyxera Tech helps businesses organise the work between an accepted quote and an invoice. We configure existing business management software, connect the tools you want to keep or build a tailored application for the parts of the job your current system cannot handle."
    ],
    "buttons": [
      {
        "label": "Discuss Your Business Management System",
        "href": "/contact"
      },
      {
        "label": "See a Custom Dashboard Project",
        "href": "/our-portfolio/snowads"
      }
    ],
    "shortcuts": [],
    "sections": [
      {
        "id": "what-should-a-business-management-system-do",
        "title": "What Should a Business Management System Do?",
        "intro": [
          "A business management system gives staff a shared record of work, responsibilities and decisions. For a field team that might be a job card. For a consultancy it could be a project with milestones, approved hours and a client sign-off.",
          "Start with a question people ask several times a day. “Can we invoice this job?” is a good one. The answer should show what is complete, what is missing and who can resolve it without a round of phone calls."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "buy-connect-or-build-your-business-management-software",
        "title": "Buy, Connect or Build Your Business Management Software?",
        "intro": [],
        "cards": [
          {
            "title": "Choose an existing product for a standard process",
            "body": "If your team needs scheduling, job notes, time tracking and invoices, trial a product that already covers those tasks. Give a dispatcher and a field worker the same job to complete. Watch for the point where either person switches to paper or a spreadsheet. The [Australian Government’s guide to digital tools](https://business.gov.au/online-and-digital/digital-tools-for-business) is a useful starting point for comparing options. For small business management software, include setup time, staff training and the cost of exporting your data when you compare plans."
          },
          {
            "title": "Connect applications that work well separately",
            "body": "You may be happy with your quoting and accounting software, yet still copy the same details between them. An integrated business management system can pass approved work to accounts and return the invoice reference to the job. We check what each application supports before designing the connection."
          },
          {
            "title": "Build a tailored tool for a specialist workflow",
            "body": "A service business might need inspection records linked to assets across several customer sites, with different approval requirements for each contract. Our [custom software development team](/services/software-application-development) can build that part of the process and leave routine accounting in the existing package."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "what-your-teams-can-manage-in-one-place",
        "title": "What Your Teams Can Manage in One Place",
        "intro": [],
        "cards": [
          {
            "title": "Job scheduling and resource allocation",
            "body": "Give coordinators a view of upcoming work, staff availability and equipment needs. If a job moves, show which bookings it affects and who needs to tell the customer. Staff in the field can see the latest assignment and relevant site notes."
          },
          {
            "title": "Project costs and variations",
            "body": "Track estimated hours, actual time, parts and approved changes against the original scope. When a customer requests extra work, record who authorised it and whether it changes the budget or delivery date."
          },
          {
            "title": "Stock, purchasing and outstanding orders",
            "body": "Link materials to the jobs that need them. When a supplier delivers only part of an order, flag which jobs can proceed and which are waiting for parts. If purchasing and inventory are the main challenge, compare [Odoo ERP](/platforms/odoo-erp) and [Frappe ERPNext](/platforms/frappe-erpnext)."
          },
          {
            "title": "Customer and staff portals",
            "body": "Customers may need to approve work, upload a document or check progress. Staff need their own view of assigned jobs, notes and deadlines. We define which records each role can view or update and test those boundaries with separate accounts."
          },
          {
            "title": "Management reporting",
            "body": "A useful dashboard lets someone act on a number. Select “completed jobs awaiting approval” and see the job reference, amount, missing evidence and responsible person. We link summary figures to individual records wherever the source permits."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "how-a-completed-job-becomes-an-invoice",
        "title": "How a Completed Job Becomes an Invoice",
        "intro": [],
        "cards": [
          {
            "title": "The technician finishes on site",
            "body": "The technician records time, materials and the completion note against the job. A required sign-off is missing, so the job appears in the supervisor’s review queue. The scheduling team can still see that the site visit is complete."
          },
          {
            "title": "The supervisor checks a variation",
            "body": "An additional hour falls outside the quoted scope. The supervisor checks the customer’s approval and either releases the charge or returns it with a reason. The original quote stays available for comparison."
          },
          {
            "title": "Accounts receives an approved job",
            "body": "The system prepares the agreed billing details for review. Once accounts records the invoice, its reference returns to the job. If the transfer fails, staff can check the status before trying again and avoid billing twice."
          },
          {
            "title": "The manager can pinpoint the delay",
            "body": "Measure the time from completion to approval separately from the time between approval and invoicing. If most of the delay happens before approval, an [automated reminder](/services/ai-automation-integration) to the right supervisor may help more than a new accounting package."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "business-management-systems-we-ve-worked-on",
        "title": "Business Management Systems We’ve Worked On",
        "intro": [],
        "cards": [
          {
            "title": "Separate workspaces for publishers and administrators",
            "body": "For [SnowAds](/our-portfolio/snowads), Onyxera Tech developed a dashboard where publishers could submit websites, review earnings and request payments. Administrators had a separate view to approve submissions and manage those requests. Both sides needed access to the same process with different responsibilities."
          },
          {
            "title": "Document processing connected to existing software",
            "body": "In a [tax document automation project](/our-portfolio/tax-document-automation), the team built a workflow to classify incoming files, extract relevant information and transfer it to the client’s existing tax software. The client could keep the specialist application at the centre of the process."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "how-we-plan-your-first-release",
        "title": "How We Plan Your First Release",
        "intro": [],
        "cards": [],
        "steps": [
          {
            "duration": "Step 01",
            "title": "Observe a real handover",
            "body": "Bring a recent job that went smoothly and one that got stuck. We map the people, documents and decisions involved. Together we choose a baseline measure, such as the number of completed jobs waiting for approval at the end of each week."
          },
          {
            "duration": "Step 02",
            "title": "Test a working example",
            "body": "We configure a trial or build a prototype. A coordinator, team member and manager complete the same job in sequence. Their feedback tells us which fields are necessary and where the process still relies on a phone call."
          },
          {
            "duration": "Step 03",
            "title": "Connect records and pilot the change",
            "body": "We agree which application owns customer, job and invoice records. A small pilot tests the permissions, import, reports and error handling. Staff confirm that outstanding work is accounted for before the wider rollout."
          },
          {
            "duration": "Step 04",
            "title": "Hand over and review",
            "body": "We provide the agreed process guide, administrator notes and training. Compare the first full cycle with the baseline, review any new delays and decide whether another department would benefit from joining the system."
          }
        ],
        "after": [],
        "buttons": []
      }
    ],
    "faqs": [
      {
        "q": "What is the best business management software for a small business?",
        "a": "Start with the task that takes the most administration. A small trade team might prioritise mobile job cards and scheduling. A consultancy may need time budgets and milestone billing. Trial the most difficult common job before buying licences."
      },
      {
        "q": "How is business management software different from ERP or CRM?",
        "a": "CRM usually handles customer relationships and sales. ERP connects core records such as purchasing, inventory and finance. Business management software can cover a more focused operational need, such as allocating jobs, recording inspections or approving work."
      },
      {
        "q": "How much does a tailored system cost?",
        "a": "Pricing depends on the number of workflows, user roles, devices, integrations and records to migrate. We can separate the cost of a first release from optional features and ongoing hosting, licences and maintenance."
      },
      {
        "q": "Will the system work on phones or without reception?",
        "a": "We review the devices staff use and the conditions they work in. Offline entry needs a plan for local storage, synchronisation and conflicting updates. Include a real low-coverage scenario in the pilot if field staff depend on it."
      },
      {
        "q": "Can we start with one team and add locations later?",
        "a": "Yes. Define location codes, permissions and shared reporting rules early. A second branch can then use the same core process while keeping its own staff assignments and approval limits."
      },
      {
        "q": "What happens to our spreadsheets?",
        "a": "We identify which sheets contain records worth migrating and which are calculations or reports. We test the import, compare totals and retain agreed historical copies so staff can check older decisions."
      }
    ],
    "cta": {
      "title": "Which Job Is Still Waiting to Be Invoiced?",
      "text": "Tell us what’s holding it up, who needs to act and which tools are involved. We’ll help you compare a change to your current setup with an integration or a purpose-built application.",
      "buttons": [
        {
          "label": "Plan Your First Workflow Review",
          "href": "/contact"
        },
        {
          "label": "Explore Our Portfolio",
          "href": "/our-portfolio"
        }
      ]
    }
  },
  {
    "key": "ai-integration",
    "path": "/services/ai-automation-integration",
    "crumbs": [
      {
        "label": "Services",
        "path": "/services"
      },
      {
        "label": "AI, Automation & Integration",
        "path": "/services/ai-automation-integration"
      }
    ],
    "metaTitle": "Automation Services, AI & System Integration | Onyxera Tech",
    "metaDescription": "Reduce manual work and connect business systems with Onyxera Tech’s automation services. Explore AI, RPA, workflow automation and system integration.",
    "eyebrow": "AI, AUTOMATION & INTEGRATION",
    "h1": "Automation Services That Make Everyday Work Easier",
    "intro": [
      "Repetitive tasks, disconnected applications and long approval chains can take time away from the work your team actually needs to do. Our automation services help identify those bottlenecks and design practical ways to reduce manual effort, improve consistency and connect existing tools.",
      "Onyxera Tech combines AI automation, business process automation, robotic process automation and system integration around real operational requirements. We evaluate where intelligent automation services add value and where a straightforward rules-based workflow is more dependable. The goal is useful automation your team can understand, manage and improve."
    ],
    "buttons": [
      {
        "label": "Discuss Your Automation Requirements",
        "href": "/contact"
      },
      {
        "label": "View Our Portfolio",
        "href": "/our-portfolio"
      }
    ],
    "shortcuts": [],
    "sections": [
      {
        "id": "where-is-manual-work-slowing-your-business-down",
        "title": "Where Is Manual Work Slowing Your Business Down?",
        "intro": [
          "Automation starts with observing the process, not choosing an AI tool. Understanding the work helps establish what can be automated safely and which decisions still require people."
        ],
        "cards": [
          {
            "title": "Repetitive data entry and document handling",
            "body": "Staff may spend hours copying information between forms, invoices, spreadsheets and systems. Identify formats, validation requirements and exceptions before automating capture."
          },
          {
            "title": "Slow approvals and inconsistent handoffs",
            "body": "Tasks can stall when responsibilities or next steps are unclear. Map the workflow, define triggers and establish who handles exceptions."
          },
          {
            "title": "Information trapped in disconnected tools",
            "body": "Customer, order and reporting information may be spread across applications. Connect appropriate data flows while respecting permissions and record ownership."
          },
          {
            "title": "Customer enquiries that need attention",
            "body": "Repeated follow-ups, routing and support requests can create delays. Define suitable automated interactions and when a conversation should reach a team member."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "automation-solutions-across-your-business",
        "title": "Automation Solutions Across Your Business",
        "intro": [
          "Our capabilities span intelligent task handling, process redesign, workflow orchestration and system connectivity. Each service addresses a different type of operational challenge."
        ],
        "cards": [
          {
            "title": "AI Automation",
            "body": "Our AI automation services help interpret unstructured information, classify documents and support routine customer or operational tasks. We assess model suitability, input quality, validation and human review before using AI within a business-critical process.",
            "href": "/services/ai-automation-integration/ai-automation"
          },
          {
            "title": "Business Process Automation",
            "body": "Business process automation examines the complete process rather than one isolated task. We map steps, approvals, responsibilities and handoffs across functions such as finance, sales and people operations, identifying changes that reduce recurring manual effort.",
            "href": "/services/ai-automation-integration/business-process-automation"
          },
          {
            "title": "RPA",
            "body": "Robotic process automation (RPA) can perform predictable, rules-based interactions with applications. Our robotic process automation services assess task stability, available interfaces and exception handling before designing a workflow that supports reliable repetitive execution.",
            "href": "/services/ai-automation-integration/rpa"
          },
          {
            "title": "Workflow Automation",
            "body": "Workflow automation connects events, actions, approvals and notifications across suitable tools, including n8n where appropriate. AI workflow automation can help interpret inputs, while defined rules, monitoring and human review support dependable execution.",
            "href": "/services/ai-automation-integration/workflow-automation"
          },
          {
            "title": "System Integration",
            "body": "Our system integration and data integration services connect existing ERP, CRM, applications and business data around operational workflows. We evaluate information that needs to move, available interfaces and handling of errors, duplicate records and permissions.",
            "href": "/services/ai-automation-integration/system-integration"
          },
          {
            "title": "Customer Engagement Automation",
            "body": "Connect lead routing, follow-up, customer service automation and routine support requests with the systems your team uses. We design appropriate triggers, customer communication and escalation rules so automated interactions support a consistent customer journey.",
            "href": "/services/ai-automation-integration/customer-engagement-automation"
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "what-makes-an-automation-worth-implementing",
        "title": "What Makes an Automation Worth Implementing?",
        "intro": [
          "The value of automation depends on the process, its frequency and the consequences of errors. We assess opportunities against practical considerations before building."
        ],
        "cards": [
          {
            "title": "Process mapping and opportunity prioritisation",
            "body": "Identify tasks, inputs, people, systems and exceptions. Compare time spent, error risks and implementation effort to prioritise workflows with a clear purpose."
          },
          {
            "title": "AI where it adds value",
            "body": "Rules-based automation is often sufficient for predictable work. AI may be useful for interpreting documents or other less structured inputs, but needs suitable validation and oversight."
          },
          {
            "title": "Reliable workflows and clear exceptions",
            "body": "Plan retry behaviour, alerts, access controls and steps staff should take if a workflow cannot complete. Test typical and exceptional cases before relying on automation."
          },
          {
            "title": "Measurement, documentation and ownership",
            "body": "Establish baseline measures for time, processing consistency or error rates. Depending on scope, provide tested workflows, runbook documentation, team enablement and agreed stabilisation support."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "from-manual-processes-to-tested-automation",
        "title": "From Manual Processes to Tested Automation",
        "intro": [],
        "cards": [],
        "steps": [
          {
            "duration": "Step 01",
            "title": "Understand the work",
            "body": "Review the real workflow, people, systems and information being processed. Identify repetitive steps and exceptions."
          },
          {
            "duration": "Step 02",
            "title": "Prioritise the opportunity",
            "body": "Assess potential time savings, operational risks, data availability and implementation effort. Agree an initial workflow and success criteria."
          },
          {
            "duration": "Step 03",
            "title": "Build and test the automation",
            "body": "Configure or develop the agreed workflow and integrations. Test representative inputs, failure scenarios and human review steps."
          },
          {
            "duration": "Step 04",
            "title": "Launch and improve",
            "body": "Introduce the workflow with agreed documentation and support. Review performance against the baseline and identify further opportunities."
          }
        ],
        "after": [],
        "buttons": []
      },
      {
        "id": "automation-applied-to-real-business-workflows",
        "title": "Automation Applied to Real Business Workflows",
        "intro": [],
        "cards": [
          {
            "title": "Tax Document Automation — Intelligent Document Processing",
            "body": "A tax and accounting client needed to reduce manual document handling. The workflow extracted information from financial documents and transferred structured data into tax software, with processing and audit-trail requirements considered.",
            "href": "/our-portfolio/tax-document-automation"
          },
          {
            "title": "ERP Integration Automation — Connected Operations",
            "body": "A modular integration layer connected an existing ERP to shipping, Microsoft 365 and document-processing services, illustrating how automation can extend useful systems without replacing them.",
            "href": "/our-portfolio/erp-integration-automation"
          },
          {
            "title": "Ecommerce Product Discovery — Contextual Recommendations",
            "body": "A behaviour-driven recommendation engine supported personalised product discovery within an online shopping experience. Its modular design demonstrates a recommendation use case focused on a specific customer need.",
            "href": "/our-portfolio/ecommerce-product-discovery"
          }
        ],
        "steps": [],
        "after": [],
        "buttons": [
          {
            "label": "Explore Our Portfolio",
            "href": "/our-portfolio"
          }
        ]
      },
      {
        "id": "practical-automation-not-technology-for-its-own-sake",
        "title": "Practical Automation, Not Technology for Its Own Sake",
        "intro": [
          "We assess the process before recommending AI or automation tools. Our approach considers task value, available data, risk of incorrect outputs and the responsibilities of people operating the workflow. Connected expertise in software, business systems and security supports projects where interfaces, access controls or existing applications need attention.",
          "Learn more [about Onyxera Tech](/about) and the business-first philosophy behind our work."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "connect-automation-with-your-existing-digital-systems",
        "title": "Connect Automation With Your Existing Digital Systems",
        "intro": [
          "Successful automation often depends on reliable software interfaces, well-configured business systems and appropriate protection of information. Our connected technology capabilities help plan these dependencies together.",
          "Explore [all services](/services) or visit the [Onyxera Tech homepage](/) to discover how our digital capabilities work together."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": [
          {
            "label": "ERP, CRM & Business Systems",
            "href": "/services/erp-crm-business-systems"
          },
          {
            "label": "Software & Application Development",
            "href": "/services/software-application-development"
          },
          {
            "label": "Digital Marketing & Growth",
            "href": "/services/digital-marketing-growth"
          },
          {
            "label": "Cybersecurity & Data Protection",
            "href": "/services/cybersecurity-data-protection"
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "How do I know which processes should be automated?",
        "a": "Start with recurring tasks that consume time, involve predictable rules or create frequent handoffs. We assess process, data, frequency, exceptions and potential value before recommending automation."
      },
      {
        "q": "Do we need AI for every automated workflow?",
        "a": "No. Conventional rules and integrations can be more appropriate for predictable tasks. AI can help with less structured inputs such as documents or customer messages, provided suitable checks and human oversight are in place."
      },
      {
        "q": "Can you connect the software we already use?",
        "a": "Where suitable interfaces are available, we can connect existing applications. We assess data requirements, permissions and dependencies to determine the most practical approach."
      },
      {
        "q": "How do you measure the benefits of automation?",
        "a": "We establish baseline measures such as time per task, processing volume, error rates or delays. After implementation, agreed measurements help assess improvement and identify adjustments."
      },
      {
        "q": "What happens if automation makes an error or stops working?",
        "a": "Exception handling, alerts and review steps can be included. The response depends on workflow risk and scope. We discuss responsibilities, documentation and support before launch."
      },
      {
        "q": "Will automation replace our existing team or processes?",
        "a": "Automation is intended to support a defined business workflow. Repetitive steps may be reduced, while decisions, unusual cases and interactions may still need people. We assess responsibilities as part of design."
      }
    ],
    "cta": {
      "title": "Give Your Team More Time for the Work That Matters",
      "text": "Describe the repetitive tasks, disconnected systems or delays affecting your operations. We can help identify automation opportunities and discuss a practical first workflow.",
      "buttons": [
        {
          "label": "Discuss Your Automation Requirements",
          "href": "/contact"
        },
        {
          "label": "View Our Portfolio",
          "href": "/our-portfolio"
        }
      ]
    }
  },
  {
    "key": "ai-automation",
    "path": "/services/ai-automation-integration/ai-automation",
    "crumbs": [
      {
        "label": "Services",
        "path": "/services"
      },
      {
        "label": "AI, Automation & Integration",
        "path": "/services/ai-automation-integration"
      },
      {
        "label": "AI Automation",
        "path": "/services/ai-automation-integration/ai-automation"
      }
    ],
    "metaTitle": "AI Automation Agency Australia | Onyxera Tech",
    "metaDescription": "Turn emails and PDFs into usable business records. Our AI automation agency helps Australian teams test accuracy and connect AI to existing software.",
    "eyebrow": "AI AUTOMATION",
    "h1": "An AI Automation Agency for Australian Businesses",
    "intro": [
      "A supplier emails a revised quote. The PDF shows the new price, the email changes the delivery date and the old quote is still attached. Which details should your team enter into the job record?",
      "Onyxera Tech builds AI automation solutions for work like this. We help your team identify the current document, extract the details that matter and flag conflicting information for a person to check. The approved result can go straight into the software you already use."
    ],
    "buttons": [
      {
        "label": "Discuss an AI Automation Project",
        "href": "/contact"
      },
      {
        "label": "See Our Document Processing Case Study",
        "href": "/our-portfolio/tax-document-automation"
      }
    ],
    "shortcuts": [],
    "sections": [
      {
        "id": "where-does-ai-automation-add-value",
        "title": "Where Does AI Automation Add Value?",
        "intro": [
          "AI automation uses a model to interpret information such as free text, images or documents, then passes the result to a business process. To find a good candidate, look at what a colleague has to read before deciding what to do next.",
          "If every order arrives in the same spreadsheet with a reliable product code, a lookup may do the job. If customers describe the same fault in dozens of ways, a model can help group those requests and suggest the right destination. We compare both approaches before you invest."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "ai-automation-services-we-offer",
        "title": "AI Automation Services We Offer",
        "intro": [],
        "cards": [
          {
            "title": "Document classification and data extraction",
            "body": "We separate document types, capture agreed fields and show the reviewer where the information came from. For a supplier quote, that might mean the quote number, revision, item, quantity and unit price. A missing page or conflicting total can hold the record for review."
          },
          {
            "title": "Enquiry sorting and service desk support",
            "body": "An email headed “Delivery issue” might ask for a new address, report damage or request a refund. We design categories with your support team and test them against real variations in language. A message containing two requests should keep both visible to the person who takes it on."
          },
          {
            "title": "Draft responses based on approved material",
            "body": "An assistant can prepare a reply using your current service information, product guides or internal procedures. We define which sources it can use and when it should ask for help. A team member can check the supporting passage before sending a reply that affects a customer."
          },
          {
            "title": "AI integration services",
            "body": "We connect approved outputs to the appropriate CRM, ERP or service desk. For example, a draft enquiry summary can appear beside the original message in [GoHighLevel](/platforms/gohighlevel). Where your application needs a dedicated review screen, our [software development team](/services/software-application-development) can build it."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "what-a-useful-ai-pilot-should-show-you",
        "title": "What a Useful AI Pilot Should Show You",
        "intro": [
          "Imagine a distributor receives three versions of a supplier quote. The pilot should demonstrate how the system handles an awkward case as clearly as it handles a clean PDF."
        ],
        "cards": [
          {
            "title": "Which version did it use?",
            "body": "We show the source file and revision behind each proposed update. If the latest email contradicts the attachment, the buyer sees the discrepancy before the purchase record changes."
          },
          {
            "title": "What did it read correctly?",
            "body": "We compare each extracted field with a reference answer agreed by your team. A correct supplier name does little to offset a misplaced decimal in the unit price. We report errors in commercially important fields separately."
          },
          {
            "title": "When did it ask for help?",
            "body": "A useful system can leave a field blank when the evidence is missing. We count cases sent for review, cases that slipped through incorrectly and time spent checking the output. Those figures show how much work remains for staff."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "how-we-build-and-assess-ai-process-automation",
        "title": "How We Build and Assess AI Process Automation",
        "intro": [],
        "cards": [],
        "steps": [
          {
            "duration": "Step 01",
            "title": "Establish the current workload",
            "body": "We measure handling time, volumes and common corrections. Together we select a task with a clear output and decide what level of error would make the pilot unsuitable for live use."
          },
          {
            "duration": "Step 02",
            "title": "Compare tools on the same examples",
            "body": "We test suitable AI automation tools against a simpler alternative, such as a template or fixed rule. We keep a set of examples aside for a final assessment so the result reflects how well the system handles unfamiliar inputs."
          },
          {
            "duration": "Step 03",
            "title": "Run alongside your team",
            "body": "The pilot proposes results while staff continue using the existing process. We review disagreements with the people who do the work and refine the instructions, checks and handover points."
          },
          {
            "duration": "Step 04",
            "title": "Release a defined task",
            "body": "We agree which outputs can proceed automatically, which require sign-off and who can pause the service. Handover can include the test results, a record of model and configuration choices, a review guide and examples to rerun after changes."
          }
        ],
        "after": [],
        "buttons": []
      },
      {
        "id": "how-we-approach-privacy-and-human-review",
        "title": "How We Approach Privacy and Human Review",
        "intro": [
          "Before using business records, we map what the model receives, where results are stored and who can access them. For an initial evaluation, synthetic or redacted examples can answer many of the practical questions.",
          "The [OAIC’s guidance on commercial AI products](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/guidance-on-privacy-and-the-use-of-commercially-available-ai-products) recommends keeping personal information, especially sensitive information, out of publicly available generative AI tools. We review provider terms and data handling with the people responsible for privacy in your organisation.",
          "For teams formalising their oversight, the [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework) offers a voluntary reference for evaluating risks. In a project, that can translate into a named reviewer, documented acceptance criteria and a way to report and correct errors."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "how-a-tax-team-reduced-document-processing-time",
        "title": "How a Tax Team Reduced Document Processing Time",
        "intro": [
          "In our [tax document automation project](/our-portfolio/tax-document-automation), incoming files included receipts, invoices and tax forms. We combined optical character recognition with classification and extraction, then connected the results to Drake tax software. Checks flagged unusual records for staff attention.",
          "The project report recorded an 80% reduction in document processing time. To estimate what’s possible in your business, we would first measure your document mix, the quality of incoming files and how often staff need to intervene."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      }
    ],
    "faqs": [
      {
        "q": "What should I look for in an AI automation agency?",
        "a": "Ask to see how the team tests a difficult example, measures errors and hands control back to staff. A useful proposal explains exactly which business record will change, who approves it and how you can check the result later."
      },
      {
        "q": "How much does AI automation cost?",
        "a": "The project budget depends on input formats, integration work, review screens and testing. Running costs can include model usage, document processing, hosting and staff review. We estimate the cost per completed item at your expected volume."
      },
      {
        "q": "Do we need to train our own AI model?",
        "a": "Often an existing model, carefully chosen examples and clear validation rules are enough for a pilot. Custom training becomes worth exploring when tests show a persistent gap and you have suitable data to address it."
      },
      {
        "q": "Can you work with our existing CRM or ERP?",
        "a": "Yes, where the platform permits the required access. We check available interfaces, field definitions and permissions. Your staff can review a proposed update before it reaches the live customer or order record."
      },
      {
        "q": "How do you prevent an AI assistant from inventing an answer?",
        "a": "We restrict the information it can draw on, ask it to point to supporting material and route unsupported questions for review. These measures reduce the risk. They cannot guarantee that every answer is correct."
      },
      {
        "q": "Can we automate a task without using AI?",
        "a": "Yes. If the input is consistent and the decision can be written as a clear rule, our [business automation services](/services/ai-automation-integration) can help you evaluate a simpler approach."
      }
    ],
    "cta": {
      "title": "Bring Us an Example That Takes Too Long to Read",
      "text": "Describe the information arriving in your inbox, what staff need to extract and what a correct result looks like. A fictional example is enough to start the conversation.",
      "buttons": [
        {
          "label": "Plan an AI Automation Pilot",
          "href": "/contact"
        },
        {
          "label": "Explore Our Client Work",
          "href": "/our-portfolio"
        }
      ]
    }
  },
  {
    "key": "business-process-automation",
    "path": "/services/ai-automation-integration/business-process-automation",
    "crumbs": [
      {
        "label": "Services",
        "path": "/services"
      },
      {
        "label": "AI, Automation & Integration",
        "path": "/services/ai-automation-integration"
      },
      {
        "label": "Business Process Automation",
        "path": "/services/ai-automation-integration/business-process-automation"
      }
    ],
    "metaTitle": "Business Process Automation Australia | Onyxera Tech",
    "metaDescription": "Find where jobs stall between sales, delivery and accounts. Our business process automation services connect Australian teams from quote to invoice.",
    "eyebrow": "BUSINESS PROCESS AUTOMATION",
    "h1": "Business Process Automation for Australian Teams",
    "intro": [
      "It takes your coordinator five minutes to set up a new job. It takes the business three days to start it. The signed quote is in sales, the site address is in someone’s email and scheduling is waiting for a deposit update.",
      "Onyxera Tech helps businesses shorten the time between a customer saying yes and the work getting done. We trace the delays across departments, remove steps that serve no purpose and automate the handovers your team needs to keep."
    ],
    "buttons": [
      {
        "label": "Book a Process Review",
        "href": "/contact"
      },
      {
        "label": "Explore Our Automation Services",
        "href": "/services/ai-automation-integration"
      }
    ],
    "shortcuts": [],
    "sections": [
      {
        "id": "what-is-business-process-automation",
        "title": "What Is Business Process Automation?",
        "intro": [
          "Business process automation uses software to carry out repeatable parts of a business activity from start to finish. It connects the people, records and decisions involved in producing an outcome, such as onboarding a customer, fulfilling an order or completing a service job.",
          "Consider a new customer account. A welcome email is one task. Getting the customer ready for their first delivery may also require an approved account, a confirmed address, a price list and a delivery slot. The process is complete when the customer can actually place and receive an order."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "which-business-process-should-you-automate-first",
        "title": "Which Business Process Should You Automate First?",
        "intro": [],
        "cards": [
          {
            "title": "Look for work that waits in a queue",
            "body": "List the jobs that sat untouched yesterday. Were they missing information, waiting for a decision or simply invisible to the next team? Each cause calls for a different change. A reminder won’t help a scheduler who still needs the site address."
          },
          {
            "title": "Count repeat handling",
            "body": "Follow a customer name, product code or job number from the first form to the final invoice. Each time a colleague copies it, check whether the receiving application can use the original record. One agreed job reference can save several rounds of checking."
          },
          {
            "title": "Check how often the rules change",
            "body": "A stable process with frequent, predictable transactions is a good place to start. If managers regularly disagree about who should approve a request, settle that decision first. Our business process automation consulting work helps you document those choices."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "business-automation-for-tradies-and-service-businesses",
        "title": "Business Automation for Tradies and Service Businesses",
        "intro": [
          "For a plumbing or electrical business, the biggest opportunity might sit between quoting and scheduling. Here’s how a job could move through the business after a customer accepts the estimate."
        ],
        "cards": [
          {
            "title": "Turn an accepted quote into a complete job",
            "body": "The office receives a job record with the accepted scope, address, contact and access instructions. If a required detail is missing, the coordinator gets a specific request to resolve it. The customer can avoid repeating information already supplied."
          },
          {
            "title": "Reserve the right people and materials",
            "body": "The scheduler sees the required skills, expected duration and availability of key parts. Where stock comes from [Odoo](/platforms/odoo-erp) or [ERPNext](/platforms/frappe-erpnext), a supported connection can flag a shortage before a team is sent to site."
          },
          {
            "title": "Handle extra work while the team is on site",
            "body": "The technician records the requested change against the original job. The coordinator can see who approved the variation, which price was agreed and whether the booking needs more time. A disputed item stays open for review."
          },
          {
            "title": "Give accounts a job ready to invoice",
            "body": "Once the evidence is complete, accounts receives the agreed labour, parts and approved extras. The customer’s invoice reference appears against the job so the office can answer a billing question without searching through messages."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "other-business-process-automation-services",
        "title": "Other Business Process Automation Services",
        "intro": [],
        "cards": [
          {
            "title": "Customer and employee onboarding",
            "body": "A confirmed start date can set tasks for several teams. We define who collects information, who prepares equipment and who checks readiness. If the date changes, outstanding tasks move with it and completed work stays recorded."
          },
          {
            "title": "Purchasing and supplier management",
            "body": "We connect requests, authorisation, ordering and goods received. A short delivery goes to the buyer responsible for the outstanding quantity. Staff can identify what remains open even when one order arrives in several shipments."
          },
          {
            "title": "Returns and service requests",
            "body": "Customer service records the issue, operations confirms receipt and the authorised person decides how to resolve it. The customer can receive a progress update while the team retains a clear history of the decision."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "is-the-saving-worth-the-cost",
        "title": "Is the Saving Worth the Cost?",
        "intro": [
          "Suppose your team handles 300 jobs a month and spends 12 minutes per job copying and checking details. That’s 60 hours. If a pilot cuts handling to five minutes, the same volume takes 25 hours. Allow another five hours for exceptions and maintenance, and the estimated capacity released is 30 hours per month.",
          "At an illustrative labour cost of A$45 an hour, those 30 hours represent A$1,350 of staff capacity. Cash savings depend on whether overtime or other spending actually falls. Deduct software, support and implementation costs before deciding whether to proceed.",
          "For a sales team, the better measure might be how many accepted quotes reach scheduling on the same day. We agree on a measure that reflects the original delay."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "what-you-receive-from-a-process-review",
        "title": "What You Receive From a Process Review",
        "intro": [],
        "cards": [
          {
            "title": "A map of the work as it happens",
            "body": "We walk through recent cases with the people doing the work. We mark waiting time, duplicate entries, approval points and the reason each exception went back to a colleague."
          },
          {
            "title": "A shortlist of changes in priority order",
            "body": "Our recommendations separate changes you can make immediately from work requiring software. We compare the expected benefit, implementation effort, running cost and person responsible for each change. The [Australian Government’s guide to digital tools](https://business.gov.au/online-and-digital/digital-tools-for-business) is useful when comparing subscriptions and trial options."
          },
          {
            "title": "A tested process and handover",
            "body": "We pilot the agreed change, compare results against the starting figures and document how to handle an exception. For an example of different teams working from the same request, see how our [SnowAds project](/our-portfolio/snowads) connected publisher submissions with administrator approvals and payment requests."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      }
    ],
    "faqs": [
      {
        "q": "How does business process management differ from automation?",
        "a": "[Business process management](https://www.ibm.com/think/topics/business-process-management) is the ongoing work of designing, measuring and improving processes. Automation carries out selected steps. A process review might show that removing an unnecessary approval is enough to solve the delay."
      },
      {
        "q": "Do we need business process management software?",
        "a": "You may already have suitable tools. We check the features available in your CRM, accounting package and scheduling software. A separate platform becomes useful when several departments need shared queues, approvals and reporting that the current tools cannot provide."
      },
      {
        "q": "Is business automation suitable for a small business?",
        "a": "Yes, especially when one person spends hours coordinating routine jobs. Start with a repeatable activity such as assigning accepted quotes or collecting completion records. A short trial can show whether the time saved justifies ongoing costs."
      },
      {
        "q": "When does intelligent process automation help?",
        "a": "It can help when part of the job involves interpreting emails, forms or scanned documents. In our [document processing project](/our-portfolio/tax-document-automation), software organised incoming files and referred unusual cases for review. The wider process still needed clear rules about what happened next."
      },
      {
        "q": "Can you work with a process that changes by branch?",
        "a": "We identify shared requirements first, then record local variations such as approval limits, service areas or preferred suppliers. A pilot in one branch can reveal which settings other teams will need to control themselves."
      },
      {
        "q": "What should a business automation agency include in a proposal?",
        "a": "Look for the start and end of the process, the teams and tools involved, the expected saving and how it will be tested. Ask who will maintain the automation and what your staff should do if it stops."
      }
    ],
    "cta": {
      "title": "Where Did Your Last Job Get Stuck?",
      "text": "Tell us what started the job, where it waited and what had to happen before the next team could act. We’ll help you identify the first delay worth tackling.",
      "buttons": [
        {
          "label": "Discuss Your Business Process",
          "href": "/contact"
        },
        {
          "label": "See More Client Projects",
          "href": "/our-portfolio"
        }
      ]
    }
  },
  {
    "key": "rpa",
    "path": "/services/ai-automation-integration/rpa",
    "crumbs": [
      {
        "label": "Services",
        "path": "/services"
      },
      {
        "label": "AI, Automation & Integration",
        "path": "/services/ai-automation-integration"
      },
      {
        "label": "RPA",
        "path": "/services/ai-automation-integration/rpa"
      }
    ],
    "metaTitle": "Robotic Process Automation (RPA) Services | Onyxera Tech",
    "metaDescription": "Automate repetitive desktop tasks and data entry in legacy software. Onyxera Tech assesses RPA suitability, builds bots and tests them before rollout.",
    "eyebrow": "RPA",
    "h1": "Robotic Process Automation (RPA) Services in Australia",
    "intro": [
      "Every morning someone opens a spreadsheet, looks up each reference in an older application and copies the status back into the file. The work is easy to explain, takes an hour and has to be done again tomorrow.",
      "Onyxera Tech builds software bots for repetitive tasks in desktop and browser applications. We check whether the application offers a simpler way to move the data first. Where staff still have to work through the screen, we can test whether robotic process automation will save time reliably."
    ],
    "buttons": [
      {
        "label": "Check Whether a Task Suits RPA",
        "href": "/contact"
      },
      {
        "label": "Compare Automation Options",
        "href": "/services/ai-automation-integration"
      }
    ],
    "shortcuts": [],
    "sections": [
      {
        "id": "what-is-rpa-and-how-does-it-work",
        "title": "What Is RPA and How Does It Work?",
        "intro": [
          "Robotic process automation uses software to perform a defined series of actions in an application. A bot can open an approved file, find a record, enter values, check the confirmation and report which items need attention. The “robot” runs on a computer.",
          "[UiPath’s introduction to RPA](https://www.uipath.com/rpa/robotic-process-automation) explains how software robots interact with applications. The important detail for your team is what the bot sees when a step succeeds. If a person cannot tell whether an update has been saved, the bot needs a better way to confirm it too."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "is-your-task-a-good-candidate-for-rpa",
        "title": "Is Your Task a Good Candidate for RPA?",
        "intro": [],
        "cards": [
          {
            "title": "The steps are stable",
            "body": "Ask two experienced staff members to complete the same record. If they follow the same path and reach the same result, the task may be suitable. If they interpret a contract or negotiate an exception, keep that decision with the person responsible."
          },
          {
            "title": "The input has a reliable identifier",
            "body": "An order number, consignment reference or account code lets the bot find the right record. A search by customer name alone can return several results. We define when a match is certain enough to proceed and where uncertain matches should go."
          },
          {
            "title": "The work repeats often enough",
            "body": "A five-minute job performed twice a year rarely justifies ongoing bot maintenance. The same task across several hundred records each week may be worth a pilot. We consider peak periods, exception volume and how frequently the software changes."
          },
          {
            "title": "The application permits automation",
            "body": "We review supported access methods, user permissions and licence conditions with your administrator. If the application already provides an approved bulk import or direct connection, we compare it with the cost of maintaining a screen-based bot."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "attended-or-unattended-rpa",
        "title": "Attended or Unattended RPA?",
        "intro": [],
        "cards": [
          {
            "title": "Attended automation for work that needs a person",
            "body": "A service representative confirms the customer and starts a desktop flow. The bot collects order and delivery information from the permitted applications. The representative reviews the result and handles the conversation. [Microsoft’s desktop flows guide](https://learn.microsoft.com/en-us/power-automate/desktop-flows/introduction) illustrates the kinds of workstation tasks these tools can perform."
          },
          {
            "title": "Unattended automation for scheduled batches",
            "body": "A scheduled run might download confirmed shipment statuses before the office opens. We agree how the run starts, which records it may process, where exceptions appear and who checks the daily result. The operating environment and software plan need to support this mode."
          },
          {
            "title": "A combination for mixed workloads",
            "body": "A bot can prepare a batch and pass uncertain records to a person. Once a reviewer corrects an item, the process can continue from the agreed point. Staff spend their time resolving the exceptions without redoing completed records."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "a-practical-rpa-example-with-200-delivery-records",
        "title": "A Practical RPA Example With 200 Delivery Records",
        "intro": [
          "Imagine a distributor receives a daily list of 200 consignments. Staff need to check each reference in a carrier portal and record its status in a legacy dispatch system. The carrier permits this use and a suitable data feed is unavailable."
        ],
        "cards": [
          {
            "title": "Find the record and confirm the match",
            "body": "The bot checks the reference and shipment date before copying a status. A missing reference or multiple matches sends the row to review. A cancelled shipment follows a separate rule agreed with the dispatch team."
          },
          {
            "title": "Verify each update",
            "body": "After saving, the bot checks the recorded value. If the screen times out, it first checks whether the change was saved. Repeating an uncertain action can create duplicate entries in some systems."
          },
          {
            "title": "Account for the entire batch",
            "body": "Suppose 186 updates are confirmed, nine references cannot be matched and five records need a supervisor’s decision. The dispatch team receives 14 items to review. All 200 inputs have a known outcome, and a rerun can focus on the unresolved records."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "our-robotic-process-automation-services",
        "title": "Our Robotic Process Automation Services",
        "intro": [],
        "cards": [
          {
            "title": "Task assessment and software selection",
            "body": "We observe the task and collect examples of unusual cases. We compare available RPA tools against your applications, desktop environment, scheduling needs, licensing and the skills of the team that will support them."
          },
          {
            "title": "Bot development and testing",
            "body": "We build a pilot for one defined task and test it with representative records. Missing files, duplicate references, unexpected messages and slow screens are part of the test. We agree which errors should stop the run and which can be set aside."
          },
          {
            "title": "Monitoring, maintenance and handover",
            "body": "We define what a successful run looks like, configure alerts and document how to pause or restart work. Handover can include a run history, a list of common exceptions and a short test to repeat after the underlying application changes."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "when-a-direct-integration-makes-more-sense",
        "title": "When a Direct Integration Makes More Sense",
        "intro": [
          "A reliable interface can remove the need to reproduce clicks. For a US client, Onyxera Tech connected an existing ERP to FedEx and UPS for shipping tasks including label generation and tracking. The [ERP integration case study](/our-portfolio/erp-integration-automation) shows how a business can retain older software while changing the way records move.",
          "If you’re comparing a bot with a [custom software connection](/services/software-application-development), consider how often the interface changes, what evidence confirms success and who will maintain each option. The lowest initial build cost may carry the highest ongoing effort."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      }
    ],
    "faqs": [
      {
        "q": "What is the difference between RPA and AI?",
        "a": "RPA follows defined steps. AI can interpret inputs such as free-form text or a scanned document. A combined solution might extract a reference from an email, ask a person to verify it and then use RPA to enter the approved value."
      },
      {
        "q": "Can RPA work with an application that has no API?",
        "a": "Often, provided the interface is stable, the actions are permitted and the result can be verified. We test the actual environment before recommending a rollout, particularly for remote desktops and older software."
      },
      {
        "q": "How much do RPA services cost?",
        "a": "The estimate includes development, testing, software licences, running environments and maintenance. Ask for the cost per successfully processed record, including time spent on exceptions, so you can compare it with the current process."
      },
      {
        "q": "Which RPA software is best for our team?",
        "a": "Start with the tools your organisation already supports. We compare compatibility, licensing for attended or unattended runs, reporting and the effort required to update the bot when a screen changes."
      },
      {
        "q": "What happens when the application is updated?",
        "a": "A change to a form, field or confirmation message can affect a bot. We recommend testing a small batch after an update and keeping a manual route available until the expected results are confirmed."
      },
      {
        "q": "How do we measure success?",
        "a": "Compare completed records, manual corrections, staff handling time and cost per item. A fast bot that sends half the batch back to staff may be less useful than a slower one that handles the common cases reliably."
      }
    ],
    "cta": {
      "title": "Which Screen Does Your Team Visit Hundreds of Times?",
      "text": "Tell us which application you use, how often the task repeats and how staff know it worked. We can assess whether a bot, a bulk import or an integration is the better investment.",
      "buttons": [
        {
          "label": "Request an RPA Assessment",
          "href": "/contact"
        },
        {
          "label": "View Our Portfolio",
          "href": "/our-portfolio"
        }
      ]
    }
  },
  {
    "key": "workflow-automation",
    "path": "/services/ai-automation-integration/workflow-automation",
    "crumbs": [
      {
        "label": "Services",
        "path": "/services"
      },
      {
        "label": "AI, Automation & Integration",
        "path": "/services/ai-automation-integration"
      },
      {
        "label": "Workflow Automation",
        "path": "/services/ai-automation-integration/workflow-automation"
      }
    ],
    "metaTitle": "AI Workflow Automation & n8n Services | Onyxera Tech",
    "metaDescription": "Use AI workflow automation and n8n for invoice checks, approvals and construction variations. Flag exceptions and keep teams informed with Onyxera Tech.",
    "eyebrow": "WORKFLOW AUTOMATION",
    "h1": "AI Workflow Automation for Approvals and Everyday Operations",
    "intro": [
      "An invoice for 100 items lands in accounts. The purchase order says 100. The warehouse has received 80. Who needs to resolve the difference, and how will accounts know when it’s safe to continue?",
      "Onyxera Tech builds workflows that check incoming information, send exceptions to the right person and resume when the issue is resolved. AI can read documents in different formats. Tools such as n8n connect the steps across your business."
    ],
    "buttons": [
      {
        "label": "Map Your First Workflow",
        "href": "/contact"
      },
      {
        "label": "Explore Our Automation Work",
        "href": "/our-portfolio"
      }
    ],
    "shortcuts": [],
    "sections": [
      {
        "id": "what-is-ai-workflow-automation",
        "title": "What Is AI Workflow Automation?",
        "intro": [
          "A workflow starts with an event, such as a form submission, a file arriving or an order changing status. It follows a defined sequence of checks and actions. AI workflow automation adds a step that can interpret material such as a supplier email or site note before the workflow decides where to send it.",
          "For the invoice above, AI might extract the quantity from the PDF. A simple comparison identifies the 20-item difference. A warehouse supervisor then confirms whether the remaining items have arrived. Each part has a clear job."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "accounts-payable-workflow-automation-in-practice",
        "title": "Accounts Payable Workflow Automation in Practice",
        "intro": [],
        "cards": [],
        "steps": [
          {
            "duration": "Step 01",
            "title": "Receive the invoice once",
            "body": "A supplier emails an invoice and later forwards the same document to a second address. The workflow checks the supplier, invoice number and existing records before opening another item. Suspected duplicates go to accounts for review."
          },
          {
            "duration": "Step 02",
            "title": "Compare the order, receipt and invoice",
            "body": "We map the relevant fields in your purchasing and accounting systems. An invoice for 100 items against a receipt for 80 goes into an exception queue with the source documents attached. Accounts can see the exact discrepancy without searching through emails."
          },
          {
            "duration": "Step 03",
            "title": "Ask the person who can resolve it",
            "body": "The warehouse supervisor receives a request to confirm the receipt. If 20 items are still in transit, the workflow records that response and follows your agreed policy for partial deliveries. An overdue request goes to a nominated backup."
          },
          {
            "duration": "Step 04",
            "title": "Resume from the right step",
            "body": "When the missing receipt arrives, the workflow checks the updated figures. If everything now matches, it can prepare the record for the authorised approver. Your finance team retains control of payment decisions."
          }
        ],
        "after": [
          "For an example of extracting information from mixed financial documents, see our [document automation case study](/our-portfolio/tax-document-automation). The invoice matching scenario above illustrates how a separate approval workflow can use those extracted fields."
        ],
        "buttons": []
      },
      {
        "id": "construction-workflow-automation-for-australian-project-teams",
        "title": "Construction Workflow Automation for Australian Project Teams",
        "intro": [
          "A site supervisor sends a photo and a voice note asking for a change to the scope of work. The project manager needs the job number, reason, price and likely delay before deciding what to do. A busy group chat can quickly bury those details."
        ],
        "cards": [
          {
            "title": "Prepare a variation request",
            "body": "AI can use a transcript of the voice note to draft a description and flag missing details. The supervisor checks it against the original request, confirms the project and adds the estimate. Photos and supporting documents stay with that version."
          },
          {
            "title": "Keep the approval tied to the right price",
            "body": "Imagine a variation is approved at A$1,200, then revised to A$1,650. The workflow should retain the original decision, mark the new amount as pending and request fresh approval under the agreed rules. The site team can see which version is current."
          },
          {
            "title": "Update the people affected",
            "body": "Once the authorised person approves the change, the workflow can notify scheduling, update the job record and prepare the relevant information for accounts. A rejected variation returns to the requester with a reason."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "choosing-workflow-automation-software",
        "title": "Choosing Workflow Automation Software",
        "intro": [],
        "cards": [
          {
            "title": "When built-in features are enough",
            "body": "If every step takes place inside one application, we first review its existing rules. A pipeline reminder in [GoHighLevel](/platforms/gohighlevel) or an order approval inside [ERPNext](/platforms/frappe-erpnext) may already cover the requirement."
          },
          {
            "title": "When n8n is a good fit",
            "body": "An n8n workflow can coordinate actions across several tools and follow different paths depending on the result. For example, the [n8n Wait node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.wait) can pause an execution until a specified time or response. We define who may respond and what happens if the deadline passes."
          },
          {
            "title": "When a custom connection is needed",
            "body": "Some workflow automation tools lack the specific action your process depends on. We test the available interface and consider a [custom integration](/services/software-application-development) where it adds enough value. We also compare hosting, usage charges and the skills needed to maintain each option."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "what-happens-when-a-workflow-fails",
        "title": "What Happens When a Workflow Fails?",
        "intro": [
          "A successful software run can still leave a business request stranded. That’s why we check both failed executions and items that have spent too long waiting for a decision."
        ],
        "cards": [
          {
            "title": "A connected application is unavailable",
            "body": "We record the affected item and check whether the last action completed before trying again. Where appropriate, [n8n error workflows](https://docs.n8n.io/build/flow-logic/handle-errors-gracefully) can notify the support team when an execution fails. An alert should tell staff which request needs attention and where to find it."
          },
          {
            "title": "The approver is away",
            "body": "A waiting item needs an owner and a deadline. We test delegation, escalation and cancellation. If the original approver replies after a colleague has already resolved the request, the old reply should leave the current decision intact."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "what-you-get-at-handover",
        "title": "What You Get at Handover",
        "intro": [
          "We agree on the trigger, decision rules, owners and completion criteria before building. The pilot covers a normal request, a missing field, a duplicate, an overdue response and a failed connection. Your team checks each outcome before the workflow handles live work.",
          "Handover can include a workflow diagram, configuration notes, test results and instructions for pausing or restarting the process. We compare approval time, overdue requests and manual interventions with your starting figures to see where another change would help."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      }
    ],
    "faqs": [
      {
        "q": "How is workflow automation different from business process automation?",
        "a": "Workflow automation manages a particular sequence, such as routing and approving a variation. Business process automation looks across the whole operation, including whether the approval is needed, who owns it and how the decision affects delivery and billing."
      },
      {
        "q": "Does every workflow need AI?",
        "a": "No. Use a rule when the information is already structured and the action is predictable. AI is useful when someone would otherwise need to read, classify or summarise the input."
      },
      {
        "q": "Can you improve an existing n8n workflow?",
        "a": "Yes. We can review execution history, branching rules, duplicate triggers and failed requests. We test the proposed change on representative cases and document the differences before release."
      },
      {
        "q": "Can workflows connect to our accounting software?",
        "a": "Where the product supports the required actions, yes. We confirm which records can be read or updated, who authorises the connection and how the result will be reconciled. A draft entry can stay subject to finance review."
      },
      {
        "q": "What affects the cost of a workflow?",
        "a": "The number of systems, decisions, exceptions and approval roles usually matters more than the length of the diagram. We separate implementation costs from platform subscriptions, AI usage and maintenance."
      },
      {
        "q": "Can staff change approval limits later?",
        "a": "We can make selected rules editable by authorised staff and document how to test changes. We also agree how an updated limit applies to requests that are already waiting for approval."
      }
    ],
    "cta": {
      "title": "Which Approval Is Holding Up Your Team?",
      "text": "Tell us what starts the request, who makes the decision and what should happen once they reply. We’ll help you map the route from the first trigger to a confirmed result.",
      "buttons": [
        {
          "label": "Discuss an AI Workflow",
          "href": "/contact"
        },
        {
          "label": "View Our Wider Automation Services",
          "href": "/services/ai-automation-integration"
        }
      ]
    }
  },
  {
    "key": "system-integration",
    "path": "/services/ai-automation-integration/system-integration",
    "crumbs": [
      {
        "label": "Services",
        "path": "/services"
      },
      {
        "label": "AI, Automation & Integration",
        "path": "/services/ai-automation-integration"
      },
      {
        "label": "System Integration",
        "path": "/services/ai-automation-integration/system-integration"
      }
    ],
    "metaTitle": "System Integration Services Australia | Onyxera Tech",
    "metaDescription": "Connect your CRM, ERP, ecommerce store and reporting tools. Onyxera Tech maps data ownership, tests system integrations and helps resolve sync errors.",
    "eyebrow": "SYSTEM INTEGRATION",
    "h1": "System Integration Services for Australian Businesses",
    "intro": [
      "Your online store shows an order as refunded. The warehouse still has it on the pick list. Customer service has already promised the customer that nothing will ship.",
      "Onyxera Tech connects business systems so teams can see what happened to an order, customer or job across applications. We define where each record belongs, how changes travel and how staff can resolve a mismatch before it affects the customer."
    ],
    "buttons": [
      {
        "label": "Discuss Your System Integration",
        "href": "/contact"
      },
      {
        "label": "See an ERP Integration Project",
        "href": "/our-portfolio/erp-integration-automation"
      }
    ],
    "shortcuts": [],
    "sections": [
      {
        "id": "what-is-system-integration",
        "title": "What Is System Integration?",
        "intro": [
          "System integration brings separate applications and their data together to support a business activity. An API can carry a message between two applications. The wider integration determines which system can make a change, which teams need it and what to do if the message arrives late.",
          "Take a refund. Finance may need to return the money, dispatch may need to stop a parcel and the store may need to update the customer. Those are three different actions. If the parcel has already left, the business needs a returns process instead of a warehouse cancellation."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "which-systems-can-we-connect",
        "title": "Which Systems Can We Connect?",
        "intro": [],
        "cards": [
          {
            "title": "CRM and ERP",
            "body": "An accepted proposal in the CRM can create an order in the ERP, with the confirmed order number sent back to sales. We map company records, delivery addresses and line items so an existing customer can place another order without creating another account."
          },
          {
            "title": "Ecommerce, inventory and fulfilment",
            "body": "We connect [Shopify stores](/platforms/shopify-development-services) to inventory and fulfilment applications. The store needs to know what it can sell. The warehouse needs accurate quantities and dispatch instructions. We agree how to handle reserved stock, partial shipments, returns and items awaiting inspection."
          },
          {
            "title": "Business applications and Microsoft 365",
            "body": "A team may need to associate customer correspondence, attachments or calendar events with a job. We assess the available [Microsoft Graph capabilities](https://learn.microsoft.com/en-us/graph/overview), the records each role needs and which information should remain in Microsoft 365."
          },
          {
            "title": "Operational reporting and data integration services",
            "body": "A dashboard can show different totals from the sales system when one counts orders placed and another counts invoices issued. We define the reporting date, transaction status and unique reference before combining the data. A manager should be able to trace a total back to the records behind it."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "who-owns-each-record",
        "title": "Who Owns Each Record?",
        "intro": [
          "Two systems may both let staff edit a customer address. If you synchronise every change in both directions, an older entry can overwrite a correction. We agree on ownership at the level where the distinction matters."
        ],
        "cards": [
          {
            "title": "Customer details",
            "body": "The CRM might own the current contact phone number. A confirmed order may need to keep the address supplied at checkout. Changing a customer profile should only affect open deliveries under rules your team has approved."
          },
          {
            "title": "Stock and availability",
            "body": "A warehouse system might hold the physical count, while the store displays a lower amount after reservations. We document how to calculate available stock and when a returned item becomes sellable again. For businesses using [Odoo](/platforms/odoo-erp) or [Frappe ERPNext](/platforms/frappe-erpnext), we check the configuration against those rules."
          },
          {
            "title": "Order and payment status",
            "body": "A paid order can still be awaiting stock. A dispatched order may later be refunded. Separate payment, delivery and return statuses give staff a clearer picture than a single field labelled “complete”."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "choosing-how-information-moves",
        "title": "Choosing How Information Moves",
        "intro": [],
        "cards": [
          {
            "title": "Event notifications for time-sensitive changes",
            "body": "A webhook tells another application that something has happened. [Shopify’s webhook documentation](https://shopify.dev/docs/apps/build/webhooks) explains that delivery order is not guaranteed and some events can be missed. We plan how the receiving system will recognise repeat messages and check current records for gaps."
          },
          {
            "title": "Scheduled transfers for predictable updates",
            "body": "An overnight transfer may suit a management report or supplier catalogue. We define the cut-off time, how to recognise a missing file and whether a late correction should amend the previous report or appear in the next one."
          },
          {
            "title": "A shared connection for several applications",
            "body": "When several tools depend on the same order or product information, a separate integration layer can manage the translation between them. Our [development team](/services/software-application-development) can assess whether that extra component is justified by the number of systems and how often they change."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "system-integration-testing-before-launch",
        "title": "System Integration Testing Before Launch",
        "intro": [
          "System integration testing (SIT) checks whether the connected applications produce the expected result together. We agree on test orders with your staff and compare the final state in each system."
        ],
        "cards": [
          {
            "title": "A customer amends an order",
            "body": "We change a quantity before dispatch. The store should show the revision, inventory should reflect the adjusted reservation and the warehouse should receive the correct picking quantity. We also check what happens if packing has already started."
          },
          {
            "title": "The same message arrives twice",
            "body": "We repeat a confirmed order event. The expected result is one order, one stock reservation and one dispatch request. We check all three records because the store can look correct while a second request is waiting in the warehouse."
          },
          {
            "title": "A system goes offline",
            "body": "We pause a test connection, create a small batch of changes and restore the connection. We compare the source and destination records, identify anything missing and confirm staff can resolve an exception without replaying the entire batch."
          },
          {
            "title": "Your team signs off the business outcome",
            "body": "The handover can include a system diagram, field mappings, test evidence, alert recipients and instructions for correcting a failed transfer. We agree who monitors the first live orders and how to pause a connection if the results differ."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "how-we-connected-an-existing-erp-to-shipping-and-outlook",
        "title": "How We Connected an Existing ERP to Shipping and Outlook",
        "intro": [
          "A US business relied on a PHP-based ERP and needed new shipping, email and document handling functions. Onyxera Tech built a separate set of Python services around the existing application.",
          "The [ERP integration case study](/our-portfolio/erp-integration-automation) covers FedEx and UPS labels and tracking, Outlook mail and calendar connections, and data capture from PDF documents. The client retained its central ERP while adding these capabilities. For a business weighing replacement against integration, the first question is which parts of the current system still serve the team well."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      }
    ],
    "faqs": [
      {
        "q": "How do system integration and data migration differ?",
        "a": "Migration moves records into a new location, often as part of a switch between platforms. Integration keeps selected information moving as the business operates. Some projects need an initial migration followed by ongoing synchronisation."
      },
      {
        "q": "Can you connect older software without a modern API?",
        "a": "Sometimes. We assess supported exports, imports and extension options. A reliable scheduled transfer may cover the requirement. Where the application offers no suitable interface, we explain the limitation before proposing any further work."
      },
      {
        "q": "Do we need real-time synchronisation?",
        "a": "It depends on the cost of delay. A cancellation before dispatch may need a prompt update. A weekly sales report can usually wait. We agree a maximum acceptable delay for each type of information."
      },
      {
        "q": "Can you fix an existing integration that keeps duplicating records?",
        "a": "We compare a small number of affected records across systems. Common causes include inconsistent identifiers, repeated notifications or a retry after a successful save. We test the fix before planning how to reconcile historical duplicates."
      },
      {
        "q": "How much does systems integration cost?",
        "a": "The estimate depends on the number of data flows, record quality, platform limits and the exceptions that need to be handled. We identify recurring connector fees, hosting and monitoring costs separately from the build."
      },
      {
        "q": "Who maintains the connection when a provider makes a change?",
        "a": "We agree who tracks provider notices, maintains access and reruns integration tests. An ongoing support arrangement can cover changes to fields, formats and vendor interfaces. Your team keeps the mapping and operating notes."
      }
    ],
    "cta": {
      "title": "Show Us Where Two Systems Disagree",
      "text": "Bring a redacted order or job reference, the applications involved and what each one currently displays. We’ll help trace the difference and decide where the correction belongs.",
      "buttons": [
        {
          "label": "Request a System Integration Review",
          "href": "/contact"
        },
        {
          "label": "Explore Business Automation",
          "href": "/services/ai-automation-integration"
        }
      ]
    }
  },
  {
    "key": "customer-engagement-automation",
    "path": "/services/ai-automation-integration/customer-engagement-automation",
    "crumbs": [
      {
        "label": "Services",
        "path": "/services"
      },
      {
        "label": "AI, Automation & Integration",
        "path": "/services/ai-automation-integration"
      },
      {
        "label": "Customer Engagement Automation",
        "path": "/services/ai-automation-integration/customer-engagement-automation"
      }
    ],
    "metaTitle": "Marketing Automation Agency Australia | Onyxera Tech",
    "metaDescription": "Connect CRM, email, SMS and support with Onyxera Tech. Our marketing automation agency helps Australian teams follow up from first enquiry to repeat sale.",
    "eyebrow": "CUSTOMER ENGAGEMENT AUTOMATION",
    "h1": "A Marketing Automation Agency for Better Customer Follow-Up",
    "intro": [
      "A customer has an unresolved delivery complaint. This morning they received a request to review their order and a discount on their next order. The marketing team had no idea the support ticket was open.",
      "Onyxera Tech connects your CRM, marketing and service tools so the next message reflects what’s happening with the customer. We build customer engagement automation around the moments when someone needs an answer, a reminder or a conversation with a person."
    ],
    "buttons": [
      {
        "label": "Review Your Customer Journey",
        "href": "/contact"
      },
      {
        "label": "Explore Our Digital Marketing Services",
        "href": "/services/digital-marketing-growth"
      }
    ],
    "shortcuts": [],
    "sections": [
      {
        "id": "where-is-your-customer-journey-breaking-down",
        "title": "Where Is Your Customer Journey Breaking Down?",
        "intro": [],
        "cards": [
          {
            "title": "Enquiries arrive, but nobody takes ownership",
            "body": "A form submission can trigger an acknowledgement while the customer still waits for someone to answer their question. We route the enquiry by service, availability or location, assign a person and flag messages that have gone unanswered beyond the agreed time."
          },
          {
            "title": "Customers keep receiving reminders after they act",
            "body": "When a prospect accepts a quote, a sales reminder has done its job. We connect the acceptance event to the active message sequence and check for other campaigns that might still be chasing the same person."
          },
          {
            "title": "Support conversations and promotions overlap",
            "body": "An open complaint can make a perfectly timed campaign feel careless. We define which promotions to hold, which service updates the customer still needs and who decides when normal contact can resume."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "marketing-automation-services-across-the-customer-lifecycle",
        "title": "Marketing Automation Services Across the Customer Lifecycle",
        "intro": [],
        "cards": [
          {
            "title": "Lead capture and qualification",
            "body": "We connect website forms and campaign enquiries to your CRM, retain the original lead source and capture the information a salesperson needs. An existing customer requesting a new service should keep their history and receive a separate opportunity where appropriate."
          },
          {
            "title": "Quote follow-up and sales automation",
            "body": "We design reminders around quote status, expiry and the next agreed contact date. If the customer asks for a change, the workflow assigns it to the estimator and pauses the original follow-up. Managers can see which proposals genuinely need attention."
          },
          {
            "title": "Customer onboarding",
            "body": "After acceptance, a customer may need a welcome message, preparation instructions or a document request. We check what has already been supplied and ask only for what’s missing. Staff can see the current onboarding step when a customer calls."
          },
          {
            "title": "Customer service automation",
            "body": "Routine requests can go to the team best placed to resolve them, with the order reference and conversation attached. We can prepare suggested replies for common questions and hand sensitive, urgent or unusual situations to a staff member."
          },
          {
            "title": "Retention and repeat business",
            "body": "A service reminder can be based on the last completed visit. A replenishment campaign can take account of a recent purchase. We check for renewals, returns, open complaints and communication preferences before the next message is due."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "a-marketing-automation-workflow-for-a-service-quote",
        "title": "A Marketing Automation Workflow for a Service Quote",
        "intro": [
          "Imagine a homeowner requests a quote for an air conditioning installation. The team wants to respond quickly while giving the customer room to decide. Here’s how the journey could work."
        ],
        "cards": [
          {
            "title": "The enquiry comes in",
            "body": "The CRM records the requested service and suburb. An estimator receives the details, including the customer’s preferred contact method. If the address is outside the service area, the enquiry goes to staff for a suitable response."
          },
          {
            "title": "The customer asks a question",
            "body": "The quote is sent. Before the scheduled follow-up, the homeowner replies to ask whether an extra room can be included. The sequence pauses and the estimator sees the question alongside the current quote."
          },
          {
            "title": "The scope changes",
            "body": "The revised proposal replaces the old one for follow-up purposes. If the homeowner accepts, the next communication covers scheduling. If they decline, the reason is recorded and sales reminders for that quote end."
          },
          {
            "title": "The installation is complete",
            "body": "A check-in can ask whether the work met expectations. A reported problem opens a service task and holds any review request. The team can see the outcome before deciding whether further contact is appropriate."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "connecting-your-crm-email-sms-and-support-tools",
        "title": "Connecting Your CRM, Email, SMS and Support Tools",
        "intro": [
          "The right customer engagement platform depends on where your team already works. We map the contact, opportunity, order and support ticket before deciding which tool should trigger each message. The [Australian Government’s CRM guidance](https://business.gov.au/people/customers/manage-customer-relationships) explains the value of keeping a usable history of customer interactions.",
          "If you use [GoHighLevel](/platforms/gohighlevel), we check pipeline stages, booking events and active sequences. HighLevel’s [Stop on Response setting](https://help.gohighlevel.com/support/solutions/articles/48001239875) can end a particular workflow when a contact replies to a message from it. We test other campaigns separately because they may have different entry and exit rules.",
          "For an online store, our [Shopify team](/platforms/shopify-development-services) can help connect purchase, fulfilment and return events with the messages that depend on them. We test with sample orders before enabling live customer communications."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "consent-contact-preferences-and-human-handover",
        "title": "Consent, Contact Preferences and Human Handover",
        "intro": [
          "For Australian commercial email and SMS, [ACMA’s guidance](https://www.acma.gov.au/avoid-sending-spam) covers consent, sender identification and a working unsubscribe option. We help map where permission was recorded, how an opt-out reaches connected tools and how to keep promotional messages separate from operational updates.",
          "A practical test is to unsubscribe a test contact and then import the same contact again from an older list. We check that the import preserves the opt-out. Where permission is unclear, the record stays out of promotional sequences while your team reviews it.",
          "Your staff also need a way to pause messages for one customer, see what has already been sent and take over the conversation without asking the customer to start again."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "which-automation-is-actually-helping-customers",
        "title": "Which Automation Is Actually Helping Customers?",
        "intro": [],
        "cards": [
          {
            "title": "Measure response quality",
            "body": "Track the time to a useful human response separately from the automatic acknowledgement. For service requests, look at resolution time and repeat contacts about the same issue. A quick reply has limited value if the customer still has to call twice."
          },
          {
            "title": "Measure additional sales",
            "body": "Where volumes allow, compare similar groups of eligible customers who did and didn’t receive an optional campaign. If 24 of 200 customers in one group return and 20 of 200 in the other return, that’s 12% versus 10%. We’d repeat the test before crediting the campaign with that two-percentage-point difference."
          },
          {
            "title": "Look beyond the inbox",
            "body": "Our [ecommerce product discovery project](/our-portfolio/ecommerce-product-discovery) used browsing behaviour and product context to suggest relevant items while shoppers were on the site. The case study reports a 22% increase in product engagement from recommendations. That result measures interaction with products, separate from revenue or email performance."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      }
    ],
    "faqs": [
      {
        "q": "What does a marketing automation agency do?",
        "a": "We plan the customer journey, configure the systems that deliver it and test what happens when a person replies, buys, cancels or needs help. The handover can include a journey map, message templates, contact rules and performance reports."
      },
      {
        "q": "Is marketing automation for small business worth it?",
        "a": "It can be when staff repeatedly chase quotes or send the same onboarding instructions. Start with a single recurring task and measure the effect on staff time, customer responses and completed bookings before adding more software."
      },
      {
        "q": "Can we keep our email platform and CRM?",
        "a": "Often, yes. We check whether each platform can share contact preferences, relevant activity and delivery status. Where a connection is missing, we assess [integration and automation options](/services/ai-automation-integration) before recommending a switch."
      },
      {
        "q": "How does this differ from running an email campaign?",
        "a": "An email campaign focuses on a message and its audience. Customer experience automation coordinates what happens across channels when a customer takes an action. A support reply, booking or order change can alter the next step."
      },
      {
        "q": "How much does customer engagement automation cost?",
        "a": "Scope depends on the number of journeys, channels, customer records and integrations. We separate setup and testing from platform subscriptions, sending fees and ongoing support. A single journey is often the easiest way to establish a budget."
      },
      {
        "q": "How do we avoid sending too many messages?",
        "a": "We review all active campaigns for the same audience, agree contact limits and decide which messages take priority. A test contact helps us spot overlaps before a customer receives them."
      }
    ],
    "cta": {
      "title": "Which Customer Message Would You Change First?",
      "text": "Tell us about a missed enquiry, an overdue quote or a reminder that kept going after a customer had replied. We’ll help map the trigger, the next action and the point where a person should step in.",
      "buttons": [
        {
          "label": "Plan Your Customer Engagement Strategy",
          "href": "/contact"
        },
        {
          "label": "See Our Portfolio",
          "href": "/our-portfolio"
        }
      ]
    }
  },
  {
    "key": "seo",
    "path": "/services/seo-search-visibility",
    "crumbs": [
      {
        "label": "Services",
        "path": "/services"
      },
      {
        "label": "SEO & Search Visibility",
        "path": "/services/seo-search-visibility"
      }
    ],
    "metaTitle": "SEO Consultant & Search Visibility Services | Onyxera Tech",
    "metaDescription": "Work with an SEO consultant at Onyxera Tech. Improve search visibility through technical, on-page, local, ecommerce, international and AI SEO services.",
    "eyebrow": "SEO & SEARCH VISIBILITY",
    "h1": "Work With an SEO Consultant Focused on Business Growth",
    "intro": [
      "Being visible in search is about more than reaching the top of a results page. Your website needs to be accessible to search engines, relevant to the people searching and useful enough to help them take the next step. Onyxera Tech connects these requirements through SEO services built around your business, audience and website.",
      "Work with an SEO consultant to understand what is holding your visibility back and establish a clear plan for improvement. Our approach combines technical SEO, content relevance, authority building and AI search visibility, with progress evaluated through relevant search and business metrics rather than ranking promises."
    ],
    "buttons": [
      {
        "label": "Discuss Your SEO Strategy",
        "href": "/contact"
      },
      {
        "label": "View Our Portfolio",
        "href": "/our-portfolio"
      }
    ],
    "shortcuts": [],
    "sections": [
      {
        "id": "why-isn-t-your-website-reaching-the-right-customers",
        "title": "Why Isn't Your Website Reaching the Right Customers?",
        "intro": [
          "Search visibility can be limited by technical issues, content gaps or a mismatch between what people search for and what your website offers. A useful strategy begins by diagnosing the cause."
        ],
        "cards": [
          {
            "title": "Search engines struggle to access important pages",
            "body": "Indexing conflicts, poor internal linking, redirects and technical errors can prevent important pages from being understood or discovered. Establish which pages should be accessible and resolve the underlying issues."
          },
          {
            "title": "Organic traffic does not translate into enquiries",
            "body": "A page can attract visitors without answering their questions or giving them a clear next step. Review search intent, page relevance, usability and conversion paths together."
          },
          {
            "title": "Competitors have more relevant search coverage",
            "body": "Competitor analysis can reveal useful opportunities in content, site structure and authority. Prioritise the gaps that relate to your customers and services rather than copying a competitor's entire website."
          },
          {
            "title": "Your business is difficult to understand across search experiences",
            "body": "Inconsistent business information and unclear content can make it harder for search systems and users to understand your expertise. Improve entity clarity, supporting evidence and useful answers across relevant pages."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "organic-seo-services-across-every-search-opportunity",
        "title": "Organic SEO Services Across Every Search Opportunity",
        "intro": [
          "Our search specialists work across technical, content, authority, local and emerging discovery requirements. Choose the SEO service that fits the challenge, or combine several as part of a coordinated strategy."
        ],
        "cards": [
          {
            "title": "Technical SEO",
            "body": "Our technical SEO services review crawling, indexing, site architecture, redirects, canonicals, structured data and performance. We identify technical barriers, prioritise fixes and help establish a dependable foundation for your search strategy, including migration planning for website rebuilds.",
            "href": "/services/seo-search-visibility/technical-seo"
          },
          {
            "title": "On-Page SEO",
            "body": "Our on-page SEO services align individual pages with search intent and customer needs. We review keyword targeting, headings, metadata, content structure and contextual internal links, making each page clearer, more useful and easier to navigate.",
            "href": "/services/seo-search-visibility/on-page-seo"
          },
          {
            "title": "Off-Page SEO",
            "body": "Our link building services focus on relevant references, earned links and genuine reputation signals. We evaluate link opportunities against your audience and content, avoiding manipulative schemes or guarantees of authority that cannot be supported.",
            "href": "/services/seo-search-visibility/off-page-seo"
          },
          {
            "title": "Local SEO",
            "body": "Our local SEO services help businesses reach customers in relevant geographic markets. We review Google Business Profile information where applicable, local landing pages, business details and opportunities to encourage genuine customer reviews, with measurement focused on useful local interactions.",
            "href": "/services/seo-search-visibility/local-seo"
          },
          {
            "title": "Ecommerce SEO",
            "body": "Our ecommerce SEO services address product and category discoverability, catalogue organisation, duplicate content and internal linking. We help search engines and shoppers find relevant products, while considering the technical and content requirements of the store platform.",
            "href": "/services/seo-search-visibility/ecommerce-seo"
          },
          {
            "title": "AI SEO & AEO/GEO",
            "body": "Our AI SEO services incorporate answer engine optimisation (AEO) and generative engine optimisation (GEO). We focus on clear, accurate answers, consistent business entities, useful sources and appropriate structured data. No approach can guarantee that an AI system will cite or recommend a particular website.",
            "href": "/services/seo-search-visibility/ai-seo-aeo-geo"
          },
          {
            "title": "International SEO",
            "body": "Our international SEO services help plan visibility across relevant countries and languages. We assess market-specific search intent, localisation, regional site architecture and hreflang where applicable, so each market receives relevant content rather than a duplicated version of the same page.",
            "href": "/services/seo-search-visibility/international-seo"
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "what-goes-into-a-search-strategy-built-for-long-term-growth",
        "title": "What Goes Into a Search Strategy Built for Long-Term Growth",
        "intro": [
          "A useful SEO engagement connects research to specific actions. We identify what needs to change, agree the deliverables and use relevant data to assess whether improvements are supporting the business."
        ],
        "cards": [
          {
            "title": "Technical audit and prioritised implementation",
            "body": "Review indexability, site structure and performance to identify issues. Establish a prioritised fix list and clarify who will implement and validate the changes."
          },
          {
            "title": "Keyword research and intent mapping",
            "body": "Group relevant queries by customer need and map them to appropriate pages. Use the research to distinguish commercial landing pages, category pages and informational resources, reducing unnecessary competition between pages."
          },
          {
            "title": "Content planning and credible information",
            "body": "Identify useful content gaps, build a roadmap and improve important pages. Include genuine project experience, clear business information and accurate answers where they help the reader. Review appropriate structured data and internal links."
          },
          {
            "title": "Performance reporting and conversion opportunities",
            "body": "Monitor relevant search visibility, organic visits and enquiry or purchase tracking where available. Use changes in data and user journeys to prioritise improvements, recognising that search performance is influenced by factors outside any consultant's control."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "from-search-audit-to-sustainable-visibility",
        "title": "From Search Audit to Sustainable Visibility",
        "intro": [],
        "cards": [],
        "steps": [
          {
            "duration": "Step 01",
            "title": "Audit and understand",
            "body": "Review website health, current search visibility, audience, competitors and business objectives. Identify immediate technical issues and longer-term opportunities."
          },
          {
            "duration": "Step 02",
            "title": "Plan and prioritise",
            "body": "Build a search strategy, map keywords to pages and agree technical and content priorities based on scope and available resources."
          },
          {
            "duration": "Step 03",
            "title": "Implement and validate",
            "body": "Carry out agreed technical, content and authority improvements, coordinate with developers where needed and verify that changes work as intended."
          },
          {
            "duration": "Step 04",
            "title": "Measure and refine",
            "body": "Review search and conversion indicators, investigate changes and identify further opportunities. Update priorities as data, customer needs and the website evolve."
          }
        ],
        "after": [],
        "buttons": []
      },
      {
        "id": "seo-work-in-practice",
        "title": "SEO Work in Practice",
        "intro": [],
        "cards": [
          {
            "title": "Southern Clinic — Technical Recovery and On-Page SEO",
            "body": "A healthcare website required technical recovery and clearer content architecture. Work addressed indexing, canonical, sitemap and redirection issues, alongside on-page optimisation, FAQs and contextual internal linking to strengthen the search foundation.",
            "href": "/our-portfolio/southern-clinic"
          },
          {
            "title": "Mobile Amusements — Search Foundation for an Entertainment Business",
            "body": "The project focused on relevant page targeting, crawlability, internal linking and website performance. Improvements considered the customer's journey across rides, games, bookings and contact pages, as well as mobile experience and technical search requirements.",
            "href": "/our-portfolio/mobile-amusements"
          }
        ],
        "steps": [],
        "after": [],
        "buttons": [
          {
            "label": "Explore Our Portfolio",
            "href": "/our-portfolio"
          }
        ]
      },
      {
        "id": "why-work-with-onyxera-tech-for-search-visibility",
        "title": "Why Work With Onyxera Tech for Search Visibility?",
        "intro": [
          "Our SEO expertise is connected with development, content and marketing rather than treated as a separate checklist. We aim to provide actionable recommendations that developers and content teams can understand, with clear priorities and appropriate measurement. Our approach combines practical website experience with the business context behind each search opportunity.",
          "Learn more [about Onyxera Tech](/about) and the business-first philosophy behind our work."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "connect-search-visibility-with-your-wider-digital-strategy",
        "title": "Connect Search Visibility With Your Wider Digital Strategy",
        "intro": [
          "SEO often depends on the website, its content, the quality of the user journey and the way enquiries are handled. Development, digital marketing and automation capabilities can support these dependencies when included in the scope.",
          "Explore [all services](/services) or visit the [Onyxera Tech homepage](/) to discover how our digital capabilities work together."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": [
          {
            "label": "Software & Application Development",
            "href": "/services/software-application-development"
          },
          {
            "label": "Digital Marketing & Growth",
            "href": "/services/digital-marketing-growth"
          },
          {
            "label": "AI, Automation & Integration",
            "href": "/services/ai-automation-integration"
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "How long does SEO take to show results?",
        "a": "SEO is a continuing investment. Technical improvements may be reflected sooner, while meaningful changes in visibility, qualified traffic and enquiries depend on the site's condition, competition, implementation and other factors. We discuss realistic expectations and review progress against relevant measures."
      },
      {
        "q": "Can you help our business appear in AI search results?",
        "a": "We can improve content clarity, crawl accessibility, business information and supporting evidence to make your website easier to understand across search experiences. However, AI search platforms decide which sources to include, so citations or recommendations cannot be guaranteed."
      },
      {
        "q": "Is SEO still important with AI-powered search?",
        "a": "Yes. Clear, accessible and useful web content remains important for traditional search and many AI discovery experiences. AEO and GEO can complement SEO when they focus on accurate information and user needs rather than trying to manipulate answers."
      },
      {
        "q": "Why is my website getting traffic but no enquiries?",
        "a": "Traffic may come from queries that do not match your services, or visitors may encounter unclear content and difficult conversion paths. We examine landing pages, intent and tracking to identify practical improvements."
      },
      {
        "q": "Can you help us improve visibility compared with competitors?",
        "a": "We assess relevant competitors, search intent and opportunities, then prioritise improvements suited to your business. Rankings depend on many external factors, so we do not promise specific positions."
      },
      {
        "q": "Do we need technical SEO knowledge to work with you?",
        "a": "No. We explain the findings, recommended actions and trade-offs in practical language. Where implementation requires a developer or content team, we discuss the responsibilities and coordinate the agreed work."
      }
    ],
    "cta": {
      "title": "Build a Clearer Path From Search to Qualified Enquiries",
      "text": "Tell us where your website is today and what you want to achieve. We can help you understand the search opportunities, technical barriers and next steps.",
      "buttons": [
        {
          "label": "Discuss Your SEO Strategy",
          "href": "/contact"
        },
        {
          "label": "View Our Portfolio",
          "href": "/our-portfolio"
        }
      ]
    }
  },
  {
    "key": "technical-seo",
    "path": "/services/seo-search-visibility/technical-seo",
    "crumbs": [
      {
        "label": "Services",
        "path": "/services"
      },
      {
        "label": "SEO & Search Visibility",
        "path": "/services/seo-search-visibility"
      },
      {
        "label": "Technical SEO",
        "path": "/services/seo-search-visibility/technical-seo"
      }
    ],
    "metaTitle": "Technical SEO Services & Audits Australia | Onyxera Tech",
    "metaDescription": "Find crawl, indexing and performance issues affecting your website. Onyxera Tech prioritises technical SEO fixes for developers and checks them after release.",
    "eyebrow": "TECHNICAL SEO",
    "h1": "Technical SEO Services for Websites Losing Search Visibility",
    "intro": [
      "A website relaunch goes smoothly. Customers can still browse the catalogue, yet several busy category pages disappear from search results. The new design looks right. Which part of the release needs investigating?",
      "Onyxera Tech helps Australian businesses diagnose technical SEO issues, plan fixes and verify the result. We connect evidence from your website and Google Search Console to the pages that generate enquiries and sales."
    ],
    "buttons": [
      {
        "label": "Request a Technical SEO Review",
        "href": "/contact"
      },
      {
        "label": "See Our Southern Clinic Project",
        "href": "/our-portfolio/southern-clinic"
      }
    ],
    "shortcuts": [],
    "sections": [
      {
        "id": "can-google-find-read-and-index-your-important-pages",
        "title": "Can Google Find, Read and Index Your Important Pages?",
        "intro": [
          "These are separate questions. A page can appear in a sitemap while remaining hard to reach through navigation. A page can load correctly in a browser while pointing search engines towards a different preferred URL. A page can also be indexed and still attract little traffic.",
          "We start with a list of pages the business needs customers to find. Comparing them with crawl results, sitemap entries and search data helps distinguish a technical issue from a change in demand or content relevance."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "what-our-technical-seo-audit-services-cover",
        "title": "What Our Technical SEO Audit Services Cover",
        "intro": [],
        "cards": [
          {
            "title": "Crawling and indexation",
            "body": "We review response codes, redirects, indexing directives, XML sitemaps and the paths from navigation to priority pages. A sample of unexpected exclusions helps us see whether a problem affects one URL or an entire template."
          },
          {
            "title": "Duplicate URLs and canonicals",
            "body": "Filters, tracking parameters and older paths can create several addresses for similar content. We compare the preferred URL in page markup with internal links and the version Google has selected where evidence is available. [Google’s canonical guidance](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) explains how these signals work together."
          },
          {
            "title": "Rendering and mobile performance",
            "body": "We check whether important content and links are available after the page loads. We review Core Web Vitals where field data exists and use lab tests to investigate specific delays. A slow test run and the everyday experience of visitors are different measurements."
          },
          {
            "title": "Structured data",
            "body": "We compare markup with visible content, including names, prices and availability where relevant. We flag inaccurate information alongside validation errors and identify which template controls the output."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "planning-a-website-migration",
        "title": "Planning a Website Migration?",
        "intro": [
          "Before release, we map valuable old URLs to appropriate destinations, record important page templates and check the staging environment. A discontinued service may need a different treatment from a renamed page with a direct replacement.",
          "After launch, we check redirects, internal links, canonical URLs, sitemap entries and indexing access. We use [Google’s site move guidance](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) to inform the migration plan and monitor search performance by page group as the new URLs are processed."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "what-your-developer-receives",
        "title": "What Your Developer Receives",
        "intro": [
          "An effective issue record identifies the affected URLs, the observed behaviour, expected result and a way to verify the fix. We group repeated problems by template so one change can address multiple pages.",
          "For example, if every product points to the category as its canonical, the developer needs representative URLs and the expected canonical for each page type. We retest the changed template and adjacent pages before marking the implementation complete. Google’s later indexing decision is recorded separately."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "technical-seo-in-practice",
        "title": "Technical SEO in Practice",
        "intro": [],
        "cards": [
          {
            "title": "Southern Clinic",
            "body": "The [Southern Clinic project](/our-portfolio/southern-clinic) involved redirect and canonical problems, sitemap work and Search Console investigation. Content improvements supported the technical changes across priority pages."
          },
          {
            "title": "Mobile Amusements",
            "body": "For [Mobile Amusements](/our-portfolio/mobile-amusements), the work included crawlability, URL structure, mobile performance and service page organisation. Connecting the audit to the Rides, Games and Booking journeys gave the work a clear business purpose."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      }
    ],
    "faqs": [
      {
        "q": "How do I know whether I need a technical SEO agency?",
        "a": "A sudden loss of indexed pages, a migration or repeated problems across a template are useful triggers. If your pages are accessible and indexed but answer the wrong searches, a [content and search review](/services/seo-search-visibility) may be more appropriate."
      },
      {
        "q": "Can you implement the fixes?",
        "a": "We can prepare a handover for your developers or scope implementation with our [development team](/services/software-application-development). Responsibility for changes and release checks is agreed before work begins."
      },
      {
        "q": "How much does a technical SEO audit cost?",
        "a": "The number of templates, platforms, regional versions and historical changes affects the estimate. A focused review of one issue can be more useful than a full crawl for a time-sensitive problem."
      },
      {
        "q": "How long before Google reflects a fix?",
        "a": "We can verify the website change after deployment. Recrawling, indexing and ranking changes follow separate timelines that we cannot guarantee."
      },
      {
        "q": "What access do you need?",
        "a": "A public website is enough to begin. Read-only Search Console and analytics access, a sitemap and a short history of releases help us investigate the cause more accurately."
      }
    ],
    "cta": {
      "title": "Tell Us What Changed and When",
      "text": "Send the site address, a few affected pages and the approximate date the problem started. We’ll help identify what to check first.",
      "buttons": [
        {
          "label": "Speak With a Technical SEO Consultant",
          "href": "/contact"
        },
        {
          "label": "View Our Portfolio",
          "href": "/our-portfolio"
        }
      ]
    }
  },
  {
    "key": "on-page-seo",
    "path": "/services/seo-search-visibility/on-page-seo",
    "crumbs": [
      {
        "label": "Services",
        "path": "/services"
      },
      {
        "label": "SEO & Search Visibility",
        "path": "/services/seo-search-visibility"
      },
      {
        "label": "On-Page SEO",
        "path": "/services/seo-search-visibility/on-page-seo"
      }
    ],
    "metaTitle": "On Page SEO Services for Australian Websites | Onyxera Tech",
    "metaDescription": "Improve page titles, headings, copy and internal links. Our on page SEO services help Australian businesses match customer searches to the right page.",
    "eyebrow": "ON-PAGE SEO",
    "h1": "On Page SEO Services That Match the Way Customers Search",
    "intro": [
      "A customer searches for a ride to hire for a school fair. They land on a page that describes your company history, shows a gallery and sends them to a general contact form. They still don’t know which ride suits the space available.",
      "Onyxera Tech improves the pages people reach through search. We organise the content around what a visitor needs to decide, connect related pages and make the next action easy to find."
    ],
    "buttons": [
      {
        "label": "Request an On-Page SEO Review",
        "href": "/contact"
      },
      {
        "label": "Explore Our Mobile Amusements Work",
        "href": "/our-portfolio/mobile-amusements"
      }
    ],
    "shortcuts": [],
    "sections": [
      {
        "id": "which-page-should-answer-each-search",
        "title": "Which Page Should Answer Each Search?",
        "intro": [
          "Before rewriting a heading, we compare the search query with the job the page performs. Someone exploring event entertainment may need a category page. Someone who already knows the ride they want may need dimensions, suitability and a booking route.",
          "We assign one main search purpose to each page. Related phrases become sections when they support that purpose. If two pages compete for the same visitor, we review their content, links and existing performance before deciding whether to separate their roles or combine them."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "the-most-important-on-page-seo-elements",
        "title": "The Most Important On-Page SEO Elements",
        "intro": [],
        "cards": [
          {
            "title": "Title and search description",
            "body": "The title should make the page easy to distinguish from similar results. We write a description that tells the reader what they can find or do. Google may generate a different [title link](https://developers.google.com/search/docs/appearance/title-link) or [search snippet](https://developers.google.com/search/docs/appearance/snippet) depending on the page and query."
          },
          {
            "title": "Main heading and opening copy",
            "body": "The first screen should confirm the service, who it suits and what to do next. We remove long introductions where a direct answer would help the customer more."
          },
          {
            "title": "Supporting sections and evidence",
            "body": "We look for missing details such as scope, eligibility, timing, limitations and cost factors. Where available, we add first-hand examples, approved photographs or references that substantiate the explanation."
          },
          {
            "title": "Internal links",
            "body": "We link a phrase to the page that helps the reader make the next decision. A category can lead to a specific product, a service can lead to a relevant case study and a buying guide can lead to a comparison."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "a-practical-rewrite-for-a-hire-page",
        "title": "A Practical Rewrite for a Hire Page",
        "intro": [
          "Consider a section headed “Our Solutions”. Replacing it with “Which rides fit a school oval?” gives the reader a clearer reason to continue. The section can explain available space, expected attendance and what details to include in an enquiry.",
          "A link to the relevant ride selection belongs near that answer. A booking prompt can ask for the venue and event date. Every part of the section now supports a decision the organiser needs to make."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "how-we-run-an-on-page-seo-audit",
        "title": "How We Run an On-Page SEO Audit",
        "intro": [
          "We start with search queries, landing page visits and meaningful actions. Then we compare the page with the types of results people see for the target searches. We identify what already works and where the page leaves a question unanswered.",
          "You receive a page brief with the primary topic, secondary themes, proposed headings, metadata, internal links and recommended edits. We can supply revised copy or work with your editor and [website team](/services/software-application-development) on implementation."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "how-we-check-the-result",
        "title": "How We Check the Result",
        "intro": [
          "After the changes go live, we confirm what visitors can read, where links lead and whether forms still work. We compare relevant search impressions, clicks and enquiries over a suitable period. A traffic gain from unrelated searches can mask weaker performance for a valuable service.",
          "In our [Southern Clinic project](/our-portfolio/southern-clinic), page titles, headings, FAQs and contextual links were reviewed alongside technical issues. For [Mobile Amusements](/our-portfolio/mobile-amusements), distinct page purposes helped organise the relationship between rides, games and booking."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      }
    ],
    "faqs": [
      {
        "q": "Can you optimise a page without rewriting everything?",
        "a": "Yes. If the core information is strong, a clearer introduction, better section order or links to the right supporting pages may address the problem."
      },
      {
        "q": "How many keywords should a page target?",
        "a": "Start with one primary intent. Include related terms where they help the reader understand a feature, compare options or resolve a question. We do not work to a fixed repetition count."
      },
      {
        "q": "Should every page have FAQs?",
        "a": "Only where there are genuine questions left to answer. A critical detail such as a service restriction should appear near the relevant offer even if it also deserves a fuller explanation."
      },
      {
        "q": "Is on-page SEO different from technical SEO?",
        "a": "On-page work focuses on the content and links a visitor encounters. Technical work addresses whether a search engine can discover and process the page. Our [SEO services](/services/seo-search-visibility) cover both when the problem crosses those boundaries."
      },
      {
        "q": "Can you follow an existing brand style?",
        "a": "Yes. We review approved examples and terminology before drafting. Subject specialists can check technical details while your team retains final editorial approval."
      }
    ],
    "cta": {
      "title": "Choose a Page That Gets Visits but Few Enquiries",
      "text": "Share the page, the customer you want to reach and the action you want them to take. We’ll help identify what is missing between the search and the enquiry.",
      "buttons": [
        {
          "label": "Discuss Your Page Content",
          "href": "/contact"
        },
        {
          "label": "See Our Client Projects",
          "href": "/our-portfolio"
        }
      ]
    }
  },
  {
    "key": "off-page-seo",
    "path": "/services/seo-search-visibility/off-page-seo",
    "crumbs": [
      {
        "label": "Services",
        "path": "/services"
      },
      {
        "label": "SEO & Search Visibility",
        "path": "/services/seo-search-visibility"
      },
      {
        "label": "Off-Page SEO",
        "path": "/services/seo-search-visibility/off-page-seo"
      }
    ],
    "metaTitle": "Link Building Agency Australia | Off-Page SEO | Onyxera Tech",
    "metaDescription": "Earn relevant links through expert contributions, useful resources and editorial outreach. Onyxera Tech offers transparent off-page SEO for Australian brands.",
    "eyebrow": "OFF-PAGE SEO",
    "h1": "A Link Building Agency That Gives Publishers a Reason to Cite You",
    "intro": [
      "An industry editor is updating a guide to planning outdoor events. Which page would help their readers more, a general company homepage or a practical guide to choosing equipment for different venue sizes?",
      "Onyxera Tech helps Australian businesses earn relevant mentions and links by making their expertise useful to someone else’s audience. We research suitable publications, improve the resource being proposed and show you which opportunities led to coverage."
    ],
    "buttons": [
      {
        "label": "Discuss Your Link Building Strategy",
        "href": "/contact"
      },
      {
        "label": "Explore Our SEO Services",
        "href": "/services/seo-search-visibility"
      }
    ],
    "shortcuts": [],
    "sections": [
      {
        "id": "what-is-off-page-seo",
        "title": "What Is Off-Page SEO?",
        "intro": [
          "Off-page SEO concerns how your business and content are referenced beyond your website. That can include editorial links, industry profiles, expert contributions and genuine mentions from organisations familiar with your work.",
          "On-page SEO helps the reader understand what you offer once they reach the site. Off-page work asks why another publisher would recommend that particular page. A strong campaign needs a credible answer to both questions."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "our-link-building-services",
        "title": "Our Link Building Services",
        "intro": [],
        "cards": [
          {
            "title": "Find existing mentions and lost references",
            "body": "We review relevant mentions of your business and links that now land on unavailable resources. If a guide moved during a rebuild, fixing the destination may be more useful than starting a new outreach campaign."
          },
          {
            "title": "Develop a resource worth referencing",
            "body": "An original diagram, comparison, planning checklist or documented project can give an editor something concrete to use. We identify what your business can verify, what needs permission and who can answer follow-up questions."
          },
          {
            "title": "Research relevant publications",
            "body": "We assess the subject matter, audience, recent articles and editorial approach. A specialist association with a small, relevant readership can be a better match than a large website with little connection to your industry."
          },
          {
            "title": "Coordinate editorial outreach",
            "body": "We prepare a specific reason for contacting each publication and agree the outreach scope with you. The editor decides whether to refer to the material, how to describe it and whether to include a link."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "what-makes-a-good-link-opportunity",
        "title": "What Makes a Good Link Opportunity?",
        "intro": [
          "Imagine a business that installs commercial refrigeration. A hospitality guide explaining how to compare equipment capacity could reference an original sizing worksheet. The worksheet helps the reader complete a task and introduces the business to a relevant buyer.",
          "We would check whether the guide is current, whether the worksheet is accurate and whether the link fits naturally within the explanation. Third-party authority scores can inform research, but they cannot tell you whether a real buyer would find the recommendation useful."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "how-we-handle-paid-placements",
        "title": "How We Handle Paid Placements",
        "intro": [
          "[Google’s spam policies](https://developers.google.com/search/docs/essentials/spam-policies) identify link schemes intended to manipulate rankings. We exclude paid ranking promises, automated link packages and arrangements that depend on excessive exchanges.",
          "If a sponsorship has value for its audience, we treat it as advertising. We review disclosure and [appropriate link attributes](https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links) with the publisher, and report the placement separately from earned coverage. You can then judge the spend on referral traffic, awareness and enquiries."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "what-your-off-page-seo-report-includes",
        "title": "What Your Off-Page SEO Report Includes",
        "intro": [
          "We record the resource proposed, publication, audience fit, contact status and result. For published coverage, we document the referring page, destination and context. We distinguish a mention without a link from a live referral.",
          "A [published client project](/our-portfolio) can be a starting point for an industry contribution when it contains transferable lessons. We coordinate with your [content marketing team](/services/digital-marketing-growth) so the resource stays accurate after the campaign finishes."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      }
    ],
    "faqs": [
      {
        "q": "Can a link building agency guarantee a certain number of links?",
        "a": "An agency can commit to agreed research, content and outreach work. Independent editorial decisions remain with publishers. We make that distinction clear in the proposal."
      },
      {
        "q": "Can we outsource SEO link building while keeping content in-house?",
        "a": "Yes. Your team can produce the material while we research publications and advise on suitability. We agree who signs off claims and who is authorised to speak for the business."
      },
      {
        "q": "Do we need links to our homepage or service pages?",
        "a": "It depends on what the publisher is referencing. A company profile may suit the homepage. An article about a particular method may be better served by a detailed guide or case study."
      },
      {
        "q": "How soon can we expect results?",
        "a": "Publication schedules vary. We report outreach progress and live coverage first, then review referral activity and relevant search trends over time. Ranking movements can have several causes."
      },
      {
        "q": "How are link building services priced?",
        "a": "Scope depends on research time, original material, specialist interviews and outreach requirements. Any separate sponsorship or production cost should be visible before you commit."
      }
    ],
    "cta": {
      "title": "What Does Your Team Know That Others Could Use?",
      "text": "Tell us which industry you serve and what buyers regularly ask you to explain. We’ll help identify a resource that a relevant publisher could reasonably cite.",
      "buttons": [
        {
          "label": "Plan an Off-Page SEO Campaign",
          "href": "/contact"
        },
        {
          "label": "Learn About Onyxera Tech",
          "href": "/about"
        }
      ]
    }
  },
  {
    "key": "local-seo",
    "path": "/services/seo-search-visibility/local-seo",
    "crumbs": [
      {
        "label": "Services",
        "path": "/services"
      },
      {
        "label": "SEO & Search Visibility",
        "path": "/services/seo-search-visibility"
      },
      {
        "label": "Local SEO",
        "path": "/services/seo-search-visibility/local-seo"
      }
    ],
    "metaTitle": "Local SEO Services for Australian Businesses | Onyxera Tech",
    "metaDescription": "Help nearby customers find your business on Google Search and Maps. Improve your Business Profile, service area pages, reviews and local enquiry tracking.",
    "eyebrow": "LOCAL SEO",
    "h1": "Local SEO for Businesses That Serve a Real Area",
    "intro": [
      "A customer finds you on Google Maps, calls the number shown and discovers your team no longer works in their suburb. Another customer lives inside your service area but can’t tell whether you travel to them.",
      "Onyxera Tech helps Australian businesses make their local search presence accurate and useful. We connect your Google Business Profile, website and enquiry tracking so customers can check coverage, choose a service and contact the right team."
    ],
    "buttons": [
      {
        "label": "Request a Local SEO Review",
        "href": "/contact"
      },
      {
        "label": "See Our South Australian Project",
        "href": "/our-portfolio/mobile-amusements"
      }
    ],
    "shortcuts": [],
    "sections": [
      {
        "id": "what-affects-visibility-in-local-search",
        "title": "What Affects Visibility in Local Search?",
        "intro": [
          "Google describes [relevance, distance and prominence](https://support.google.com/business/answer/7091) as key factors in local results. That means a business can appear differently for customers searching from different streets, even when they use the same words.",
          "We assess how clearly your services are described, whether people can verify your business details and where you have credible local evidence. A single search from your office offers a very limited view of the market."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "what-our-local-seo-services-include",
        "title": "What Our Local SEO Services Include",
        "intro": [],
        "cards": [
          {
            "title": "Google Business Profile review",
            "body": "We check eligible profiles for accurate business names, categories, contact information, opening hours and website destinations. We look for duplicate or outdated details that could send a customer to the wrong place."
          },
          {
            "title": "Service areas and locations",
            "body": "A business that travels to customers has different needs from a shop with a public entrance. We compare how you operate with [Google’s service-area guidance](https://support.google.com/business/answer/9157481) and identify where website wording or profile details need clarification."
          },
          {
            "title": "Local landing pages",
            "body": "We prioritise locations where you have genuine coverage and enough distinct information to help a buyer. A useful page can explain travel arrangements, local availability, examples of work and how to request a quote."
          },
          {
            "title": "Customer reviews and local references",
            "body": "We help establish a consistent process for requesting honest feedback after a service. [Google’s review guidance](https://support.google.com/business/answer/3474122) covers ways to share a review link. We avoid incentives and selective requests aimed only at happy customers."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "does-every-suburb-need-a-page",
        "title": "Does Every Suburb Need a Page?",
        "intro": [
          "Consider an Adelaide event supplier that travels across South Australia. The first question is whether a customer in a particular area needs information that the general service page cannot provide.",
          "A regional booking might involve different transport arrangements, minimum lead times or venue considerations. If the business can explain these details and show relevant experience, a dedicated page may help. If every answer is identical, one clear coverage page can be more useful than dozens of pages with different suburb names."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "a-local-search-strategy-for-several-branches",
        "title": "A Local Search Strategy for Several Branches",
        "intro": [
          "Each genuine branch needs accurate information about its opening hours, contact route and available services. We compare what a visitor sees on Maps with the page they reach and the team that answers the phone.",
          "For example, a branch that offers collections but has no showroom should say so before a customer travels. We agree who updates the profile and website when holiday hours or services change."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "how-we-measure-local-enquiries",
        "title": "How We Measure Local Enquiries",
        "intro": [
          "We review calls, booking actions, directions and website enquiries where reliable reporting is available. Your team can add a valuable detail by recording whether the enquiry came from a serviceable location. Five calls outside your territory are a different outcome from five suitable bookings.",
          "For [Mobile Amusements](/our-portfolio/mobile-amusements), Onyxera Tech worked on the relationship between South Australian event searches and the Rides, Games and Booking pages. The project illustrates how service information and a clear booking route can support local discovery."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      }
    ],
    "faqs": [
      {
        "q": "Can you guarantee a top-three Maps ranking?",
        "a": "No. Location, competition and the search itself affect results. We focus on accurate information, relevant pages and measurable interactions in the areas you serve."
      },
      {
        "q": "Can a local SEO agency help if we have no shopfront?",
        "a": "Yes, subject to business eligibility. A service-area business can explain where it travels and how customers book without suggesting it has a staffed office in every suburb."
      },
      {
        "q": "What if our business has moved?",
        "a": "We review the existing profile, location page, contact details and relevant directories. The aim is to direct customers to the new location and reduce confusion from old listings."
      },
      {
        "q": "Can local SEO work alongside Google Ads?",
        "a": "Yes. Paid campaigns can test demand in a service area while organic pages are developed. Our [digital marketing services](/services/digital-marketing-growth) can help distinguish paid leads from local organic enquiries."
      },
      {
        "q": "What will the first review cover?",
        "a": "We start with active locations, core services, profile accuracy and the pages customers visit. You receive priorities for corrections, content and tracking."
      }
    ],
    "cta": {
      "title": "Tell Us Where Your Best Customers Come From",
      "text": "Share your main location, where your team travels and which jobs you want more of. We’ll help plan a local search presence that matches your actual coverage.",
      "buttons": [
        {
          "label": "Discuss Local Search Marketing",
          "href": "/contact"
        },
        {
          "label": "Explore Our SEO Approach",
          "href": "/services/seo-search-visibility"
        }
      ]
    }
  },
  {
    "key": "ecommerce-seo",
    "path": "/services/seo-search-visibility/ecommerce-seo",
    "crumbs": [
      {
        "label": "Services",
        "path": "/services"
      },
      {
        "label": "SEO & Search Visibility",
        "path": "/services/seo-search-visibility"
      },
      {
        "label": "Ecommerce SEO",
        "path": "/services/seo-search-visibility/ecommerce-seo"
      }
    ],
    "metaTitle": "Ecommerce SEO Agency Australia | Shopify SEO | Onyxera Tech",
    "metaDescription": "Improve product discovery across collections, filters and product pages. Onyxera Tech helps Australian ecommerce stores turn relevant searches into orders.",
    "eyebrow": "ECOMMERCE SEO",
    "h1": "An Ecommerce SEO Agency for Australian Online Stores",
    "intro": [
      "A shopper searches for a waterproof work boot in a wide fit. Your store stocks six suitable pairs, but the only page appearing in search is a sold-out model from last season. The alternatives are hidden behind a filter.",
      "Onyxera Tech helps shoppers and search engines find the right collection, product or buying guide. Our ecommerce SEO services cover catalogue structure, product information and the technical decisions that affect hundreds of pages at once."
    ],
    "buttons": [
      {
        "label": "Discuss Your Online Store",
        "href": "/contact"
      },
      {
        "label": "See Our Product Discovery Project",
        "href": "/our-portfolio/ecommerce-product-discovery"
      }
    ],
    "shortcuts": [],
    "sections": [
      {
        "id": "which-store-page-should-appear-in-search",
        "title": "Which Store Page Should Appear in Search?",
        "intro": [
          "A shopper searching for a model number usually wants specifications, availability and a way to buy. Someone comparing waterproof work boots needs a selection. Someone unsure about the fit may need a sizing guide before they can choose.",
          "We group searches by those decisions and map them to the pages most likely to help. This prevents a broad collection page, an individual item and a blog post from all trying to answer the same question."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "our-ecommerce-seo-services",
        "title": "Our Ecommerce SEO Services",
        "intro": [],
        "cards": [
          {
            "title": "Collections and navigation",
            "body": "We review how shoppers move from the homepage to categories, subcategories and products. [Google’s ecommerce navigation guidance](https://developers.google.com/search/docs/specialty/ecommerce/help-google-understand-your-ecommerce-site-structure) explains how page links help it discover a catalogue. We identify products reachable only through internal search and collections that have no clear route from the menu."
          },
          {
            "title": "Filters and product variants",
            "body": "Size, colour, brand and price filters can create many URLs. We compare demand, stock depth and the usefulness of each combination. A durable range with a clear audience may deserve a permanent collection. A temporary sort order rarely needs its own search result."
          },
          {
            "title": "Product page optimisation",
            "body": "We improve titles, specifications, images, compatibility notes and delivery information. Staff who handle returns often know which details are missing. A clear measurement or model reference can help the buyer choose correctly before checkout."
          },
          {
            "title": "Product data and search presentation",
            "body": "We compare visible price, currency, stock and product identifiers with available feeds and markup. [Google’s product structured data guidance](https://developers.google.com/search/docs/appearance/structured-data/product) describes eligibility for enhanced product information in search. Correct markup does not guarantee a particular display."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "what-happens-when-an-item-sells-out",
        "title": "What Happens When an Item Sells Out?",
        "intro": [
          "A product returning next week may still be the best page for someone searching by name. We review availability messaging, restock options and links to suitable alternatives. A permanently discontinued item calls for a different decision.",
          "If there is a genuine replacement, we compare specifications and customer intent before recommending a redirect. If the old page still answers compatibility or support questions, keeping it available with a clear status may serve shoppers better."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "shopify-seo-services-and-store-changes",
        "title": "Shopify SEO Services and Store Changes",
        "intro": [
          "Before a theme change or catalogue migration, we record valuable landing pages and the products they lead to. Our [Shopify development team](/platforms/shopify-development-services) can assess collection templates, navigation, variant behaviour and performance alongside the search requirements.",
          "After release, we check representative products, collections and older links. We also verify the purchase journey on mobile. A collection that attracts more visitors but makes the right size difficult to select still has work to do."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "how-we-measure-product-discovery",
        "title": "How We Measure Product Discovery",
        "intro": [
          "We track relevant organic visits by page type, product views from collections, add-to-cart activity and completed orders where measurement allows. We separate stock changes, price promotions and seasonality when interpreting results.",
          "In our [ecommerce recommendation project](/our-portfolio/ecommerce-product-discovery), product suggestions used browsing behaviour and category context. The case study reports a 22% increase in product engagement from recommendations. That was an on-site result. Organic search performance requires its own measurement."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      }
    ],
    "faqs": [
      {
        "q": "What should an ecommerce SEO strategy prioritise first?",
        "a": "Start with commercially important categories that have search demand and stock to sell. Check whether customers can reach the products, understand the differences and complete an order."
      },
      {
        "q": "Can you work with a large catalogue?",
        "a": "Yes. We group products by template and commercial importance. A shared template improvement can reach many items, while leading products may deserve individual research and copy."
      },
      {
        "q": "Do all product descriptions need rewriting?",
        "a": "No. Prioritise missing or confusing information. Standard specifications can stay consistent, while the page explains fit, use cases and differences buyers cannot see from a manufacturer’s description alone."
      },
      {
        "q": "Can you help beyond Shopify?",
        "a": "We can assess other ecommerce platforms and custom stores. The implementation plan depends on which parts of the catalogue, templates and URLs your platform lets you control."
      },
      {
        "q": "How do we compare ecommerce SEO packages?",
        "a": "Ask which page types are covered, how much implementation is included and whether the reporting connects search visits with product availability and orders. Confirm what happens during a catalogue change."
      }
    ],
    "cta": {
      "title": "Bring Us a Product Range Customers Struggle to Find",
      "text": "Tell us what shoppers search for and which collection you want them to reach. We’ll trace the route from the search result to the product they can buy.",
      "buttons": [
        {
          "label": "Request an Ecommerce SEO Review",
          "href": "/contact"
        },
        {
          "label": "Explore Our Search Services",
          "href": "/services/seo-search-visibility"
        }
      ]
    }
  },
  {
    "key": "ai-seo-aeo-geo",
    "path": "/services/seo-search-visibility/ai-seo-aeo-geo",
    "crumbs": [
      {
        "label": "Services",
        "path": "/services"
      },
      {
        "label": "SEO & Search Visibility",
        "path": "/services/seo-search-visibility"
      },
      {
        "label": "AI SEO (AEO & GEO)",
        "path": "/services/seo-search-visibility/ai-seo-aeo-geo"
      }
    ],
    "metaTitle": "AI SEO Services Australia | AEO & GEO | Onyxera Tech",
    "metaDescription": "Make your business easier to understand in search and AI answers. Onyxera Tech reviews source quality, brand accuracy, page structure and AI visibility.",
    "eyebrow": "AI SEO & AEO/GEO",
    "h1": "AI SEO Services for Search and AI Answers",
    "intro": [
      "Ask a search assistant whether a supplier delivers outside Adelaide. Its answer quotes a two-year-old brochure that limits delivery to the metro area. The supplier now covers regional South Australia, but the updated terms are buried in a booking form.",
      "Onyxera Tech helps businesses identify where search results and AI answers leave customers with incomplete or outdated information. Our AI SEO services improve the pages, evidence and business details people can check for themselves."
    ],
    "buttons": [
      {
        "label": "Review Your AI Search Visibility",
        "href": "/contact"
      },
      {
        "label": "Explore Our SEO Approach",
        "href": "/services/seo-search-visibility"
      }
    ],
    "shortcuts": [],
    "sections": [
      {
        "id": "how-do-seo-aeo-and-geo-fit-together",
        "title": "How Do SEO, AEO and GEO Fit Together?",
        "intro": [
          "Search engine optimisation helps people discover useful pages. Answer engine optimisation (AEO) focuses on clear responses to specific questions. Generative engine optimisation (GEO) considers how systems that combine information from several sources may represent your business.",
          "The same customer may use all three experiences while choosing a supplier. [Google’s guidance on generative AI search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) explains why established SEO practices still matter in its AI features. Our work starts with accurate, accessible information that supports a buyer’s decision."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "what-our-ai-seo-agency-reviews",
        "title": "What Our AI SEO Agency Reviews",
        "intro": [],
        "cards": [
          {
            "title": "Questions that influence a purchase",
            "body": "We collect questions from search reports, sales conversations and support requests. We prioritise those where an incorrect answer could rule your business out, such as service coverage, compatibility, prerequisites or pricing conditions."
          },
          {
            "title": "Conflicting business information",
            "body": "We compare the website with relevant public profiles, downloadable material and referenced case studies. We record which details disagree, who can confirm the correct answer and which source needs to change."
          },
          {
            "title": "Evidence behind commercial claims",
            "body": "An article claiming a process is faster should explain what changed, how it was measured and which circumstances affected the result. We help your team connect important statements with a named source, original example or documented project."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "how-aeo-services-improve-a-service-page",
        "title": "How AEO Services Improve a Service Page",
        "intro": [
          "Consider a customer asking whether a website migration will change their URLs. A useful first sentence explains that a change of platform can preserve existing addresses where the new platform supports them. The next paragraph can cover exceptions, redirects and checks before launch.",
          "We structure the answer so readers can understand the main point without losing the conditions. Where a decision depends on technical details, we link to the relevant guide or [development service](/services/software-application-development) instead of repeating the same paragraph across the site."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "geo-services-for-more-consistent-business-information",
        "title": "GEO Services for More Consistent Business Information",
        "intro": [
          "We review whether service descriptions, company details and project evidence tell a consistent story. Structured data can help describe information that a page actually contains. We check it against [Google’s structured data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) and the visible copy.",
          "For [Southern Clinic](/our-portfolio/southern-clinic), Onyxera Tech worked on direct answers, contextual links, page structure and consistent business details alongside technical search improvements. This illustrates the underlying work. The project does not establish a guaranteed rate of AI citations."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "measuring-visibility-without-overstating-results",
        "title": "Measuring Visibility Without Overstating Results",
        "intro": [
          "We agree on a set of real buying questions and record the product, date, location context, response and cited URLs where available. We distinguish three observations. Did the answer mention the business? Was the information accurate? Did it link to a relevant page?",
          "An answer can mention a brand without citing its site. A cited page can also receive very little traffic. We track attributable referrals, enquiries and search performance separately, and record where the available data cannot identify the source.",
          "Repeated checks can reveal a pattern, but the results describe the questions tested. They cannot represent every conversation or every customer."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      }
    ],
    "faqs": [
      {
        "q": "Do we need a separate website for AI search?",
        "a": "Usually no. We first review whether your existing pages are accessible, answer the right questions and support their claims. A separate page is useful when the reader has a distinct need."
      },
      {
        "q": "Can a GEO agency guarantee recommendations in ChatGPT or Google?",
        "a": "No. Providers choose their own sources, and responses vary. We can improve the information available, record observed results and address inaccuracies on sources you control."
      },
      {
        "q": "Is AI SEO the same as writing content with AI?",
        "a": "No. AI SEO concerns how your business appears in AI-assisted discovery. Content production is a separate decision. We prioritise first-hand information and a reviewer who can verify the facts."
      },
      {
        "q": "Will adding FAQs or special markup get us cited?",
        "a": "FAQs are useful when they answer real questions. Markup should accurately describe the page. Neither creates a guaranteed citation or recommendation."
      },
      {
        "q": "Which pages should we improve first?",
        "a": "Start with the pages buyers use to compare providers, check availability or understand a service. If the answer varies by region, confirm the local facts before expanding the content."
      }
    ],
    "cta": {
      "title": "Which Question Is AI Getting Wrong About Your Business?",
      "text": "Share the question and the page that contains the correct information. We’ll help identify the gap and decide how to measure an improvement.",
      "buttons": [
        {
          "label": "Discuss AI SEO, AEO and GEO",
          "href": "/contact"
        },
        {
          "label": "View Our Client Work",
          "href": "/our-portfolio"
        }
      ]
    }
  },
  {
    "key": "international-seo",
    "path": "/services/seo-search-visibility/international-seo",
    "crumbs": [
      {
        "label": "Services",
        "path": "/services"
      },
      {
        "label": "SEO & Search Visibility",
        "path": "/services/seo-search-visibility"
      },
      {
        "label": "International SEO",
        "path": "/services/seo-search-visibility/international-seo"
      }
    ],
    "metaTitle": "International SEO for Australian Brands | Onyxera Tech",
    "metaDescription": "Plan international SEO across countries and languages. Onyxera Tech helps you choose market pages, localise content and check hreflang before launch.",
    "eyebrow": "INTERNATIONAL SEO",
    "h1": "International SEO for Businesses Entering New Markets",
    "intro": [
      "An Australian store is getting enquiries from New Zealand. Customers can read the product pages, but the prices are in Australian dollars and the delivery estimate assumes a domestic address. Should the business translate anything, create a regional store or improve its shipping information?",
      "Onyxera Tech helps teams decide when a market needs its own search experience. Our international SEO services cover demand research, regional site structure, localisation and technical checks before and after launch."
    ],
    "buttons": [
      {
        "label": "Plan Your International SEO Strategy",
        "href": "/contact"
      },
      {
        "label": "Explore Our Search Services",
        "href": "/services/seo-search-visibility"
      }
    ],
    "shortcuts": [],
    "sections": [
      {
        "id": "do-you-need-another-version-of-the-website",
        "title": "Do You Need Another Version of the Website?",
        "intro": [
          "Language and location answer different questions. Customers in two countries may speak English yet use different product names, currencies and delivery options. Customers in one country may prefer different languages while buying the same products.",
          "We compare search demand with your ability to sell and support the offer. If you cannot fulfil orders in a market yet, an accurate availability page may be more useful than publishing a full regional catalogue."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "what-an-international-seo-audit-examines",
        "title": "What an International SEO Audit Examines",
        "intro": [],
        "cards": [
          {
            "title": "Search intent by market",
            "body": "We research the language customers use and the kind of pages they find. The same translated phrase can describe a consumer product in one country and a commercial service in another. We agree the right destination for each group of searches."
          },
          {
            "title": "Existing international traffic",
            "body": "We look for countries generating relevant impressions, enquiries or orders. Where customers abandon the journey, we check delivery information, contact hours, pricing and eligibility before attributing the drop to translation quality."
          },
          {
            "title": "Regional URLs and discoverability",
            "body": "We review country domains, subdomains and folders against the way your organisation manages content. [Google’s guidance on multilingual and multi-regional sites](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites) recommends separate URLs for language versions and explains the limitations of relying on automatic redirects."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "how-we-plan-hreflang-and-canonicals",
        "title": "How We Plan Hreflang and Canonicals",
        "intro": [
          "Hreflang helps search engines understand which pages are alternatives for different languages or regions. We match equivalent pages so an Australian product can point to its New Zealand counterpart rather than a generic international homepage.",
          "We check that each version references itself and its relevant alternatives, that links are reciprocal and that destination pages are available. [Google’s documentation on localised versions](https://developers.google.com/search/docs/specialty/international/localized-versions) describes these relationships.",
          "We review canonical signals alongside those annotations. Where two pages are meant to serve different customers, we check whether the site also sends conflicting instructions about which URL should appear in search."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "localisation-beyond-translation",
        "title": "Localisation Beyond Translation",
        "intro": [
          "For an online retailer, regional content might need different sizing, currency, product availability and return instructions. For a consultancy, buyers may need to understand time zone coverage, local experience and who will deliver the work.",
          "We prepare a brief for the local reviewer with the terms, claims and commercial details that need validation. A native speaker or appropriate market specialist should review translated content before publication. Your internal team confirms the offer and any market-specific requirements."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "launch-one-market-and-measure-the-result",
        "title": "Launch One Market and Measure the Result",
        "intro": [
          "We can start with a small group of products or services, verify navigation and language selection, then test a complete enquiry or order from the intended market. Our [Shopify team](/platforms/shopify-development-services) or [custom development team](/services/software-application-development) can help with platform changes where required.",
          "After launch, we compare intended and actual landing pages by country. We review local search queries, qualified enquiries and completed purchases. If customers repeatedly switch back to another region, we investigate what information or functionality they are missing."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      }
    ],
    "faqs": [
      {
        "q": "How should we choose an international SEO agency?",
        "a": "Ask how the team validates local language, tests regional URLs and measures commercial demand. A useful plan explains who will check the offer and maintain each version after launch."
      },
      {
        "q": "Is a country-specific domain better than a folder?",
        "a": "There is no single best structure. Separate domains may suit independent operations, while folders can simplify management on a shared platform. We compare existing visibility, resources and ownership before recommending a move."
      },
      {
        "q": "Do English-speaking markets need separate pages?",
        "a": "Only when the differences justify them. Distinct availability, regulations, terminology or delivery terms may support regional pages. A single clear page can cover markets with the same offer."
      },
      {
        "q": "Can you correct an existing hreflang setup?",
        "a": "Yes. We map equivalent pages, identify missing or conflicting references and retest representative templates after changes. We also check what happens when a product is unavailable in one market."
      },
      {
        "q": "What affects the cost of global SEO services?",
        "a": "Markets, languages, catalogue size, existing platforms and local review capacity affect scope. We can separate market research and a pilot launch from the cost of expanding to additional regions."
      }
    ],
    "cta": {
      "title": "Which Market Is Already Asking for Your Products?",
      "text": "Tell us where demand is coming from and what changes when you serve that customer. We’ll help you decide whether to adapt an existing page or build a regional experience.",
      "buttons": [
        {
          "label": "Discuss International Expansion",
          "href": "/contact"
        },
        {
          "label": "Meet Onyxera Tech",
          "href": "/about"
        }
      ]
    }
  },
  {
    "key": "marketing",
    "path": "/services/digital-marketing-growth",
    "crumbs": [
      {
        "label": "Services",
        "path": "/services"
      },
      {
        "label": "Digital Marketing & Growth",
        "path": "/services/digital-marketing-growth"
      }
    ],
    "metaTitle": "Digital Marketing Services & Growth | Onyxera Tech",
    "metaDescription": "Connect paid advertising, social media, content, email and conversion optimisation with Onyxera Tech’s digital marketing services. Plan smarter growth.",
    "eyebrow": "DIGITAL MARKETING & GROWTH",
    "h1": "Digital Marketing Services That Turn Attention Into Business Opportunities",
    "intro": [
      "Marketing should help your business reach the right people and create meaningful opportunities, not simply generate more impressions. Onyxera Tech delivers digital marketing services that connect audience research, advertising, content, landing pages and performance measurement around your goals.",
      "Whether you need a focused campaign, a stronger social presence or a more coordinated customer acquisition strategy, we begin by understanding your market, existing performance and the customer journey. Our digital marketing solutions prioritise clear objectives, practical improvements and informed decisions about how your budget is used."
    ],
    "buttons": [
      {
        "label": "Discuss Your Marketing Strategy",
        "href": "/contact"
      },
      {
        "label": "View Our Portfolio",
        "href": "/our-portfolio"
      }
    ],
    "shortcuts": [],
    "sections": [
      {
        "id": "getting-clicks-but-not-enough-customers",
        "title": "Getting Clicks but Not Enough Customers?",
        "intro": [
          "Campaigns can generate activity without producing useful results if messaging, targeting, tracking and landing pages are disconnected. The first step is understanding where your marketing journey is losing opportunities."
        ],
        "cards": [
          {
            "title": "Advertising spend without qualified enquiries",
            "body": "Broad targeting, weak offers or mismatched search intent can attract people who are unlikely to become customers. Review the audience and purpose of each campaign before changing its budget."
          },
          {
            "title": "Inconsistent brand and content",
            "body": "When social content, advertising and website messaging communicate different things, customers may struggle to understand the offer. Establish useful messages that match the audience and channel."
          },
          {
            "title": "Visitors leave before taking action",
            "body": "Slow pages, unclear calls to action and unnecessary form steps can prevent interested visitors from becoming enquiries. Investigate the experience before assuming the campaign needs more traffic."
          },
          {
            "title": "Unclear performance and attribution",
            "body": "Inconsistent tracking makes it difficult to understand where opportunities originate. Identify the meaningful conversion events and the limitations of the available data before comparing channels."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "digital-marketing-solutions-for-acquisition-conversion-and-retention",
        "title": "Digital Marketing Solutions for Acquisition, Conversion and Retention",
        "intro": [
          "Choose the services that match your marketing goals. We can plan individual campaigns or combine relevant channels around a shared customer journey and measurement approach."
        ],
        "cards": [
          {
            "title": "Paid Advertising",
            "body": "Our Google Ads management and paid advertising services help businesses reach relevant audiences across Google and Meta. We plan campaign structure, keywords or audience targeting, creative, budget allocation and conversion tracking around the offer, with testing and optimisation suited to the agreed scope.",
            "href": "/services/digital-marketing-growth/paid-advertising"
          },
          {
            "title": "Social Media Marketing",
            "body": "Our social media marketing services help build a consistent, useful presence across relevant platforms. We research the audience, plan content, manage agreed posting activities and assess engagement to refine how your brand communicates, rather than simply increasing posting frequency.",
            "href": "/services/digital-marketing-growth/social-media-marketing"
          },
          {
            "title": "Content Marketing",
            "body": "Our content marketing services connect editorial strategy, content production and distribution with customer questions and buying decisions. We plan articles, educational resources and campaign content around useful topics, coordinating with search and brand messaging where appropriate.",
            "href": "/services/digital-marketing-growth/content-marketing"
          },
          {
            "title": "Email & SMS Marketing",
            "body": "Our email and SMS marketing services focus on permission-based communication, audience segmentation, lifecycle messaging and campaign measurement. We plan relevant follow-ups and promotional activity with appropriate consent and unsubscribe arrangements, rather than relying on indiscriminate contact lists.",
            "href": "/services/digital-marketing-growth/email-sms-marketing"
          },
          {
            "title": "Conversion Rate Optimization",
            "body": "Our conversion rate optimisation services help identify friction between a visit and a meaningful action. We assess landing page structure, messaging, forms, usability and available behavioural data, then prioritise improvements or experiments around the customer journey.",
            "href": "/services/digital-marketing-growth/conversion-rate-optimization"
          },
          {
            "title": "Performance Marketing",
            "body": "Our performance marketing services connect campaign objectives, cost measures, conversion data and available attribution across channels. We use the evidence to identify stronger and weaker opportunities, refine investment decisions and support a measurable approach to growth.",
            "href": "/services/digital-marketing-growth/performance-marketing"
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "what-a-clear-marketing-engagement-includes",
        "title": "What a Clear Marketing Engagement Includes",
        "intro": [
          "A successful engagement needs an agreed strategy and a way to assess performance. Depending on scope, our work can include the following components."
        ],
        "cards": [
          {
            "title": "Audience, offer and channel strategy",
            "body": "Identify relevant customer segments, buying considerations, competitive positioning and the channels appropriate to the objective. Plan messaging and budgets around the business's actual capacity and goals."
          },
          {
            "title": "Campaign and content execution",
            "body": "Develop campaigns, creative and content that match the audience and the offer. Coordinate landing pages and customer communications so the experience remains consistent from discovery to enquiry or purchase."
          },
          {
            "title": "Tracking, attribution and reporting",
            "body": "Define meaningful conversion events, implement agreed tracking and establish reporting. Where available, connect enquiry quality or revenue information, while explaining attribution limitations and data gaps."
          },
          {
            "title": "Testing and continuous optimisation",
            "body": "Review campaign and landing page performance, document changes and test appropriate improvements. Reallocate resources when evidence supports the decision, instead of increasing budgets solely to generate more activity."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "from-marketing-discovery-to-informed-growth-decisions",
        "title": "From Marketing Discovery to Informed Growth Decisions",
        "intro": [],
        "cards": [],
        "steps": [
          {
            "duration": "Step 01",
            "title": "Audit and understand",
            "body": "Review your market, audience, current campaigns, website and available performance data. Identify gaps and agree what success should mean for your business."
          },
          {
            "duration": "Step 02",
            "title": "Strategy and build",
            "body": "Choose relevant channels, define budgets, messages, content and tracking requirements. Agree deliverables and prepare campaigns for launch."
          },
          {
            "duration": "Step 03",
            "title": "Launch and optimise",
            "body": "Monitor agreed metrics, investigate performance and test relevant changes. Assess the journey from campaign to landing page and conversion, rather than treating each step separately."
          },
          {
            "duration": "Step 04",
            "title": "Review and grow",
            "body": "Identify what is working and what needs refinement. Discuss the next budget, campaign or conversion priorities based on results and business capacity."
          }
        ],
        "after": [],
        "buttons": []
      },
      {
        "id": "marketing-experience-in-practice",
        "title": "Marketing Experience in Practice",
        "intro": [],
        "cards": [
          {
            "title": "IoT Hardware Social Growth — Reaching a Specialist Audience",
            "body": "An electronics, mechatronics and IoT hardware brand needed relevant visibility with an engineering audience. The engagement combined social strategy, technical content production and account management, showing the importance of content that fits the audience rather than generic promotional messaging.",
            "href": "/our-portfolio/iot-hardware-social-growth"
          },
          {
            "title": "Ecommerce Product Discovery — Supporting the Shopping Journey",
            "body": "A contextual product recommendation engine was integrated into an online store to support product discovery. This project illustrates how customer experience and technology can complement digital growth efforts beyond advertising alone.",
            "href": "/our-portfolio/ecommerce-product-discovery"
          }
        ],
        "steps": [],
        "after": [],
        "buttons": [
          {
            "label": "Explore Our Portfolio",
            "href": "/our-portfolio"
          }
        ]
      },
      {
        "id": "marketing-that-works-with-the-rest-of-your-business",
        "title": "Marketing That Works With the Rest of Your Business",
        "intro": [
          "Our marketing work connects campaigns with the website, search strategy, customer management and reporting requirements. We aim to make the purpose of each channel and the measurement approach understandable, so your team can make informed decisions about priorities and investment. We do not promise a specific return or lead volume without the evidence to support it.",
          "Learn more [about Onyxera Tech](/about) and the business-first philosophy behind our work."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "connect-your-marketing-with-development-search-and-business-systems",
        "title": "Connect Your Marketing With Development, Search and Business Systems",
        "intro": [
          "A campaign can reveal website usability issues, tracking gaps or slow customer follow-up. Our wider digital capabilities help address these dependencies as part of an agreed growth plan.",
          "Explore [all services](/services) or visit the [Onyxera Tech homepage](/) to discover how our digital capabilities work together."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": [
          {
            "label": "Software & Application Development",
            "href": "/services/software-application-development"
          },
          {
            "label": "SEO & Search Visibility",
            "href": "/services/seo-search-visibility"
          },
          {
            "label": "ERP, CRM & Business Systems",
            "href": "/services/erp-crm-business-systems"
          },
          {
            "label": "AI, Automation & Integration",
            "href": "/services/ai-automation-integration"
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "How much should we spend on digital marketing?",
        "a": "The appropriate budget depends on your market, offer, competition, objectives and existing performance. We review these factors before recommending a plan, separating media spend from service costs and clarifying what the budget is intended to achieve."
      },
      {
        "q": "How will we know if marketing is working?",
        "a": "We agree relevant indicators such as qualified enquiries, conversions, cost per acquisition or revenue where data is available. Reporting should explain the results and limitations, not just present impressions and clicks."
      },
      {
        "q": "Can you work alongside our existing marketing team?",
        "a": "Yes. We can discuss a specific channel, campaign, content requirement or wider strategy. Responsibilities, access and reporting arrangements are agreed so the work complements the existing team."
      },
      {
        "q": "Do we need to spend more to get better results?",
        "a": "Not necessarily. Better targeting, clearer messaging, stronger landing pages or improved tracking may address an existing problem before more spend is justified. We review the evidence before recommending a change in budget."
      },
      {
        "q": "Can you manage both Google and Meta advertising?",
        "a": "Yes. We can plan and manage agreed campaigns across Google and Meta, selecting formats and targeting based on objectives, audience and budget. Tracking and landing page requirements are considered as part of the plan."
      },
      {
        "q": "What happens if campaigns are not generating enquiries?",
        "a": "We investigate the audience, offer, creative, landing page, tracking and conversion journey. We then prioritise practical changes and review whether they improve performance rather than guaranteeing an immediate result."
      }
    ],
    "cta": {
      "title": "Make Your Next Marketing Decision With a Clearer Strategy",
      "text": "Tell us about your audience, current marketing activity and growth goals. We can help identify the gaps and discuss the digital marketing services that fit your business.",
      "buttons": [
        {
          "label": "Discuss Your Marketing Strategy",
          "href": "/contact"
        },
        {
          "label": "View Our Portfolio",
          "href": "/our-portfolio"
        }
      ]
    }
  },
  {
    "key": "paid-advertising",
    "path": "/services/digital-marketing-growth/paid-advertising",
    "crumbs": [
      {
        "label": "Services",
        "path": "/services"
      },
      {
        "label": "Digital Marketing & Growth",
        "path": "/services/digital-marketing-growth"
      },
      {
        "label": "Paid Advertising",
        "path": "/services/digital-marketing-growth/paid-advertising"
      }
    ],
    "metaTitle": "Google Ads Agency Australia | PPC Management | Onyxera Tech",
    "metaDescription": "Reach customers searching for your services. Onyxera Tech manages Google Ads, paid social and conversion tracking with a focus on qualified enquiries.",
    "eyebrow": "PAID ADVERTISING",
    "h1": "A Google Ads Agency Focused on Qualified Enquiries",
    "intro": [
      "An air conditioning installer wants more installation jobs. Its busiest campaign brings in calls for spare parts and repair manuals. The ads are getting clicks and the phone is ringing, but the installation calendar still has gaps.",
      "Onyxera Tech provides Google Ads management for Australian businesses that want to know which searches lead to quotes, bookings and sales. We combine campaign management, landing pages and sales feedback so your budget follows the work you want to win."
    ],
    "buttons": [
      {
        "label": "Discuss Your Google Ads Account",
        "href": "/contact"
      },
      {
        "label": "Explore Our Digital Marketing Services",
        "href": "/services/digital-marketing-growth"
      }
    ],
    "shortcuts": [],
    "sections": [
      {
        "id": "what-are-you-paying-to-show-up-for",
        "title": "What Are You Paying to Show Up For?",
        "intro": [
          "We start with the searches that brought people to your website. The [Google Ads search terms report](https://support.google.com/google-ads/answer/2472708) helps identify what people searched for when your ads appeared. We compare available terms with the services you sell and the enquiries your team actually received.",
          "For the installer, a search for a new ducted system deserves a different ad and page from a request for maintenance. Separating those needs makes it easier to change the budget when installation capacity opens up."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "our-paid-advertising-services",
        "title": "Our Paid Advertising Services",
        "intro": [],
        "cards": [
          {
            "title": "Google Search campaigns",
            "body": "We group searches by customer intent, define the areas you serve and write ads that explain the offer. We review negative keywords to reduce irrelevant traffic while checking that useful variations remain eligible."
          },
          {
            "title": "Shopping and ecommerce campaigns",
            "body": "For online retailers, we examine product information, availability, pricing and margin. Our [Shopify team](/platforms/shopify-development-services) can help resolve differences between an advertised item and the product page a shopper reaches."
          },
          {
            "title": "Facebook and Instagram advertising",
            "body": "A visual demonstration may introduce an offer before someone searches for it. We test audiences, creative and calls to action against the same business outcome used for search, while recognising that customers may take different routes to purchase."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "what-happens-after-the-click",
        "title": "What Happens After the Click?",
        "intro": [
          "The landing page should deliver the offer described in the ad. A customer searching for an installation quote needs to see service coverage, what the estimate includes and how to request a visit. Sending that person to a general homepage adds work.",
          "We check forms and phone enquiries on mobile, confirm what counts as a conversion and follow a test lead into the sales process. A page view, a click on a phone number and a confirmed job represent different levels of intent."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "setting-a-budget-around-the-value-of-a-lead",
        "title": "Setting a Budget Around the Value of a Lead",
        "intro": [
          "Suppose you can spend A$300 to acquire a customer and one in five qualified leads becomes a customer. That gives you an illustrative ceiling of A$60 in acquisition spend per qualified lead. If only half of form submissions qualify, the corresponding amount is A$30 per submission.",
          "Those figures change with close rates, margins and the costs included. We use your numbers to set an initial test budget and agree when there is enough evidence to expand or pause a campaign."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "how-we-manage-your-account",
        "title": "How We Manage Your Account",
        "intro": [],
        "cards": [
          {
            "title": "Establish a baseline",
            "body": "We review conversion actions, geographic targeting, spend, campaign history and lead quality. You receive a prioritised list of changes and a record of what we intend to measure."
          },
          {
            "title": "Test an identifiable change",
            "body": "We might test a more specific ad against the current offer or direct a group of searches to a dedicated page. We record the change and allow for the time it takes your sales team to qualify enquiries."
          },
          {
            "title": "Connect advertising to sales",
            "body": "Where supported and appropriate, [offline conversion measurement](https://support.google.com/google-ads/answer/2998031) can connect later outcomes with advertising activity. A CRM such as [GoHighLevel](/platforms/gohighlevel) can help staff record which leads reached a quote or sale."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      }
    ],
    "faqs": [
      {
        "q": "How should I choose a PPC agency?",
        "a": "Ask how it defines a qualified lead, how it checks tracking and who controls the account. A proposal should explain the management fee, media budget and any creative or landing page work separately."
      },
      {
        "q": "Can you take over an existing Google Ads account?",
        "a": "Yes. We review the account history before changing campaigns. Where existing settings are producing valuable leads, we preserve that evidence and prioritise the areas with clear problems."
      },
      {
        "q": "How much should we spend on Google Ads in Australia?",
        "a": "Search demand, competition, location and customer value all affect the answer. We use the cost your business can sustain and expected lead volume to suggest a test range."
      },
      {
        "q": "Can you run paid social alongside Google Ads?",
        "a": "Yes. Our paid media work can cover Meta and Google. We agree how to count a customer who engages with both so the same sale is not counted twice in management reports."
      },
      {
        "q": "How quickly can we judge results?",
        "a": "Early search terms can reveal irrelevant traffic quickly. A fair cost per acquired customer usually takes longer, especially when quotes remain open for several weeks."
      }
    ],
    "cta": {
      "title": "Tell Us Which Enquiries You Want More Of",
      "text": "Share your priority service, coverage area and what makes an enquiry worth following up. We’ll show you where to start reviewing your spend.",
      "buttons": [
        {
          "label": "Request a Google Ads Review",
          "href": "/contact"
        },
        {
          "label": "Meet Onyxera Tech",
          "href": "/about"
        }
      ]
    }
  },
  {
    "key": "social-media-marketing",
    "path": "/services/digital-marketing-growth/social-media-marketing",
    "crumbs": [
      {
        "label": "Services",
        "path": "/services"
      },
      {
        "label": "Digital Marketing & Growth",
        "path": "/services/digital-marketing-growth"
      },
      {
        "label": "Social Media Marketing",
        "path": "/services/digital-marketing-growth/social-media-marketing"
      }
    ],
    "metaTitle": "Social Media Marketing Services Australia | Onyxera Tech",
    "metaDescription": "Plan, produce and manage social content built around your buyers. Onyxera Tech connects creative, community management and reporting for Australian brands.",
    "eyebrow": "SOCIAL MEDIA MARKETING",
    "h1": "Social Media Marketing Services for Brands With Something to Show",
    "intro": [
      "Your most useful social post might already exist in a conversation. A customer asks which product suits a small workshop. A technician puts two models side by side and explains the difference in thirty seconds.",
      "Onyxera Tech turns that kind of expertise into social media content. We plan the topics, produce posts and short videos, manage the agreed channels and report on the actions that matter to your business."
    ],
    "buttons": [
      {
        "label": "Discuss Your Social Channels",
        "href": "/contact"
      },
      {
        "label": "See Our Hardware Brand Case Study",
        "href": "/our-portfolio/iot-hardware-social-growth"
      }
    ],
    "shortcuts": [],
    "sections": [
      {
        "id": "which-channels-deserve-your-time",
        "title": "Which Channels Deserve Your Time?",
        "intro": [],
        "cards": [
          {
            "title": "Instagram for showing a product in use",
            "body": "A demonstration, comparison or before-and-after sequence can answer a question that is difficult to explain in a caption. We plan the opening shot, main takeaway and next step before filming or editing."
          },
          {
            "title": "LinkedIn for complex buying decisions",
            "body": "For a professional service, a short account of a project decision can be more useful than a polished announcement. We work with your specialists to explain the problem, the options considered and what the buyer should ask next."
          },
          {
            "title": "Facebook for customer conversations",
            "body": "Service businesses often receive practical questions about availability, locations and bookings. We organise posts around those needs and agree which enquiries should move into a private conversation with staff."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "what-our-social-media-management-services-include",
        "title": "What Our Social Media Management Services Include",
        "intro": [
          "We review past posts, audience questions and the offers you want to support. The result is a content calendar with a purpose for each post, an owner for any source materials and a clear approval date."
        ],
        "cards": [
          {
            "title": "Creative production",
            "body": "Depending on scope, we develop captions, carousels, short videos and stories. We adapt each idea to the platform and check that an audience watching without sound can follow the main point."
          },
          {
            "title": "Publishing and community management",
            "body": "We agree on the publishing schedule, response hours and questions the team can answer directly. Pricing exceptions, complaints and customer-specific concerns go to the person authorised to resolve them."
          },
          {
            "title": "Paid distribution",
            "body": "When a post attracts the right audience, our [paid media team](/services/digital-marketing-growth) can assess whether it deserves a separate advertising test. We report paid and organic activity separately so you can see what each contributed."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "how-one-customer-question-becomes-a-week-of-content",
        "title": "How One Customer Question Becomes a Week of Content",
        "intro": [
          "Imagine a retailer selling workshop equipment. Customers often ask whether the compact version can handle a full day’s work.",
          "A short video shows the compact model completing a familiar task. A carousel compares the two models against actual working conditions. A follow-up story invites viewers to describe their own setup. The website guide holds the detailed specifications and a clear route to request advice.",
          "Each format answers a different part of the buying question. Replies then give the team material for the next round of posts."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "a-technical-audience-that-responded-to-demonstrations",
        "title": "A Technical Audience That Responded to Demonstrations",
        "intro": [
          "An electronics and IoT hardware client needed content that engineers and makers would find useful. Onyxera Tech developed comparisons, technical explainers and short videos about components and design decisions.",
          "The [published social growth case study](/our-portfolio/iot-hardware-social-growth) records 572,700 views on the strongest post and more than 400,000 on two others. Those figures describe reach on that account. For a sales campaign, we would also track product visits and qualified enquiries before judging commercial value."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "how-we-decide-what-to-publish-next",
        "title": "How We Decide What to Publish Next",
        "intro": [
          "We compare posts with a similar purpose. Saves and relevant questions can indicate whether an explainer was useful. For a demonstration, we examine where viewers leave. [YouTube’s audience retention guidance](https://support.google.com/youtube/answer/9314415) illustrates how specific moments can be evaluated in video reporting.",
          "For campaign links, we use [consistent tracking parameters](https://support.google.com/analytics/answer/10917952) so the website can distinguish traffic from one post or channel from another. We review the enquiries with your team and adjust the calendar accordingly."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      }
    ],
    "faqs": [
      {
        "q": "What should a social media marketing company need from us?",
        "a": "Access to approved brand assets, product information and someone who can confirm technical details. We can organise interviews or a capture list if your team has limited time."
      },
      {
        "q": "How often should we post?",
        "a": "Start with a schedule you can sustain while maintaining quality and answering replies. We adjust frequency using engagement, production capacity and business priorities."
      },
      {
        "q": "Do you manage every platform?",
        "a": "We agree the platforms and responsibilities in advance. A focused programme on one or two channels may serve a specialist audience better than a lightly maintained presence everywhere."
      },
      {
        "q": "Can you work with our existing designer or videographer?",
        "a": "Yes. We can supply content briefs, shot lists and channel requirements, then coordinate approval and publication with your existing team."
      },
      {
        "q": "How do you price social media management?",
        "a": "Pricing reflects the platforms, production workload, approval process, community coverage and reporting. Advertising spend and additional production days are scoped separately."
      }
    ],
    "cta": {
      "title": "Turn a Customer Question Into Your Next Post",
      "text": "Tell us what buyers ask before choosing your product or service. We’ll help you decide what to demonstrate and where to publish it.",
      "buttons": [
        {
          "label": "Plan Your Social Content",
          "href": "/contact"
        },
        {
          "label": "Explore Our Portfolio",
          "href": "/our-portfolio"
        }
      ]
    }
  },
  {
    "key": "content-marketing",
    "path": "/services/digital-marketing-growth/content-marketing",
    "crumbs": [
      {
        "label": "Services",
        "path": "/services"
      },
      {
        "label": "Digital Marketing & Growth",
        "path": "/services/digital-marketing-growth"
      },
      {
        "label": "Content Marketing",
        "path": "/services/digital-marketing-growth/content-marketing"
      }
    ],
    "metaTitle": "Content Marketing Agency Australia | Onyxera Tech",
    "metaDescription": "Turn customer questions into useful articles, guides and case studies. Onyxera Tech plans, writes and distributes content that supports search and sales.",
    "eyebrow": "CONTENT MARKETING",
    "h1": "A Content Marketing Agency That Starts With Customer Questions",
    "intro": [
      "When a buyer asks whether to replace their software or connect it to the tools they already have, a list of features won’t settle the decision. They need to understand costs, disruption and what happens to their records.",
      "Onyxera Tech helps Australian businesses publish content that answers questions like these. We bring your team’s experience into articles, comparisons and case studies that people can use while deciding whether to enquire."
    ],
    "buttons": [
      {
        "label": "Discuss Your Content Strategy",
        "href": "/contact"
      },
      {
        "label": "See Our Published Projects",
        "href": "/our-portfolio"
      }
    ],
    "shortcuts": [],
    "sections": [
      {
        "id": "what-does-your-audience-need-before-they-buy",
        "title": "What Does Your Audience Need Before They Buy?",
        "intro": [
          "A search report tells you how people phrase a question. A salesperson can tell you why the answer matters. We use both to identify gaps between what buyers need and what your website currently explains."
        ],
        "cards": [
          {
            "title": "Questions that bring buyers to your website",
            "body": "These might concern an unfamiliar problem, a new requirement or the cost of doing nothing. We check search intent before choosing between a guide, an existing service page and a short answer within a related article."
          },
          {
            "title": "Questions that delay a purchase",
            "body": "Ask the sales team which document they send after a first meeting. A comparison, migration checklist or project example can help a buyer explain the decision to a colleague who missed the call."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "our-content-marketing-services",
        "title": "Our Content Marketing Services",
        "intro": [],
        "cards": [
          {
            "title": "Research and editorial strategy",
            "body": "We review existing pages, relevant search queries and common objections. Each proposed piece has an intended reader, a decision to support and a next step. We identify material worth refreshing before commissioning another article."
          },
          {
            "title": "Interviews and content writing services",
            "body": "We speak with the people responsible for the service and ask for specific examples, limitations and supporting evidence. Drafts go to the appropriate reviewer for factual checks. Sensitive client details stay out of public copy unless their use is approved."
          },
          {
            "title": "Case studies and sales materials",
            "body": "We document the starting problem, the alternatives considered, the work completed and the outcome the client can substantiate. We identify what was measured and avoid attributing a wider commercial result to a single change without evidence."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "how-one-project-can-support-several-buying-decisions",
        "title": "How One Project Can Support Several Buying Decisions",
        "intro": [
          "Consider our [ERP integration project](/our-portfolio/erp-integration-automation). A business kept its existing ERP while connecting shipping, email and document processing. That experience can answer several different questions.",
          "A guide can help an operations manager decide when to extend an older system. A comparison can show the factors that affect integration costs. The case study shows what a real implementation involved. Each piece should help the reader reach a different decision.",
          "As a B2B content marketing agency, we also consider who signs off a project. A technical lead might want compatibility details while a director needs to understand disruption and ownership."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "how-we-distribute-content",
        "title": "How We Distribute Content",
        "intro": [
          "We connect guides to relevant [service and search pages](/services/seo-search-visibility), prepare excerpts for social channels and give your sales team a short explanation of when each resource is useful. A permission-based email can bring an updated guide back to an interested audience.",
          "We use [campaign tracking parameters](https://support.google.com/analytics/answer/10917952) where appropriate to compare distribution channels. Someone finding a guide through a newsletter should be distinguishable from a reader arriving through a partner referral."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "keeping-published-advice-useful",
        "title": "Keeping Published Advice Useful",
        "intro": [
          "Product changes, new prices and outdated screenshots can turn a helpful resource into a source of confusion. We record the evidence behind important claims, the reviewer and what should prompt an update.",
          "Our approach reflects [Google’s guidance on helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content). A practical editorial check is whether readers can make a better decision after reading the page. If a paragraph could appear unchanged on any competitor’s site, we look for a specific detail only your team can provide."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      }
    ],
    "faqs": [
      {
        "q": "What will we receive in a content plan?",
        "a": "A prioritised calendar can include audience, topic, keyword focus, format, internal links, distribution channels and review responsibility. We agree on the publishing workload your team can support."
      },
      {
        "q": "Can you write for a technical audience?",
        "a": "Yes, with access to suitable specialists and source material. Our [IoT hardware work](/our-portfolio/iot-hardware-social-growth) shows how technical comparisons and demonstrations can be adapted for an audience familiar with the product."
      },
      {
        "q": "Do we need a new blog for every keyword?",
        "a": "No. Closely related searches often belong on one page. We separate topics when the reader needs a different type of answer or a distinct action."
      },
      {
        "q": "How do you measure content marketing?",
        "a": "We track relevant search visits, engagement with the next page, enquiries and use by the sales team. Where reliable data exists, we also review which resources appeared in journeys that led to qualified opportunities."
      },
      {
        "q": "What affects the cost?",
        "a": "Research depth, interviews, specialist review, original visuals and distribution all affect scope. We can separate a strategy engagement from ongoing production."
      }
    ],
    "cta": {
      "title": "Start With the Question Your Sales Team Answers Every Week",
      "text": "Tell us what buyers keep asking and where the current explanation falls short. We’ll help turn the answer into a resource your team can share.",
      "buttons": [
        {
          "label": "Plan Your Next Content Project",
          "href": "/contact"
        },
        {
          "label": "Explore Digital Marketing",
          "href": "/services/digital-marketing-growth"
        }
      ]
    }
  },
  {
    "key": "email-sms-marketing",
    "path": "/services/digital-marketing-growth/email-sms-marketing",
    "crumbs": [
      {
        "label": "Services",
        "path": "/services"
      },
      {
        "label": "Digital Marketing & Growth",
        "path": "/services/digital-marketing-growth"
      },
      {
        "label": "Email & SMS Marketing",
        "path": "/services/digital-marketing-growth/email-sms-marketing"
      }
    ],
    "metaTitle": "Email Marketing Agency & SMS Services | Onyxera Tech",
    "metaDescription": "Plan email and SMS campaigns around purchase history and customer preferences. Onyxera Tech helps Australian brands measure orders and repeat sales.",
    "eyebrow": "EMAIL & SMS MARKETING",
    "h1": "An Email Marketing Agency for Australian Brands",
    "intro": [
      "A customer purchased a full-size product yesterday. Today’s newsletter offers a first-order discount on the same item. The campaign went out on schedule, but the audience list was already out of date.",
      "Onyxera Tech plans email and SMS marketing around the customer’s most recent action. We define who should receive each offer, who should be left out and how to tell whether the campaign brought customers back."
    ],
    "buttons": [
      {
        "label": "Review Your Email and SMS Programme",
        "href": "/contact"
      },
      {
        "label": "Explore Customer Automation",
        "href": "/services/ai-automation-integration"
      }
    ],
    "shortcuts": [],
    "sections": [
      {
        "id": "how-do-you-create-an-email-marketing-strategy",
        "title": "How Do You Create an Email Marketing Strategy?",
        "intro": [
          "Start with one audience and a reason to contact them. A new subscriber may need help choosing a product. A returning customer may need a reminder about a service interval. A previous buyer may want to know when a matching accessory becomes available.",
          "We review where subscribers came from, which preferences you recorded and what previous sends achieved. We then plan the offer, timing, audience exclusions and follow-up for each campaign."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "email-marketing-services-from-brief-to-send",
        "title": "Email Marketing Services From Brief to Send",
        "intro": [],
        "cards": [
          {
            "title": "Audience selection",
            "body": "We organise eligible contacts using relevant information such as purchase history, service interest and recent activity. We check unsubscribes, duplicate profiles and existing customers who should be excluded from a particular offer."
          },
          {
            "title": "Copy and design",
            "body": "We write the subject line, preview text, body and call to action around one clear decision. The design needs to work on a small screen, with important information available even when images fail to load."
          },
          {
            "title": "Testing and scheduling",
            "body": "We check links, offer dates, personalisation, fallback text and the destination page. A test order can reveal whether a discount applies to the intended products before a customer has to ask."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "when-is-sms-worth-adding",
        "title": "When Is SMS Worth Adding?",
        "intro": [
          "An email can carry a buying guide, product comparison or detailed announcement. SMS marketing services are most useful when the message is brief, timely and expected by the recipient.",
          "Imagine a workshop has three places left for Saturday. Eligible subscribers who requested availability updates might value a short message with the date, location and booking link. Someone who already booked should be excluded. We check the final audience close to send time."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "a-repeat-purchase-campaign-for-an-online-store",
        "title": "A Repeat Purchase Campaign for an Online Store",
        "intro": [],
        "cards": [
          {
            "title": "Choose a realistic interval",
            "body": "We examine when customers typically reorder a product. A large pack may last longer than a small one. A fixed reminder for both groups could arrive weeks too early for one of them."
          },
          {
            "title": "Give the customer a useful reason to return",
            "body": "An email can show how to identify the right replacement, link to a compatible product and make it easy to reorder. Our [Shopify services](/platforms/shopify-development-services) can help align product links and availability with the campaign."
          },
          {
            "title": "Stop when the customer acts",
            "body": "A completed order should remove the customer from the current reminder. We review the connection between the store, email platform and CRM, including what happens when someone buys through another channel."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "permission-deliverability-and-reporting",
        "title": "Permission, Deliverability and Reporting",
        "intro": [
          "For commercial email and SMS in Australia, [ACMA’s guidance](https://www.acma.gov.au/avoid-sending-spam) covers consent, sender identification and easy unsubscribe options. We review how permission is recorded and how a change reaches each connected list. An email subscription alone is not a reason to assume the customer wants promotional texts.",
          "We also review relevant [Gmail sender requirements](https://support.google.com/mail/answer/81126), list quality, bounced messages and complaints. Deliverability depends on several factors, so we avoid promising inbox placement.",
          "Your report can compare delivered messages, unique clicks, completed purchases, unsubscribe rates and revenue after discounts. Where volume allows, a small comparison group helps estimate how many customers would have returned anyway."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      }
    ],
    "faqs": [
      {
        "q": "Can you work with our current email platform?",
        "a": "Yes, where it supports the required segments, preferences and integrations. We can also assess CRM-based campaigns in [GoHighLevel](/platforms/gohighlevel) and identify any information missing from the customer record."
      },
      {
        "q": "Do you send newsletters as well as automated emails?",
        "a": "Yes. A newsletter follows an editorial schedule. Automated messages follow a defined customer action or date. We coordinate both to avoid competing offers."
      },
      {
        "q": "How often should we send promotional emails?",
        "a": "Start with what subscribers were told to expect. Compare results by frequency and watch for changes in complaints, opt-outs and sales per recipient."
      },
      {
        "q": "What should I ask an SMS marketing agency?",
        "a": "Ask how the audience is selected, how permissions are recorded, what happens when someone opts out and how message charges are calculated."
      },
      {
        "q": "How much does email marketing cost?",
        "a": "The budget depends on list size, send frequency, creative work, integrations and platform fees. We separate ongoing campaign management from initial setup and SMS usage."
      }
    ],
    "cta": {
      "title": "Give Your Next Campaign a Clear Audience",
      "text": "Tell us what you’re promoting, which customers it suits and who should be excluded. We’ll help turn that brief into a campaign and measurement plan.",
      "buttons": [
        {
          "label": "Discuss Email and SMS Marketing",
          "href": "/contact"
        },
        {
          "label": "See Our Marketing Services",
          "href": "/services/digital-marketing-growth"
        }
      ]
    }
  },
  {
    "key": "conversion-rate-optimization",
    "path": "/services/digital-marketing-growth/conversion-rate-optimization",
    "crumbs": [
      {
        "label": "Services",
        "path": "/services"
      },
      {
        "label": "Digital Marketing & Growth",
        "path": "/services/digital-marketing-growth"
      },
      {
        "label": "Conversion Rate Optimization",
        "path": "/services/digital-marketing-growth/conversion-rate-optimization"
      }
    ],
    "metaTitle": "CRO Agency for Australian Businesses | Onyxera Tech",
    "metaDescription": "Find out where website visitors drop out. Onyxera Tech reviews landing pages, forms and checkout, then tests changes against enquiries and completed orders.",
    "eyebrow": "CONVERSION RATE OPTIMIZATION",
    "h1": "A CRO Agency for Websites That Need More Than Traffic",
    "intro": [
      "Your booking page asks people to select a date before they can see whether you serve their postcode. Visitors open the calendar, move back to the previous page and leave. The report says bookings are down. It can’t tell you which question went unanswered.",
      "Onyxera Tech helps Australian businesses identify where customers get stuck and test ways to make the next step clearer. Our conversion rate optimisation work follows the customer from the first landing page to a confirmed enquiry, booking or purchase."
    ],
    "buttons": [
      {
        "label": "Request a Conversion Review",
        "href": "/contact"
      },
      {
        "label": "See Our Ecommerce Work",
        "href": "/our-portfolio/ecommerce-product-discovery"
      }
    ],
    "shortcuts": [],
    "sections": [
      {
        "id": "what-counts-as-a-conversion",
        "title": "What Counts as a Conversion?",
        "intro": [
          "We agree on the action, the audience and how the result will be counted. For an online store, the main measure could be completed orders per eligible session. For a service business, it might be qualified enquiries per visitor to a quote page.",
          "A form start helps explain behaviour. It should stay separate from a successful submission. We check what analytics records against actual enquiries or orders before drawing conclusions about a page."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "where-our-cro-services-focus",
        "title": "Where Our CRO Services Focus",
        "intro": [],
        "cards": [
          {
            "title": "Landing page clarity",
            "body": "We compare the promise in the ad or search result with the opening content. A customer expecting a quote should be able to see what is included, who the service suits and what happens after they submit their details."
          },
          {
            "title": "Forms and booking flows",
            "body": "We test field labels, validation, error recovery and confirmation on common devices. The [W3C forms guidance](https://www.w3.org/WAI/tutorials/forms) provides useful principles for giving people clear instructions and feedback. We pay particular attention to errors that force someone to re-enter information."
          },
          {
            "title": "Ecommerce conversion rate optimisation",
            "body": "We review product selection, variant availability, delivery information and checkout. If a shopper first learns about a delivery restriction after entering payment details, an earlier eligibility check may be worth testing. Our [Shopify team](/platforms/shopify-development-services) can assess what the platform allows."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "how-we-prioritise-a-test",
        "title": "How We Prioritise a Test",
        "intro": [
          "A proposed change needs a reason. Suppose mobile visitors frequently leave a quote form at an optional document upload. Sales staff tell us customers often request a quote before they have the document.",
          "A useful test might move the upload to the confirmation step and explain how to send the file later. The main measure would be completed quote requests. We would also check whether sales staff spend more time chasing missing information or receive fewer usable enquiries."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "what-a-conversion-rate-change-really-means",
        "title": "What a Conversion Rate Change Really Means",
        "intro": [
          "If 40 of 2,000 eligible visits produce enquiries, the rate is 2%. If 50 of the next 2,000 convert, the rate is 2.5%. The difference is 0.5 percentage points, or a 25% relative increase.",
          "Those numbers alone cannot show that a design change caused the difference. Traffic mix, seasonality and ordinary variation can affect results. Where traffic permits, we plan a controlled comparison, agree the decision criteria in advance and check lead quality before recommending a rollout."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "from-diagnosis-to-a-working-change",
        "title": "From Diagnosis to a Working Change",
        "intro": [
          "We provide a prioritised record of the problem, evidence, proposed change and expected outcome. Your developers can implement the work, or our [development team](/services/software-application-development) can scope it with you. We check the live experience and tracking after release.",
          "In our [ecommerce product discovery project](/our-portfolio/ecommerce-product-discovery), contextual suggestions helped shoppers explore relevant items. The published result concerns product engagement. A conversion review would follow the journey further to see whether those interactions also led to completed purchases."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      }
    ],
    "faqs": [
      {
        "q": "Can you help a website with low traffic?",
        "a": "Yes. We can review task completion, observe usability problems and fix confirmed defects. We explain where the available sample is too small for a reliable split-test conclusion."
      },
      {
        "q": "Do we need a full redesign?",
        "a": "Often the issue is specific to one step. We would investigate a broken date picker, unclear offer or missing delivery information before recommending a wider redesign."
      },
      {
        "q": "What makes a good conversion rate?",
        "a": "Start with your own baseline by traffic source, device and customer intent. A product reorder and an enquiry for a major construction project have very different buying cycles."
      },
      {
        "q": "Can you work alongside our advertising agency?",
        "a": "Yes. We agree on campaign landing pages and conversion definitions together. A change in targeting during an experiment should be recorded so the result can be interpreted fairly."
      },
      {
        "q": "How do you charge for conversion rate optimisation services?",
        "a": "A focused audit can be scoped around a single journey. Ongoing work depends on research, design, development and the number of tests the available traffic can support."
      }
    ],
    "cta": {
      "title": "Choose One Journey to Improve",
      "text": "Share the page customers arrive on, the action you want them to complete and where you think they hesitate. We’ll help identify what to measure first.",
      "buttons": [
        {
          "label": "Discuss Your Conversion Goals",
          "href": "/contact"
        },
        {
          "label": "Explore Digital Marketing",
          "href": "/services/digital-marketing-growth"
        }
      ]
    }
  },
  {
    "key": "performance-marketing",
    "path": "/services/digital-marketing-growth/performance-marketing",
    "crumbs": [
      {
        "label": "Services",
        "path": "/services"
      },
      {
        "label": "Digital Marketing & Growth",
        "path": "/services/digital-marketing-growth"
      },
      {
        "label": "Performance Marketing",
        "path": "/services/digital-marketing-growth/performance-marketing"
      }
    ],
    "metaTitle": "Performance Marketing Agency Australia | Onyxera Tech",
    "metaDescription": "Connect ad spend to qualified leads, customer acquisition costs and revenue. Onyxera Tech helps Australian teams decide which campaigns deserve more budget.",
    "eyebrow": "PERFORMANCE MARKETING",
    "h1": "A Performance Marketing Agency That Follows the Sale",
    "intro": [
      "Two campaigns each spend A$2,000. One brings in 100 enquiries. The other brings in 40. The first looks like the clear winner until your sales team tells you it won four customers from the first campaign and eight from the second.",
      "Onyxera Tech connects advertising, analytics and sales records to help you decide where to invest next. Our performance marketing services focus on the cost and value of acquiring customers across the channels you use."
    ],
    "buttons": [
      {
        "label": "Review Your Marketing Performance",
        "href": "/contact"
      },
      {
        "label": "Explore Our Marketing Services",
        "href": "/services/digital-marketing-growth"
      }
    ],
    "shortcuts": [],
    "sections": [
      {
        "id": "what-is-performance-marketing",
        "title": "What Is Performance Marketing?",
        "intro": [
          "Performance marketing uses measurable outcomes to guide campaign spending. Depending on the business, the result might be a completed purchase, a qualified appointment or a signed project. The important part is agreeing which outcome can justify the cost of winning it.",
          "In the example above, the first campaign costs A$20 per enquiry and A$500 per customer. The second costs A$50 per enquiry and A$250 per customer. Before moving budget, we’d compare order values, margins and the time each group of leads has had to convert."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "which-numbers-belong-in-your-report",
        "title": "Which Numbers Belong in Your Report?",
        "intro": [],
        "cards": [
          {
            "title": "Customer acquisition cost",
            "body": "We separate advertising spend per new customer from a fuller acquisition cost that includes agreed fees, creative and sales expenses. Mixing those definitions can make a channel appear cheaper than it is."
          },
          {
            "title": "Return on ad spend",
            "body": "A campaign generating A$12,000 in attributed sales from A$3,000 in ad spend has a return on ad spend of 4x. It still needs enough margin to cover fulfilment, returns, advertising and other costs. For retailers, we examine the products behind that figure."
          },
          {
            "title": "Lead quality and sales progress",
            "body": "A B2B performance marketing agency needs to account for longer sales cycles. We follow accepted opportunities, proposals and wins, and keep open opportunities separate from confirmed revenue."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "connecting-the-campaign-to-the-customer",
        "title": "Connecting the Campaign to the Customer",
        "intro": [
          "We check campaign names, tracking links, form submissions and CRM records. For a lead generation business, the key question is whether an enquiry can be followed from the campaign through a sales conversation to a recorded outcome.",
          "A CRM such as [GoHighLevel](/platforms/gohighlevel) can capture lead status and reasons for declining a quote. For online stores, we check orders and refunds against the advertising report. Where available, [Google Ads offline conversion measurement](https://support.google.com/google-ads/answer/2998031) can support reporting on later sales activity."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "how-we-handle-overlapping-channels",
        "title": "How We Handle Overlapping Channels",
        "intro": [
          "A buyer might discover your business on Instagram, return through a search ad and purchase after an email. Each platform can report a contribution. Your business still has one order.",
          "We compare platform reports with transaction or CRM records and document how channel credit is assigned. [Google Analytics’ attribution guidance](https://support.google.com/analytics/answer/10596866) explains how different models allocate credit. For larger decisions, we can assess whether a controlled comparison would help estimate how many additional sales a campaign generated."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "how-we-decide-where-to-spend-the-next-dollar",
        "title": "How We Decide Where to Spend the Next Dollar",
        "intro": [],
        "cards": [
          {
            "title": "Protect what is working",
            "body": "We identify campaigns producing customers at an acceptable cost. We check whether the team can handle more enquiries and whether stock or delivery capacity limits growth."
          },
          {
            "title": "Fix the biggest loss",
            "body": "If qualified prospects abandon a confusing booking page, increasing traffic may simply increase the number who leave. We can scope [landing page improvements](/services/software-application-development) or [automated follow-up](/services/ai-automation-integration) when the evidence points to those steps."
          },
          {
            "title": "Test the next opportunity",
            "body": "We agree on a budget, a target outcome and a review date. The report records what changed, how much the next group of customers cost and whether to expand, adjust or stop the test."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      }
    ],
    "faqs": [
      {
        "q": "How does this differ from paid advertising management?",
        "a": "Paid advertising management covers the day-to-day work inside campaigns. Performance marketing evaluates those campaigns alongside conversion, sales and customer value to guide investment across channels."
      },
      {
        "q": "Can you use our existing agency’s campaign data?",
        "a": "Yes, where the necessary reporting access is available. We agree who owns campaign changes and which system will provide the final sales figures."
      },
      {
        "q": "How do you report when sales take months?",
        "a": "We group leads by when they first enquired and compare groups after the same amount of time. We show early progress separately from completed sales."
      },
      {
        "q": "Can you support an ecommerce business?",
        "a": "Yes. An ecommerce performance marketing engagement can include new customer cost, repeat purchases, product margins and returns. Our [ecommerce work](/our-portfolio/ecommerce-product-discovery) also covers the on-site experience after a shopper arrives."
      },
      {
        "q": "Do you guarantee a particular return?",
        "a": "No. Demand, competition, pricing and close rates affect outcomes. We agree on the financial assumptions and the conditions for changing spend before the campaign starts."
      }
    ],
    "cta": {
      "title": "Bring Your Spend and Sales Figures Together",
      "text": "Tell us what you spent, what counted as a conversion and how many customers the business actually won. We’ll help identify the next decision those figures can support.",
      "buttons": [
        {
          "label": "Discuss Your Acquisition Costs",
          "href": "/contact"
        },
        {
          "label": "See Our Client Work",
          "href": "/our-portfolio"
        }
      ]
    }
  },
  {
    "key": "security",
    "path": "/services/cybersecurity-data-protection",
    "crumbs": [
      {
        "label": "Services",
        "path": "/services"
      },
      {
        "label": "Cybersecurity & Data Protection",
        "path": "/services/cybersecurity-data-protection"
      }
    ],
    "metaTitle": "Cyber Security Solutions & Data Protection | Onyxera Tech",
    "metaDescription": "Explore cyber security solutions from Onyxera Tech, including security assessments, penetration testing, cloud security, compliance and incident readiness.",
    "eyebrow": "CYBERSECURITY & DATA PROTECTION",
    "h1": "Cyber Security Solutions Built Around Your Business Risks",
    "intro": [
      "Your business depends on applications, cloud environments and information being available to the right people. Onyxera Tech delivers cyber security solutions that help organisations understand their exposure, identify vulnerabilities and prioritise practical improvements to protect critical systems and data.",
      "Our cybersecurity services cover security assessment, authorised testing, application and cloud security, identity and access management, governance and incident readiness. We begin with your environment and the risks that matter to your business, agree the scope of work and explain what findings mean for your operations."
    ],
    "buttons": [
      {
        "label": "Discuss Your Security Requirements",
        "href": "/contact"
      },
      {
        "label": "View Our Portfolio",
        "href": "/our-portfolio"
      }
    ],
    "shortcuts": [],
    "sections": [
      {
        "id": "understand-your-exposure-before-it-becomes-a-business-problem",
        "title": "Understand Your Exposure Before It Becomes a Business Problem",
        "intro": [
          "Security weaknesses are not always visible to the people using a system. A risk-based approach helps establish which assets, permissions and controls need attention and which improvements should be prioritised."
        ],
        "cards": [
          {
            "title": "Unclear access and permissions",
            "body": "Accounts can accumulate permissions as organisations grow or people change roles. Review which users and services need access, and identify unnecessary privileges."
          },
          {
            "title": "Vulnerable applications and integrations",
            "body": "Software changes, third-party dependencies and exposed interfaces can introduce weaknesses. Assess relevant applications and integrations against an agreed scope to identify practical remediation priorities."
          },
          {
            "title": "Growing cloud environments",
            "body": "As cloud services expand, inconsistent configurations and access policies can create additional exposure. Understand how resources are configured and which controls support the intended environment."
          },
          {
            "title": "Uncertainty about compliance or incident readiness",
            "body": "Client security questions, regulatory expectations and potential incidents can be difficult to address without clear responsibilities and documentation. Establish the applicable requirements and practical gaps before claiming compliance."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "cybersecurity-services-for-applications-infrastructure-and-business-data",
        "title": "Cybersecurity Services for Applications, Infrastructure and Business Data",
        "intro": [
          "We help assess and strengthen relevant areas of your digital environment. Each service is scoped around the systems, risks, requirements and authorisation appropriate to the engagement."
        ],
        "cards": [
          {
            "title": "Security Assessment",
            "body": "A security risk assessment helps identify relevant weaknesses in systems, configurations and controls. We review the agreed environment, consider business exposure and prioritise findings so your team can understand what requires attention and plan suitable improvements.",
            "href": "/services/cybersecurity-data-protection/security-assessment"
          },
          {
            "title": "Penetration Testing",
            "body": "Our penetration testing services assess authorised applications, networks or systems within clearly agreed boundaries. We document relevant findings, explain their business impact and identify remediation priorities. Retesting can be included where agreed to verify that identified issues have been addressed.",
            "href": "/services/cybersecurity-data-protection/penetration-testing"
          },
          {
            "title": "Application Security",
            "body": "Our application security services support secure development considerations, code review and appropriate application security testing. We assess relevant authentication, authorisation, data handling and software weaknesses to help teams prioritise fixes during development and operation.",
            "href": "/services/cybersecurity-data-protection/application-security"
          },
          {
            "title": "Cloud Security",
            "body": "Our cloud security services review relevant permissions, resource exposure and configuration practices in the agreed cloud environment. We identify unnecessary exposure and help establish appropriate protective controls, taking account of operational needs and the cloud service model.",
            "href": "/services/cybersecurity-data-protection/cloud-security"
          },
          {
            "title": "Identity & Access Management",
            "body": "Identity and access management helps ensure users and services have appropriate access to business information and applications. We assess authentication, roles, permission boundaries and access governance, with attention to least privilege, legitimate user needs and account lifecycle processes.",
            "href": "/services/cybersecurity-data-protection/identity-access-management"
          },
          {
            "title": "Governance & Compliance",
            "body": "Our IT compliance services help organisations assess policies, technical controls and readiness against applicable requirements. Work may support SOC 2 or ISO 27001 readiness, where appropriate, through gap assessment and evidence preparation. Formal certification or independent assurance is a separate process.",
            "href": "/services/cybersecurity-data-protection/governance-compliance"
          },
          {
            "title": "Monitoring & Incident Response",
            "body": "Our cybersecurity incident response services help define agreed monitoring requirements, incident readiness, triage and response responsibilities. We assess relevant signals, escalation paths and response plans so your organisation can make more informed decisions when a security event occurs.",
            "href": "/services/cybersecurity-data-protection/monitoring-incident-response"
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "what-you-can-expect-from-a-scoped-security-engagement",
        "title": "What You Can Expect From a Scoped Security Engagement",
        "intro": [
          "Effective security work needs clear authorisation, practical findings and priorities that the business can act on. The specific deliverables depend on the agreed service, systems and risk requirements."
        ],
        "cards": [
          {
            "title": "Agreed scope and rules of engagement",
            "body": "Define the assets, environments, timing, authorisation and boundaries of any assessment or testing. Discuss operational constraints and how important findings will be communicated."
          },
          {
            "title": "Technical findings and business risk summary",
            "body": "Document identified weaknesses, supporting evidence and the potential business impact within the agreed scope. Explain the limitations of the assessment and prioritise findings according to relevant risk."
          },
          {
            "title": "Practical remediation and validation",
            "body": "Provide actionable recommendations suited to the systems involved. Where remediation or retesting is included, agree the responsibilities and verify the relevant changes rather than treating a report as the end of the process."
          },
          {
            "title": "Readiness, documentation and ongoing improvement",
            "body": "Discuss appropriate security policies, access practices, monitoring, response arrangements and evidence requirements. No single assessment can guarantee security or compliance, so establish priorities for ongoing review."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "from-security-risk-to-practical-remediation",
        "title": "From Security Risk to Practical Remediation",
        "intro": [],
        "cards": [],
        "steps": [
          {
            "duration": "Step 01",
            "title": "Scope and authorise",
            "body": "Understand the environment, business requirements and objectives. Agree the systems, testing boundaries, timing and authorisation before beginning any intrusive work."
          },
          {
            "duration": "Step 02",
            "title": "Assess and test",
            "body": "Carry out the agreed assessment, review or authorised security testing. Consider the systems and controls relevant to the defined scope."
          },
          {
            "duration": "Step 03",
            "title": "Report and explain",
            "body": "Communicate findings, evidence, business impact and remediation priorities in a form relevant technical and business stakeholders can understand."
          },
          {
            "duration": "Step 04",
            "title": "Fix and verify",
            "body": "Where included, work with the responsible team on remediation and agreed retesting. Discuss remaining risks, limitations and next steps for security improvement."
          }
        ],
        "after": [],
        "buttons": []
      },
      {
        "id": "security-experience-in-practice",
        "title": "Security Experience in Practice",
        "intro": [],
        "cards": [
          {
            "title": "Customer Portal Security Assessment — Preparing for Growth",
            "body": "A professional services client needed to understand security exposure before expanding its customer portal. The assessment considered authentication, user permissions, exposed interfaces and sensitive information, helping establish clearer priorities for strengthening the application.",
            "href": "/our-portfolio/customer-portal-security-assessment"
          },
          {
            "title": "Cloud Security Assessment — Reviewing Infrastructure Exposure",
            "body": "A growing SaaS platform faced increasing complexity across cloud users, services and permissions. The engagement focused on excessive access, resource exposure and visibility, helping the client identify improvements to relevant controls.",
            "href": "/our-portfolio/cloud-security-assessment"
          },
          {
            "title": "Web Application Penetration Testing — Understanding Application Risk",
            "body": "A business application had evolved to include multiple user roles, APIs and third-party integrations. Authorised testing helped identify weaknesses and clarify the application's security exposure before further development.",
            "href": "/our-portfolio/web-application-penetration-testing"
          }
        ],
        "steps": [],
        "after": [],
        "buttons": [
          {
            "label": "Explore Our Portfolio",
            "href": "/our-portfolio"
          }
        ]
      },
      {
        "id": "security-expertise-connected-to-your-technology",
        "title": "Security Expertise Connected to Your Technology",
        "intro": [
          "Our cybersecurity consulting approach considers the application, infrastructure and business processes together. Development and business systems expertise can help translate security findings into practical improvements, where the scope includes those activities. We aim to communicate risks clearly, respect agreed access boundaries and avoid claiming guarantees that a security assessment cannot provide.",
          "Learn more [about Onyxera Tech](/about) and the business-first philosophy behind our work."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "build-security-into-the-wider-digital-environment",
        "title": "Build Security Into the Wider Digital Environment",
        "intro": [
          "Security is closely connected to software development, business system configuration and automation. Consider these related capabilities when planning a new implementation or addressing weaknesses in existing technology.",
          "Explore [all services](/services) or visit the [Onyxera Tech homepage](/) to discover how our digital capabilities work together."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": [
          {
            "label": "Software & Application Development",
            "href": "/services/software-application-development"
          },
          {
            "label": "ERP, CRM & Business Systems",
            "href": "/services/erp-crm-business-systems"
          },
          {
            "label": "AI, Automation & Integration",
            "href": "/services/ai-automation-integration"
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "Do small businesses need cybersecurity services?",
        "a": "The appropriate level of protection depends on the information you handle, the systems you use and the risks your business faces. Small organisations can still benefit from a proportionate assessment and practical controls based on those requirements."
      },
      {
        "q": "How do we know whether our systems are secure?",
        "a": "An assessment can identify weaknesses within the agreed scope and help establish priorities. It cannot prove that a system is completely secure, particularly as technology and threats change. Ongoing review and appropriate testing are important."
      },
      {
        "q": "Will security testing disrupt our website or systems?",
        "a": "Testing requires prior authorisation and agreed boundaries. We discuss operational constraints, timing and suitable environments before testing. Some activities can affect systems, so controls and responsibilities must be agreed."
      },
      {
        "q": "Can you help fix the issues identified during an assessment?",
        "a": "Remediation support and retesting can be agreed as part of an engagement. We clarify which team is responsible for changes and what will be checked after the fixes, rather than assuming every assessment includes all implementation work."
      },
      {
        "q": "Can you help with SOC 2 or ISO 27001 readiness?",
        "a": "We can discuss technical readiness work, relevant gap assessment and evidence preparation according to the agreed scope. Formal audits, independent assurance and certification must be handled through the applicable independent process."
      },
      {
        "q": "How often should our systems be assessed or tested?",
        "a": "Frequency depends on the risks, contractual or regulatory requirements, system changes and business needs. A review may be appropriate after major releases, infrastructure changes or a security incident, as well as at agreed recurring intervals."
      }
    ],
    "cta": {
      "title": "Understand Your Digital Risks and Prioritise the Right Improvements",
      "text": "Tell us about your applications, infrastructure or security requirements. We can discuss the appropriate assessment, testing or readiness work and agree a practical next step.",
      "buttons": [
        {
          "label": "Discuss Your Security Requirements",
          "href": "/contact"
        },
        {
          "label": "View Our Portfolio",
          "href": "/our-portfolio"
        }
      ]
    }
  },
  {
    "key": "security-assessment",
    "path": "/services/cybersecurity-data-protection/security-assessment",
    "crumbs": [
      {
        "label": "Services",
        "path": "/services"
      },
      {
        "label": "Cybersecurity & Data Protection",
        "path": "/services/cybersecurity-data-protection"
      },
      {
        "label": "Security Assessment",
        "path": "/services/cybersecurity-data-protection/security-assessment"
      }
    ],
    "metaTitle": "Security Risk Assessment for Australian SMEs | Onyxera Tech",
    "metaDescription": "Find which cyber risks could interrupt your business. Get a security risk assessment with evidence, practical priorities and a plan your team can act on.",
    "eyebrow": "SECURITY ASSESSMENT",
    "h1": "Security Risk Assessment for Australian Businesses",
    "intro": [
      "If your customer portal went offline tomorrow, which orders could you still fulfil? Who could retrieve the information staff need, and how sure are you that the records are current?",
      "Onyxera Tech helps you answer those questions before a disruption forces a decision. Our security risk assessment connects the systems you rely on to the people, information and business activities they support. You receive a prioritised plan for reducing exposure with the resources you have."
    ],
    "buttons": [
      {
        "label": "Discuss Your Security Assessment",
        "href": "/contact"
      },
      {
        "label": "See a Customer Portal Assessment",
        "href": "/our-portfolio/customer-portal-security-assessment"
      }
    ],
    "shortcuts": [],
    "sections": [
      {
        "id": "what-does-a-cyber-security-assessment-cover",
        "title": "What Does a Cyber Security Assessment Cover?",
        "intro": [
          "We start with a business activity you need to protect. For an online retailer, that might be accepting orders and getting them to the warehouse. For a professional services firm, it could be exchanging confidential files with clients."
        ],
        "cards": [
          {
            "title": "Systems and information",
            "body": "We identify the applications, providers and records involved. We agree which information needs to remain confidential, which records must stay accurate and how long the business can operate without access."
          },
          {
            "title": "People and responsibilities",
            "body": "We review who makes access decisions, who owns important systems and which responsibilities sit with an external provider. An undocumented handover between a supplier and an internal team can leave an important task unattended."
          },
          {
            "title": "Existing safeguards",
            "body": "Policies describe what should happen. Records of recent access reviews, completed changes and recovery exercises help show what happens in practice. We distinguish verified evidence from assumptions that still need checking."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "how-we-decide-which-risks-come-first",
        "title": "How We Decide Which Risks Come First",
        "intro": [
          "Consider a distributor with two outstanding concerns. A staff directory contains outdated job titles. Its dispatch system also depends on a supplier whose recovery arrangements nobody has confirmed. Both need an owner, but the second could stop every shipment.",
          "We consider the likelihood of disruption, who would be affected, the safeguards already in place and the confidence we have in the evidence. Where uncertainty changes the decision, we specify what information would resolve it.",
          "The [NIST Cybersecurity Framework](https://www.nist.gov/cyberframework) offers a common vocabulary for discussing these responsibilities. For Australian organisations, the [ASD Essential Eight](https://www.cyber.gov.au/essential-eight) can also inform a review of selected protective measures. We agree which references are relevant to your environment."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "security-risk-assessment-or-it-security-audit",
        "title": "Security Risk Assessment or IT Security Audit?",
        "intro": [
          "A risk assessment helps management decide where to invest. An IT security audit examines evidence against defined requirements. If a customer has sent a supplier questionnaire, an audit or readiness review may be the more useful starting point.",
          "If the concern centres on one application before launch, a separately authorised assessment of that application may answer the question more directly. Our [cyber security services](/services/cybersecurity-data-protection) cover these different forms of review."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "what-your-team-receives",
        "title": "What Your Team Receives",
        "intro": [],
        "cards": [
          {
            "title": "A decision brief for management",
            "body": "The brief identifies the business services most exposed, potential consequences and decisions that need funding or leadership approval. It records what the assessment covered and where evidence was unavailable."
          },
          {
            "title": "A risk register people can maintain",
            "body": "Each entry links the finding to the affected process, supporting evidence, recommended action and responsible person. We agree a review date and what would demonstrate improvement."
          },
          {
            "title": "A practical sequence of work",
            "body": "We separate changes your team can make with existing tools from work requiring a supplier, development time or a new agreement. Where immediate remediation is impractical, we document the remaining risk for management to consider."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "how-a-portal-review-supported-a-business-preparing-to-grow",
        "title": "How a Portal Review Supported a Business Preparing to Grow",
        "intro": [
          "A professional services business wanted greater confidence in its customer portal before expanding its use. In our [customer portal security assessment](/our-portfolio/customer-portal-security-assessment), we reviewed the application and supporting APIs, documented the findings and prepared a remediation plan. The development team used the report to address issues, with verification included in the engagement.",
          "For a business planning a similar release, the point of the review is to make a clear decision about what needs attention before more customers rely on the service."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      }
    ],
    "faqs": [
      {
        "q": "When should we commission a security risk assessment?",
        "a": "Useful triggers include onboarding a major customer, introducing a new platform, changing suppliers or reviewing an incident. Revisit the assessment when a material part of the business changes."
      },
      {
        "q": "Can you assess a small business without a dedicated IT team?",
        "a": "Yes. An owner, an operations lead and a technology provider can often explain the most important dependencies. We tailor the evidence request to the agreed scope."
      },
      {
        "q": "How much do cybersecurity risk assessment services cost?",
        "a": "A review of one business service is different from a review across several companies and locations. The estimate reflects the systems involved, interviews, evidence available and depth of reporting."
      },
      {
        "q": "Will you need access to customer data?",
        "a": "We start with system descriptions and redacted evidence where possible. Any further access needs a defined purpose and approval. A first conversation should not include confidential customer records."
      },
      {
        "q": "Can you help after the report?",
        "a": "We can scope remediation support or a follow-up review. Where changes belong to an external supplier, we can help define what evidence your business should request before closing the item."
      }
    ],
    "cta": {
      "title": "Start With the Service You Can Least Afford to Lose",
      "text": "Tell us which activity matters most and what prompted the review. We’ll help define the assessment around the decision you need to make.",
      "buttons": [
        {
          "label": "Request a Security Risk Assessment",
          "href": "/contact"
        },
        {
          "label": "Explore Our Work",
          "href": "/our-portfolio"
        }
      ]
    }
  },
  {
    "key": "penetration-testing",
    "path": "/services/cybersecurity-data-protection/penetration-testing",
    "crumbs": [
      {
        "label": "Services",
        "path": "/services"
      },
      {
        "label": "Cybersecurity & Data Protection",
        "path": "/services/cybersecurity-data-protection"
      },
      {
        "label": "Penetration Testing",
        "path": "/services/cybersecurity-data-protection/penetration-testing"
      }
    ],
    "metaTitle": "Penetration Testing Services Australia | Onyxera Tech",
    "metaDescription": "Scope an authorised penetration test for your website, application or network. Get a clear report, practical remediation priorities and retesting options.",
    "eyebrow": "PENETRATION TESTING",
    "h1": "Penetration Testing Services for Australian Organisations",
    "intro": [
      "A new customer wants assurance about your portal before signing a contract. Your release is scheduled, and the development team needs to know which issues would justify delaying it.",
      "Onyxera Tech provides authorised penetration testing services with a written scope, agreed operating limits and findings your team can use. We work with you to define the business decision the report must support and allow time for remediation and retesting."
    ],
    "buttons": [
      {
        "label": "Request a Penetration Testing Quote",
        "href": "/contact"
      },
      {
        "label": "Read Our Web Application Case Study",
        "href": "/our-portfolio/web-application-penetration-testing"
      }
    ],
    "shortcuts": [],
    "sections": [
      {
        "id": "what-is-a-penetration-test",
        "title": "What Is a Penetration Test?",
        "intro": [
          "A penetration test is a time-limited, authorised security assessment of named systems. It helps a business understand the impact of identified weaknesses within the boundaries of the engagement. The report describes what was examined, what was found and what remained outside scope.",
          "A test reflects the version and environment reviewed. A later release or a change in access arrangements can change the picture."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "choosing-the-right-scope",
        "title": "Choosing the Right Scope",
        "intro": [],
        "cards": [
          {
            "title": "Web application penetration testing",
            "body": "A customer portal may serve customers, account managers and administrators. We agree which user journeys and roles matter to your release, which supporting services are included and how to protect customer information throughout the engagement."
          },
          {
            "title": "Network penetration testing",
            "body": "Internal and external penetration testing answer different questions about an organisation’s network exposure. We clarify the business locations, service ownership, third-party permissions and operational constraints before agreeing on coverage."
          },
          {
            "title": "A targeted review after a significant change",
            "body": "A new partner portal or a major change to account permissions may justify a narrower engagement. We discuss whether reviewing that change alone would leave an important dependency outside the assessment."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "what-we-agree-before-testing-begins",
        "title": "What We Agree Before Testing Begins",
        "intro": [
          "Written authorisation identifies the systems in scope, approved environment, dates and responsible contacts. We agree any exclusions, how urgent concerns will be communicated and when the work must pause.",
          "For a customer-facing application, your team may prefer a representative test environment. We record material differences from the live service so the reader understands the limits of the result. Third-party services require appropriate permission before inclusion.",
          "For software teams defining assurance requirements, the [OWASP Application Security Verification Standard](https://asvs.owasp.org) can help establish shared expectations. We identify the requirements relevant to the commissioned work."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "what-a-useful-report-should-tell-you",
        "title": "What a Useful Report Should Tell You",
        "intro": [],
        "cards": [
          {
            "title": "Can the release proceed?",
            "body": "The management summary explains significant concerns in operational terms. Your nominated decision-maker can weigh business impact, proposed fixes and the consequences of a delay."
          },
          {
            "title": "What does the development team need to address?",
            "body": "The technical report groups related findings, identifies affected functions and provides remediation guidance for the authorised team. Sensitive evidence is handled through the agreed reporting process."
          },
          {
            "title": "Which changes have been verified?",
            "body": "A retest records whether the agreed findings are resolved, partly addressed or still open. We make the distinction between a fix reported by a supplier and one independently checked within the engagement."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "a-web-application-review-before-further-development",
        "title": "A Web Application Review Before Further Development",
        "intro": [
          "In our [business services application project](/our-portfolio/web-application-penetration-testing), the client needed to understand security concerns before continuing development. The assessment covered the application and relevant access boundaries. We explained the impact of the findings so the client could address them in priority order.",
          "If your main need is ongoing assurance through successive releases, our [application security and code review work](/services/cybersecurity-data-protection) can complement a point-in-time test."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      }
    ],
    "faqs": [
      {
        "q": "What does penetration testing cost in Australia?",
        "a": "The estimate depends on the size of the agreed environment, user roles, complexity, reporting needs and retest allowance. A useful quote lists exclusions and separates the initial assessment from any later verification."
      },
      {
        "q": "What is penetration testing in software testing?",
        "a": "It examines security risk in an agreed application build. Functional testing answers whether expected features work. A security review also considers whether the product respects the limits of what different users are permitted to do."
      },
      {
        "q": "How should we compare penetration testing companies?",
        "a": "Give each provider the same scope. Ask who conducts and reviews the work, how sensitive evidence is handled, what the report contains and whether retesting is included. Confirm any buyer-specific accreditation requirements before booking."
      },
      {
        "q": "Will testing disrupt our customers?",
        "a": "There can be operational risk. We agree the environment, timing, restrictions and pause conditions before work begins. Where a live service is involved, the service owner needs to understand and accept the agreed approach."
      },
      {
        "q": "Does a completed test guarantee security or compliance?",
        "a": "No. The findings apply to a particular scope and period. Your customer or auditor determines whether that evidence meets their requirements."
      }
    ],
    "cta": {
      "title": "Get a Quote That Covers the Decision You Need to Make",
      "text": "Share the type of system, approximate number of user roles, desired report date and any customer requirements. Keep credentials and confidential technical information out of the initial enquiry.",
      "buttons": [
        {
          "label": "Discuss an Authorised Assessment",
          "href": "/contact"
        },
        {
          "label": "Explore Our Security Projects",
          "href": "/our-portfolio"
        }
      ]
    }
  },
  {
    "key": "application-security",
    "path": "/services/cybersecurity-data-protection/application-security",
    "crumbs": [
      {
        "label": "Services",
        "path": "/services"
      },
      {
        "label": "Cybersecurity & Data Protection",
        "path": "/services/cybersecurity-data-protection"
      },
      {
        "label": "Application Security",
        "path": "/services/cybersecurity-data-protection/application-security"
      }
    ],
    "metaTitle": "Application Security Services & Testing | Onyxera Tech",
    "metaDescription": "Plan application security testing around your next release. Review access rules, code changes and customer data handling with Onyxera Tech in Australia.",
    "eyebrow": "APPLICATION SECURITY",
    "h1": "Application Security for Teams Shipping Software",
    "intro": [
      "A customer account used to have one owner. Your next release lets that owner invite colleagues, assign roles and remove access. The feature is ready for a demo. Has anyone agreed what happens to shared reports when a colleague leaves?",
      "Onyxera Tech helps product and engineering teams turn questions like these into application security requirements. We review the design, code and behaviour of agreed features and give developers clear criteria for deciding when a change is ready."
    ],
    "buttons": [
      {
        "label": "Plan an Application Security Review",
        "href": "/contact"
      },
      {
        "label": "See Our Customer Portal Work",
        "href": "/our-portfolio/customer-portal-security-assessment"
      }
    ],
    "shortcuts": [],
    "sections": [
      {
        "id": "where-application-security-fits-in-development",
        "title": "Where Application Security Fits in Development",
        "intro": [],
        "cards": [
          {
            "title": "Before a feature is built",
            "body": "We work with the product owner to define which users can view, change or share each type of information. A designer, developer and support lead may have different answers. Resolving that difference early can avoid expensive changes later."
          },
          {
            "title": "During development",
            "body": "A secure code review focuses on the agreed changes and how they affect existing responsibilities. We consider access decisions, information handling, dependencies and the assumptions shared between the application and its supporting services."
          },
          {
            "title": "Before release",
            "body": "The team compares the running feature with the agreed behaviour. We document outstanding issues, their likely business consequences and the evidence needed to close each one."
          }
        ],
        "steps": [],
        "after": [
          "The [NIST Secure Software Development Framework](https://csrc.nist.gov/pubs/sp/800/218/final) provides guidance for including these practices throughout software development."
        ],
        "buttons": []
      },
      {
        "id": "which-application-security-testing-services-do-you-need",
        "title": "Which Application Security Testing Services Do You Need?",
        "intro": [
          "Static application security testing examines code without running the application. Dynamic application security testing evaluates a running application. Each offers a different view of the product, and the right combination depends on the release.",
          "A human review adds business context. An application security tool may have no way to know that a temporary project manager should lose access to archived reports at the end of a contract. Your team needs to define that expectation before it can be assessed.",
          "We can use the [OWASP verification standard](https://asvs.owasp.org) to agree relevant requirements and record the coverage provided. The scope identifies any applications, environments and third-party components excluded from the review."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "a-release-decision-for-a-shared-workspace",
        "title": "A Release Decision for a Shared Workspace",
        "intro": [
          "Consider an Australian software provider adding a client workspace to an existing product. The client wants finance staff to see invoices while project staff see delivery notes."
        ],
        "cards": [
          {
            "title": "Agree what should stay separate",
            "body": "We document the records each role needs and who can authorise a change. The product owner confirms whether a person with two responsibilities should hold both roles or use a separate approval process."
          },
          {
            "title": "Include changes over time",
            "body": "A useful review covers the end of a project as well as the start. We ask what happens to access when a person changes teams, a contract ends or a customer closes their account."
          },
          {
            "title": "Define what counts as complete",
            "body": "The release record should show the agreed behaviour, remaining concerns, owners and review date. The team can reuse those decisions when a future feature changes the same records."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "what-you-receive-from-the-assessment",
        "title": "What You Receive From the Assessment",
        "intro": [
          "Your application security assessment can include a release summary, a prioritised development backlog and evidence of the agreed reviews. We distinguish issues that affect the current release from longer-term improvements to engineering practice.",
          "Where the same issue affects several products, our [software development team](/services/software-application-development) can help assess whether a shared component or design decision needs attention. We agree separately on remediation and verification."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "what-a-portal-review-revealed-about-ownership",
        "title": "What a Portal Review Revealed About Ownership",
        "intro": [
          "In our [professional services portal project](/our-portfolio/customer-portal-security-assessment), the review covered the customer-facing product and its supporting APIs. Findings informed a remediation plan and verification work. For the client, the value came from following the concern across the whole customer experience.",
          "When infrastructure ownership is also unclear, a [cloud assessment](/our-portfolio/cloud-security-assessment) can address the environment that supports the product."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      }
    ],
    "faqs": [
      {
        "q": "How is this different from a penetration test?",
        "a": "Application security can begin at design and continue through development, release and maintenance. An authorised penetration test examines a defined environment during an agreed period. Both can contribute to a release decision."
      },
      {
        "q": "Can you review software built by an external supplier?",
        "a": "Yes, subject to your rights and the supplier’s permission. We agree what can be reviewed, what evidence the supplier can provide and who will own any remediation."
      },
      {
        "q": "Do we need to share the entire source code?",
        "a": "A focused review may require only the relevant components and enough context to understand them. We agree the access arrangements and limitations before estimating the work."
      },
      {
        "q": "Can application security software replace a manual review?",
        "a": "Software can support repeatable checks. Decisions about customer permissions, unusual workflows and commercial impact still need people who understand the product."
      },
      {
        "q": "How often should we review our application?",
        "a": "Base the schedule on the sensitivity of the information and the pace of change. New user roles, a major integration or a change to data sharing are useful reasons to revisit the scope."
      }
    ],
    "cta": {
      "title": "Bring a Feature You’re About to Release",
      "text": "Tell us who will use it, what information it handles and when your team needs a decision. We’ll recommend a review that fits your development cycle.",
      "buttons": [
        {
          "label": "Discuss Application Security",
          "href": "/contact"
        },
        {
          "label": "Explore Cyber Security Services",
          "href": "/services/cybersecurity-data-protection"
        }
      ]
    }
  },
  {
    "key": "cloud-security",
    "path": "/services/cybersecurity-data-protection/cloud-security",
    "crumbs": [
      {
        "label": "Services",
        "path": "/services"
      },
      {
        "label": "Cybersecurity & Data Protection",
        "path": "/services/cybersecurity-data-protection"
      },
      {
        "label": "Cloud Security",
        "path": "/services/cybersecurity-data-protection/cloud-security"
      }
    ],
    "metaTitle": "Cloud Security Services Australia | Onyxera Tech",
    "metaDescription": "Review cloud permissions, data protection and provider responsibilities. Get a prioritised cloud security plan for your Australian business or SaaS team.",
    "eyebrow": "CLOUD SECURITY",
    "h1": "Cloud Security Services for Australian Businesses",
    "intro": [
      "Your hosting provider looks after the infrastructure. A contractor handles deployments. Your internal team approves access. When a project ends, who checks that shared customer files and administrative permissions are still appropriate?",
      "Onyxera Tech reviews how cloud environments are managed across providers, suppliers and internal teams. Our cloud security services give you a clear record of responsibilities, the issues that matter most and the changes to verify first."
    ],
    "buttons": [
      {
        "label": "Request a Cloud Security Assessment",
        "href": "/contact"
      },
      {
        "label": "See Our SaaS Cloud Review",
        "href": "/our-portfolio/cloud-security-assessment"
      }
    ],
    "shortcuts": [],
    "sections": [
      {
        "id": "where-does-the-provider-s-responsibility-end",
        "title": "Where Does the Provider’s Responsibility End?",
        "intro": [
          "The answer changes with the service you buy. Managing a virtual server involves different responsibilities from subscribing to a hosted business application. A single business may use both and have a different supplier for each.",
          "The [AWS shared responsibility model](https://aws.amazon.com/compliance/shared-responsibility-model) and [Microsoft’s Azure guidance](https://learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility) explain how responsibilities vary by service. We translate the relevant arrangements into decisions your team can assign, track and review."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "what-our-cloud-security-assessment-covers",
        "title": "What Our Cloud Security Assessment Covers",
        "intro": [],
        "cards": [
          {
            "title": "Cloud infrastructure security",
            "body": "We identify which environments support live services, which are used for development and which belong to older projects. We review ownership, configuration responsibilities and the business reasons for keeping resources available."
          },
          {
            "title": "User and service access",
            "body": "We review the people, applications and suppliers with access to important resources. We flag permissions that lack a current owner or clear business purpose and agree how changes can be checked before they affect legitimate work."
          },
          {
            "title": "Cloud data protection",
            "body": "We map where the agreed data lives, who can share it and what copies the business relies on. We review retention and recovery responsibilities with the records available. If nobody has seen evidence of a successful recovery, that uncertainty belongs in the plan."
          },
          {
            "title": "Monitoring and escalation",
            "body": "We identify the events your team expects to hear about and who receives them. A supplier contract may cover infrastructure availability while leaving customer account investigations to your staff. We make that distinction explicit."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "when-a-business-uses-more-than-one-cloud",
        "title": "When a Business Uses More Than One Cloud",
        "intro": [
          "Consider a software company that stores production data with one provider and uses a different service for customer support. Staff sometimes attach an exported report to a support case. The export creates another copy of information that has its own access and retention settings.",
          "Our cloud security consulting work follows a representative record across those services. We ask who owns the copy, how long it is needed and what happens when the support contract ends. This is particularly useful for hybrid cloud security reviews involving internal systems and external platforms."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "from-review-to-remediation",
        "title": "From Review to Remediation",
        "intro": [],
        "cards": [
          {
            "title": "Agree the scope and business priorities",
            "body": "We identify the subscriptions, suppliers and services that support essential work. Your team defines the changes it can authorise and any periods when disruption would be especially costly."
          },
          {
            "title": "Rank the findings",
            "body": "We consider potential impact, exposure, existing controls and the effort involved. Each recommendation includes an owner and a way to confirm that the change addressed the concern."
          },
          {
            "title": "Check the effect on operations",
            "body": "A permission change may affect a reporting job or a supplier’s support arrangements. We coordinate verification with the relevant service owner and record any remaining dependency."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "a-saas-client-s-cloud-security-review",
        "title": "A SaaS Client’s Cloud Security Review",
        "intro": [
          "In our [cloud infrastructure case study](/our-portfolio/cloud-security-assessment), Onyxera Tech considered infrastructure and identity together. The improvement plan covered permissions, monitoring and remediation priorities. The client gained a clearer view of its environment and reduced unnecessary exposure.",
          "If your concerns also involve the behaviour of a customer portal, our [application assessment work](/our-portfolio/customer-portal-security-assessment) can help separate product issues from cloud configuration responsibilities."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      }
    ],
    "faqs": [
      {
        "q": "Do you offer Azure cloud security services?",
        "a": "We can assess an Azure scope against the services in use, the evidence available and your operational responsibilities. Confirm the subscriptions, workloads and any provider-specific requirements during scoping."
      },
      {
        "q": "What is the difference between a review and managed cloud security?",
        "a": "An assessment produces findings for an agreed period. Ongoing management requires defined coverage, response responsibilities, service hours and reporting. An assessment alone does not include continuing monitoring."
      },
      {
        "q": "Can a cloud security consultant work with our existing provider?",
        "a": "Yes. We can review the division of responsibilities with your provider and prepare actions for the team authorised to make each change."
      },
      {
        "q": "Can we start with one application?",
        "a": "Yes. Choose a service that matters to your customers. We identify its important dependencies and record what remains outside scope so the conclusions are clear."
      },
      {
        "q": "How much will a review cost?",
        "a": "The number of environments, providers, access arrangements and evidence requirements affects the estimate. A current service inventory helps us price the work more accurately."
      }
    ],
    "cta": {
      "title": "Clarify Who Protects Your Cloud Services",
      "text": "Tell us which services your business relies on and where responsibility is unclear. We’ll help you define a manageable first review.",
      "buttons": [
        {
          "label": "Discuss Your Cloud Environment",
          "href": "/contact"
        },
        {
          "label": "Compare Security Services",
          "href": "/services/cybersecurity-data-protection"
        }
      ]
    }
  },
  {
    "key": "identity-access-management",
    "path": "/services/cybersecurity-data-protection/identity-access-management",
    "crumbs": [
      {
        "label": "Services",
        "path": "/services"
      },
      {
        "label": "Cybersecurity & Data Protection",
        "path": "/services/cybersecurity-data-protection"
      },
      {
        "label": "Identity & Access Management",
        "path": "/services/cybersecurity-data-protection/identity-access-management"
      }
    ],
    "metaTitle": "Identity and Access Management Services | Onyxera Tech",
    "metaDescription": "Review staff accounts, supplier access and privileged roles. Onyxera Tech helps Australian teams manage permissions when people join, change jobs or leave.",
    "eyebrow": "IDENTITY & ACCESS MANAGEMENT",
    "h1": "Identity and Access Management Services",
    "intro": [
      "A project manager moves to sales. Their new CRM account is ready on Monday, but they still have the ability to approve project expenditure. Neither department realised it was responsible for removing the old permission.",
      "Onyxera Tech helps organisations decide who needs access to their applications, who can approve it and when that access should end. Our identity and access management work covers employees, contractors, external partners and the accounts that keep software connected."
    ],
    "buttons": [
      {
        "label": "Discuss Your Access Review",
        "href": "/contact"
      },
      {
        "label": "See Our Cloud and Identity Work",
        "href": "/our-portfolio/cloud-security-assessment"
      }
    ],
    "shortcuts": [],
    "sections": [
      {
        "id": "what-does-identity-and-access-management-cover",
        "title": "What Does Identity and Access Management Cover?",
        "intro": [
          "Identity and access management (IAM) brings together the way people establish who they are and the permissions they receive. Signing in successfully answers one question. Whether a team member should be able to approve a refund or export customer information requires a separate decision.",
          "Our IAM consulting begins with a business role and the work it needs to perform. We compare those requirements with current access and identify decisions that need a business owner."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "when-should-access-change",
        "title": "When Should Access Change?",
        "intro": [],
        "cards": [
          {
            "title": "A new starter joins",
            "body": "We define the applications and records the new role requires. Routine access can follow an approved role profile. Additional privileges need a reason, a reviewer and, where appropriate, an expiry date."
          },
          {
            "title": "A team member changes roles",
            "body": "We compare the old responsibilities with the new ones. If a handover period is necessary, both managers agree what remains available and when it will be reviewed. That gives the person time to finish existing work without keeping old permissions indefinitely."
          },
          {
            "title": "A contractor finishes",
            "body": "We identify the sponsor, end date and services covered by the contract. The handover includes ownership of shared documents, scheduled reports and business applications so the organisation can remove access without losing important work."
          }
        ],
        "steps": [],
        "after": [
          "[Microsoft’s identity governance guidance](https://learn.microsoft.com/en-us/entra/id-governance/identity-governance-overview) describes how these lifecycle events relate to access decisions and reviews."
        ],
        "buttons": []
      },
      {
        "id": "how-we-review-higher-risk-permissions",
        "title": "How We Review Higher-Risk Permissions",
        "intro": [],
        "cards": [
          {
            "title": "Privileged accounts",
            "body": "We identify the administrative access needed to manage important systems. Reviewers can see why a privilege was granted, who approved it and whether a more limited role would support the same task."
          },
          {
            "title": "Supplier and guest access",
            "body": "An external partner may need one project folder for six weeks. We help define the boundary of the engagement, the internal contact responsible and the evidence needed when the work ends."
          },
          {
            "title": "Accounts used by applications",
            "body": "A scheduled integration may depend on an account created by a former employee. We identify what relies on it and assign an owner before recommending a change. Our [integration project](/our-portfolio/erp-integration-automation) illustrates the range of business services that can depend on connected applications."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "what-an-iam-implementation-can-include",
        "title": "What an IAM Implementation Can Include",
        "intro": [
          "We can help prepare a role and permissions register, approval rules, joiner and leaver checklists and a review calendar. Where appropriate, we also assess single sign-on and multi-factor authentication requirements across the applications in scope.",
          "We pilot the proposed changes with a small group. A manager confirms that staff can still perform routine work, while each exception is assigned to someone who can resolve it. Your team receives a record of what changed and what needs a later decision."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "a-practical-review-for-a-customer-portal",
        "title": "A Practical Review for a Customer Portal",
        "intro": [
          "Imagine a client gives an external accountant permission to download monthly invoices. The accountant needs access to that client’s billing records for a limited period. Your account manager should be able to explain who granted access and when it ends.",
          "In our [customer portal assessment](/our-portfolio/customer-portal-security-assessment), Onyxera Tech examined the application and supporting interfaces together. A review at both levels helps teams understand whether the intended boundaries carry across the services a customer uses."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      }
    ],
    "faqs": [
      {
        "q": "Do we need to buy an IAM platform?",
        "a": "Start by reviewing the identity and approval features you already have. A new platform may be worthwhile when separate applications make it difficult to manage changes consistently or show evidence of completed reviews."
      },
      {
        "q": "Is single sign-on enough?",
        "a": "Single sign-on can simplify how staff reach several applications. Each application still needs clear permission rules and a process for reviewing access as responsibilities change."
      },
      {
        "q": "Who should approve access?",
        "a": "The person responsible for the information or activity should confirm the business need. An administrator can then implement the approved change and record completion."
      },
      {
        "q": "How frequently should we review permissions?",
        "a": "Set the frequency according to the risk and responsibilities involved. A role change, completed contract or new supplier can justify a review before the next scheduled check."
      },
      {
        "q": "Can you help with a customer security questionnaire?",
        "a": "We can help organise evidence of access approvals, removals and reviews. Where records are incomplete, we identify the gap and the actions needed to address it."
      }
    ],
    "cta": {
      "title": "Start With One Team and Its Most Important Application",
      "text": "Tell us what staff need to do, who approves access today and which changes are difficult to track. We can help design a review your managers can maintain.",
      "buttons": [
        {
          "label": "Plan an IAM Review",
          "href": "/contact"
        },
        {
          "label": "Explore Cyber Security Services",
          "href": "/services/cybersecurity-data-protection"
        }
      ]
    }
  },
  {
    "key": "governance-compliance",
    "path": "/services/cybersecurity-data-protection/governance-compliance",
    "crumbs": [
      {
        "label": "Services",
        "path": "/services"
      },
      {
        "label": "Cybersecurity & Data Protection",
        "path": "/services/cybersecurity-data-protection"
      },
      {
        "label": "Governance & Compliance",
        "path": "/services/cybersecurity-data-protection/governance-compliance"
      }
    ],
    "metaTitle": "IT Compliance Services & ISO 27001 Readiness | Onyxera Tech",
    "metaDescription": "Prepare for customer security reviews and ISO 27001 assessments. Map requirements to evidence, assign owners and prioritise compliance gaps with Onyxera Tech.",
    "eyebrow": "GOVERNANCE & COMPLIANCE",
    "h1": "IT Compliance Services for Australian Organisations",
    "intro": [
      "A prospective customer asks for evidence that access to its data will be reviewed regularly. Your policy promises quarterly reviews. The last completed record you can find is eight months old.",
      "Onyxera Tech helps teams prepare for customer due diligence, supplier assessments and information security audits. Our IT compliance services connect each requirement with the person responsible, the activity they perform and the evidence available to support their answer."
    ],
    "buttons": [
      {
        "label": "Discuss a Compliance Deadline",
        "href": "/contact"
      },
      {
        "label": "Explore Our Security Practice",
        "href": "/services/cybersecurity-data-protection"
      }
    ],
    "shortcuts": [],
    "sections": [
      {
        "id": "what-are-you-preparing-for",
        "title": "What Are You Preparing For?",
        "intro": [],
        "cards": [
          {
            "title": "A customer security questionnaire",
            "body": "We review the questions, identify which products and locations they cover and separate requests for current evidence from commitments about future work. Your team gets a response register that records the source and owner behind each answer."
          },
          {
            "title": "ISO 27001 readiness",
            "body": "Our ISO 27001 consulting can help you define the scope of your information security management system, organise relevant policies and identify gaps in risk management and control evidence. The [ISO/IEC 27001 overview](https://www.iso.org/standard/27001) explains the requirements and purpose of the standard."
          },
          {
            "title": "A SOC 2 readiness review",
            "body": "We help service organisations organise evidence for the systems and commitments under consideration. The intended report, scope and evidence period should be agreed with the independent practitioner responsible for the examination."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "what-counts-as-useful-evidence",
        "title": "What Counts as Useful Evidence?",
        "intro": [
          "An access policy explains what management expects. A completed review can show which applications were included, who examined the permissions, when the review happened and how outstanding changes were resolved.",
          "For a quarterly review, we check which periods the available evidence actually covers. If a record is missing, we record the gap, agree a corrective action and establish how the next review will be captured. Current evidence should never be presented as proof of an earlier activity."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "how-our-cybersecurity-compliance-consulting-works",
        "title": "How Our Cybersecurity Compliance Consulting Works",
        "intro": [],
        "cards": [],
        "steps": [
          {
            "duration": "Step 01",
            "title": "Define the boundary",
            "body": "We confirm the business entities, products, suppliers and information covered by the request. A customer asking about one hosted service may need a different evidence set from a buyer assessing your entire organisation."
          },
          {
            "duration": "Step 02",
            "title": "Map requirements to existing work",
            "body": "We interview the people responsible for access, changes, supplier oversight and incident planning. Where one record supports several requirements, we record those links so staff can reuse the evidence appropriately."
          },
          {
            "duration": "Step 03",
            "title": "Prioritise gaps",
            "body": "We distinguish missing documentation from a control that is absent or operating inconsistently. The action plan reflects the business risk, the customer deadline and the staff or supplier needed to make the change."
          },
          {
            "duration": "Step 04",
            "title": "Rehearse the review",
            "body": "We walk through a sample request with the control owner. Can the person explain the activity, retrieve a suitable record and account for any exceptions? We refine the evidence register around the difficulties they encounter."
          }
        ],
        "after": [],
        "buttons": []
      },
      {
        "id": "what-you-can-take-into-the-next-review",
        "title": "What You Can Take Into the Next Review",
        "intro": [
          "The agreed deliverables can include a gap assessment, an evidence register, a list of policy updates and a calendar of recurring reviews. A management briefing highlights unresolved risks and decisions that need approval.",
          "For technical findings, a project record can provide useful supporting material. Our [portal security case study](/our-portfolio/customer-portal-security-assessment) illustrates the sequence from assessment to remediation and verification. The relevance of any report depends on the systems and period covered by your review."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "where-readiness-support-ends",
        "title": "Where Readiness Support Ends",
        "intro": [
          "Onyxera Tech can help prepare your organisation and coordinate corrective actions. Independent certification and formal assurance remain separate engagements. [ISO explains the role of certification bodies](https://www.iso.org/certification.html) and how certification differs from developing a standard.",
          "We also distinguish operational security work from legal interpretation. If a customer contract or a regulatory requirement is unclear, your legal adviser can confirm the obligation before it becomes a project commitment."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      }
    ],
    "faqs": [
      {
        "q": "Can we start with a single customer questionnaire?",
        "a": "Yes. Share a redacted copy and the response deadline. We can identify questions your existing evidence answers and highlight those needing input from a technical owner or adviser."
      },
      {
        "q": "How long does ISO 27001 preparation take?",
        "a": "The schedule depends on scope, existing practices and how long it takes to demonstrate that controls operate consistently. We identify dependencies before proposing milestones."
      },
      {
        "q": "Can you provide a managed IT compliance service?",
        "a": "Ongoing coordination can be scoped around an evidence calendar, action reviews and reporting. We agree the frequency, responsibilities and exclusions before the service starts."
      },
      {
        "q": "Can the same evidence support several frameworks?",
        "a": "Often, provided it covers the right requirement, population and period. We document the relationship and flag where an additional record or independent assessment is necessary."
      },
      {
        "q": "How do you price IT compliance services?",
        "a": "We consider the number of requirements, business units, suppliers and interviews involved. A focused gap review can be priced separately from policy work, implementation and continuing support."
      }
    ],
    "cta": {
      "title": "Bring the Requirement Your Team Can’t Yet Evidence",
      "text": "Tell us what the customer or assessor has requested and when it is due. We’ll help identify what you can substantiate today and what needs work.",
      "buttons": [
        {
          "label": "Request a Readiness Review",
          "href": "/contact"
        },
        {
          "label": "Learn About Onyxera Tech",
          "href": "/about"
        }
      ]
    }
  },
  {
    "key": "monitoring-incident-response",
    "path": "/services/cybersecurity-data-protection/monitoring-incident-response",
    "crumbs": [
      {
        "label": "Services",
        "path": "/services"
      },
      {
        "label": "Cybersecurity & Data Protection",
        "path": "/services/cybersecurity-data-protection"
      },
      {
        "label": "Monitoring & Incident Response",
        "path": "/services/cybersecurity-data-protection/monitoring-incident-response"
      }
    ],
    "metaTitle": "Cloud Security Monitoring & Incident Response | Onyxera Tech",
    "metaDescription": "Plan cloud security monitoring, alert ownership and incident response. Onyxera Tech helps Australian teams test escalation, communication and recovery plans.",
    "eyebrow": "MONITORING & INCIDENT RESPONSE",
    "h1": "Cloud Security Monitoring and Incident Response Planning",
    "intro": [
      "Your provider sends a high-priority alert outside office hours. The notification reaches a shared inbox. Who is expected to read it, who can make a decision and who will tell customer support what to say?",
      "Onyxera Tech helps businesses design cloud security monitoring and incident response arrangements around their services, staff and suppliers. We review what your current arrangements cover and help your team practise the decisions it may need to make under pressure."
    ],
    "buttons": [
      {
        "label": "Plan a Monitoring and Readiness Review",
        "href": "/contact"
      },
      {
        "label": "Explore Our Cloud Assessment Work",
        "href": "/our-portfolio/cloud-security-assessment"
      }
    ],
    "shortcuts": [],
    "sections": [
      {
        "id": "what-should-cloud-security-monitoring-achieve",
        "title": "What Should Cloud Security Monitoring Achieve?",
        "intro": [
          "Monitoring is useful when the information reaching your team leads to a timely, informed decision. We start with the services your business relies on and identify who needs to know when something affects their availability, integrity or confidentiality."
        ],
        "cards": [
          {
            "title": "Coverage and ownership",
            "body": "We map the cloud platforms, business applications and external providers in scope. The review records which party is responsible for monitoring each service, what the customer receives and where responsibility changes hands."
          },
          {
            "title": "Triage and escalation",
            "body": "We define how staff assess business impact, who can declare an incident and when to bring in specialist help. A contact list should include a backup decision-maker and an agreed route for urgent matters."
          },
          {
            "title": "Communication and record keeping",
            "body": "We plan how staff will record confirmed facts, decisions and outstanding questions. A consistent incident record helps technical teams and management work from the same information when the situation changes."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "what-coverage-do-you-already-have",
        "title": "What Coverage Do You Already Have?",
        "intro": [
          "A cloud provider, an IT support company and an internal operations team may each cover part of the environment. We review agreements alongside staff expectations, including the hours covered, escalation route and responsibility for communicating with customers.",
          "A monitoring review or response plan does not establish a 24-hour security operations centre. If continuous coverage is essential, confirm who provides it, what response commitments are in writing and which services are excluded."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "practise-a-response-before-you-need-it",
        "title": "Practise a Response Before You Need It",
        "intro": [
          "Consider a hosted customer portal that becomes unavailable during a busy morning. Support receives conflicting customer reports and the supplier is investigating. A tabletop exercise lets your team practise the response without interrupting the live service."
        ],
        "cards": [
          {
            "title": "Establish what is known",
            "body": "The exercise asks who coordinates the response, who contacts the provider and what evidence is available. A service interruption alone does not establish that personal information was accessed."
          },
          {
            "title": "Agree what to communicate",
            "body": "Staff prepare a factual update, identify the person authorised to approve it and set a time for the next update. The exercise can expose missing contacts or conflicting responsibilities while there is still time to correct them."
          },
          {
            "title": "Confirm recovery",
            "body": "The service owner defines what needs to work again. For a booking system, that can include confirming outstanding reservations and checking whether any customer requests need follow-up. We record decisions and assign improvements after the exercise."
          }
        ],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "what-our-cybersecurity-incident-response-services-include",
        "title": "What Our Cybersecurity Incident Response Services Include",
        "intro": [
          "Depending on scope, we can prepare an incident response plan, escalation matrix, communication templates and exercise report. We use [NIST’s incident response guidance](https://csrc.nist.gov/pubs/sp/800/61/r3/final) as a reference for connecting preparation, response and recovery to ongoing risk management.",
          "Where personal information may be involved, Australian organisations can refer to the [OAIC’s Notifiable Data Breaches guidance](https://www.oaic.gov.au/privacy/notifiable-data-breaches). Your privacy or legal adviser should assess whether the scheme applies and what notifications are required."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      },
      {
        "id": "turning-an-assessment-into-a-monitoring-plan",
        "title": "Turning an Assessment Into a Monitoring Plan",
        "intro": [
          "Our [SaaS cloud security project](/our-portfolio/cloud-security-assessment) brought identity, infrastructure, monitoring and remediation into one prioritised plan. A practical follow-up is to take each important service and confirm who will notice a problem, who can respond and how the business will know the issue is resolved.",
          "We can work with your current supplier to turn unresolved questions into actions with owners and review dates."
        ],
        "cards": [],
        "steps": [],
        "after": [],
        "buttons": []
      }
    ],
    "faqs": [
      {
        "q": "Is this an emergency incident response hotline?",
        "a": "This service focuses on monitoring design, planning and readiness. For an active incident, use your organisation’s established escalation route and contracted emergency provider. A website enquiry should not be relied on for an immediate response."
      },
      {
        "q": "Can you review our existing alerts?",
        "a": "Yes. We can review a redacted sample with your team, identify unclear ownership or duplicate notifications and agree how to track follow-up."
      },
      {
        "q": "Do we need a dedicated security operations centre?",
        "a": "It depends on service criticality, expected hours of coverage and the expertise available. We help identify the responsibilities your team can cover and any gaps requiring a provider."
      },
      {
        "q": "How often should we rehearse the incident response plan?",
        "a": "Set a schedule that reflects your risks. Repeat relevant parts after a major supplier change, new business service or significant change in responsibilities."
      },
      {
        "q": "What should management see in a monitoring report?",
        "a": "A useful report covers material events, overdue decisions, response times, unresolved coverage gaps and progress on previous actions. The number of alerts alone tells management little about readiness."
      }
    ],
    "cta": {
      "title": "Find Out Who Would Answer the Next Alert",
      "text": "Tell us which cloud services matter most and who currently supports them. We can help define the responsibilities to confirm in your next exercise.",
      "buttons": [
        {
          "label": "Discuss Incident Readiness",
          "href": "/contact"
        },
        {
          "label": "View Cyber Security Services",
          "href": "/services/cybersecurity-data-protection"
        }
      ]
    }
  }
];

export const docPage = (key: string) => docPages.find((p) => p.key === key)!;
