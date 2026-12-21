/* Pictures for the portfolio and platform pages. The files already sit in /public;
   the copy that goes beside each one comes from the client's document. */
export type CaseFigure = { src: string; width: number; height: number; alt: string; caption?: string };

/** `hero` fills the top of a page; `at` keys a heading (a section or a sub-heading) to the pictures shown under its text. */
export const caseFigures: Record<string, { hero?: CaseFigure; at: Record<string, CaseFigure[]> }> = {
  "mobile-amusements": {
    "at": {
      "Clearing the crawl errors": [
        {
          "src": "/images/work/mobile-amusements/proof/before-ahrefs-site-audit.webp",
          "width": 1600,
          "height": 740,
          "alt": "Ahrefs Site Audit overview for mobileamusements.com.au showing a health score of 57",
          "caption": "Health score 57 (Fair), with 36 errors, 28 warnings and 36 URLs carrying errors."
        },
        {
          "src": "/images/work/mobile-amusements/proof/after-ahrefs-site-audit.webp",
          "width": 1600,
          "height": 733,
          "alt": "Ahrefs Site Audit overview showing a health score of 100",
          "caption": "Health score 100 (Excellent). Errors down to 0, and all 84 crawled URLs error free."
        }
      ],
      "Making image-heavy pages easier to load": [
        {
          "src": "/images/work/mobile-amusements/1.webp",
          "width": 1200,
          "height": 750,
          "alt": "A Mobile Amusements ferris wheel set up at an event in South Australia"
        },
        {
          "src": "/images/work/mobile-amusements/proof/before-gtmetrix.webp",
          "width": 1600,
          "height": 800,
          "alt": "GTmetrix report showing grade E and a 3.5 second largest contentful paint",
          "caption": "Grade E. Performance 35%, LCP 3.5s, TBT 1.4s, CLS 0.11."
        }
      ],
      "What the follow-up tests showed": [
        {
          "src": "/images/work/mobile-amusements/proof/before-pagespeed-mobile.webp",
          "width": 1600,
          "height": 730,
          "alt": "PageSpeed Insights mobile report scoring 66 for performance",
          "caption": "Performance 66. Accessibility, best practices and SEO were already passing."
        },
        {
          "src": "/images/work/mobile-amusements/proof/after-pagespeed-mobile.webp",
          "width": 791,
          "height": 922,
          "alt": "PageSpeed Insights mobile report scoring 98 for performance",
          "caption": "Performance 98, up from 66. LCP 2.5s, TBT 10ms, CLS 0.001."
        },
        {
          "src": "/images/work/mobile-amusements/proof/after-pagespeed-desktop.webp",
          "width": 798,
          "height": 898,
          "alt": "PageSpeed Insights desktop report scoring 100 for performance",
          "caption": "Performance 100. LCP 0.7s, TBT 60ms, CLS 0."
        },
        {
          "src": "/images/work/mobile-amusements/proof/after-analytics.webp",
          "width": 1600,
          "height": 684,
          "alt": "Google Analytics home showing active users by country and most viewed pages",
          "caption": "Traffic reporting in place, with the rides and booking pages leading views."
        }
      ]
    },
    "hero": {
      "src": "/images/work/mobile-amusements.webp",
      "width": 1200,
      "height": 750,
      "alt": "A Mobile Amusements ferris wheel set up at an event in South Australia"
    }
  },
  "southern-clinic": {
    "at": {
      "A homepage marked noindex": [
        {
          "src": "/images/work/southern-clinic/proof/before-url-not-indexed.webp",
          "width": 1600,
          "height": 762,
          "alt": "Search Console URL inspection reporting that the homepage is not on Google",
          "caption": "The homepage was not indexed at all, excluded by a noindex tag."
        }
      ],
      "A sitemap that led nowhere": [
        {
          "src": "/images/work/southern-clinic/proof/before-sitemap-404.webp",
          "width": 1600,
          "height": 771,
          "alt": "The sitemap_index.xml URL returning a page not found error",
          "caption": "The submitted sitemap index returned a 404."
        },
        {
          "src": "/images/work/southern-clinic/proof/before-sitemaps-submitted.webp",
          "width": 1600,
          "height": 797,
          "alt": "Search Console sitemaps list showing two unrelated ecommerce sitemaps",
          "caption": "Two unrelated sitemaps were submitted, reporting 1,001 discovered pages each."
        }
      ],
      "Search results unrelated to the practice": [
        {
          "src": "/images/work/southern-clinic/proof/before-spam-pages-indexed.webp",
          "width": 1600,
          "height": 785,
          "alt": "A site search returning Japanese language spam pages on the clinic domain",
          "caption": "The malware left Japanese spam pages indexed on the clinic own domain."
        }
      ],
      "How the site performed afterwards": [
        {
          "src": "/images/work/southern-clinic/proof/before-pagespeed-mobile.webp",
          "width": 1600,
          "height": 747,
          "alt": "PageSpeed Insights mobile report scoring 74 for performance",
          "caption": "Performance 74, SEO 92."
        },
        {
          "src": "/images/work/southern-clinic/proof/after-pagespeed-mobile.webp",
          "width": 829,
          "height": 882,
          "alt": "PageSpeed Insights mobile report scoring 97 for performance",
          "caption": "Performance 97, up from 74, with SEO and best practices at 100."
        },
        {
          "src": "/images/work/southern-clinic/proof/after-search-console-insights.webp",
          "width": 1228,
          "height": 780,
          "alt": "Search Console insights showing 380 clicks and 4.55 thousand impressions",
          "caption": "380 clicks and 4.55K impressions over 28 days, from a base of zero."
        },
        {
          "src": "/images/work/southern-clinic/proof/after-google-ai-mode.webp",
          "width": 1600,
          "height": 578,
          "alt": "Google AI Mode describing the clinic and citing southernclinic.com.au among its sources",
          "caption": "Google’s AI answer describes the practice and cites southernclinic.com.au as a source."
        }
      ]
    },
    "hero": {
      "src": "/images/work/southern-clinic.webp",
      "width": 1600,
      "height": 1000,
      "alt": "The Southern Clinic homepage, headed \"Comprehensive Healthcare in Clovelly Park\""
    }
  },
  "snowads": {
    "at": {
      "What SnowAds could manage at launch": [
        {
          "src": "/images/work/snowads/2.webp",
          "width": 1575,
          "height": 742,
          "alt": "Accepted website types and the supported ad formats: banner, popunder, native and video",
          "caption": "Website and ad slot management: accepted site types, and banner, popunder, native and video formats."
        },
        {
          "src": "/images/work/snowads/3.webp",
          "width": 1540,
          "height": 730,
          "alt": "Advertising partner logos and the SnowAds footer with platform, legal and connect links",
          "caption": "Advertising partners and the platform footer, across a responsive multi device experience."
        }
      ]
    },
    "hero": {
      "src": "/images/work/snowads/1.webp",
      "width": 1600,
      "height": 607,
      "alt": "The SnowAds landing page, headed Turn Traffic Into Income, beside a live earnings demo panel",
      "caption": "The publisher landing page, with a live demo showing per impression earnings as they accrue."
    }
  },
  "iot-hardware-social-growth": {
    "at": {
      "What would an engineer want to save?": [
        {
          "src": "/images/work/iot-hardware-social-growth/before-1-latest-posts.webp",
          "width": 739,
          "height": 1600,
          "alt": "Instagram Insights, latest posts, showing view counts in the hundreds to low thousands",
          "caption": "Latest posts before the engagement, sorted by recency."
        },
        {
          "src": "/images/work/iot-hardware-social-growth/before-2-viewers.webp",
          "width": 739,
          "height": 1600,
          "alt": "Instagram Insights, posts sorted by viewers, before the engagement",
          "caption": "The same account sorted by viewers per post."
        }
      ],
      "Giving each format a job": [
        {
          "src": "/images/work/iot-hardware-social-growth/after-3-content-grid.webp",
          "width": 421,
          "height": 912,
          "alt": "A content grid of recent posts with view counts around five to six thousand",
          "caption": "Recent output across microcontrollers, PCB design and embedded systems."
        },
        {
          "src": "/images/work/iot-hardware-social-growth/after-4-content-grid-2.webp",
          "width": 739,
          "height": 1600,
          "alt": "A content grid with per post view counts in the six to nine thousand range",
          "caption": "Regular posts, Reels and Stories holding four figure reach."
        },
        {
          "src": "/images/work/iot-hardware-social-growth/after-5-content-grid-3.webp",
          "width": 739,
          "height": 1600,
          "alt": "A content grid with per post view counts in the ten to fifteen thousand range",
          "caption": "Consistent five figure reach across the technical content."
        }
      ],
      "Which posts stood out?": [
        {
          "src": "/images/work/iot-hardware-social-growth/after-6-top-views.webp",
          "width": 739,
          "height": 1600,
          "alt": "A content grid with per post view counts from 428,171 down to 18,405",
          "caption": "The top of the catalogue: 428,171 and 384,750 views, then a long tail in the tens of thousands."
        }
      ],
      "What the two rankings told us": [
        {
          "src": "/images/work/iot-hardware-social-growth/after-1-saves.webp",
          "width": 739,
          "height": 1600,
          "alt": "Instagram Insights over two years, sorted by saves, led by 12.4K",
          "caption": "12,400 saves on one post."
        }
      ]
    },
    "hero": {
      "src": "/images/work/iot-hardware-social-growth/after-2-views.webp",
      "width": 739,
      "height": 1600,
      "alt": "Instagram Insights showing 572.7K views on the best performing post",
      "caption": "572,700 views on the best performing post, and 400K+ on two more."
    }
  },
  "erp-integration-automation": {
    "at": {
      "What an order needed from the shipping team": [
        {
          "src": "/images/work/erp-integration-automation/1-architecture.svg",
          "width": 1400,
          "height": 660,
          "alt": "Architecture: the existing PHP ERP connected through a Python integration layer to FedEx and UPS, Microsoft Graph and a custom OCR pipeline",
          "caption": "How the systems connect"
        }
      ]
    }
  },
  "ecommerce-product-discovery": {
    "at": {
      "Making use of the catalogue": [
        {
          "src": "/images/work/ecommerce-product-discovery/2-new-arrivals.webp",
          "width": 861,
          "height": 651,
          "alt": "A New Arrivals product grid with prices, discounts and star ratings",
          "caption": "Automated product discovery: the New Arrivals grid, populated from product attributes rather than manual merchandising."
        }
      ],
      "Browsing by style": [
        {
          "src": "/images/work/ecommerce-product-discovery/3-browse-by-style.webp",
          "width": 865,
          "height": 760,
          "alt": "A Browse By Dress Style section with casual, formal, party and gym categories",
          "caption": "Category context feeding the recommendation engine, alongside customer behaviour and click patterns."
        }
      ],
      "Asking about the catalogue": [
        {
          "src": "/images/work/ecommerce-product-discovery/5-product-assistant.webp",
          "width": 855,
          "height": 630,
          "alt": "A product detail page with an assistant panel answering a question about the catalogue",
          "caption": "Real time contextual suggestions: the assistant answers from the catalogue inside the shopping experience."
        }
      ],
      "Keeping the page responsive": [
        {
          "src": "/images/work/ecommerce-product-discovery/4-reviews.webp",
          "width": 853,
          "height": 584,
          "alt": "Verified customer reviews with star ratings, above a newsletter sign up band",
          "caption": "Verified reviews and sign up, delivered through the same fast, cached front end."
        }
      ]
    },
    "hero": {
      "src": "/images/work/ecommerce-product-discovery/1-storefront.webp",
      "width": 862,
      "height": 729,
      "alt": "The Shop.co storefront homepage, headed Find Clothes That Matches Your Style",
      "caption": "The storefront homepage, built for a responsive shopping experience across devices."
    }
  },
  "tax-document-automation": {
    "at": {
      "First, work out what each file contains": [
        {
          "src": "/images/work/tax-document-automation/1-workflow.webp",
          "width": 943,
          "height": 257,
          "alt": "The document automation architecture, from upload through extraction to Drake integration",
          "caption": "The end to end workflow, from document upload through classification and extraction to Drake integration and monitoring."
        }
      ]
    }
  },
  "customer-portal-security-assessment": {
    "at": {
      "Accounts and permissions": [
        {
          "src": "/images/work/customer-portal-security-assessment/1-test-coverage.svg",
          "width": 1400,
          "height": 470,
          "alt": "The customer portal and its APIs, with the seven areas assessed against them",
          "caption": "The portal and its supporting APIs, and the seven areas assessed against them."
        }
      ],
      "What changed before expansion": [
        {
          "src": "/images/work/customer-portal-security-assessment/2-delivery-flow.svg",
          "width": 1400,
          "height": 440,
          "alt": "Delivery flow: security assessment, vulnerability report, remediation plan and fix verification",
          "caption": "Security Assessment, Vulnerability Report, Remediation Plan, Fix Verification, and what each finding was documented with."
        }
      ]
    }
  },
  "cloud-security-assessment": {
    "at": {
      "How the team decided what to fix first": [
        {
          "src": "/images/work/cloud-security-assessment/1-improvement-plan.svg",
          "width": 1400,
          "height": 580,
          "alt": "Seven areas reviewed across a cloud environment, feeding a prioritised plan across identity, access, infrastructure, monitoring and remediation",
          "caption": "The seven areas reviewed, and the prioritised plan they fed: Identity, Access, Infrastructure, Monitoring, Remediation."
        }
      ]
    }
  },
  "web-application-penetration-testing": {
    "at": {
      "What the review included": [
        {
          "src": "/images/work/web-application-penetration-testing/1-coverage-to-impact.svg",
          "width": 1400,
          "height": 505,
          "alt": "Ten penetration test areas mapped to business impact, and the seven items delivered",
          "caption": "The ten areas covered, each issue mapped to its potential business impact, and the seven items delivered."
        }
      ]
    }
  }
};

/** Platform pages carry their own top picture. */
export const platformHeroes: Record<string, CaseFigure> = {
  "/platforms/gohighlevel": {
    "src": "/images/gohighlevel-hero.webp",
    "width": 1457,
    "height": 874,
    "alt": "A GoHighLevel dashboard on a laptop: total leads, appointments and closed deals, the sales pipeline from new to won, and recent activity such as new leads, booked appointments, AI voice calls and follow up emails."
  },
  "/platforms/odoo-erp": {
    "src": "/images/odoo-hero.webp",
    "width": 1572,
    "height": 887,
    "alt": "Odoo ERP dashboard showing sales, invoices, tasks and projects in one system"
  },
  "/platforms/frappe-erpnext": {
    "src": "/images/frappe-hero.webp",
    "width": 1572,
    "height": 867,
    "alt": "Frappe ERPNext dashboard showing sales, purchases, invoices and open tasks"
  },
  "/platforms/shopify-development-services": {
    "src": "/images/shopify-platform-hero-v2.webp",
    "width": 677,
    "height": 511,
    "alt": "Shopify store development services shown on laptop and mobile"
  }
};

/** The picture on a card that links to a page. `contain` keeps a diagram whole instead of cropping it. */
export const cardThumbs: Record<string, CaseFigure & { contain?: boolean }> = {
  "/our-portfolio/mobile-amusements": {
    "src": "/images/work/mobile-amusements.webp",
    "width": 1200,
    "height": 750,
    "alt": "A Mobile Amusements ferris wheel set up at an event in South Australia"
  },
  "/our-portfolio/southern-clinic": {
    "src": "/images/work/southern-clinic.webp",
    "width": 1600,
    "height": 1000,
    "alt": "The Southern Clinic homepage, headed \"Comprehensive Healthcare in Clovelly Park\""
  },
  "/our-portfolio/snowads": {
    "src": "/images/work/snowads/1.webp",
    "width": 1600,
    "height": 607,
    "alt": "The SnowAds landing page, headed Turn Traffic Into Income, beside a live earnings demo panel"
  },
  "/our-portfolio/iot-hardware-social-growth": {
    "src": "/images/work/iot-hardware-social-growth/after-2-views.webp",
    "width": 739,
    "height": 1600,
    "alt": "Instagram Insights showing 572.7K views on the best performing post"
  },
  "/our-portfolio/erp-integration-automation": {
    "src": "/images/work/erp-integration-automation/1-architecture.svg",
    "width": 1400,
    "height": 660,
    "alt": "Architecture: the existing PHP ERP connected through a Python integration layer to FedEx and UPS, Microsoft Graph and a custom OCR pipeline",
    "contain": true
  },
  "/our-portfolio/ecommerce-product-discovery": {
    "src": "/images/work/ecommerce-product-discovery/1-storefront.webp",
    "width": 862,
    "height": 729,
    "alt": "The Shop.co storefront homepage, headed Find Clothes That Matches Your Style"
  },
  "/our-portfolio/tax-document-automation": {
    "src": "/images/work/tax-document-automation/1-workflow.webp",
    "width": 943,
    "height": 257,
    "alt": "The document automation architecture, from upload through extraction to Drake integration"
  },
  "/our-portfolio/customer-portal-security-assessment": {
    "src": "/images/work/customer-portal-security-assessment/1-test-coverage.svg",
    "width": 1400,
    "height": 470,
    "alt": "The customer portal and its APIs, with the seven areas assessed against them",
    "contain": true
  },
  "/our-portfolio/cloud-security-assessment": {
    "src": "/images/work/cloud-security-assessment/1-improvement-plan.svg",
    "width": 1400,
    "height": 580,
    "alt": "Seven areas reviewed across a cloud environment, feeding a prioritised plan across identity, access, infrastructure, monitoring and remediation",
    "contain": true
  },
  "/our-portfolio/web-application-penetration-testing": {
    "src": "/images/work/web-application-penetration-testing/1-coverage-to-impact.svg",
    "width": 1400,
    "height": 505,
    "alt": "Ten penetration test areas mapped to business impact, and the seven items delivered",
    "contain": true
  },
  "/platforms/gohighlevel": {
    "src": "/images/gohighlevel-hero.webp",
    "width": 1457,
    "height": 874,
    "alt": "A GoHighLevel dashboard on a laptop: total leads, appointments and closed deals, the sales pipeline from new to won, and recent activity such as new leads, booked appointments, AI voice calls and follow up emails."
  },
  "/platforms/odoo-erp": {
    "src": "/images/odoo-hero.webp",
    "width": 1572,
    "height": 887,
    "alt": "Odoo ERP dashboard showing sales, invoices, tasks and projects in one system"
  },
  "/platforms/frappe-erpnext": {
    "src": "/images/frappe-hero.webp",
    "width": 1572,
    "height": 867,
    "alt": "Frappe ERPNext dashboard showing sales, purchases, invoices and open tasks"
  },
  "/platforms/shopify-development-services": {
    "src": "/images/shopify-platform-hero-v2.webp",
    "width": 677,
    "height": 511,
    "alt": "Shopify store development services shown on laptop and mobile"
  }
};
