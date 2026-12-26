/* Pictures for the document-driven pages. They were resized and re-encoded as WebP
   (about half the size of the originals) and named after what they show. */
export type DocImage = { src: string; width: number; height: number; alt: string };

/** Per page: the top picture, and the pictures that sit beside a section (keyed by section id). */
export const docImages: Record<string, { hero: DocImage; sections: Record<string, DocImage> }> = {
  "/services": {
    "hero": {
      "src": "/images/services/services/digital-services.webp?v=2",
      "width": 1200,
      "height": 960,
      "alt": "Digital Services – Onyxera Tech"
    },
    "sections": {
      "digital-solutions-that-work-as-one-system": {
        "src": "/images/services/services/connected-digital-solutions.webp",
        "width": 800,
        "height": 960,
        "alt": "Connected Digital Solutions – Our Services"
      },
      "from-discovery-to-delivery": {
        "src": "/images/services/services/from-discovery-to-delivery.webp",
        "width": 800,
        "height": 600,
        "alt": "From Discovery to Delivery – Our Services"
      }
    }
  },
  "/services/software-application-development": {
    "hero": {
      "src": "/images/services/software-application-development/software-application-development.webp?v=2",
      "width": 1200,
      "height": 960,
      "alt": "Software Application Development – Onyxera Tech"
    },
    "sections": {
      "what-a-well-planned-development-project-includes": {
        "src": "/images/services/software-application-development/planning-your-software-project.webp",
        "width": 800,
        "height": 960,
        "alt": "Planning Your Software Project – Software & Application Development"
      }
    }
  },
  "/services/software-application-development/web-development": {
    "hero": {
      "src": "/images/services/web-development/web-development.webp?v=2",
      "width": 1200,
      "height": 960,
      "alt": "Web Development – Onyxera Tech"
    },
    "sections": {
      "our-web-development-process": {
        "src": "/images/services/web-development/website-project-planning.webp",
        "width": 800,
        "height": 600,
        "alt": "Website Project Planning – Web Development"
      },
      "website-or-web-application-what-do-you-actually-need": {
        "src": "/images/services/web-development/websites-and-web-apps.webp",
        "width": 800,
        "height": 960,
        "alt": "Websites and Web Apps – Web Development"
      }
    }
  },
  "/services/software-application-development/mobile-app-development": {
    "hero": {
      "src": "/images/services/mobile-app-development/mobile-app-development.webp?v=2",
      "width": 1200,
      "height": 960,
      "alt": "Mobile app Development – Onyxera Tech"
    },
    "sections": {
      "mobile-app-development-services": {
        "src": "/images/services/mobile-app-development/app-interface-design.webp",
        "width": 800,
        "height": 600,
        "alt": "App Interface Design – Mobile App Development"
      },
      "native-vs-cross-platform-choosing-the-right-app-architecture": {
        "src": "/images/services/mobile-app-development/native-or-cross-platform.webp",
        "width": 800,
        "height": 960,
        "alt": "Native or Cross Platform – Mobile App Development"
      }
    }
  },
  "/services/software-application-development/custom-software-development": {
    "hero": {
      "src": "/images/services/custom-software-development/custom-software-development.webp?v=2",
      "width": 1200,
      "height": 960,
      "alt": "Custom Software Development – Onyxera Tech"
    },
    "sections": {
      "our-custom-software-development-process": {
        "src": "/images/services/custom-software-development/software-design-and-planning.webp",
        "width": 800,
        "height": 960,
        "alt": "Software Design and Planning – Custom Software Development"
      }
    }
  },
  "/services/software-application-development/ecommerce-development": {
    "hero": {
      "src": "/images/services/ecommerce-development/ecommerce-development.webp?v=2",
      "width": 1200,
      "height": 960,
      "alt": "eCommerce Development – Onyxera Tech"
    },
    "sections": {
      "is-your-online-store-making-it-harder-to-sell": {
        "src": "/images/services/ecommerce-development/online-checkout.webp",
        "width": 800,
        "height": 960,
        "alt": "Online Checkout – Ecommerce Development"
      },
      "build-for-the-complete-customer-and-order-journey": {
        "src": "/images/services/ecommerce-development/order-fulfilment.webp",
        "width": 800,
        "height": 600,
        "alt": "Order Fulfilment – Ecommerce Development"
      }
    }
  },
  "/services/software-application-development/api-software-integration": {
    "hero": {
      "src": "/images/services/api-software-integration/api-software-integration.webp?v=2",
      "width": 1200,
      "height": 960,
      "alt": "API Software Integration – Onyxera Tech"
    },
    "sections": {
      "reliability-data-integrity-and-security-by-design": {
        "src": "/images/services/api-software-integration/integration-testing.webp",
        "width": 800,
        "height": 960,
        "alt": "Integration Testing – API & Software Integration"
      }
    }
  },
  "/services/erp-crm-business-systems": {
    "hero": {
      "src": "/images/services/erp-crm-business-systems/erp-crm-business-systems.webp?v=2",
      "width": 1200,
      "height": 960,
      "alt": "ERP CRM Business Systems – Onyxera Tech"
    },
    "sections": {
      "erp-vs-crm-choosing-the-right-system-for-the-right-job": {
        "src": "/images/services/erp-crm-business-systems/erp-vs-crm.webp",
        "width": 800,
        "height": 960,
        "alt": "ERP vs CRM – ERP, CRM & Business Systems"
      }
    }
  },
  "/services/erp-crm-business-systems/erp-implementation": {
    "hero": {
      "src": "/images/services/erp-implementation/erp-implementation.webp?v=2",
      "width": 1200,
      "height": 960,
      "alt": "ERP Implementation – Onyxera Tech"
    },
    "sections": {
      "how-we-test-an-erp-solution-against-your-industry": {
        "src": "/images/services/erp-implementation/erp-for-manufacturing.webp",
        "width": 800,
        "height": 960,
        "alt": "ERP for Manufacturing – ERP Implementation"
      },
      "your-erp-system-implementation-plan": {
        "src": "/images/services/erp-implementation/erp-rollout-and-training.webp",
        "width": 800,
        "height": 600,
        "alt": "ERP Rollout and Training – ERP Implementation"
      }
    }
  },
  "/services/erp-crm-business-systems/odoo-erp": {
    "hero": {
      "src": "/images/services/odoo-erp/odoo-erp.webp?v=2",
      "width": 1200,
      "height": 960,
      "alt": "Odoo ERP – Onyxera Tech"
    },
    "sections": {
      "one-odoo-setting-that-can-change-an-invoice": {
        "src": "/images/services/odoo-erp/odoo-invoicing-policies.webp",
        "width": 800,
        "height": 960,
        "alt": "Odoo Invoicing Policies – Odoo ERP"
      }
    }
  },
  "/services/erp-crm-business-systems/frappe-erpnext": {
    "hero": {
      "src": "/images/services/frappe-erpnext/frappe-erpnext.webp?v=2",
      "width": 1200,
      "height": 960,
      "alt": "Frappe Erpnext – Onyxera Tech"
    },
    "sections": {
      "a-practical-approval-test-before-go-live": {
        "src": "/images/services/frappe-erpnext/purchase-approvals.webp",
        "width": 800,
        "height": 960,
        "alt": "Purchase Approvals – Frappe ERPNext"
      }
    }
  },
  "/services/erp-crm-business-systems/crm-solutions": {
    "hero": {
      "src": "/images/services/crm-solutions/crm-solutions.webp?v=2",
      "width": 1200,
      "height": 960,
      "alt": "CRM Solutions – Onyxera Tech"
    },
    "sections": {
      "where-does-your-pipeline-lose-good-enquiries": {
        "src": "/images/services/crm-solutions/sales-pipeline-review.webp",
        "width": 800,
        "height": 960,
        "alt": "Sales Pipeline Review – CRM Solutions"
      }
    }
  },
  "/services/erp-crm-business-systems/gohighlevel": {
    "hero": {
      "src": "/images/services/gohighlevel/gohighlevel.webp?v=2",
      "width": 1200,
      "height": 960,
      "alt": "GoHighLevel – Onyxera Tech"
    },
    "sections": {
      "five-checks-before-a-booking-workflow-goes-live": {
        "src": "/images/services/gohighlevel/booking-workflow-checks.webp",
        "width": 800,
        "height": 960,
        "alt": "Booking Workflow Checks – GoHighLevel"
      }
    }
  },
  "/services/erp-crm-business-systems/business-management-systems": {
    "hero": {
      "src": "/images/services/business-management-systems/business-management-systems.webp?v=2",
      "width": 1200,
      "height": 960,
      "alt": "Business Management Systems – Onyxera Tech"
    },
    "sections": {
      "how-a-completed-job-becomes-an-invoice": {
        "src": "/images/services/business-management-systems/from-job-to-invoice.webp",
        "width": 800,
        "height": 960,
        "alt": "From Job to Invoice – Business Management Systems"
      }
    }
  },
  "/services/ai-automation-integration": {
    "hero": {
      "src": "/images/services/ai-automation-integration/ai-automation-integration.webp?v=2",
      "width": 1200,
      "height": 960,
      "alt": "AI Automation Integration – Onyxera Tech"
    },
    "sections": {
      "what-makes-an-automation-worth-implementing": {
        "src": "/images/services/ai-automation-integration/what-should-you-automate.webp",
        "width": 800,
        "height": 960,
        "alt": "What Should You Automate – AI, Automation & Integration"
      }
    }
  },
  "/services/ai-automation-integration/ai-automation": {
    "hero": {
      "src": "/images/services/ai-automation/ai-automation.webp?v=2",
      "width": 1200,
      "height": 960,
      "alt": "AI Automation – Onyxera Tech"
    },
    "sections": {
      "how-a-tax-team-reduced-document-processing-time": {
        "src": "/images/services/ai-automation/document-data-extraction.webp",
        "width": 800,
        "height": 960,
        "alt": "Document Data Extraction – AI Automation"
      },
      "how-we-approach-privacy-and-human-review": {
        "src": "/images/services/ai-automation/human-review-of-ai-outputs.webp",
        "width": 800,
        "height": 600,
        "alt": "Human Review of AI Outputs – AI Automation"
      }
    }
  },
  "/services/ai-automation-integration/business-process-automation": {
    "hero": {
      "src": "/images/services/business-process-automation/business-process-automation.webp?v=2",
      "width": 1200,
      "height": 960,
      "alt": "Business Process Automation – Onyxera Tech"
    },
    "sections": {
      "business-automation-for-tradies-and-service-businesses": {
        "src": "/images/services/business-process-automation/automation-for-tradies.webp",
        "width": 800,
        "height": 960,
        "alt": "Automation For Tradies – Business Process Automation"
      }
    }
  },
  "/services/ai-automation-integration/rpa": {
    "hero": {
      "src": "/images/services/rpa/robotic-process-automation.webp?v=2",
      "width": 1200,
      "height": 960,
      "alt": "Robotic Process Automation – Onyxera Tech"
    },
    "sections": {
      "a-practical-rpa-example-with-200-delivery-records": {
        "src": "/images/services/rpa/delivery-record-checks.webp",
        "width": 800,
        "height": 960,
        "alt": "Delivery Record Checks – RPA"
      }
    }
  },
  "/services/ai-automation-integration/workflow-automation": {
    "hero": {
      "src": "/images/services/workflow-automation/workflow-automation.webp?v=2",
      "width": 1200,
      "height": 960,
      "alt": "Workflow Automation – Onyxera Tech"
    },
    "sections": {
      "accounts-payable-workflow-automation-in-practice": {
        "src": "/images/services/workflow-automation/accounts-payable-approvals.webp",
        "width": 800,
        "height": 960,
        "alt": "Accounts Payable Approvals – Workflow Automation"
      },
      "construction-workflow-automation-for-australian-project-teams": {
        "src": "/images/services/workflow-automation/construction-variations.webp",
        "width": 800,
        "height": 600,
        "alt": "Construction Variations – Workflow Automation"
      }
    }
  },
  "/services/ai-automation-integration/system-integration": {
    "hero": {
      "src": "/images/services/system-integration/system-integration.webp?v=2",
      "width": 1200,
      "height": 960,
      "alt": "System Integration – Onyxera Tech"
    },
    "sections": {
      "system-integration-testing-before-launch": {
        "src": "/images/services/system-integration/order-and-inventory-testing.webp",
        "width": 800,
        "height": 960,
        "alt": "Order and Inventory Testing – System Integration"
      }
    }
  },
  "/services/ai-automation-integration/customer-engagement-automation": {
    "hero": {
      "src": "/images/services/customer-engagement-automation/customer-engagement-automation.webp?v=2",
      "width": 1200,
      "height": 960,
      "alt": "Customer Engagement Automation – Onyxera Tech"
    },
    "sections": {
      "a-marketing-automation-workflow-for-a-service-quote": {
        "src": "/images/services/customer-engagement-automation/service-quote-follow-up.webp",
        "width": 800,
        "height": 960,
        "alt": "Service Quote Follow Up – Customer Engagement Automation"
      }
    }
  },
  "/services/seo-search-visibility": {
    "hero": {
      "src": "/images/services/seo-search-visibility/seo-search-visibility.webp?v=2",
      "width": 1200,
      "height": 960,
      "alt": "SEO Search Visibility – Onyxera Tech"
    },
    "sections": {
      "what-goes-into-a-search-strategy-built-for-long-term-growth": {
        "src": "/images/services/seo-search-visibility/building-an-seo-strategy.webp",
        "width": 800,
        "height": 960,
        "alt": "Building an SEO Strategy – SEO & Search Visibility"
      }
    }
  },
  "/services/seo-search-visibility/technical-seo": {
    "hero": {
      "src": "/images/services/technical-seo/technical-seo.webp?v=2",
      "width": 1200,
      "height": 960,
      "alt": "Technical SEO – Onyxera Tech"
    },
    "sections": {
      "planning-a-website-migration": {
        "src": "/images/services/technical-seo/website-migration-checks.webp",
        "width": 800,
        "height": 960,
        "alt": "Website Migration Checks – Technical SEO"
      }
    }
  },
  "/services/seo-search-visibility/on-page-seo": {
    "hero": {
      "src": "/images/services/on-page-seo/on-page-seo.webp?v=2",
      "width": 1200,
      "height": 960,
      "alt": "On Page SEO – Onyxera Tech"
    },
    "sections": {
      "a-practical-rewrite-for-a-hire-page": {
        "src": "/images/services/on-page-seo/rewriting-a-ride-hire-page.webp",
        "width": 800,
        "height": 960,
        "alt": "Rewriting a Ride Hire Page – On-Page SEO"
      }
    }
  },
  "/services/seo-search-visibility/off-page-seo": {
    "hero": {
      "src": "/images/services/off-page-seo/off-page-seo.webp?v=2",
      "width": 1200,
      "height": 960,
      "alt": "Off Page SEO – Onyxera Tech"
    },
    "sections": {
      "our-link-building-services": {
        "src": "/images/services/off-page-seo/editorial-outreach.webp",
        "width": 800,
        "height": 960,
        "alt": "Editorial Outreach – Off-Page SEO"
      }
    }
  },
  "/services/seo-search-visibility/local-seo": {
    "hero": {
      "src": "/images/services/local-seo/local-seo.webp?v=2",
      "width": 1200,
      "height": 960,
      "alt": "Local SEO – Onyxera Tech"
    },
    "sections": {
      "what-affects-visibility-in-local-search": {
        "src": "/images/services/local-seo/local-search-visibility.webp",
        "width": 800,
        "height": 960,
        "alt": "Local Search Visibility – Local SEO"
      },
      "a-local-search-strategy-for-several-branches": {
        "src": "/images/services/local-seo/seo-for-multiple-locations.webp",
        "width": 800,
        "height": 600,
        "alt": "SEO for Multiple Locations – Local SEO"
      }
    }
  },
  "/services/seo-search-visibility/ecommerce-seo": {
    "hero": {
      "src": "/images/services/ecommerce-seo/ecommerce-seo.webp?v=2",
      "width": 1200,
      "height": 960,
      "alt": "eCommerce SEO – Onyxera Tech"
    },
    "sections": {
      "what-happens-when-an-item-sells-out": {
        "src": "/images/services/ecommerce-seo/out-of-stock-products.webp",
        "width": 800,
        "height": 960,
        "alt": "Out of Stock Products – Ecommerce SEO"
      }
    }
  },
  "/services/seo-search-visibility/ai-seo-aeo-geo": {
    "hero": {
      "src": "/images/services/ai-seo-aeo-geo/ai-seo-aeo-and-geo.webp?v=2",
      "width": 1200,
      "height": 960,
      "alt": "AI SEO, AEO & GEO – Onyxera Tech"
    },
    "sections": {
      "how-aeo-services-improve-a-service-page": {
        "src": "/images/services/ai-seo-aeo-geo/writing-for-ai-answers.webp",
        "width": 800,
        "height": 960,
        "alt": "Writing for AI Answers – AI SEO (AEO & GEO)"
      }
    }
  },
  "/services/seo-search-visibility/international-seo": {
    "hero": {
      "src": "/images/services/international-seo/international-seo.webp?v=2",
      "width": 1200,
      "height": 960,
      "alt": "International SEO – Onyxera Tech"
    },
    "sections": {
      "localisation-beyond-translation": {
        "src": "/images/services/international-seo/localising-product-details.webp",
        "width": 800,
        "height": 960,
        "alt": "Localising Product Details – International SEO"
      }
    }
  },
  "/services/digital-marketing-growth": {
    "hero": {
      "src": "/images/services/digital-marketing-growth/digital-marketing-growth.webp?v=2",
      "width": 1200,
      "height": 960,
      "alt": "Digital Marketing Growth – Onyxera Tech"
    },
    "sections": {
      "what-a-clear-marketing-engagement-includes": {
        "src": "/images/services/digital-marketing-growth/campaign-planning.webp",
        "width": 800,
        "height": 960,
        "alt": "Campaign Planning – Digital Marketing & Growth"
      }
    }
  },
  "/services/digital-marketing-growth/paid-advertising": {
    "hero": {
      "src": "/images/services/paid-advertising/paid-advertising.webp?v=2",
      "width": 1200,
      "height": 960,
      "alt": "Paid Advertising – Onyxera Tech"
    },
    "sections": {
      "setting-a-budget-around-the-value-of-a-lead": {
        "src": "/images/services/paid-advertising/campaign-budget-planning.webp",
        "width": 800,
        "height": 600,
        "alt": "Campaign Budget Planning – Paid Advertising"
      },
      "what-happens-after-the-click": {
        "src": "/images/services/paid-advertising/enquiries-after-the-click.webp",
        "width": 800,
        "height": 960,
        "alt": "Enquiries After The Click – Paid Advertising"
      }
    }
  },
  "/services/digital-marketing-growth/social-media-marketing": {
    "hero": {
      "src": "/images/services/social-media-marketing/social-media-marketing.webp?v=2",
      "width": 1200,
      "height": 960,
      "alt": "Social Media Marketing – Onyxera Tech"
    },
    "sections": {
      "a-technical-audience-that-responded-to-demonstrations": {
        "src": "/images/services/social-media-marketing/product-demonstrations.webp",
        "width": 800,
        "height": 960,
        "alt": "Product Demonstrations – Social Media Marketing"
      }
    }
  },
  "/services/digital-marketing-growth/content-marketing": {
    "hero": {
      "src": "/images/services/content-marketing/content-marketing.webp?v=2",
      "width": 1200,
      "height": 960,
      "alt": "Content Marketing – Onyxera Tech"
    },
    "sections": {
      "how-one-project-can-support-several-buying-decisions": {
        "src": "/images/services/content-marketing/planning-a-content-series.webp",
        "width": 800,
        "height": 960,
        "alt": "Planning a Content Series – Content Marketing"
      }
    }
  },
  "/services/digital-marketing-growth/email-sms-marketing": {
    "hero": {
      "src": "/images/services/email-sms-marketing/email-sms-marketing.webp?v=2",
      "width": 1200,
      "height": 960,
      "alt": "Email SMS Marketing – Onyxera Tech"
    },
    "sections": {
      "a-repeat-purchase-campaign-for-an-online-store": {
        "src": "/images/services/email-sms-marketing/repeat-purchase-campaigns.webp",
        "width": 800,
        "height": 600,
        "alt": "Repeat Purchase Campaigns – Email & SMS Marketing"
      },
      "when-is-sms-worth-adding": {
        "src": "/images/services/email-sms-marketing/sms-campaign-timing.webp",
        "width": 800,
        "height": 960,
        "alt": "SMS Campaign Timing – Email & SMS Marketing"
      }
    }
  },
  "/services/digital-marketing-growth/conversion-rate-optimization": {
    "hero": {
      "src": "/images/services/conversion-rate-optimization/conversion-rate-optimization.webp?v=2",
      "width": 1200,
      "height": 960,
      "alt": "Conversion Rate Optimization – Onyxera Tech"
    },
    "sections": {
      "how-we-prioritise-a-test": {
        "src": "/images/services/conversion-rate-optimization/usability-testing.webp",
        "width": 800,
        "height": 960,
        "alt": "Usability Testing – Conversion Rate Optimization"
      }
    }
  },
  "/services/digital-marketing-growth/performance-marketing": {
    "hero": {
      "src": "/images/services/performance-marketing/performance-marketing.webp?v=2",
      "width": 1200,
      "height": 960,
      "alt": "Performance Marketing – Onyxera Tech"
    },
    "sections": {
      "connecting-the-campaign-to-the-customer": {
        "src": "/images/services/performance-marketing/marketing-spend-and-sales.webp",
        "width": 800,
        "height": 960,
        "alt": "Marketing Spend and Sales – Performance Marketing"
      }
    }
  },
  "/services/cybersecurity-data-protection": {
    "hero": {
      "src": "/images/services/cybersecurity-data-protection/cybersecurity-data-protection.webp?v=2",
      "width": 1200,
      "height": 960,
      "alt": "Cybersecurity Data Protection – Onyxera Tech"
    },
    "sections": {
      "from-security-risk-to-practical-remediation": {
        "src": "/images/services/cybersecurity-data-protection/security-reviews-reporting.webp",
        "width": 800,
        "height": 960,
        "alt": "Security Reviews Reporting – Cybersecurity & Data Protection"
      }
    }
  },
  "/services/cybersecurity-data-protection/security-assessment": {
    "hero": {
      "src": "/images/services/security-assessment/security-assessment.webp?v=2",
      "width": 1200,
      "height": 960,
      "alt": "Security Assessment – Onyxera Tech"
    },
    "sections": {
      "how-we-decide-which-risks-come-first": {
        "src": "/images/services/security-assessment/prioritising-business-risks.webp",
        "width": 800,
        "height": 960,
        "alt": "Prioritising Business Risks – Security Assessment"
      }
    }
  },
  "/services/cybersecurity-data-protection/penetration-testing": {
    "hero": {
      "src": "/images/services/penetration-testing/penetration-testing.webp?v=2",
      "width": 1200,
      "height": 960,
      "alt": "Penetration Testing – Onyxera Tech"
    },
    "sections": {
      "what-we-agree-before-testing-begins": {
        "src": "/images/services/penetration-testing/test-scope-and-approval.webp",
        "width": 800,
        "height": 960,
        "alt": "Test Scope and Approval – Penetration Testing"
      }
    }
  },
  "/services/cybersecurity-data-protection/application-security": {
    "hero": {
      "src": "/images/services/application-security/application-security.webp?v=2",
      "width": 1200,
      "height": 960,
      "alt": "Application Security – Onyxera Tech"
    },
    "sections": {
      "a-release-decision-for-a-shared-workspace": {
        "src": "/images/services/application-security/shared-workspace-access.webp",
        "width": 800,
        "height": 960,
        "alt": "Shared Workspace Access – Application Security"
      }
    }
  },
  "/services/cybersecurity-data-protection/cloud-security": {
    "hero": {
      "src": "/images/services/cloud-security/cloud-security.webp?v=2",
      "width": 1200,
      "height": 960,
      "alt": "Cloud Security – Onyxera Tech"
    },
    "sections": {
      "a-saas-client-s-cloud-security-review": {
        "src": "/images/services/cloud-security/cloud-security-remediation.webp",
        "width": 800,
        "height": 960,
        "alt": "Cloud Security Remediation – Cloud Security"
      }
    }
  },
  "/services/cybersecurity-data-protection/identity-access-management": {
    "hero": {
      "src": "/images/services/identity-access-management/identity-access-management.webp?v=2",
      "width": 1200,
      "height": 960,
      "alt": "Identity Access Management – Onyxera Tech"
    },
    "sections": {
      "when-should-access-change": {
        "src": "/images/services/identity-access-management/employee-access-changes.webp",
        "width": 800,
        "height": 960,
        "alt": "Employee Access Changes – Identity & Access Management"
      }
    }
  },
  "/services/cybersecurity-data-protection/governance-compliance": {
    "hero": {
      "src": "/images/services/governance-compliance/governance-compliance.webp?v=2",
      "width": 1200,
      "height": 960,
      "alt": "Governance Compliance – Onyxera Tech"
    },
    "sections": {
      "what-counts-as-useful-evidence": {
        "src": "/images/services/governance-compliance/compliance-evidence.webp",
        "width": 800,
        "height": 960,
        "alt": "Compliance Evidence – Governance & Compliance"
      }
    }
  },
  "/services/cybersecurity-data-protection/monitoring-incident-response": {
    "hero": {
      "src": "/images/services/monitoring-incident-response/monitoring-incident-response.webp?v=2",
      "width": 1200,
      "height": 960,
      "alt": "Monitoring Incident Response – Onyxera Tech"
    },
    "sections": {
      "what-our-cybersecurity-incident-response-services-include": {
        "src": "/images/services/monitoring-incident-response/incident-communications.webp",
        "width": 800,
        "height": 600,
        "alt": "Incident Communications – Monitoring & Incident Response"
      },
      "practise-a-response-before-you-need-it": {
        "src": "/images/services/monitoring-incident-response/incident-response-exercises.webp",
        "width": 800,
        "height": 960,
        "alt": "Incident Response Exercises – Monitoring & Incident Response"
      }
    }
  }
};

/** The thumbnail a card gets, keyed by the page it links to. */
export const cardImages: Record<string, { src: string; width: number; height: number }> = {
  "/services/software-application-development/web-development": {
    "src": "/images/services/cards/web-development.webp?v=2",
    "width": 640,
    "height": 480
  },
  "/services/software-application-development/mobile-app-development": {
    "src": "/images/services/cards/mobile-app-development.webp?v=2",
    "width": 640,
    "height": 480
  },
  "/services/software-application-development/custom-software-development": {
    "src": "/images/services/cards/custom-software-development.webp?v=2",
    "width": 640,
    "height": 480
  },
  "/services/software-application-development/ecommerce-development": {
    "src": "/images/services/cards/ecommerce-development.webp?v=2",
    "width": 640,
    "height": 480
  },
  "/services/software-application-development/api-software-integration": {
    "src": "/images/services/cards/api-software-integration.webp?v=2",
    "width": 640,
    "height": 480
  },
  "/services/erp-crm-business-systems/erp-implementation": {
    "src": "/images/services/cards/erp-implementation.webp?v=2",
    "width": 640,
    "height": 480
  },
  "/services/erp-crm-business-systems/odoo-erp": {
    "src": "/images/services/cards/odoo-erp.webp?v=2",
    "width": 640,
    "height": 480
  },
  "/services/erp-crm-business-systems/frappe-erpnext": {
    "src": "/images/services/cards/frappe-erpnext.webp?v=2",
    "width": 640,
    "height": 480
  },
  "/services/erp-crm-business-systems/crm-solutions": {
    "src": "/images/services/cards/crm-solutions.webp?v=2",
    "width": 640,
    "height": 480
  },
  "/services/erp-crm-business-systems/gohighlevel": {
    "src": "/images/services/cards/gohighlevel-crm.webp?v=2",
    "width": 640,
    "height": 480
  },
  "/services/erp-crm-business-systems/business-management-systems": {
    "src": "/images/services/cards/business-management-systems.webp?v=2",
    "width": 640,
    "height": 480
  },
  "/services/ai-automation-integration/ai-automation": {
    "src": "/images/services/cards/ai-automation.webp?v=2",
    "width": 640,
    "height": 480
  },
  "/services/ai-automation-integration/business-process-automation": {
    "src": "/images/services/cards/business-process-automation.webp?v=2",
    "width": 640,
    "height": 480
  },
  "/services/ai-automation-integration/rpa": {
    "src": "/images/services/cards/robotic-process-automation.webp?v=2",
    "width": 640,
    "height": 480
  },
  "/services/ai-automation-integration/workflow-automation": {
    "src": "/images/services/cards/workflow-automation.webp?v=2",
    "width": 640,
    "height": 480
  },
  "/services/ai-automation-integration/system-integration": {
    "src": "/images/services/cards/system-integration.webp?v=2",
    "width": 640,
    "height": 480
  },
  "/services/ai-automation-integration/customer-engagement-automation": {
    "src": "/images/services/cards/customer-engagement-automation.webp?v=2",
    "width": 640,
    "height": 480
  },
  "/services/seo-search-visibility/technical-seo": {
    "src": "/images/services/cards/technical-seo.webp?v=2",
    "width": 640,
    "height": 480
  },
  "/services/seo-search-visibility/on-page-seo": {
    "src": "/images/services/cards/on-page-seo.webp?v=2",
    "width": 640,
    "height": 480
  },
  "/services/seo-search-visibility/off-page-seo": {
    "src": "/images/services/cards/off-page-seo.webp?v=2",
    "width": 640,
    "height": 480
  },
  "/services/seo-search-visibility/local-seo": {
    "src": "/images/services/cards/local-seo.webp?v=2",
    "width": 640,
    "height": 480
  },
  "/services/seo-search-visibility/ecommerce-seo": {
    "src": "/images/services/cards/ecommerce-seo.webp?v=2",
    "width": 640,
    "height": 480
  },
  "/services/seo-search-visibility/ai-seo-aeo-geo": {
    "src": "/images/services/cards/ai-seo-and-aeo-geo.webp?v=2",
    "width": 640,
    "height": 480
  },
  "/services/seo-search-visibility/international-seo": {
    "src": "/images/services/cards/international-seo.webp?v=2",
    "width": 640,
    "height": 480
  },
  "/services/digital-marketing-growth/paid-advertising": {
    "src": "/images/services/cards/paid-advertising.webp?v=2",
    "width": 640,
    "height": 480
  },
  "/services/digital-marketing-growth/social-media-marketing": {
    "src": "/images/services/cards/social-media-marketing.webp?v=2",
    "width": 640,
    "height": 480
  },
  "/services/digital-marketing-growth/content-marketing": {
    "src": "/images/services/cards/content-marketing.webp?v=2",
    "width": 640,
    "height": 480
  },
  "/services/digital-marketing-growth/email-sms-marketing": {
    "src": "/images/services/cards/email-sms-marketing.webp?v=2",
    "width": 640,
    "height": 480
  },
  "/services/digital-marketing-growth/conversion-rate-optimization": {
    "src": "/images/services/cards/conversion-rate-optimisation.webp?v=2",
    "width": 640,
    "height": 480
  },
  "/services/digital-marketing-growth/performance-marketing": {
    "src": "/images/services/cards/performance-marketing.webp?v=2",
    "width": 640,
    "height": 480
  },
  "/services/cybersecurity-data-protection/security-assessment": {
    "src": "/images/services/cards/security-risk-assessment.webp?v=2",
    "width": 640,
    "height": 480
  },
  "/services/cybersecurity-data-protection/penetration-testing": {
    "src": "/images/services/cards/penetration-testing.webp?v=2",
    "width": 640,
    "height": 480
  },
  "/services/cybersecurity-data-protection/application-security": {
    "src": "/images/services/cards/application-security.webp?v=2",
    "width": 640,
    "height": 480
  },
  "/services/cybersecurity-data-protection/cloud-security": {
    "src": "/images/services/cards/cloud-security.webp?v=2",
    "width": 640,
    "height": 480
  },
  "/services/cybersecurity-data-protection/identity-access-management": {
    "src": "/images/services/cards/identity-access-management.webp?v=2",
    "width": 640,
    "height": 480
  },
  "/services/cybersecurity-data-protection/governance-compliance": {
    "src": "/images/services/cards/governance-compliance.webp?v=2",
    "width": 640,
    "height": 480
  },
  "/services/cybersecurity-data-protection/monitoring-incident-response": {
    "src": "/images/services/cards/monitoring-incident-response.webp?v=2",
    "width": 640,
    "height": 480
  },
  "/services/software-application-development": {
    "src": "/images/services/cards/software-application-development.webp?v=2",
    "width": 640,
    "height": 480
  },
  "/services/erp-crm-business-systems": {
    "src": "/images/services/cards/erp-crm-business-systems.webp?v=2",
    "width": 640,
    "height": 480
  },
  "/services/ai-automation-integration": {
    "src": "/images/services/cards/ai-automation-integration.webp?v=2",
    "width": 640,
    "height": 480
  },
  "/services/seo-search-visibility": {
    "src": "/images/services/cards/seo-and-ai-search-visibility.webp?v=2",
    "width": 640,
    "height": 480
  },
  "/services/digital-marketing-growth": {
    "src": "/images/services/cards/digital-marketing-growth.webp?v=2",
    "width": 640,
    "height": 480
  },
  "/services/cybersecurity-data-protection": {
    "src": "/images/services/cards/cybersecurity-data-protection.webp?v=2",
    "width": 640,
    "height": 480
  }
};
