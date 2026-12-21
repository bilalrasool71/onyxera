/* Copy for the portfolio and platform pages, from the client's document. */
export type CaseLink = { label: string; href: string };
export type CasePara = { text?: string; lead?: string; buttons?: CaseLink[] };
export type CaseBlock = { sub?: string; href?: string; paras: CasePara[] };
export type CaseSection = { title: string; blocks: CaseBlock[] };
export type CaseDocData = {
  key: string;
  path: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string[];
  buttons: CaseLink[];
  sections: CaseSection[];
  faqTitle?: string;
  faqs: { q: string; a: string }[];
  cta: { title: string; text: string[]; buttons: CaseLink[] };
};

export const caseDocs: CaseDocData[] = [
  {
    "key": "our-portfolio",
    "path": "/our-portfolio",
    "metaTitle": "Technology & Digital Marketing Case Studies | Onyxera Tech",
    "metaDescription": "Explore ten Onyxera Tech projects in SEO, web development, social media, automation and security. See the work behind each result and the systems we built.",
    "h1": "Technology and digital marketing case studies",
    "intro": [
      "A clinic’s homepage was missing from Google. An operations team needed new shipping tools without replacing its ERP. A hardware brand had to earn the attention of engineers scrolling through Instagram.",
      "Explore how Onyxera Tech approached these and seven other projects. Choose the problem closest to yours to see the decisions behind the work, from a change in page structure to the way a team handles customer access."
    ],
    "buttons": [],
    "sections": [
      {
        "title": "Search visibility and website performance",
        "blocks": [
          {
            "sub": "Mobile Amusements improved its mobile performance score from 66 to 98",
            "href": "/our-portfolio/mobile-amusements",
            "paras": [
              {
                "text": "Event organisers needed to find rides and games, then move easily to an enquiry. We worked on the site’s search structure and mobile loading experience. The later Ahrefs audit recorded zero errors, down from 36."
              }
            ]
          },
          {
            "sub": "Southern Clinic traced a missing homepage to a noindex tag",
            "href": "/our-portfolio/southern-clinic",
            "paras": [
              {
                "text": "The clinic’s sitemap also returned an error, and unrelated pages were appearing in search. We investigated the technical issues and reorganised information about doctors, services and fees. A later 28-day report showed 367 clicks through to the homepage."
              }
            ]
          }
        ]
      },
      {
        "title": "Web applications and ecommerce",
        "blocks": [
          {
            "sub": "SnowAds brought publishers and administrators into one platform",
            "href": "/our-portfolio/snowads",
            "paras": [
              {
                "text": "Publishers needed a place to submit websites and check earnings. Administrators needed to review those sites, manage ad placements and handle payment requests. See how two dashboards support different parts of the same process."
              }
            ]
          },
          {
            "sub": "An online store made suggestions more relevant as people browsed",
            "href": "/our-portfolio/ecommerce-product-discovery",
            "paras": [
              {
                "text": "The team wanted product recommendations to reflect what shoppers were looking at. We combined browsing behaviour and product details with a fast storefront. The project recorded a 22% increase in engagement with recommended products."
              }
            ]
          }
        ]
      },
      {
        "title": "Social media and content",
        "blocks": [
          {
            "sub": "An IoT hardware post reached 572,700 Instagram views",
            "href": "/our-portfolio/iot-hardware-social-growth",
            "paras": [
              {
                "text": "Early posts often attracted 100 to 200 views. We built a publishing schedule around questions engineers and makers care about, from microcontrollers to circuit board design. Explore the view counts and saves recorded in Instagram Insights."
              }
            ]
          }
        ]
      },
      {
        "title": "Integration and workflow automation",
        "blocks": [
          {
            "sub": "A US business connected its existing ERP to FedEx, UPS and Outlook",
            "href": "/our-portfolio/erp-integration-automation",
            "paras": [
              {
                "text": "The team wanted to keep its PHP system. We built a separate integration layer to handle shipping, Microsoft 365 and information extracted from PDFs. The architecture diagram shows where each part of the work happens."
              }
            ]
          },
          {
            "sub": "A tax team cut document processing time by 80%",
            "href": "/our-portfolio/tax-document-automation",
            "paras": [
              {
                "text": "The project report recorded a shorter processing time after we automated form identification, file organisation and data extraction. See where the workflow flags uncertain entries for review before information moves into Drake."
              }
            ]
          }
        ]
      },
      {
        "title": "Application and cloud security",
        "blocks": [
          {
            "sub": "A professional services firm reviewed its customer portal before expansion",
            "href": "/our-portfolio/customer-portal-security-assessment",
            "paras": [
              {
                "text": "Customers could view account details and submit requests. We assessed the portal and its supporting APIs, documented the impact of access issues and helped the development team verify fixes."
              }
            ]
          },
          {
            "sub": "A SaaS provider prioritised cloud access and monitoring changes",
            "href": "/our-portfolio/cloud-security-assessment",
            "paras": [
              {
                "text": "As users and integrations grew, the team needed a consistent way to manage permissions. The review connected account access with infrastructure settings and gave the team an order for addressing risks."
              }
            ]
          },
          {
            "sub": "A business assessed how application weaknesses could affect its operations",
            "href": "/our-portfolio/web-application-penetration-testing",
            "paras": [
              {
                "text": "A custom application had accumulated new roles and integrations. We mapped findings from a penetration test to the information and business functions at stake, helping the team address issues before further development."
              }
            ]
          }
        ]
      }
    ],
    "faqs": [],
    "cta": {
      "title": "What would you like to change?",
      "text": [
        "Tell us what your team is trying to do, where the work slows down and how you would recognise an improvement. We’ll help you identify a sensible first project and what to measure."
      ],
      "buttons": [
        {
          "label": "Discuss your project",
          "href": "/contact"
        },
        {
          "label": "Explore our services",
          "href": "/services"
        }
      ]
    }
  },
  {
    "key": "our-portfolio-mobile-amusements",
    "path": "/our-portfolio/mobile-amusements",
    "metaTitle": "Mobile Amusements Technical SEO Case Study | Onyxera Tech",
    "metaDescription": "See how Mobile Amusements improved its mobile PageSpeed score from 66 to 98 and cleared 36 Ahrefs errors across a South Australian ride hire website.",
    "h1": "Mobile Amusements lifted its mobile PageSpeed score from 66 to 98",
    "intro": [
      "An event organiser looking for a ride in South Australia has a few immediate questions. What can I hire? Will it suit my event? Where do I ask about a date? The Mobile Amusements website needed to help someone answer those questions on a phone.",
      "We worked on the route from search to enquiry, covering how Google discovers the site, what each page offers and how quickly visitors can use it."
    ],
    "buttons": [],
    "sections": [
      {
        "title": "A different job for each page",
        "blocks": [
          {
            "paras": [
              {
                "text": "Someone searching for entertainment ideas needs a broader introduction than someone who has already chosen a ride. We mapped general event entertainment searches to the homepage and more specific searches to Rides and Games."
              },
              {
                "text": "The same distinction guided the page titles, descriptions and headings. We added links in the places people make decisions, so visitors could check safety information, explore an attraction or continue to Booking and Contact. About and Gallery gave organisers another way to get familiar with the business."
              }
            ]
          }
        ]
      },
      {
        "title": "Clearing the crawl errors",
        "blocks": [
          {
            "paras": [
              {
                "text": "The initial Ahrefs audit recorded 36 errors and a site health score of 57. We used Google Search Console alongside the crawl to examine which pages search engines could reach and which URLs the site identified as preferred."
              },
              {
                "text": "We reviewed the sitemap, robots.txt rules, redirects and canonical tags together. A redirect can send a visitor to the right page while an old internal link still points to the wrong address. Checking both helped us bring the site’s navigation and search signals into line."
              }
            ]
          }
        ]
      },
      {
        "title": "Making image-heavy pages easier to load",
        "blocks": [
          {
            "paras": [
              {
                "text": "Ride photography helps an organiser picture the attraction at an event. The challenge was delivering those images efficiently on mobile. We compressed images and reviewed how the Next.js site loaded scripts, styles and fonts. Caching was part of the work too."
              }
            ]
          }
        ]
      },
      {
        "title": "What the follow-up tests showed",
        "blocks": [
          {
            "paras": [
              {
                "lead": "Ahrefs Site Audit",
                "text": "The health score reached 100. The later audit recorded zero errors, down from 36. Warnings fell from 28 to three."
              },
              {
                "text": "PageSpeed Insights on mobile Performance rose from 66 to 98. The later test recorded a Largest Contentful Paint of 2.5 seconds and 10 milliseconds of total blocking time."
              },
              {
                "text": "PageSpeed Insights on desktop The later desktop run scored 100, with a Largest Contentful Paint of 0.7 seconds."
              },
              {
                "text": "The team could also see visits to the rides and booking pages in Google Analytics. The next step is to measure how often someone who explores a ride goes on to enquire."
              }
            ]
          }
        ]
      }
    ],
    "faqs": [],
    "cta": {
      "title": "Can people reach your booking page easily?",
      "text": [
        "Our [technical SEO team](/services/seo-search-visibility/technical-seo) can trace the route from a search result to your enquiry form. For another example of search recovery, see our [Southern Clinic case study](/our-portfolio/southern-clinic)."
      ],
      "buttons": [
        {
          "label": "Discuss a website audit",
          "href": "/contact"
        },
        {
          "label": "View all case studies",
          "href": "/our-portfolio"
        }
      ]
    }
  },
  {
    "key": "our-portfolio-southern-clinic",
    "path": "/our-portfolio/southern-clinic",
    "metaTitle": "Southern Clinic SEO Recovery Case Study | Onyxera Tech",
    "metaDescription": "See how we investigated a noindex homepage, replaced a broken sitemap and reorganised patient information for Southern Clinic in Clovelly Park.",
    "h1": "SEO recovery for Southern Clinic after its homepage dropped out of search",
    "intro": [
      "Southern Clinic’s website was recording clicks from Google, yet Search Console showed that its homepage was excluded from the index. Both things could be true. Patients could reach other pages while Google was being told to leave the main page out of search.",
      "For the Clovelly Park practice, we needed to understand what Google could find and make it easier for patients to get from a search result to the information they needed."
    ],
    "buttons": [],
    "sections": [
      {
        "title": "Three clues in Search Console",
        "blocks": [
          {
            "sub": "A homepage marked noindex",
            "paras": [
              {
                "text": "URL Inspection showed a noindex instruction on the homepage. We reviewed indexing settings alongside redirects, canonical tags and missing URLs to identify where the site was giving search engines conflicting directions."
              }
            ]
          },
          {
            "sub": "A sitemap that led nowhere",
            "paras": [
              {
                "text": "The submitted sitemap index returned a 404 error. Two unrelated ecommerce sitemaps also appeared in the account. We removed the obsolete sitemap, generated a replacement for the clinic’s site and submitted it through Search Console."
              }
            ]
          },
          {
            "sub": "Search results unrelated to the practice",
            "paras": [
              {
                "text": "Japanese-language spam pages were appearing under the clinic’s domain. We investigated these URLs as part of the site recovery work. Separating them from genuine practice pages helped clarify which content belonged in the clinic’s search presence."
              }
            ]
          }
        ]
      },
      {
        "title": "Reorganising information around patient questions",
        "blocks": [
          {
            "paras": [
              {
                "text": "A person comparing doctors may also want to know what an appointment costs. Someone reading about a service may need to check how to book or contact reception. We used those journeys to guide the headings, FAQs and links between Services, Doctors, Fees and Contact."
              },
              {
                "text": "We also revised titles and descriptions, corrected duplicate main headings and made practice details more consistent. Clear answers on the site gave search engines a more reliable source for questions about the practice."
              }
            ]
          }
        ]
      },
      {
        "title": "How the site performed afterwards",
        "blocks": [
          {
            "paras": [
              {
                "lead": "Mobile performance",
                "text": "PageSpeed Insights rose from 74 to 97. The later desktop run scored 99."
              },
              {
                "lead": "Search visibility",
                "text": "The homepage appeared at the top of the clinic’s later Search Console report, accounting for 367 of 380 clicks over 28 days. Across the site, Google recorded 4,550 impressions during that period."
              },
              {
                "lead": "Search appearance",
                "text": "In one recorded example, Google AI Mode cited the clinic’s website when describing the practice. That snapshot shows how the clinic appeared for that particular query."
              }
            ]
          }
        ]
      }
    ],
    "faqs": [],
    "cta": {
      "title": "When one important page disappears",
      "text": [
        "Sitewide traffic can hide a problem with a single URL. Our [technical SEO service](/services/seo-search-visibility/technical-seo) looks at individual pages alongside sitewide reports. Our [on-page SEO work](/services/seo-search-visibility/on-page-seo) helps visitors find the next answer once they arrive."
      ],
      "buttons": [
        {
          "label": "Ask us to review a missing page",
          "href": "/contact"
        },
        {
          "label": "Explore more projects",
          "href": "/our-portfolio"
        }
      ]
    }
  },
  {
    "key": "our-portfolio-snowads",
    "path": "/our-portfolio/snowads",
    "metaTitle": "SnowAds Ad Publishing Platform Case Study | Onyxera Tech",
    "metaDescription": "Explore the SnowAds web application, from website submissions and ad placements to publisher earnings, payment requests and administrator approvals.",
    "h1": "Building the SnowAds ad publishing platform",
    "intro": [
      "A publisher wants to know whether a website has been accepted and how much it has earned. The person managing the network needs to decide which sites to approve, where ads can appear and which payment requests need attention.",
      "SnowAds asked us to bring both sides of that relationship into one web application. We designed separate workspaces for publishers and administrators and connected them to the same underlying records."
    ],
    "buttons": [],
    "sections": [
      {
        "title": "From a submitted website to an approved placement",
        "blocks": [
          {
            "paras": [
              {
                "text": "The first decision belonged to the publisher. Before creating an account, they needed to understand which websites the network would consider and the kinds of ads it supported. The public pages introduced the available formats, including banners, native ads, popunders and video."
              },
              {
                "text": "A publisher could then register, verify their email and sign in to submit a website. On the administration side, the team could review the submission, accept or decline it and manage advertising slots for approved sites."
              }
            ]
          }
        ]
      },
      {
        "title": "Two views of the same payment request",
        "blocks": [
          {
            "sub": "What publishers could do",
            "paras": [
              {
                "text": "The dashboard brought website submissions, earnings, payments and support together. A publisher checking a balance could move directly to the payments area or raise a question with the team from the same account."
              }
            ]
          },
          {
            "sub": "What administrators controlled",
            "paras": [
              {
                "text": "Administrators could update earnings, handle payment requests and communicate with publishers. Keeping those actions in the admin workspace gave staff control over the financial records that publishers could view."
              }
            ]
          }
        ]
      },
      {
        "title": "How the application was built",
        "blocks": [
          {
            "paras": [
              {
                "text": "We used PHP and MySQL for the account, website and earnings records. The interface combined HTML, CSS, Bootstrap and JavaScript so the public pages and signed-in tools could work across screen sizes."
              },
              {
                "text": "One small design choice gave visitors control over the SnowAds branding. They could switch the falling snow effect off while reading the page. A separate earnings demonstration introduced the concept of income per impression before anyone signed up."
              }
            ]
          }
        ]
      },
      {
        "title": "What SnowAds could manage at launch",
        "blocks": [
          {
            "paras": [
              {
                "text": "The team had a working process from website submission through ad management and payment requests. Publishers could handle everyday account tasks themselves. Staff retained responsibility for approvals, placement settings and earnings updates."
              },
              {
                "text": "The public product gallery shows the site criteria, the available formats and an example earnings display. The balance shown there is a demonstration of how the interface works."
              }
            ]
          }
        ]
      }
    ],
    "faqs": [],
    "cta": {
      "title": "Planning a platform for two kinds of users?",
      "text": [
        "Tell us which actions customers should be able to take themselves and which need staff approval. Our [custom software team](/services/software-application-development/custom-software-development) can map those decisions into the screens and records your application needs."
      ],
      "buttons": [
        {
          "label": "Discuss a web application",
          "href": "/contact"
        },
        {
          "label": "See more case studies",
          "href": "/our-portfolio"
        }
      ]
    }
  },
  {
    "key": "our-portfolio-iot-hardware-social-growth",
    "path": "/our-portfolio/iot-hardware-social-growth",
    "metaTitle": "IoT Instagram Case Study | 572,700 Views | Onyxera Tech",
    "metaDescription": "How a hardware brand reached 572,700 views and 12,400 saves on one Instagram post using practical electronics content for engineers and makers.",
    "h1": "How an IoT hardware brand earned 572,700 views on one Instagram post",
    "intro": [
      "Most early posts from this German electronics brand attracted around 100 to 200 views. The brand made hardware for engineers and makers, but its Instagram feed gave those readers few reasons to come back.",
      "From mid-2025 to June 2026, Onyxera Tech managed the account’s content strategy, creative production and publishing. We built the schedule around the decisions someone makes at a workbench."
    ],
    "buttons": [],
    "sections": [
      {
        "title": "What would an engineer want to save?",
        "blocks": [
          {
            "paras": [
              {
                "text": "Take the choice between a Raspberry Pi and an Arduino Uno. Someone starting a project wants to know which board fits the task. A useful comparison gives them a reason to stop scrolling and a reference to return to when they start building."
              },
              {
                "text": "That question guided the move towards short explainers, component comparisons and practical lessons about embedded systems. We covered microcontrollers, printed circuit board design, motors and the smaller components people encounter in a build."
              }
            ]
          }
        ]
      },
      {
        "title": "Giving each format a job",
        "blocks": [
          {
            "paras": [
              {
                "text": "We used short videos to introduce a single idea quickly. Comparison posts put several options side by side, while Stories kept the account active between larger pieces. Planning the topics together made it possible to revisit a subject from a different angle instead of waiting for another product announcement."
              },
              {
                "text": "A quick introduction might help someone recognise a board. A follow-up comparison could help the same person choose between boards. We reviewed views and saves together to see which subjects attracted attention and which people wanted to revisit."
              }
            ]
          }
        ]
      },
      {
        "title": "Which posts stood out?",
        "blocks": [
          {
            "paras": [
              {
                "text": "The account’s Instagram Insights screenshots show individual posts ranked across a two-year reporting window."
              },
              {
                "lead": "A one-minute board explainer",
                "text": "The leading post recorded about 572,700 views and 12,400 saves. It topped both lists."
              },
              {
                "lead": "A comparison of eight microcontrollers",
                "text": "Around 417,900 views and 10,900 saves put this post third for views and second for saves."
              },
              {
                "lead": "Another hardware feature",
                "text": "This post recorded around 428,400 views and 5,800 saves. It drew more views than the microcontroller comparison, while the comparison earned nearly twice as many saves."
              }
            ]
          }
        ]
      },
      {
        "title": "What the two rankings told us",
        "blocks": [
          {
            "paras": [
              {
                "text": "The best-performing short video attracted attention and gave people something to keep. The comparison performed especially well as a reference. For a technical brand, that makes a strong case for keeping both formats in the publishing schedule."
              }
            ]
          }
        ]
      }
    ],
    "faqs": [],
    "cta": {
      "title": "Turn a recurring product question into useful content",
      "text": [
        "Our [social media team](/services/digital-marketing-growth/social-media-marketing) can help you build an editorial plan around the questions your customers ask before choosing a product."
      ],
      "buttons": [
        {
          "label": "Discuss your social content",
          "href": "/contact"
        },
        {
          "label": "Browse the portfolio",
          "href": "/our-portfolio"
        }
      ]
    }
  },
  {
    "key": "our-portfolio-erp-integration-automation",
    "path": "/our-portfolio/erp-integration-automation",
    "metaTitle": "PHP ERP Integration & Automation Case Study | Onyxera Tech",
    "metaDescription": "See how a US business kept its PHP ERP and connected FedEx, UPS, Outlook and supplier PDFs through Python services and Microsoft Graph.",
    "h1": "Connecting a PHP ERP to FedEx, UPS and Microsoft 365",
    "intro": [
      "The existing ERP already held the orders. The work that followed an order took staff into shipping systems, Outlook and documents from customers and suppliers. Replacing the ERP would have meant changing the part of the process the business wanted to keep.",
      "For this US client, we built a set of Python services around the existing PHP application. The ERP remained the place staff worked. The new services handled the conversations with outside systems."
    ],
    "buttons": [],
    "sections": [
      {
        "title": "What an order needed from the shipping team",
        "blocks": [
          {
            "paras": [
              {
                "text": "A dispatch starts with an address, but printing a label is only one part of the job. The team also needs to arrange collection and follow the shipment once it leaves."
              },
              {
                "text": "We integrated FedEx and UPS so the business could validate addresses, generate labels, schedule pickups and retrieve tracking information. The ERP could send a structured request to the integration service, which handled the carrier-specific requirements."
              }
            ]
          }
        ]
      },
      {
        "title": "Bringing messages and documents into the workflow",
        "blocks": [
          {
            "sub": "Outlook mail and calendar",
            "paras": [
              {
                "text": "We connected Microsoft Graph so the system could work with Outlook messages, attachments and calendar entries. That gave the business a way to include correspondence and scheduled activity in its operational processes."
              }
            ]
          },
          {
            "sub": "Supplier and customer PDFs",
            "paras": [
              {
                "text": "A PDF attachment may contain details that also belong in an ERP record. We used Poppler to process PDF content and Tesseract for optical character recognition. The service then mapped the extracted information to the fields the ERP expected, reducing the need to type it again."
              }
            ]
          }
        ]
      },
      {
        "title": "What happens when a carrier takes too long to respond?",
        "blocks": [
          {
            "paras": [
              {
                "text": "A delayed response can leave an important question open. Did the first request create a label, or does someone need to try again?"
              },
              {
                "text": "We included retry controls, error handling and duplicate protection in the integration layer. We also managed connection credentials and scheduled tasks separately from the everyday order screens. These choices helped the system handle interruptions without treating every repeat request as a new job."
              }
            ]
          }
        ]
      },
      {
        "title": "What changed for the business",
        "blocks": [
          {
            "paras": [
              {
                "text": "Staff had less manual work to do across dispatch and document entry. The business kept its core application and gained a way to add further connections. Each Python service exchanged structured JSON data with the ERP, so a future integration could follow the same pattern."
              },
              {
                "text": "The [tax document automation project](/our-portfolio/tax-document-automation) shows how a different team added a review step when extracted information needed a closer look."
              }
            ]
          }
        ]
      }
    ],
    "faqs": [],
    "cta": {
      "title": "What does your team still do outside its ERP?",
      "text": [
        "Our [system integration specialists](/services/ai-automation-integration/system-integration) can trace one order across the applications you already use and identify which handover is worth automating first."
      ],
      "buttons": [
        {
          "label": "Discuss an ERP integration",
          "href": "/contact"
        },
        {
          "label": "See more projects",
          "href": "/our-portfolio"
        }
      ]
    }
  },
  {
    "key": "our-portfolio-ecommerce-product-discovery",
    "path": "/our-portfolio/ecommerce-product-discovery",
    "metaTitle": "Ecommerce Product Recommendations Case Study | Onyxera Tech",
    "metaDescription": "Explore how a storefront used browsing behaviour and product details to personalise suggestions, with a reported 22% lift in product engagement.",
    "h1": "Personalised product recommendations for an online store",
    "intro": [
      "A shopper browsing gym wear and someone comparing outfits for a formal event can land on the same store homepage. A single list of bestsellers gives both people the same starting point. What should change once they begin looking around?",
      "We built a recommendation system that used the products shoppers viewed and the categories they explored to adapt suggestions during a visit. The store needed those suggestions to appear without slowing down the rest of the page."
    ],
    "buttons": [],
    "sections": [
      {
        "title": "Making use of the catalogue",
        "blocks": [
          {
            "paras": [
              {
                "text": "The store already had useful clues about what belonged together. Products had attributes, and categories organised clothing by style. The challenge was putting those details to work without asking a merchandiser to maintain a separate list of suggestions for every browsing path."
              },
              {
                "text": "The recommendation engine combined product attributes with category context and click patterns. As a shopper moved through the catalogue, the storefront could update the suggestions to reflect the products attracting their attention."
              }
            ]
          }
        ]
      },
      {
        "title": "Where shoppers encountered the changes",
        "blocks": [
          {
            "sub": "Browsing by style",
            "paras": [
              {
                "text": "A shopper could start with a category such as casual, formal, party or gym. That choice gave the system a useful starting point while the shopper explored individual items. The product grid kept prices, discounts and ratings visible for comparison."
              }
            ]
          },
          {
            "sub": "Asking about the catalogue",
            "paras": [
              {
                "text": "On a product page, a shopper could use an assistant panel to ask a question about the range. This gave someone who knew what they wanted another route through the catalogue without having to work out which collection to open next."
              }
            ]
          }
        ]
      },
      {
        "title": "Keeping the page responsive",
        "blocks": [
          {
            "paras": [
              {
                "text": "Adding suggestions creates more work for a storefront. We used caching, progressive loading and Vercel’s content delivery network to manage that work across the React and Next.js interface."
              },
              {
                "text": "We also kept the recommendation logic separate from the page layout. That gave the team room to change how products are selected or evaluate more advanced personalisation later without redesigning the store around a particular model."
              }
            ]
          }
        ]
      },
      {
        "title": "What the project measured",
        "blocks": [
          {
            "paras": [
              {
                "text": "The project reported a 22% increase in engagement with recommended products and page loads under two seconds in its tests. Together, these measures address the original brief of helping people explore more products while keeping browsing fast."
              },
              {
                "text": "A useful next question for a retailer is how often a recommended product goes into the basket and becomes part of a completed order."
              }
            ]
          }
        ]
      }
    ],
    "faqs": [],
    "cta": {
      "title": "Where do shoppers lose their way in your store?",
      "text": [
        "Our [ecommerce development team](/services/software-application-development/ecommerce-development) can review search, collection pages and product suggestions alongside [conversion data](/services/digital-marketing-growth/conversion-rate-optimization)."
      ],
      "buttons": [
        {
          "label": "Discuss product discovery",
          "href": "/contact"
        },
        {
          "label": "View all case studies",
          "href": "/our-portfolio"
        }
      ]
    }
  },
  {
    "key": "our-portfolio-tax-document-automation",
    "path": "/our-portfolio/tax-document-automation",
    "metaTitle": "Tax Document Automation & OCR Case Study | Onyxera Tech",
    "metaDescription": "See how a tax team reduced document processing time by 80% with OCR, form classification, human review and data transfer into Drake tax software.",
    "h1": "How a tax team cut document processing time by 80%",
    "intro": [
      "Before an accountant could review a client’s figures, someone had to open the files, identify each form, organise the pages and enter the information into the tax software. A single upload could contain several documents that needed different treatment.",
      "We built a workflow that handles the repeatable parts of this preparation and flags uncertain entries for staff. The key decision was which entries could move on and which needed another look."
    ],
    "buttons": [],
    "sections": [
      {
        "title": "First, work out what each file contains",
        "blocks": [
          {
            "paras": [
              {
                "text": "A file name rarely tells the whole story. One PDF can contain a tax form followed by a receipt, while pages from a single document can arrive in separate uploads."
              },
              {
                "text": "The workflow identifies forms, invoices, receipts and other financial records. Configurable rules let the system split a bundle, group related pages, merge files and rename the results. That gives the team an organised set of documents to work with when a batch arrives."
              }
            ]
          }
        ]
      },
      {
        "title": "Turning a scanned page into a usable record",
        "blocks": [
          {
            "paras": [
              {
                "text": "Optical character recognition (OCR) converts the text on an image into data the system can read. The next task is deciding where that information belongs. A document can contain several dates and amounts, each with a different purpose."
              },
              {
                "text": "We combined OCR, machine learning, language processing and handwriting recognition to identify relevant information and place it into structured fields. The processing tools included Tesseract and Azure Cognitive Services."
              }
            ]
          }
        ]
      },
      {
        "title": "Deciding when someone needs to check a value",
        "blocks": [
          {
            "paras": [
              {
                "text": "A clear scan and a handwritten correction deserve different levels of attention. The workflow uses confidence scores, validation and checks for unusual values to flag entries that need a person’s judgement."
              },
              {
                "text": "The team can review exceptions while routine files continue through the process. The workflow also records processing activity so staff can follow what happened to a document."
              }
            ]
          }
        ]
      },
      {
        "title": "Moving the information into Drake",
        "blocks": [
          {
            "paras": [
              {
                "text": "The integration passes structured information into Drake tax software, reducing the need to retype figures after sorting the files. The professionals preparing the return retain responsibility for reviewing the information and deciding how to use it."
              }
            ]
          }
        ]
      },
      {
        "title": "Results from the project report",
        "blocks": [
          {
            "paras": [
              {
                "text": "The project report recorded an 80% reduction in processing time and an accuracy rate above 99% for the document workflow. These measures cover document preparation. The team still reviews exceptions and completes the tax work."
              }
            ]
          }
        ]
      }
    ],
    "faqs": [],
    "cta": {
      "title": "Which documents take your team the longest?",
      "text": [
        "Tell us about the forms you receive, the fields staff retype and the exceptions they look for. Our [business process automation team](/services/ai-automation-integration/business-process-automation) can scope a first workflow using anonymised samples."
      ],
      "buttons": [
        {
          "label": "Discuss document automation",
          "href": "/contact"
        },
        {
          "label": "Explore the ERP integration case study",
          "href": "/our-portfolio/erp-integration-automation"
        }
      ]
    }
  },
  {
    "key": "our-portfolio-customer-portal-security-assessment",
    "path": "/our-portfolio/customer-portal-security-assessment",
    "metaTitle": "Customer Portal & API Security Case Study | Onyxera Tech",
    "metaDescription": "See how a professional services firm reviewed customer access and portal APIs, prioritised security issues and verified fixes before expansion.",
    "h1": "Reviewing customer portal security before expansion",
    "intro": [
      "Customers of a professional services firm could sign in, view their account information and submit requests online. The firm planned to expand the portal. Before giving more people access, it wanted to know whether the existing permissions kept customer information within the right accounts.",
      "Onyxera Tech assessed the portal and the APIs behind it. We gave the development team a prioritised set of findings and checked the fixes made in response."
    ],
    "buttons": [],
    "sections": [
      {
        "title": "What should a signed-in customer be able to do?",
        "blocks": [
          {
            "paras": [
              {
                "text": "Signing in establishes who a customer is. The next decision is what that person can see or change. For this portal, the distinction mattered every time a customer opened an account page or sent a request."
              },
              {
                "text": "We reviewed those customer journeys alongside the services that handled the data. This gave the business a way to connect a technical finding to a familiar task and understand what could be affected."
              }
            ]
          }
        ]
      },
      {
        "title": "What the assessment covered",
        "blocks": [
          {
            "sub": "Accounts and permissions",
            "paras": [
              {
                "text": "We reviewed sign-in and session controls together with the access assigned to different roles. We considered how those permissions applied across the portal and its underlying APIs."
              }
            ]
          },
          {
            "sub": "Customer requests and information",
            "paras": [
              {
                "text": "The review covered how the application handled submitted information and whether sensitive data could become visible beyond its intended audience. We also assessed application dependencies and common web security risks."
              }
            ]
          }
        ]
      },
      {
        "title": "How the team used the findings",
        "blocks": [
          {
            "paras": [
              {
                "text": "The assessment identified weaknesses that could have allowed access to restricted functions or sensitive information. For each issue, we explained the severity and potential business impact so the client could decide which work needed priority."
              },
              {
                "text": "Developers received the supporting technical evidence and recommended changes in a private report. The remediation plan linked the findings to the work needed before the expansion. This gave managers a way to follow progress while developers worked through the details."
              }
            ]
          }
        ]
      },
      {
        "title": "What changed before expansion",
        "blocks": [
          {
            "paras": [
              {
                "text": "The development team addressed the identified weaknesses. We verified the fixes within the assessment scope, giving the firm clearer access controls and a record of the work completed ahead of the planned rollout."
              },
              {
                "text": "For future changes, the same question remains useful. When a new feature is introduced, which customers and staff should be able to use it?"
              }
            ]
          }
        ]
      }
    ],
    "faqs": [],
    "cta": {
      "title": "Preparing to add customers or features?",
      "text": [
        "Our [application security team](/services/cybersecurity-data-protection/application-security) can review customer journeys, permissions and supporting APIs. See how a [separate application assessment](/our-portfolio/web-application-penetration-testing) approached a system with several staff roles and external integrations."
      ],
      "buttons": [
        {
          "label": "Discuss a portal security review",
          "href": "/contact"
        },
        {
          "label": "Browse all projects",
          "href": "/our-portfolio"
        }
      ]
    }
  },
  {
    "key": "our-portfolio-cloud-security-assessment",
    "path": "/our-portfolio/cloud-security-assessment",
    "metaTitle": "SaaS Cloud Security Assessment Case Study | Onyxera Tech",
    "metaDescription": "See how a SaaS team reviewed permissions, cloud settings and logging, then prioritised changes to reduce exposure and improve visibility.",
    "h1": "A cloud security review for a growing SaaS platform",
    "intro": [
      "When this SaaS provider moved its business platform to the cloud, the environment continued to grow. New users needed access. Services connected to one another. External integrations brought their own permissions.",
      "The team faced a practical question. Which access was still necessary, and where should it make changes first? Onyxera Tech reviewed the accounts and the infrastructure together so the provider could set priorities across the whole environment."
    ],
    "buttons": [],
    "sections": [
      {
        "title": "Why an account list only told part of the story",
        "blocks": [
          {
            "paras": [
              {
                "text": "A list of administrators can tell a team who holds elevated privileges. It says little about the resources those accounts control, the access granted to a connected service or the activity a team can review afterwards."
              },
              {
                "text": "The provider had concerns about broad permissions, inconsistent policies and gaps in monitoring. To understand how those issues related to one another, we looked at seven areas across three parts of the environment."
              }
            ]
          }
        ]
      },
      {
        "title": "What we reviewed",
        "blocks": [
          {
            "sub": "People and privileges",
            "paras": [
              {
                "text": "We examined user permissions, privileged accounts and the policies governing access. The aim was to understand how closely the access people held matched the responsibilities they had."
              }
            ]
          },
          {
            "sub": "Services and external connections",
            "paras": [
              {
                "text": "We reviewed cloud configuration, resources visible to the public and connections to third parties. A customer-facing service and an internal resource serve different audiences. Those intended uses helped frame the review of what needed to be accessible."
              }
            ]
          },
          {
            "sub": "Logs and monitoring",
            "paras": [
              {
                "text": "We looked at the activity the team could see across its environment. If a permission changed, what information would be available to understand the change? That question connected the access review to the team’s day-to-day monitoring needs."
              }
            ]
          }
        ]
      },
      {
        "title": "How the team decided what to fix first",
        "blocks": [
          {
            "paras": [
              {
                "text": "We organised the improvement plan around identity, access, infrastructure, monitoring and remediation. Issues with the greatest potential impact took priority. The client addressed those first, then continued improving access management and monitoring."
              },
              {
                "text": "The result was tighter control over access, less unnecessary exposure and a clearer view of activity across the cloud environment. The plan also gave the team a useful reference for future changes to users, services and integrations."
              }
            ]
          }
        ]
      }
    ],
    "faqs": [],
    "cta": {
      "title": "Has your cloud environment outgrown its access policies?",
      "text": [
        "Our [cloud security specialists](/services/cybersecurity-data-protection/cloud-security) can review your current environment alongside the people and services that use it. If the immediate concern is who holds which permissions, explore our [identity and access management services](/services/cybersecurity-data-protection/identity-access-management)."
      ],
      "buttons": [
        {
          "label": "Discuss a cloud review",
          "href": "/contact"
        },
        {
          "label": "View more projects",
          "href": "/our-portfolio"
        }
      ]
    }
  },
  {
    "key": "our-portfolio-web-application-penetration-testing",
    "path": "/our-portfolio/web-application-penetration-testing",
    "metaTitle": "Web Application Penetration Test Case Study | Onyxera Tech",
    "metaDescription": "How a business services team connected access and application logic findings to operational risk, prioritised fixes and arranged retesting.",
    "h1": "How a web application penetration test helped prioritise fixes",
    "intro": [
      "A business services company relied on a custom web application for internal operations and customer information. Each new role and integration had changed what the application could do. Before the next round of development, the company needed to understand which weaknesses could affect the business.",
      "We carried out a penetration test across ten areas of the application. We then mapped each finding to the business functions it could affect so the team could decide what to fix first."
    ],
    "buttons": [],
    "sections": [
      {
        "title": "Looking at the application as a business process",
        "blocks": [
          {
            "paras": [
              {
                "text": "A member of staff may be allowed to prepare a request, while a manager has authority to approve it. In a system with several roles, each person’s permissions need to reflect where their part of the process ends."
              },
              {
                "text": "That distinction illustrates why the assessment covered business rules as well as account access. The client needed to know how the application handled decisions once a user was signed in."
              }
            ]
          }
        ]
      },
      {
        "title": "What the review included",
        "blocks": [
          {
            "paras": [
              {
                "lead": "Accounts and roles",
                "text": "We assessed sign-in, session handling, user roles and the rules that determine which actions each person can take."
              },
              {
                "lead": "Information handling",
                "text": "We reviewed how the application received input, handled files and protected sensitive information."
              },
              {
                "lead": "Business processes and connections",
                "text": "We assessed the application’s business logic, its APIs and the third-party services connected to it."
              }
            ]
          }
        ]
      },
      {
        "title": "Making the findings useful to two audiences",
        "blocks": [
          {
            "paras": [
              {
                "text": "Testing identified weaknesses in application logic and access controls. Management needed to understand which operations or customer information could be affected. Developers needed enough detail to address each issue and check the change."
              },
              {
                "text": "We prepared an executive risk summary alongside the penetration test report. The technical findings included supporting evidence and recommended fixes. A prioritised plan brought the two views together so the business could decide how to sequence the work."
              }
            ]
          }
        ]
      },
      {
        "title": "What happened after the report",
        "blocks": [
          {
            "paras": [
              {
                "text": "The client addressed the identified weaknesses. The engagement included retesting after remediation, giving the team a way to check the changes against the original findings before continuing development."
              },
              {
                "text": "The results relate to the application as assessed. A later release that changes user roles or adds another integration gives the team a reason to revisit the affected controls."
              }
            ]
          }
        ]
      }
    ],
    "faqs": [],
    "cta": {
      "title": "Planning your next release?",
      "text": [
        "Our [penetration testing team](/services/cybersecurity-data-protection/penetration-testing) can help define a review around the operations you rely on. For a customer-facing example, see the [portal and API assessment](/our-portfolio/customer-portal-security-assessment).",
        "Mobile App Development",
        "Cybersecurity",
        "SEO"
      ],
      "buttons": [
        {
          "label": "Discuss an application review",
          "href": "/contact"
        },
        {
          "label": "Explore all case studies",
          "href": "/our-portfolio"
        }
      ]
    }
  },
  {
    "key": "platforms",
    "path": "/platforms",
    "metaTitle": "Compare CRM, ERP & Ecommerce Platforms | Onyxera Tech",
    "metaDescription": "Compare GoHighLevel, Odoo, ERPNext and Shopify by workflow, cost and integration needs. See which platform fits your sales, stock or online store.",
    "h1": "Which business software platform fits your team?",
    "intro": [
      "A missed enquiry, an oversold product and an invoice that takes three people to check can all look like software problems. Each calls for a different starting point.",
      "At Onyxera Tech, we help you compare GoHighLevel, Odoo, ERPNext and Shopify using a piece of work your team handles every day. Bring an enquiry, an order or a stock discrepancy. We’ll help you work out which system should handle it and what you can keep."
    ],
    "buttons": [
      {
        "label": "Talk through your software options",
        "href": "/contact"
      }
    ],
    "sections": [
      {
        "title": "Compare four platforms by the job you need to do",
        "blocks": [
          {
            "sub": "GoHighLevel for enquiries and appointments",
            "href": "/platforms/gohighlevel",
            "paras": [
              {
                "text": "Choose a customer relationship management system (CRM) when the hard part is following up. GoHighLevel brings forms, conversations, calendars and sales opportunities together. A sales manager can see which quotes need a call today and which customers have already booked."
              }
            ]
          },
          {
            "sub": "Odoo for sales, purchasing and stock",
            "href": "/platforms/odoo-erp",
            "paras": [
              {
                "text": "Consider Odoo when several departments need the same order information. Its business apps can connect the quote a customer accepts with the stock available to dispatch, the supplier order due next week and the invoice finance will raise."
              }
            ]
          },
          {
            "sub": "Frappe ERPNext for operations and custom records",
            "href": "/platforms/frappe-erpnext",
            "paras": [
              {
                "text": "Shortlist ERPNext when you want an open-source enterprise resource planning (ERP) system. A manufacturer can track materials and finished goods, while a service team can trace a serialised item through to a warranty claim. Frappe provides the tools to extend those records."
              }
            ]
          },
          {
            "sub": "Shopify for online retail",
            "href": "/platforms/shopify-development-services",
            "paras": [
              {
                "text": "Start with Shopify when customers need an easier way to find products, select options and pay online. A retailer can manage the catalogue and orders in Shopify while connecting an existing warehouse or accounting system behind the store."
              }
            ]
          }
        ]
      },
      {
        "title": "When two systems make sense",
        "blocks": [
          {
            "paras": [
              {
                "text": "Consider a retailer that sells online and supplies trade customers. Shopify handles the online checkout. The warehouse also needs to reserve products for wholesale orders, so it keeps the stock record in an ERP."
              },
              {
                "text": "Before connecting the two, agree what the store can offer for sale. If the warehouse holds 40 units and has committed 12 to a trade order, the online store may have only 28 to offer. A returned item may need inspection before it goes back on sale."
              },
              {
                "text": "These decisions shape the [integration between your systems](/services/ai-automation-integration/system-integration). They also give the team a practical way to test a connector before relying on it for live orders."
              }
            ]
          }
        ]
      },
      {
        "title": "What to compare before you commit",
        "blocks": [
          {
            "sub": "The work your team does twice",
            "paras": [
              {
                "text": "Trace a recent transaction. Where did someone copy a reference into another system, call a colleague or open a spreadsheet to check a figure? A change to your current setup might remove that step."
              }
            ]
          },
          {
            "sub": "The cost of running the system",
            "paras": [
              {
                "text": "Compare subscriptions, hosting, paid apps and usage charges alongside migration, training and support. Include the time your staff will spend maintaining product data, user access and workflows."
              }
            ]
          },
          {
            "sub": "The first release",
            "paras": [
              {
                "text": "Pick one process a team can complete from start to finish. Ask the people who do the work to try a normal transaction and an exception, such as a cancelled booking or a partial return."
              }
            ]
          }
        ]
      },
      {
        "title": "Services that support your platform",
        "blocks": [
          {
            "paras": [
              {
                "text": "Our [development team](/custom-development-solutions) can connect tools or build missing features. A [cybersecurity review](/cybersecurity-solutions) helps define who needs access. Once a customer journey works, [SEO](/seo-services) and [digital marketing](/digital-marketing-services) can bring people to the relevant page and show which enquiries progress."
              }
            ]
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "How do we choose between Odoo and ERPNext?",
        "a": "Demonstrate the same order in both. Compare how much comes as standard, how easily staff can correct a mistake and who will look after integrations and upgrades. Include both hosted and self-managed costs where applicable."
      },
      {
        "q": "Can we keep our existing ERP?",
        "a": "Often, yes. In one [ERP integration project](/our-portfolio/erp-integration-automation), we connected shipping, Outlook and document processing while the client continued to use its existing business system."
      },
      {
        "q": "What affects the rollout date?",
        "a": "Data quality, the number of connected systems and the time staff can give to testing all matter. A trial import usually exposes problems with old records early enough to plan around them."
      }
    ],
    "cta": {
      "title": "Bring one process to the conversation",
      "text": [
        "Tell us what starts it, where it slows down and what a good result would look like. We’ll help you decide whether to improve a tool, connect two systems or start fresh."
      ],
      "buttons": [
        {
          "label": "Ask for a platform recommendation",
          "href": "/contact"
        },
        {
          "label": "See our project portfolio",
          "href": "/our-portfolio"
        }
      ]
    },
    "faqTitle": "Questions about choosing a platform"
  },
  {
    "key": "platforms-gohighlevel",
    "path": "/platforms/gohighlevel",
    "metaTitle": "GoHighLevel CRM for Leads & Bookings | Onyxera Tech",
    "metaDescription": "See how GoHighLevel CRM handles repeat enquiries, separate quotes, bookings and follow-up. Compare costs and decide where your team needs automation.",
    "h1": "GoHighLevel CRM for enquiries, quotes and bookings",
    "intro": [
      "One customer wants a quote for two locations. They accept the first and ask you to call back about the second next month. If your CRM marks the whole customer as “won”, who remembers the second call?",
      "GoHighLevel, also called HighLevel or GHL, brings contact records, sales pipelines, calendars and messages together. Onyxera Tech helps you decide how to organise those records so staff can see what each customer still needs."
    ],
    "buttons": [
      {
        "label": "Discuss your CRM with us",
        "href": "/contact"
      }
    ],
    "sections": [
      {
        "title": "One customer can have more than one sale",
        "blocks": [
          {
            "sub": "Keep the conversation together",
            "paras": [
              {
                "text": "The contact record holds the person’s details. When an enquiry comes in through a website form or campaign landing page, your team needs enough context to recognise a returning customer and pick up the conversation."
              }
            ]
          },
          {
            "sub": "Give each quote its own next step",
            "paras": [
              {
                "text": "An opportunity represents a potential sale. HighLevel can support [multiple opportunities for one contact](https://help.gohighlevel.com/support/solutions/articles/48001066144) in the same pipeline when that setting is enabled. Each location in our example can have its own quote value, stage and owner."
              },
              {
                "text": "A useful name might include the service and suburb. Now a manager can see which job went ahead and which one needs a call without opening every message."
              }
            ]
          },
          {
            "sub": "Check what the customer receives",
            "paras": [
              {
                "text": "With two open opportunities, the same person could qualify for two sets of reminders. We review the [workflow settings](https://help.gohighlevel.com/support/solutions/articles/48001239875-workflow-settings-overview/) for each deal, decide which messages should go to staff and check that a reply reaches someone who can act on it."
              }
            ]
          }
        ]
      },
      {
        "title": "Where automation earns its place",
        "blocks": [
          {
            "paras": [
              {
                "text": "A booking link helps someone who is ready to choose a time. Someone asking whether a job is possible may need an answer from a specialist first. Your form can collect the details that help the team tell those enquiries apart."
              },
              {
                "text": "For a confirmed appointment, a reminder can include the time and a way to reschedule. For a quote awaiting a decision, a task for the account owner may be more useful. Email and SMS preferences should carry through both journeys."
              },
              {
                "text": "If you use an AI chat or voice assistant, start with routine questions about availability and services. Give customers an easy route to a person for a revised quote, a complaint or an unusual request."
              }
            ]
          }
        ]
      },
      {
        "title": "Which campaigns bring in work?",
        "blocks": [
          {
            "paras": [
              {
                "text": "Imagine a prospect first finds you through an advertisement and returns through a newsletter. HighLevel’s [first and latest attribution](https://help.gohighlevel.com/support/solutions/articles/48001219997) can help explain those two visits where tracking is available. The sales pipeline tells you what happened to the enquiry."
              },
              {
                "text": "Review contacts, booked appointments and accepted quotes separately. In our two-location example, one contact produced two potential jobs and one confirmed sale. Each figure answers a different question about your marketing."
              }
            ]
          }
        ]
      },
      {
        "title": "When GoHighLevel makes sense",
        "blocks": [
          {
            "paras": [
              {
                "text": "Service businesses, consultants and agencies often benefit when the next step is a conversation, an appointment or a proposal. If your hardest problem is reserving stock or planning purchases, compare [Odoo](/platforms/odoo-erp) and [ERPNext](/platforms/frappe-erpnext). You can keep the CRM for sales and pass confirmed work to an operations system."
              }
            ]
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "Can we keep our website and forms?",
        "a": "Yes, where the connection supports the fields you need. Test a real enquiry path with sample data, including the campaign source, requested service and contact preferences. Check what reaches the CRM when a field is missing."
      },
      {
        "q": "Can we bring our old pipeline across?",
        "a": "Start with a sample export of contacts and open opportunities. Match owners and stages, review duplicate records and preserve opt-outs. Keep old or closed records separate from active follow-up until you’ve checked the import."
      },
      {
        "q": "How much should we budget?",
        "a": "Allow for the subscription, messaging and calling usage, optional AI features and the work involved in setup. A useful estimate starts with monthly enquiry volume, the number of teams and the tools you need to connect."
      }
    ],
    "cta": {
      "title": "See how your sales process would work in GHL",
      "text": [
        "Bring a recent enquiry and the steps it took to reach a decision. Our [GoHighLevel setup service](/services/erp-crm-business-systems/gohighlevel) covers configuration, testing and handover. We can also review an existing account where follow-up has become difficult to manage."
      ],
      "buttons": [
        {
          "label": "Request a GoHighLevel review",
          "href": "/contact"
        },
        {
          "label": "Compare all platforms",
          "href": "/platforms"
        }
      ]
    },
    "faqTitle": "Questions before choosing GoHighLevel"
  },
  {
    "key": "platforms-odoo-erp",
    "path": "/platforms/odoo-erp",
    "metaTitle": "Odoo ERP for Sales, Stock & Purchasing | Onyxera Tech",
    "metaDescription": "See how Odoo ERP connects stock forecasts, sales orders, purchasing and finance. Compare apps, hosting and integration costs before planning a rollout.",
    "h1": "Odoo ERP for sales, inventory and purchasing",
    "intro": [
      "Your warehouse has 30 units on the shelf. Another customer has already ordered 24 of them. A supplier is due to deliver 20 more on Friday. Can your sales team promise 12 units for Wednesday?",
      "Odoo ERP connects sales, purchasing, inventory and accounting. With the right records in place, your team can check what’s due in, what’s going out and which delivery date it can offer while the customer is still on the phone."
    ],
    "buttons": [
      {
        "label": "Talk to an Odoo consultant",
        "href": "/contact"
      }
    ],
    "sections": [
      {
        "title": "How Odoo helps you make a delivery promise",
        "blocks": [
          {
            "sub": "Read the forecast alongside the stock count",
            "paras": [
              {
                "text": "In this example, six units remain available for Wednesday if the first order takes priority. Friday’s delivery could cover the balance, provided it arrives on time. Sales can offer a split shipment, check another location or agree a later date."
              },
              {
                "text": "For products with tracked inventory, Odoo’s [forecasted report](https://www.odoo.com/documentation/19.0/applications/inventory_and_mrp/inventory/warehouses_storage/reporting/forecast.html) shows how expected receipts and outgoing commitments affect stock over time. Staff can look at the orders behind a shortage before asking a buyer to place another order."
              }
            ]
          },
          {
            "sub": "Give purchasing time to act",
            "paras": [
              {
                "text": "For regularly stocked products, a buyer can set [reordering rules](https://www.odoo.com/documentation/19.0/applications/inventory_and_mrp/purchase/products/reordering.html) around minimum and maximum quantities. A slow-moving spare part might warrant a manual decision. For a fast-selling line, the supplier’s lead time and pack size could change how much you order."
              }
            ]
          },
          {
            "sub": "Keep finance informed",
            "paras": [
              {
                "text": "When the order ships in stages, the invoice needs to reflect the billing terms. Agree which products you bill on order and which you bill on delivery. Finance should be able to trace the invoiced quantity back to the relevant sale or dispatch."
              }
            ]
          }
        ]
      },
      {
        "title": "Which Odoo apps belong in your first release?",
        "blocks": [
          {
            "sub": "Wholesale and distribution",
            "paras": [
              {
                "text": "Combine Sales, Inventory and Purchase when availability and supplier dates drive daily decisions. Add CRM if your team also needs to track deals before customers commit. Include Accounting when finance is ready to agree how invoices and balances will move."
              }
            ]
          },
          {
            "sub": "Manufacturing and assembly",
            "paras": [
              {
                "text": "Add Manufacturing when a finished product depends on components. Test a product where one missing part can delay the whole job. Ask the planner to identify the shortage and the sales team to explain its effect on the delivery date."
              }
            ]
          },
          {
            "sub": "Project and field services",
            "paras": [
              {
                "text": "A service business might start with Sales and Project. An accepted proposal can define the work to schedule, the person responsible and the milestone that allows billing. Consider Field Service or Helpdesk when on-site work or support requests need their own records."
              }
            ]
          }
        ]
      },
      {
        "title": "What affects the cost of Odoo?",
        "blocks": [
          {
            "paras": [
              {
                "text": "Start with the people who need access and the apps they will use. Then check edition, hosting and integration requirements against [Odoo’s current plans](https://www.odoo.com/pricing). An external application that needs API access or a custom module can affect the plan and hosting options."
              },
              {
                "text": "Budget separately for cleaning product records, bringing over balances, training staff and maintaining any custom code. If you’re comparing open-source ERP options, run the same order through [Frappe ERPNext](/platforms/frappe-erpnext) and price the ongoing support for each."
              }
            ]
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "Can we connect our Shopify store?",
        "a": "Yes, subject to the connector and your Odoo setup. Agree which system owns stock availability, where cancellations are recorded and how a refund reaches accounts. Test a return as well as a sale before switching on automatic updates."
      },
      {
        "q": "Can we improve an existing Odoo system?",
        "a": "Yes. If the forecast looks wrong, we can trace one item through its receipts, reservations and dispatches. Old open orders or an incorrect unit of measure may explain why staff still rely on a spreadsheet."
      },
      {
        "q": "Can we introduce Odoo one department at a time?",
        "a": "Yes. Name the person responsible for each handover while the systems run side by side. If finance stays in another application, agree how the team will reconcile invoices and credits before moving the next department."
      }
    ],
    "cta": {
      "title": "Try Odoo with a difficult order",
      "text": [
        "Bring an example where the date you promised and the date you could deliver were different. Our [Odoo implementation team](/services/erp-crm-business-systems/odoo-erp) can use it to identify the apps, data and connections you need first."
      ],
      "buttons": [
        {
          "label": "Plan an Odoo discussion",
          "href": "/contact"
        },
        {
          "label": "Compare business platforms",
          "href": "/platforms"
        }
      ]
    },
    "faqTitle": "Questions buyers ask about Odoo"
  },
  {
    "key": "platforms-frappe-erpnext",
    "path": "/platforms/frappe-erpnext",
    "metaTitle": "Frappe ERPNext for Stock & Service | Onyxera Tech",
    "metaDescription": "Explore ERPNext for purchasing, inventory, manufacturing and after-sales service. See how Frappe supports custom records and what to budget for hosting.",
    "h1": "Frappe ERPNext for inventory and after-sales service",
    "intro": [
      "A customer rings about a faulty pump. Your team has sold them six identical units over three years. Which one needs attention, when did it leave the warehouse and what happened the last time someone serviced it?",
      "ERPNext is open-source business software that connects purchasing, stock, manufacturing, sales and accounts. For businesses that support equipment after the sale, one of its most useful features is the ability to follow an individual unit through those records."
    ],
    "buttons": [
      {
        "label": "Explore ERPNext with Onyxera Tech",
        "href": "/contact"
      }
    ],
    "sections": [
      {
        "title": "Follow one unit from delivery to repair",
        "blocks": [
          {
            "sub": "Receive the right stock",
            "paras": [
              {
                "text": "When goods arrive, the receiving team can check them against the purchase order. A [purchase receipt](https://docs.frappe.io/erpnext/purchase-receipt) can separate accepted and rejected quantities. If two units arrive damaged, the team can record the full delivery while keeping those two out of saleable stock."
              }
            ]
          },
          {
            "sub": "Keep a history for each unit",
            "paras": [
              {
                "text": "An item code tells you the model. A [serial number](https://docs.frappe.io/erpnext/serial-no.html) identifies the particular pump. For serialised products, the team can connect a unit to its stock transactions and customer delivery. That distinction matters when two identical units have different service histories."
              }
            ]
          },
          {
            "sub": "Give support a starting point",
            "paras": [
              {
                "text": "With warranty details recorded, a [warranty claim](https://docs.frappe.io/erpnext/warranty-claim) can bring up information linked to the serial number. The support team can record the issue, arrange a maintenance visit where needed and capture how the problem was resolved. The next person handling the call has a record to work from."
              }
            ]
          }
        ]
      },
      {
        "title": "What’s the difference between ERPNext and Frappe?",
        "blocks": [
          {
            "paras": [
              {
                "text": "ERPNext is the application your staff use. The Frappe Framework is the software underneath it that developers use to build and extend business applications. The difference matters when you decide how much to customise."
              },
              {
                "text": "Suppose technicians need to record where each pump is installed. An extra field may be enough. If every site visit requires its own readings, photos, review and next inspection date, a separate record may be easier to maintain. Frappe calls this kind of record a [DocType](https://docs.frappe.io/erpnext/doctype)."
              },
              {
                "text": "We look first at what ERPNext already supports. A custom application makes sense when the extra process needs a life of its own and someone will maintain it through future upgrades."
              }
            ]
          }
        ]
      },
      {
        "title": "Where else can ERPNext help?",
        "blocks": [
          {
            "paras": [
              {
                "text": "A manufacturer can connect components and work orders to finished goods. A distributor can follow a purchase through receipt and supplier invoicing. Finance can match stock movements and invoices against familiar transactions before relying on a new report."
              },
              {
                "text": "If a separate team needs a sales workspace, employee records or a support queue, we can assess Frappe CRM, HR or Helpdesk alongside ERPNext. Agree which application owns the customer record before adding another one."
              }
            ]
          }
        ]
      },
      {
        "title": "Hosting, support and the cost of ownership",
        "blocks": [
          {
            "paras": [
              {
                "text": "ERPNext’s open-source licence lets you run the software without a per-user software fee. [Frappe’s pricing guide](https://frappe.io/erpnext/pricing) separates hosting and implementation. Allow for migration, configuration, upgrades and ongoing support as well."
              },
              {
                "text": "With managed hosting, check the backup and support arrangements included in your plan. With self-hosting, decide who will monitor the system, apply updates and test recovery. Those responsibilities matter as much as the monthly cost."
              }
            ]
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "Do we need to track every item by serial number?",
        "a": "No. Individual tracking makes sense when you need a unit’s history. Lower-value consumables may need only quantities, while a production batch may be the useful reference for other products."
      },
      {
        "q": "Can we import existing stock and service records?",
        "a": "The quality of the references matters. Try matching a sample of serial numbers to items, customers and delivery dates. Flag gaps before importing old records so staff know which history they can rely on."
      },
      {
        "q": "How should we compare ERPNext with Odoo?",
        "a": "Ask both teams to demonstrate a return and a service request using the same product. Compare standard features, changes required and ongoing support. See how [Odoo handles sales and stock](/platforms/odoo-erp)."
      }
    ],
    "cta": {
      "title": "Test ERPNext with a product you already sell",
      "text": [
        "Our [ERPNext and Frappe team](/services/erp-crm-business-systems/frappe-erpnext) can walk through a purchase, delivery and service request with you. Bring an anonymised example and the report your team needs at the end."
      ],
      "buttons": [
        {
          "label": "Discuss an ERPNext project",
          "href": "/contact"
        },
        {
          "label": "Compare all platforms",
          "href": "/platforms"
        }
      ]
    },
    "faqTitle": "Questions about adopting ERPNext"
  },
  {
    "key": "platforms-shopify-development-services",
    "path": "/platforms/shopify-development-services",
    "metaTitle": "Shopify Development Services & Migration | Onyxera Tech",
    "metaDescription": "Plan a Shopify build, redesign or migration. Explore theme choices, product filters, checkout testing, SEO redirects and connections to stock systems.",
    "h1": "Shopify development services for online stores",
    "intro": [
      "A shopper finds the jacket they want on their phone. They choose navy, tap their size and discover it’s sold out. By the time they return to the collection, they’ve lost their filters.",
      "At Onyxera Tech, we design and develop Shopify stores around the decisions people make as they shop. We help retailers launch a first store, move an existing catalogue or fix the parts of a buying journey where customers get stuck."
    ],
    "buttons": [
      {
        "label": "Discuss your Shopify store",
        "href": "/contact"
      }
    ],
    "sections": [
      {
        "title": "Where does your store need work?",
        "blocks": [
          {
            "sub": "Launching a new store",
            "paras": [
              {
                "text": "Start with a small selection of representative products. Include the item with the most options, one that needs special delivery and a bestseller customers search for by name. These products tell us what your theme, navigation and checkout need to support."
              }
            ]
          },
          {
            "sub": "Improving an existing store",
            "paras": [
              {
                "text": "If shoppers visit a product but rarely add it to their basket, we examine the page on mobile. Can they choose an available option, see when it will arrive and understand returns? A change to one template can be a better first investment than a full redesign."
              }
            ]
          },
          {
            "sub": "Moving to Shopify",
            "paras": [
              {
                "text": "We map products, variants, collections, customer records and important URLs before planning the move. A trial import shows what transfers cleanly and which records need another approach. We also check how orders placed during the changeover will reach fulfilment."
              }
            ]
          }
        ]
      },
      {
        "title": "Make the catalogue easier to shop",
        "blocks": [
          {
            "sub": "Use the words customers recognise",
            "paras": [
              {
                "text": "A supplier may call a colour “Midnight 04”. Customers looking for a navy jacket need to find it under blue. We can keep the precise product name and group related colours in a useful filter."
              },
              {
                "text": "Shopify’s [Search & Discovery filters](https://help.shopify.com/en/manual/online-store/storefront-search/search-and-discovery-filters) work with compatible themes. We check the product data and theme together, then test combinations such as colour, size and availability against what a customer can actually buy."
              }
            ]
          },
          {
            "sub": "Choose a theme your team can manage",
            "paras": [
              {
                "text": "A configurable theme can suit a straightforward catalogue. Custom sections become useful when customers need a fit guide, a compatibility check or detailed product comparisons. We show your team how to update common sections when a new range arrives."
              }
            ]
          },
          {
            "sub": "Check the cost of each app",
            "paras": [
              {
                "text": "Reviews, bundles and subscriptions can earn their place. Before adding an app, we check what the theme already does, what the app costs each month and how it affects page speed and the work of managing orders."
              }
            ]
          }
        ]
      },
      {
        "title": "Protect the path from search to dispatch",
        "blocks": [
          {
            "paras": [
              {
                "text": "For a migration, we map valuable old pages to the closest new destinations, update internal links and check redirects. Our [ecommerce SEO team](/services/seo-search-visibility/ecommerce-seo) monitors search visibility and missing pages after launch so issues can be investigated while the old URL list is still available."
              },
              {
                "text": "A [test order](https://help.shopify.com/en/manual/checkout-settings/test-orders) checks shipping options, notifications and inventory changes. If a warehouse system controls stock, we also follow a cancellation or return through both systems. Staff need to know when an item is available to sell again."
              }
            ]
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "How long will the project take and what will it cost?",
        "a": "A theme adjustment has a different scope from a full migration. Product count, variant complexity, custom features, apps and integrations shape the estimate. We separate build costs from recurring platform and app fees."
      },
      {
        "q": "Can you connect Shopify to our ERP?",
        "a": "Yes, where the systems support the required data exchange. We map product identifiers, order status, stock updates and refunds. Our [API integration team](/services/software-application-development/api-software-integration) can review any gaps in an existing connector."
      },
      {
        "q": "How do we know whether a redesign helped?",
        "a": "Compare product views, add-to-basket activity, checkout starts and purchases for similar periods and traffic sources. Our [conversion rate optimisation service](/services/digital-marketing-growth/conversion-rate-optimization) can help investigate where performance differs between devices or product ranges."
      }
    ],
    "cta": {
      "title": "Show us one product that’s hard to buy",
      "text": [
        "Share a product link and tell us what customers ask before they order. We’ll use it to scope the first improvement, from a collection filter to a full [ecommerce build](/services/software-application-development/ecommerce-development)."
      ],
      "buttons": [
        {
          "label": "Request a Shopify consultation",
          "href": "/contact"
        },
        {
          "label": "Compare platforms",
          "href": "/platforms"
        }
      ]
    },
    "faqTitle": "Questions about Shopify development"
  }
];
