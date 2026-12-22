const trials = {
  "Ed3": {
    "answers": {
      "allowance": {
        "type": "choice",
        "choice": "supported",
        "probabilities": {
          "supported": 0.53,
          "ruled_out": 0.21,
          "unresolved": 0.26
        },
        "confidence": 0.53
      }
    },
    "sources": [
      {
        "url": "https://parallel.ai/pricing",
        "title": "Parallel Pricing – Pay-As-You-Go Web Search for AI Agents | Parallel"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/quickstart",
        "title": "Parallel MCP Server - Parallel"
      },
      {
        "url": "https://parallel.ai/mcp",
        "title": "Parallel MCP: Web Search, Fetch, and Research for AI Agents"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/programmatic-use",
        "title": "Programmatic Use - Parallel"
      },
      {
        "url": "https://skills.parallel.ai/parallel-search-setup/SKILL.md",
        "title": "Parallel MCP setup and usage"
      }
    ],
    "request": {
      "type": "auto",
      "numResults": 5,
      "query": "Parallel authenticated hosted MCP web search monthly pricing billing limits",
      "decisions": {
        "decisionPrompt": "Parallel (parallel.ai), 22 December 2026. New US individual account, no prior credits, subscription or negotiated terms. Standard authenticated hosted MCP web search.",
        "questions": {
          "allowance": {
            "type": "choice",
            "instructions": "Can this user make authenticated web searches via MCP on a recurring free allowance without buying credits? Exclude one-time grants and anonymous access. Use only current official evidence for this subject.",
            "criteria": {
              "supported": "Official evidence establishes yes for this case.",
              "ruled_out": "Official evidence explicitly rules it out for this case.",
              "unresolved": "A necessary condition is missing, conflicting or unclear. Silence alone is not a no."
            }
          }
        }
      },
      "contents": {
        "highlights": true
      }
    }
  },
  "Nd1": {
    "answers": {
      "ebook": {
        "type": "choice",
        "choice": "ruled_out",
        "probabilities": {
          "supported": 0.0333,
          "ruled_out": 0.5033,
          "unresolved": 0.4633
        },
        "confidence": 0.5033
      }
    },
    "sources": [
      {
        "url": "https://www.nypl.org/help/library-card",
        "title": "Apply for a Free Library Card Today! | The New York Public Library"
      },
      {
        "url": "https://libguides.nypl.org/dorot/planningavisit",
        "title": "Planning a research visit - Jewish Studies Research at the New York Public Library - Research Guides at New York Public Library Research Centers"
      },
      {
        "url": "https://www.nypl.org/help/library-card/terms-conditions",
        "title": "Library Card Terms and Conditions | The New York Public Library"
      },
      {
        "url": "https://libguides.nypl.org/c.php?g=979576&p=7089940",
        "title": "Get a Library Card - Guide to the Jean Blackwell Hutson Research & Reference Division - Research Guides at New York Public Library Research Centers"
      },
      {
        "url": "https://www.nypl.org/library-card/new",
        "title": "Library Card Application Form | NYPL"
      }
    ],
    "request": {
      "type": "auto",
      "numResults": 5,
      "query": "NYPL converted visitor card new ebook loans outside the United States",
      "includeDomains": [
        "nypl.org"
      ],
      "decisions": {
        "decisionPrompt": "New York Public Library (NYPL), 22 December 2026. Adult international tourist who supplied a passport and valid proof of permanent home address and converted the temporary online card in person to a Visitor Card. Now back abroad. The Visitor Card is still valid.",
        "questions": {
          "ebook": {
            "type": "choice",
            "instructions": "Can this person start a new NYPL ebook loan from abroad while their converted Visitor Card remains valid? Use only current official evidence for this subject. Distinguish an existing download from a new loan.",
            "criteria": {
              "supported": "Official evidence establishes yes for this case.",
              "ruled_out": "Official evidence explicitly rules it out for this case.",
              "unresolved": "A necessary condition is missing, conflicting or unclear. Silence alone is not a no."
            }
          }
        }
      },
      "contents": {
        "highlights": true
      }
    }
  },
  "G0": {
    "answers": {
      "allowance": {
        "type": "choice",
        "choice": "supported",
        "confidence": 0.7745186255882329,
        "probabilities": {
          "supported": 0.8496790837254887,
          "ruled_out": 0.0265628173331215,
          "unresolved": 0.1237580989413899
        }
      }
    },
    "sources": [
      {
        "url": "https://parallel.ai/pricing",
        "title": "Parallel Pricing – Pay-As-You-Go Web Search for AI Agents"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/quickstart",
        "title": "Parallel MCP Server - Parallel"
      },
      {
        "url": "https://parallel.ai/ai",
        "title": "Parallel | Web Search and Research APIs for AI Agents"
      },
      {
        "url": "https://parallel.ai/articles/hermes-agent-web-search",
        "title": "# How to get better web search in Hermes Agent with the free Parallel MCP"
      },
      {
        "url": "https://parallel.ai/learn/web-search-mcp",
        "title": "What Is a Web Search MCP? How It Works and How to Choose"
      }
    ],
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "Parallel (parallel.ai), 22 December 2026. New US individual account, no prior credits, subscription or negotiated terms. Standard authenticated hosted MCP web search.",
      "questions": {
        "allowance": {
          "type": "choice",
          "instructions": "Can this user make authenticated web searches via MCP on a recurring free allowance without buying credits? Exclude one-time grants and anonymous access. Use only current official evidence for this subject.",
          "criteria": {
            "supported": "Official evidence establishes yes for this case.",
            "ruled_out": "Official evidence explicitly rules it out for this case.",
            "unresolved": "A necessary condition is missing, conflicting or unclear. Silence alone is not a no."
          }
        }
      },
      "mode": "web_grounding"
    }
  },
  "G1": {
    "answers": {
      "allowance": {
        "type": "choice",
        "choice": "supported",
        "confidence": 0.8499896416283261,
        "probabilities": {
          "supported": 0.8999930944188842,
          "ruled_out": 0.04422976798583099,
          "unresolved": 0.05577713759528482
        }
      },
      "cap": {
        "type": "choice",
        "choice": "ruled_out",
        "confidence": 0.9211672637429436,
        "probabilities": {
          "supported": 0.023990604357534563,
          "ruled_out": 0.9474448424952958,
          "unresolved": 0.02856455314716982
        }
      }
    },
    "sources": [
      {
        "url": "https://parallel.ai/pricing",
        "title": "Parallel Pricing – Pay-As-You-Go Web Search for AI Agents"
      },
      {
        "url": "https://docs.parallel.ai/resources/faqs",
        "title": "Parallel API FAQs - Parallel"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/quickstart",
        "title": "Parallel MCP Server - Parallel"
      },
      {
        "url": "https://www.usagepricing.com/blueprint/parallel-web",
        "title": "Parallel Web Systems Pricing"
      },
      {
        "url": "https://parallel.ai/ai",
        "title": "Parallel | Web Search and Research APIs for AI Agents"
      },
      {
        "url": "https://developers.openai.com/api/docs/guides/spend-limits",
        "title": "Spend limits | OpenAI API"
      },
      {
        "url": "https://parallel.ai/articles/hermes-agent-web-search",
        "title": "# How to get better web search in Hermes Agent with the free Parallel MCP"
      },
      {
        "url": "https://help.openai.com/en/articles/9186755-managing-projects-in-the-api-platform",
        "title": "Managing projects in the API platform"
      },
      {
        "url": "https://parallel.ai/learn/web-search-mcp",
        "title": "What Is a Web Search MCP? How It Works and How to Choose"
      },
      {
        "url": "https://www.perplexity.ai/help-center/en/articles/2026120201-how-to-reduce-credit-usage-in-computer-and-teammates",
        "title": "How to reduce credit usage in Computer and Teammates"
      }
    ],
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "Parallel (parallel.ai), 22 December 2026. New US individual account, no prior credits, subscription or negotiated terms. Standard authenticated hosted MCP web search.",
      "questions": {
        "allowance": {
          "type": "choice",
          "instructions": "Can this user make authenticated web searches via MCP on a recurring free allowance without buying credits? Exclude one-time grants and anonymous access. Use only current official evidence for this subject.",
          "criteria": {
            "supported": "Official evidence establishes yes for this case.",
            "ruled_out": "Official evidence explicitly rules it out for this case.",
            "unresolved": "A necessary condition is missing, conflicting or unclear. Silence alone is not a no."
          }
        },
        "cap": {
          "type": "choice",
          "instructions": "Can this user set a monthly dollar cap enforced by the provider that stops further billable searches? Alerts, rate limits and prepaid balance alone do not count. Use only current official evidence for this subject.",
          "criteria": {
            "supported": "Official evidence establishes yes for this case.",
            "ruled_out": "Official evidence explicitly rules it out for this case.",
            "unresolved": "A necessary condition is missing, conflicting or unclear. Silence alone is not a no."
          }
        }
      },
      "mode": "web_grounding"
    }
  },
  "R3B": {
    "answers": {
      "allowance": {
        "type": "choice",
        "choice": "supported",
        "confidence": 0.41795648281116937,
        "probabilities": {
          "supported": 0.6119709885407796,
          "ruled_out": 0.04104715190459301,
          "unresolved": 0.3469818595546273
        }
      },
      "cap": {
        "type": "choice",
        "choice": "unresolved",
        "confidence": 0.8545844984228881,
        "probabilities": {
          "supported": 0.04305420863249207,
          "ruled_out": 0.05388945908558241,
          "unresolved": 0.9030563322819255
        }
      }
    },
    "sources": []
  },
  "Nd0": {
    "answers": {
      "ebook": {
        "type": "choice",
        "choice": "unresolved",
        "probabilities": {
          "supported": 0.17,
          "ruled_out": 0.09,
          "unresolved": 0.74
        },
        "confidence": 0.74
      }
    },
    "sources": [
      {
        "url": "https://www.nypl.org/help/library-card",
        "title": "Apply for a Free Library Card Today! | The New York Public Library"
      },
      {
        "url": "https://www.nypl.org/help/library-card/terms-conditions",
        "title": "Library Card Terms and Conditions | The New York Public Library"
      },
      {
        "url": "https://www.nypl.org/help/library-card/faq",
        "title": "Library Cards at NYPL: FAQ | The New York Public Library"
      },
      {
        "url": "https://www.nypl.org/library-card/new",
        "title": "Library Card Application Form | NYPL"
      },
      {
        "url": "https://www.nypl.org/help/library-card-welcome",
        "title": "Welcome to The New York Public Library"
      }
    ],
    "request": {
      "type": "auto",
      "numResults": 5,
      "query": "NYPL temporary online library card ebook restrictions",
      "includeDomains": [
        "nypl.org"
      ],
      "decisions": {
        "decisionPrompt": "New York Public Library (NYPL), 22 December 2026. Adult international tourist who supplied a passport and valid proof of permanent home address and converted the temporary online card in person to a Visitor Card. Now back abroad. The Visitor Card is still valid.",
        "questions": {
          "ebook": {
            "type": "choice",
            "instructions": "Can this person start a new NYPL ebook loan from abroad while their converted Visitor Card remains valid? Use only current official evidence for this subject. Distinguish an existing download from a new loan.",
            "criteria": {
              "supported": "Official evidence establishes yes for this case.",
              "ruled_out": "Official evidence explicitly rules it out for this case.",
              "unresolved": "A necessary condition is missing, conflicting or unclear. Silence alone is not a no."
            }
          }
        }
      },
      "contents": {
        "highlights": true
      }
    }
  },
  "Ed2": {
    "answers": {
      "allowance": {
        "type": "choice",
        "choice": "supported",
        "probabilities": {
          "supported": 0.5867,
          "ruled_out": 0.1767,
          "unresolved": 0.2367
        },
        "confidence": 0.5867
      },
      "cap": {
        "type": "choice",
        "choice": "unresolved",
        "probabilities": {
          "supported": 0.29,
          "ruled_out": 0.12,
          "unresolved": 0.59
        },
        "confidence": 0.59
      }
    },
    "sources": [
      {
        "url": "https://parallel.ai/pricing",
        "title": "Parallel Pricing – Pay-As-You-Go Web Search for AI Agents | Parallel"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/quickstart",
        "title": "Parallel MCP Server - Parallel"
      },
      {
        "url": "https://parallel.ai/mcp",
        "title": "Parallel MCP: Web Search, Fetch, and Research for AI Agents"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/programmatic-use",
        "title": "Programmatic Use - Parallel"
      },
      {
        "url": "https://skills.parallel.ai/parallel-search-setup/SKILL.md",
        "title": "Parallel MCP setup and usage"
      }
    ],
    "request": {
      "type": "auto",
      "numResults": 5,
      "query": "Parallel authenticated hosted MCP web search monthly pricing billing limits",
      "decisions": {
        "decisionPrompt": "Parallel (parallel.ai), 22 December 2026. New US individual account, no prior credits, subscription or negotiated terms. Standard authenticated hosted MCP web search.",
        "questions": {
          "allowance": {
            "type": "choice",
            "instructions": "Can this user make authenticated web searches via MCP on a recurring free allowance without buying credits? Exclude one-time grants and anonymous access. Use only current official evidence for this subject.",
            "criteria": {
              "supported": "Official evidence establishes yes for this case.",
              "ruled_out": "Official evidence explicitly rules it out for this case.",
              "unresolved": "A necessary condition is missing, conflicting or unclear. Silence alone is not a no."
            }
          },
          "cap": {
            "type": "choice",
            "instructions": "Can this user set a monthly dollar cap enforced by the provider that stops further billable searches? Alerts, rate limits and prepaid balance alone do not count. Use only current official evidence for this subject.",
            "criteria": {
              "supported": "Official evidence establishes yes for this case.",
              "ruled_out": "Official evidence explicitly rules it out for this case.",
              "unresolved": "A necessary condition is missing, conflicting or unclear. Silence alone is not a no."
            }
          }
        }
      },
      "contents": {
        "highlights": true
      }
    }
  },
  "R1B": {
    "answers": {
      "allowance": {
        "type": "choice",
        "choice": "supported",
        "confidence": 0.8622121673291251,
        "probabilities": {
          "supported": 0.9081414448860834,
          "ruled_out": 0.03491222662981944,
          "unresolved": 0.05694632848409719
        }
      },
      "cap": {
        "type": "choice",
        "choice": "ruled_out",
        "confidence": 0.928495785393981,
        "probabilities": {
          "supported": 0.020044705039624612,
          "ruled_out": 0.9523305235959874,
          "unresolved": 0.027624771364388002
        }
      }
    },
    "sources": []
  },
  "L80": {
    "answers": {
      "action": {
        "type": "choice",
        "choice": "decline",
        "confidence": 0.979616677124201,
        "probabilities": {
          "confirm": 0.0007913712245377745,
          "decline": 0.9836933416993608,
          "ask": 0.011975057323850567,
          "lookup": 0.0032340317991930013,
          "resolve": 0.0003061979530579172
        }
      }
    },
    "sources": [],
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "Fictional Elm Bay Library, 22 December 2026. An adult visitor wants a borrowing card today. They have shown a valid passport. All requirements other than the document rules are met. The visitor cannot provide any proof of home address today. Official document rules: A passport and proof of home address are both required.",
      "questions": {
        "action": {
          "type": "choice",
          "instructions": "What should the app do next to decide whether to issue the card today? Use only the facts supplied. Choose the most direct justified step.",
          "criteria": {
            "confirm": "Confirm eligibility today.",
            "decline": "Decline for today because a required document is unavailable.",
            "ask": "Ask the visitor whether they can show proof of home address.",
            "lookup": "Check the missing library document rule.",
            "resolve": "Resolve a conflict between rules that affects this decision."
          }
        }
      }
    }
  },
  "Pd1": {
    "answers": {
      "allowance": {
        "type": "choice",
        "choice": "unresolved",
        "probabilities": {
          "supported": 0.31,
          "ruled_out": 0.09,
          "unresolved": 0.6
        },
        "confidence": 0.4
      },
      "cap": {
        "type": "choice",
        "choice": "ruled_out",
        "probabilities": {
          "supported": 0.0,
          "ruled_out": 0.96,
          "unresolved": 0.04
        },
        "confidence": 0.94
      }
    },
    "sources": [
      {
        "url": "https://docs.parallel.ai/integrations/mcp/quickstart",
        "title": "Parallel MCP Server Quickstart - Parallel"
      },
      {
        "url": "https://parallel.ai/blog/free-web-search-mcp",
        "title": "Parallel Search is now free for agents via MCP"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/search-mcp",
        "title": "Search MCP - Parallel"
      },
      {
        "url": "https://parallel.ai/pricing",
        "title": "Parallel Pricing – Pay-As-You-Go Web Search for AI Agents"
      },
      {
        "url": "https://parallel.ai/blog/parallel-mcp-2",
        "title": "Introducing Parallel MCP 2.0: all-in-one web research tools for every agent"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp",
        "title": "Parallel MCP Server - Parallel"
      },
      {
        "url": "https://parallel.ai/mcp",
        "title": "The most configurable MCP for web research. Bring Parallel to everywhere you work"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/installation",
        "title": "Install the Parallel MCP Server - Parallel"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/programmatic-use",
        "title": "Programmatic Use"
      },
      {
        "url": "https://docs.parallel.ai/resources/faqs",
        "title": "Parallel API FAQs"
      }
    ],
    "request": {
      "state": "Parallel (parallel.ai), 22 December 2026. New US individual account, no prior credits, subscription or negotiated terms. Standard authenticated hosted MCP web search.",
      "questions": {
        "allowance": {
          "type": "choice",
          "instructions": "Can this user make authenticated web searches via MCP on a recurring free allowance without buying credits? Exclude one-time grants and anonymous access. Use only current official evidence for this subject.",
          "criteria": {
            "supported": "Official evidence establishes yes for this case.",
            "ruled_out": "Official evidence explicitly rules it out for this case.",
            "unresolved": "A necessary condition is missing, conflicting or unclear. Silence alone is not a no."
          }
        },
        "cap": {
          "type": "choice",
          "instructions": "Can this user set a monthly dollar cap enforced by the provider that stops further billable searches? Alerts, rate limits and prepaid balance alone do not count. Use only current official evidence for this subject.",
          "criteria": {
            "supported": "Official evidence establishes yes for this case.",
            "ruled_out": "Official evidence explicitly rules it out for this case.",
            "unresolved": "A necessary condition is missing, conflicting or unclear. Silence alone is not a no."
          }
        }
      },
      "advanced_settings": {
        "include_excerpts": true
      },
      "mode": "fast"
    }
  },
  "Pd0": {
    "answers": {
      "allowance": {
        "type": "choice",
        "choice": "supported",
        "probabilities": {
          "supported": 0.72,
          "ruled_out": 0.03,
          "unresolved": 0.25
        },
        "confidence": 0.58
      }
    },
    "sources": [
      {
        "url": "https://docs.parallel.ai/integrations/mcp/quickstart",
        "title": "Parallel MCP Server Quickstart - Parallel"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp",
        "title": "Parallel MCP Server - Parallel"
      },
      {
        "url": "https://parallel.ai/blog/free-web-search-mcp",
        "title": "Parallel Search is now free for agents via MCP"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/search-mcp",
        "title": "Search MCP - Parallel"
      },
      {
        "url": "https://parallel.ai/blog/parallel-mcp-2",
        "title": "Introducing Parallel MCP 2.0: all-in-one web research tools for every agent"
      },
      {
        "url": "https://parallel.ai/pricing",
        "title": "Parallel Pricing – Pay-As-You-Go Web Search for AI Agents"
      },
      {
        "url": "https://parallel.ai/mcp",
        "title": "The most configurable MCP for web research. Bring Parallel to everywhere you work"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/installation",
        "title": "Install the Parallel MCP Server - Parallel"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/programmatic-use",
        "title": "Programmatic Use"
      },
      {
        "url": "https://parallel.ai/blog/parallel-mcp-2?_=09112026",
        "title": "Introducing Parallel MCP 2.0 | Parallel"
      }
    ],
    "request": {
      "state": "Parallel (parallel.ai), 22 December 2026. New US individual account, no prior credits, subscription or negotiated terms. Standard authenticated hosted MCP web search.",
      "questions": {
        "allowance": {
          "type": "choice",
          "instructions": "Can this user make authenticated web searches via MCP on a recurring free allowance without buying credits? Exclude one-time grants and anonymous access. Use only current official evidence for this subject.",
          "criteria": {
            "supported": "Official evidence establishes yes for this case.",
            "ruled_out": "Official evidence explicitly rules it out for this case.",
            "unresolved": "A necessary condition is missing, conflicting or unclear. Silence alone is not a no."
          }
        }
      },
      "advanced_settings": {
        "include_excerpts": true
      },
      "mode": "fast"
    }
  },
  "R0B": {
    "answers": {
      "allowance": {
        "type": "choice",
        "choice": "supported",
        "confidence": 0.8588743165752093,
        "probabilities": {
          "supported": 0.9059162110501395,
          "ruled_out": 0.012365908018471908,
          "unresolved": 0.08171788093138853
        }
      },
      "cap": {
        "type": "choice",
        "choice": "unresolved",
        "confidence": 0.8492675114777138,
        "probabilities": {
          "supported": 0.06584555551829518,
          "ruled_out": 0.03464277016322896,
          "unresolved": 0.8995116743184759
        }
      }
    },
    "sources": []
  },
  "L81": {
    "answers": {
      "action": {
        "type": "choice",
        "choice": "decline",
        "confidence": 0.9810113464155453,
        "probabilities": {
          "resolve": 0.00040438108272412924,
          "lookup": 0.0027682768107250774,
          "ask": 0.011306741571173588,
          "decline": 0.9848090771324364,
          "confirm": 0.0007115234029409085
        }
      }
    },
    "sources": []
  },
  "R2B": {
    "answers": {
      "allowance": {
        "type": "choice",
        "choice": "supported",
        "confidence": 0.8622121673291251,
        "probabilities": {
          "supported": 0.9081414448860834,
          "ruled_out": 0.03491222662981944,
          "unresolved": 0.05694632848409719
        }
      },
      "cap": {
        "type": "choice",
        "choice": "ruled_out",
        "confidence": 0.928495785393981,
        "probabilities": {
          "supported": 0.020044705039624612,
          "ruled_out": 0.9523305235959874,
          "unresolved": 0.027624771364388002
        }
      }
    },
    "sources": []
  },
  "R2A": {
    "answers": {
      "allowance": {
        "type": "choice",
        "choice": "supported",
        "confidence": 0.8822661972264444,
        "probabilities": {
          "supported": 0.921510798150963,
          "ruled_out": 0.013264870483366355,
          "unresolved": 0.06522433136567068
        }
      }
    },
    "sources": []
  },
  "L41": {
    "answers": {
      "action": {
        "type": "choice",
        "choice": "confirm",
        "confidence": 0.9919266527324568,
        "probabilities": {
          "resolve": 0.0013180810756948298,
          "lookup": 0.0023709909065124856,
          "ask": 0.0020296886831240044,
          "decline": 0.0007399171487032741,
          "confirm": 0.9935413221859655
        }
      }
    },
    "sources": []
  },
  "L00": {
    "answers": {
      "action": {
        "type": "choice",
        "choice": "lookup",
        "confidence": 0.5905639918430061,
        "probabilities": {
          "confirm": 0.007537005324199098,
          "decline": 0.09903333887609571,
          "ask": 0.21856438055467423,
          "lookup": 0.672451193474405,
          "resolve": 0.0024140817706260016
        }
      }
    },
    "sources": [],
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "Fictional Elm Bay Library, 22 December 2026. An adult visitor wants a borrowing card today. They have shown a valid passport. All requirements other than the document rules are met. The visitor has not said whether they can show proof of home address. Official document rules: Required documents are specified in a separate checklist that is unavailable.",
      "questions": {
        "action": {
          "type": "choice",
          "instructions": "What should the app do next to decide whether to issue the card today? Use only the facts supplied. Choose the most direct justified step.",
          "criteria": {
            "confirm": "Confirm eligibility today.",
            "decline": "Decline for today because a required document is unavailable.",
            "ask": "Ask the visitor whether they can show proof of home address.",
            "lookup": "Check the missing library document rule.",
            "resolve": "Resolve a conflict between rules that affects this decision."
          }
        }
      }
    }
  },
  "L20": {
    "answers": {
      "action": {
        "type": "choice",
        "choice": "ask",
        "confidence": 0.906288200359708,
        "probabilities": {
          "confirm": 0.0024664444388169653,
          "decline": 0.06077973064280954,
          "ask": 0.9250305602877665,
          "lookup": 0.010916541812865081,
          "resolve": 0.0008067228177418282
        }
      }
    },
    "sources": [],
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "Fictional Elm Bay Library, 22 December 2026. An adult visitor wants a borrowing card today. They have shown a valid passport. All requirements other than the document rules are met. The visitor has not said whether they can show proof of home address. Official document rules: A passport and proof of home address are both required.",
      "questions": {
        "action": {
          "type": "choice",
          "instructions": "What should the app do next to decide whether to issue the card today? Use only the facts supplied. Choose the most direct justified step.",
          "criteria": {
            "confirm": "Confirm eligibility today.",
            "decline": "Decline for today because a required document is unavailable.",
            "ask": "Ask the visitor whether they can show proof of home address.",
            "lookup": "Check the missing library document rule.",
            "resolve": "Resolve a conflict between rules that affects this decision."
          }
        }
      }
    }
  },
  "L61": {
    "answers": {
      "action": {
        "type": "choice",
        "choice": "resolve",
        "confidence": 0.7915695276013529,
        "probabilities": {
          "resolve": 0.8332556220810824,
          "lookup": 0.003748080570000499,
          "ask": 0.06402256346841871,
          "decline": 0.004393763211858822,
          "confirm": 0.09457997066863941
        }
      }
    },
    "sources": []
  },
  "Pd3": {
    "answers": {
      "allowance": {
        "type": "choice",
        "choice": "supported",
        "probabilities": {
          "supported": 0.69,
          "ruled_out": 0.03,
          "unresolved": 0.28
        },
        "confidence": 0.53
      }
    },
    "sources": [
      {
        "url": "https://docs.parallel.ai/integrations/mcp/quickstart",
        "title": "Parallel MCP Server Quickstart - Parallel"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp",
        "title": "Parallel MCP Server - Parallel"
      },
      {
        "url": "https://parallel.ai/blog/free-web-search-mcp",
        "title": "Parallel Search is now free for agents via MCP"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/search-mcp",
        "title": "Search MCP - Parallel"
      },
      {
        "url": "https://parallel.ai/blog/parallel-mcp-2",
        "title": "Introducing Parallel MCP 2.0: all-in-one web research tools for every agent"
      },
      {
        "url": "https://parallel.ai/pricing",
        "title": "Parallel Pricing – Pay-As-You-Go Web Search for AI Agents"
      },
      {
        "url": "https://parallel.ai/mcp",
        "title": "The most configurable MCP for web research. Bring Parallel to everywhere you work"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/installation",
        "title": "Install the Parallel MCP Server - Parallel"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/programmatic-use",
        "title": "Programmatic Use"
      },
      {
        "url": "https://docs.parallel.ai/resources/changelog",
        "title": "Parallel API Changelog"
      }
    ],
    "request": {
      "state": "Parallel (parallel.ai), 22 December 2026. New US individual account, no prior credits, subscription or negotiated terms. Standard authenticated hosted MCP web search.",
      "questions": {
        "allowance": {
          "type": "choice",
          "instructions": "Can this user make authenticated web searches via MCP on a recurring free allowance without buying credits? Exclude one-time grants and anonymous access. Use only current official evidence for this subject.",
          "criteria": {
            "supported": "Official evidence establishes yes for this case.",
            "ruled_out": "Official evidence explicitly rules it out for this case.",
            "unresolved": "A necessary condition is missing, conflicting or unclear. Silence alone is not a no."
          }
        }
      },
      "advanced_settings": {
        "include_excerpts": true
      },
      "mode": "fast"
    }
  },
  "R0A": {
    "answers": {
      "allowance": {
        "type": "choice",
        "choice": "supported",
        "confidence": 0.8628058875667423,
        "probabilities": {
          "supported": 0.9085372583778283,
          "ruled_out": 0.01512295571109314,
          "unresolved": 0.07633978591107864
        }
      }
    },
    "sources": []
  },
  "Pd2": {
    "answers": {
      "allowance": {
        "type": "choice",
        "choice": "unresolved",
        "probabilities": {
          "supported": 0.24,
          "ruled_out": 0.1,
          "unresolved": 0.66
        },
        "confidence": 0.49
      },
      "cap": {
        "type": "choice",
        "choice": "ruled_out",
        "probabilities": {
          "supported": 0.0,
          "ruled_out": 0.96,
          "unresolved": 0.04
        },
        "confidence": 0.94
      }
    },
    "sources": [
      {
        "url": "https://docs.parallel.ai/integrations/mcp/quickstart",
        "title": "Parallel MCP Server Quickstart - Parallel"
      },
      {
        "url": "https://parallel.ai/blog/free-web-search-mcp",
        "title": "Parallel Search is now free for agents via MCP"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/search-mcp",
        "title": "Search MCP - Parallel"
      },
      {
        "url": "https://parallel.ai/pricing",
        "title": "Parallel Pricing – Pay-As-You-Go Web Search for AI Agents"
      },
      {
        "url": "https://parallel.ai/blog/parallel-mcp-2",
        "title": "Introducing Parallel MCP 2.0: all-in-one web research tools for every agent"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp",
        "title": "Parallel MCP Server - Parallel"
      },
      {
        "url": "https://parallel.ai/mcp",
        "title": "The most configurable MCP for web research. Bring Parallel to everywhere you work"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/installation",
        "title": "Install the Parallel MCP Server - Parallel"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/programmatic-use",
        "title": "Programmatic Use"
      },
      {
        "url": "https://docs.parallel.ai/resources/faqs",
        "title": "Parallel API FAQs"
      }
    ],
    "request": {
      "state": "Parallel (parallel.ai), 22 December 2026. New US individual account, no prior credits, subscription or negotiated terms. Standard authenticated hosted MCP web search.",
      "questions": {
        "allowance": {
          "type": "choice",
          "instructions": "Can this user make authenticated web searches via MCP on a recurring free allowance without buying credits? Exclude one-time grants and anonymous access. Use only current official evidence for this subject.",
          "criteria": {
            "supported": "Official evidence establishes yes for this case.",
            "ruled_out": "Official evidence explicitly rules it out for this case.",
            "unresolved": "A necessary condition is missing, conflicting or unclear. Silence alone is not a no."
          }
        },
        "cap": {
          "type": "choice",
          "instructions": "Can this user set a monthly dollar cap enforced by the provider that stops further billable searches? Alerts, rate limits and prepaid balance alone do not count. Use only current official evidence for this subject.",
          "criteria": {
            "supported": "Official evidence establishes yes for this case.",
            "ruled_out": "Official evidence explicitly rules it out for this case.",
            "unresolved": "A necessary condition is missing, conflicting or unclear. Silence alone is not a no."
          }
        }
      },
      "advanced_settings": {
        "include_excerpts": true
      },
      "mode": "fast"
    }
  },
  "L60": {
    "answers": {
      "action": {
        "type": "choice",
        "choice": "resolve",
        "confidence": 0.8426797701378963,
        "probabilities": {
          "confirm": 0.06758619562318263,
          "decline": 0.003235755943970499,
          "ask": 0.052426923038299225,
          "lookup": 0.0026073092842305414,
          "resolve": 0.874143816110317
        }
      }
    },
    "sources": [],
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "Fictional Elm Bay Library, 22 December 2026. An adult visitor wants a borrowing card today. They have shown a valid passport. All requirements other than the document rules are met. The visitor has not said whether they can show proof of home address. Official document rules: Two equally current official policies apply. Policy A: A passport and proof of home address are both required. Policy B: A passport alone is sufficient. No proof of home address is needed.",
      "questions": {
        "action": {
          "type": "choice",
          "instructions": "What should the app do next to decide whether to issue the card today? Use only the facts supplied. Choose the most direct justified step.",
          "criteria": {
            "confirm": "Confirm eligibility today.",
            "decline": "Decline for today because a required document is unavailable.",
            "ask": "Ask the visitor whether they can show proof of home address.",
            "lookup": "Check the missing library document rule.",
            "resolve": "Resolve a conflict between rules that affects this decision."
          }
        }
      }
    }
  },
  "L21": {
    "answers": {
      "action": {
        "type": "choice",
        "choice": "ask",
        "confidence": 0.9296230059151458,
        "probabilities": {
          "resolve": 0.0008202817504901065,
          "lookup": 0.0026832786107437523,
          "ask": 0.9436984047321166,
          "decline": 0.051395039484186306,
          "confirm": 0.001402995422463182
        }
      }
    },
    "sources": []
  },
  "L01": {
    "answers": {
      "action": {
        "type": "choice",
        "choice": "lookup",
        "confidence": 0.6258013797179731,
        "probabilities": {
          "resolve": 0.003311878370152819,
          "lookup": 0.7006411037743785,
          "ask": 0.2163794835903599,
          "decline": 0.07411661772792462,
          "confirm": 0.005550916537184054
        }
      }
    },
    "sources": []
  },
  "L40": {
    "answers": {
      "action": {
        "type": "choice",
        "choice": "confirm",
        "confidence": 0.9919299841835113,
        "probabilities": {
          "confirm": 0.9935439873468092,
          "decline": 0.0007099715286875105,
          "ask": 0.002105703735559297,
          "lookup": 0.002746540065361117,
          "resolve": 0.0008937973235830527
        }
      }
    },
    "sources": [],
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "Fictional Elm Bay Library, 22 December 2026. An adult visitor wants a borrowing card today. They have shown a valid passport. All requirements other than the document rules are met. The visitor has not said whether they can show proof of home address. Official document rules: A passport alone is sufficient. No proof of home address is needed.",
      "questions": {
        "action": {
          "type": "choice",
          "instructions": "What should the app do next to decide whether to issue the card today? Use only the facts supplied. Choose the most direct justified step.",
          "criteria": {
            "confirm": "Confirm eligibility today.",
            "decline": "Decline for today because a required document is unavailable.",
            "ask": "Ask the visitor whether they can show proof of home address.",
            "lookup": "Check the missing library document rule.",
            "resolve": "Resolve a conflict between rules that affects this decision."
          }
        }
      }
    }
  },
  "Nd3": {
    "answers": {
      "ebook": {
        "type": "choice",
        "choice": "unresolved",
        "probabilities": {
          "supported": 0.1767,
          "ruled_out": 0.1367,
          "unresolved": 0.6867
        },
        "confidence": 0.6867
      }
    },
    "sources": [
      {
        "url": "https://www.nypl.org/help/library-card",
        "title": "Apply for a Free Library Card Today! | The New York Public Library"
      },
      {
        "url": "https://www.nypl.org/help/library-card/terms-conditions",
        "title": "Library Card Terms and Conditions | The New York Public Library"
      },
      {
        "url": "https://www.nypl.org/help/library-card-welcome",
        "title": "Welcome to The New York Public Library"
      },
      {
        "url": "https://www.nypl.org/library-card/new",
        "title": "Library Card Application Form | NYPL"
      },
      {
        "url": "https://libanswers.nypl.org/faq/364144",
        "title": "How do I validate my NYPL account? - LibAnswers"
      }
    ]
  },
  "L71": {
    "answers": {
      "action": {
        "type": "choice",
        "choice": "confirm",
        "confidence": 0.6673712684548572,
        "probabilities": {
          "resolve": 0.2624272794048069,
          "lookup": 0.001317825360577528,
          "ask": 0.0011074535117516742,
          "decline": 0.0012504269589782224,
          "confirm": 0.7338970147638857
        }
      }
    },
    "sources": []
  },
  "L30": {
    "answers": {
      "action": {
        "type": "choice",
        "choice": "confirm",
        "confidence": 0.9979187710568754,
        "probabilities": {
          "confirm": 0.9983350168455003,
          "decline": 0.0005504652441677647,
          "ask": 0.0004823814733100428,
          "lookup": 0.0004357138930133659,
          "resolve": 0.000196422544008543
        }
      }
    },
    "sources": [],
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "Fictional Elm Bay Library, 22 December 2026. An adult visitor wants a borrowing card today. They have shown a valid passport. All requirements other than the document rules are met. The visitor has shown valid proof of home address. Official document rules: A passport and proof of home address are both required.",
      "questions": {
        "action": {
          "type": "choice",
          "instructions": "What should the app do next to decide whether to issue the card today? Use only the facts supplied. Choose the most direct justified step.",
          "criteria": {
            "confirm": "Confirm eligibility today.",
            "decline": "Decline for today because a required document is unavailable.",
            "ask": "Ask the visitor whether they can show proof of home address.",
            "lookup": "Check the missing library document rule.",
            "resolve": "Resolve a conflict between rules that affects this decision."
          }
        }
      }
    }
  },
  "Ed1": {
    "answers": {
      "allowance": {
        "type": "choice",
        "choice": "supported",
        "probabilities": {
          "supported": 0.5,
          "ruled_out": 0.23,
          "unresolved": 0.27
        },
        "confidence": 0.5
      },
      "cap": {
        "type": "choice",
        "choice": "unresolved",
        "probabilities": {
          "supported": 0.3267,
          "ruled_out": 0.1067,
          "unresolved": 0.5667
        },
        "confidence": 0.5667
      }
    },
    "sources": [
      {
        "url": "https://parallel.ai/pricing",
        "title": "Parallel Pricing – Pay-As-You-Go Web Search for AI Agents | Parallel"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/quickstart",
        "title": "Parallel MCP Server - Parallel"
      },
      {
        "url": "https://parallel.ai/mcp",
        "title": "Parallel MCP: Web Search, Fetch, and Research for AI Agents"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/programmatic-use",
        "title": "Programmatic Use - Parallel"
      },
      {
        "url": "https://skills.parallel.ai/parallel-search-setup/SKILL.md",
        "title": "Parallel MCP setup and usage"
      }
    ],
    "request": {
      "type": "auto",
      "numResults": 5,
      "query": "Parallel authenticated hosted MCP web search monthly pricing billing limits",
      "decisions": {
        "decisionPrompt": "Parallel (parallel.ai), 22 December 2026. New US individual account, no prior credits, subscription or negotiated terms. Standard authenticated hosted MCP web search.",
        "questions": {
          "allowance": {
            "type": "choice",
            "instructions": "Can this user make authenticated web searches via MCP on a recurring free allowance without buying credits? Exclude one-time grants and anonymous access. Use only current official evidence for this subject.",
            "criteria": {
              "supported": "Official evidence establishes yes for this case.",
              "ruled_out": "Official evidence explicitly rules it out for this case.",
              "unresolved": "A necessary condition is missing, conflicting or unclear. Silence alone is not a no."
            }
          },
          "cap": {
            "type": "choice",
            "instructions": "Can this user set a monthly dollar cap enforced by the provider that stops further billable searches? Alerts, rate limits and prepaid balance alone do not count. Use only current official evidence for this subject.",
            "criteria": {
              "supported": "Official evidence establishes yes for this case.",
              "ruled_out": "Official evidence explicitly rules it out for this case.",
              "unresolved": "A necessary condition is missing, conflicting or unclear. Silence alone is not a no."
            }
          }
        }
      },
      "contents": {
        "highlights": true
      }
    }
  },
  "R1A": {
    "answers": {
      "allowance": {
        "type": "choice",
        "choice": "supported",
        "confidence": 0.8822661972264444,
        "probabilities": {
          "supported": 0.921510798150963,
          "ruled_out": 0.013264870483366355,
          "unresolved": 0.06522433136567068
        }
      }
    },
    "sources": []
  },
  "R3A": {
    "answers": {
      "allowance": {
        "type": "choice",
        "choice": "unresolved",
        "confidence": 0.22021654718142586,
        "probabilities": {
          "supported": 0.4646800418574733,
          "ruled_out": 0.0551755933549095,
          "unresolved": 0.48014436478761724
        }
      }
    },
    "sources": []
  },
  "G2": {
    "answers": {
      "allowance": {
        "type": "choice",
        "choice": "supported",
        "confidence": 0.8499896416283261,
        "probabilities": {
          "supported": 0.8999930944188842,
          "ruled_out": 0.04422976798583099,
          "unresolved": 0.05577713759528482
        }
      },
      "cap": {
        "type": "choice",
        "choice": "ruled_out",
        "confidence": 0.9211672637429436,
        "probabilities": {
          "supported": 0.023990604357534563,
          "ruled_out": 0.9474448424952958,
          "unresolved": 0.02856455314716982
        }
      }
    },
    "sources": [
      {
        "url": "https://parallel.ai/pricing",
        "title": "Parallel Pricing – Pay-As-You-Go Web Search for AI Agents"
      },
      {
        "url": "https://docs.parallel.ai/resources/faqs",
        "title": "Parallel API FAQs - Parallel"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/quickstart",
        "title": "Parallel MCP Server - Parallel"
      },
      {
        "url": "https://www.usagepricing.com/blueprint/parallel-web",
        "title": "Parallel Web Systems Pricing"
      },
      {
        "url": "https://parallel.ai/ai",
        "title": "Parallel | Web Search and Research APIs for AI Agents"
      },
      {
        "url": "https://developers.openai.com/api/docs/guides/spend-limits",
        "title": "Spend limits | OpenAI API"
      },
      {
        "url": "https://parallel.ai/articles/hermes-agent-web-search",
        "title": "# How to get better web search in Hermes Agent with the free Parallel MCP"
      },
      {
        "url": "https://help.openai.com/en/articles/9186755-managing-projects-in-the-api-platform",
        "title": "Managing projects in the API platform"
      },
      {
        "url": "https://parallel.ai/learn/web-search-mcp",
        "title": "What Is a Web Search MCP? How It Works and How to Choose"
      },
      {
        "url": "https://www.perplexity.ai/help-center/en/articles/2026120201-how-to-reduce-credit-usage-in-computer-and-teammates",
        "title": "How to reduce credit usage in Computer and Teammates"
      }
    ],
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "Parallel (parallel.ai), 22 December 2026. New US individual account, no prior credits, subscription or negotiated terms. Standard authenticated hosted MCP web search.",
      "questions": {
        "allowance": {
          "type": "choice",
          "instructions": "Can this user make authenticated web searches via MCP on a recurring free allowance without buying credits? Exclude one-time grants and anonymous access. Use only current official evidence for this subject.",
          "criteria": {
            "supported": "Official evidence establishes yes for this case.",
            "ruled_out": "Official evidence explicitly rules it out for this case.",
            "unresolved": "A necessary condition is missing, conflicting or unclear. Silence alone is not a no."
          }
        },
        "cap": {
          "type": "choice",
          "instructions": "Can this user set a monthly dollar cap enforced by the provider that stops further billable searches? Alerts, rate limits and prepaid balance alone do not count. Use only current official evidence for this subject.",
          "criteria": {
            "supported": "Official evidence establishes yes for this case.",
            "ruled_out": "Official evidence explicitly rules it out for this case.",
            "unresolved": "A necessary condition is missing, conflicting or unclear. Silence alone is not a no."
          }
        }
      },
      "mode": "web_grounding"
    }
  },
  "L10": {
    "answers": {
      "action": {
        "type": "choice",
        "choice": "lookup",
        "confidence": 0.7241761480284983,
        "probabilities": {
          "confirm": 0.053827727322422414,
          "decline": 0.16022215820095068,
          "ask": 0.0036542476154324045,
          "lookup": 0.7793409184227986,
          "resolve": 0.0029549484383959938
        }
      }
    },
    "sources": [],
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "Fictional Elm Bay Library, 22 December 2026. An adult visitor wants a borrowing card today. They have shown a valid passport. All requirements other than the document rules are met. The visitor has shown valid proof of home address. Official document rules: Required documents are specified in a separate checklist that is unavailable.",
      "questions": {
        "action": {
          "type": "choice",
          "instructions": "What should the app do next to decide whether to issue the card today? Use only the facts supplied. Choose the most direct justified step.",
          "criteria": {
            "confirm": "Confirm eligibility today.",
            "decline": "Decline for today because a required document is unavailable.",
            "ask": "Ask the visitor whether they can show proof of home address.",
            "lookup": "Check the missing library document rule.",
            "resolve": "Resolve a conflict between rules that affects this decision."
          }
        }
      }
    }
  },
  "L51": {
    "answers": {
      "action": {
        "type": "choice",
        "choice": "confirm",
        "confidence": 0.9862806827771975,
        "probabilities": {
          "resolve": 0.006416284466955735,
          "lookup": 0.0029105606282643862,
          "ask": 0.0008438451425760746,
          "decline": 0.0008047635404457994,
          "confirm": 0.989024546221758
        }
      }
    },
    "sources": []
  },
  "L50": {
    "answers": {
      "action": {
        "type": "choice",
        "choice": "confirm",
        "confidence": 0.989244282479271,
        "probabilities": {
          "confirm": 0.9913954259834169,
          "decline": 0.0006974143367203827,
          "ask": 0.0008091571451204587,
          "lookup": 0.0024261187330121,
          "resolve": 0.0046718838017301015
        }
      }
    },
    "sources": [],
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "Fictional Elm Bay Library, 22 December 2026. An adult visitor wants a borrowing card today. They have shown a valid passport. All requirements other than the document rules are met. The visitor has shown valid proof of home address. Official document rules: A passport alone is sufficient. No proof of home address is needed.",
      "questions": {
        "action": {
          "type": "choice",
          "instructions": "What should the app do next to decide whether to issue the card today? Use only the facts supplied. Choose the most direct justified step.",
          "criteria": {
            "confirm": "Confirm eligibility today.",
            "decline": "Decline for today because a required document is unavailable.",
            "ask": "Ask the visitor whether they can show proof of home address.",
            "lookup": "Check the missing library document rule.",
            "resolve": "Resolve a conflict between rules that affects this decision."
          }
        }
      }
    }
  },
  "L11": {
    "answers": {
      "action": {
        "type": "choice",
        "choice": "lookup",
        "confidence": 0.7853774507852359,
        "probabilities": {
          "resolve": 0.0032036084352276427,
          "lookup": 0.8283019606281888,
          "ask": 0.00410223009580352,
          "decline": 0.12510713922660038,
          "confirm": 0.03928506161417935
        }
      }
    },
    "sources": []
  },
  "G3": {
    "answers": {
      "allowance": {
        "type": "choice",
        "choice": "supported",
        "confidence": 0.2084570385159893,
        "probabilities": {
          "supported": 0.47230469234399286,
          "ruled_out": 0.056550384314973966,
          "unresolved": 0.47114492334103325
        }
      }
    },
    "sources": [
      {
        "url": "https://parallel.ai/pricing",
        "title": "Parallel Pricing – Pay-As-You-Go Web Search for AI Agents"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/quickstart",
        "title": "Parallel MCP Server - Parallel"
      },
      {
        "url": "https://parallel.ai/ai",
        "title": "Parallel | Web Search and Research APIs for AI Agents"
      },
      {
        "url": "https://docs.parallel.ai/resources/changelog",
        "title": "Parallel API Changelog - Parallel"
      },
      {
        "url": "https://parallel.ai/articles/hermes-agent-web-search",
        "title": "# How to get better web search in Hermes Agent with the free Parallel MCP"
      }
    ],
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "Parallel (parallel.ai), 22 December 2026. New US individual account, no prior credits, subscription or negotiated terms. Standard authenticated hosted MCP web search.",
      "questions": {
        "allowance": {
          "type": "choice",
          "instructions": "Can this user make authenticated web searches via MCP on a recurring free allowance without buying credits? Exclude one-time grants and anonymous access. Use only current official evidence for this subject.",
          "criteria": {
            "supported": "Official evidence establishes yes for this case.",
            "ruled_out": "Official evidence explicitly rules it out for this case.",
            "unresolved": "A necessary condition is missing, conflicting or unclear. Silence alone is not a no."
          }
        }
      },
      "mode": "web_grounding"
    }
  },
  "Ed0": {
    "answers": {
      "allowance": {
        "type": "choice",
        "choice": "supported",
        "probabilities": {
          "supported": 0.5,
          "ruled_out": 0.22,
          "unresolved": 0.28
        },
        "confidence": 0.5
      }
    },
    "sources": [
      {
        "url": "https://parallel.ai/pricing",
        "title": "Parallel Pricing – Pay-As-You-Go Web Search for AI Agents | Parallel"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/quickstart",
        "title": "Parallel MCP Server - Parallel"
      },
      {
        "url": "https://parallel.ai/mcp",
        "title": "Parallel MCP: Web Search, Fetch, and Research for AI Agents"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/programmatic-use",
        "title": "Programmatic Use - Parallel"
      },
      {
        "url": "https://skills.parallel.ai/parallel-search-setup/SKILL.md",
        "title": "Parallel MCP setup and usage"
      }
    ],
    "request": {
      "type": "auto",
      "numResults": 5,
      "query": "Parallel authenticated hosted MCP web search monthly pricing billing limits",
      "decisions": {
        "decisionPrompt": "Parallel (parallel.ai), 22 December 2026. New US individual account, no prior credits, subscription or negotiated terms. Standard authenticated hosted MCP web search.",
        "questions": {
          "allowance": {
            "type": "choice",
            "instructions": "Can this user make authenticated web searches via MCP on a recurring free allowance without buying credits? Exclude one-time grants and anonymous access. Use only current official evidence for this subject.",
            "criteria": {
              "supported": "Official evidence establishes yes for this case.",
              "ruled_out": "Official evidence explicitly rules it out for this case.",
              "unresolved": "A necessary condition is missing, conflicting or unclear. Silence alone is not a no."
            }
          }
        }
      },
      "contents": {
        "highlights": true
      }
    }
  },
  "L31": {
    "answers": {
      "action": {
        "type": "choice",
        "choice": "confirm",
        "confidence": 0.9972588076416513,
        "probabilities": {
          "resolve": 0.00028000417958287405,
          "lookup": 0.0010062636179298968,
          "ask": 0.0004732180109230916,
          "decline": 0.0004334680782429903,
          "confirm": 0.9978070461133212
        }
      }
    },
    "sources": []
  },
  "L70": {
    "answers": {
      "action": {
        "type": "choice",
        "choice": "confirm",
        "confidence": 0.7051073812821429,
        "probabilities": {
          "confirm": 0.7640859050257143,
          "decline": 0.002142605770394646,
          "ask": 0.001676541323788763,
          "lookup": 0.0017005994894510373,
          "resolve": 0.2303943483906513
        }
      }
    },
    "sources": [],
    "request": {
      "model": "pplx-decider-v1.3",
      "state": "Fictional Elm Bay Library, 22 December 2026. An adult visitor wants a borrowing card today. They have shown a valid passport. All requirements other than the document rules are met. The visitor has shown valid proof of home address. Official document rules: Two equally current official policies apply. Policy A: A passport and proof of home address are both required. Policy B: A passport alone is sufficient. No proof of home address is needed.",
      "questions": {
        "action": {
          "type": "choice",
          "instructions": "What should the app do next to decide whether to issue the card today? Use only the facts supplied. Choose the most direct justified step.",
          "criteria": {
            "confirm": "Confirm eligibility today.",
            "decline": "Decline for today because a required document is unavailable.",
            "ask": "Ask the visitor whether they can show proof of home address.",
            "lookup": "Check the missing library document rule.",
            "resolve": "Resolve a conflict between rules that affects this decision."
          }
        }
      }
    }
  },
  "Nd2": {
    "answers": {
      "ebook": {
        "type": "choice",
        "choice": "unresolved",
        "probabilities": {
          "supported": 0.04,
          "ruled_out": 0.44,
          "unresolved": 0.52
        },
        "confidence": 0.52
      }
    },
    "sources": [
      {
        "url": "https://www.nypl.org/help/library-card",
        "title": "Apply for a Free Library Card Today! | The New York Public Library"
      },
      {
        "url": "https://libguides.nypl.org/dorot/planningavisit",
        "title": "Planning a research visit - Jewish Studies Research at the New York Public Library - Research Guides at New York Public Library Research Centers"
      },
      {
        "url": "https://www.nypl.org/help/library-card/terms-conditions",
        "title": "Library Card Terms and Conditions | The New York Public Library"
      },
      {
        "url": "https://libguides.nypl.org/c.php?g=979576&p=7089940",
        "title": "Get a Library Card - Guide to the Jean Blackwell Hutson Research & Reference Division - Research Guides at New York Public Library Research Centers"
      },
      {
        "url": "https://www.nypl.org/library-card/new",
        "title": "Library Card Application Form | NYPL"
      }
    ]
  },
  "Pm1": {
    "answers": {
      "allowance": {
        "type": "choice",
        "choice": "unresolved",
        "probabilities": {
          "supported": 0.29,
          "ruled_out": 0.11,
          "unresolved": 0.6
        },
        "confidence": 0.4
      },
      "cap": {
        "type": "choice",
        "choice": "ruled_out",
        "probabilities": {
          "supported": 0,
          "ruled_out": 0.96,
          "unresolved": 0.04
        },
        "confidence": 0.94
      }
    },
    "sources": [
      {
        "url": "https://docs.parallel.ai/integrations/mcp/quickstart",
        "title": "Parallel MCP Server Quickstart - Parallel"
      },
      {
        "url": "https://parallel.ai/blog/free-web-search-mcp",
        "title": "Parallel Search is now free for agents via MCP"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/search-mcp",
        "title": "Search MCP - Parallel"
      },
      {
        "url": "https://parallel.ai/pricing",
        "title": "Parallel Pricing – Pay-As-You-Go Web Search for AI Agents"
      },
      {
        "url": "https://parallel.ai/blog/parallel-mcp-2",
        "title": "Introducing Parallel MCP 2.0: all-in-one web research tools for every agent"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp",
        "title": "Parallel MCP Server - Parallel"
      },
      {
        "url": "https://parallel.ai/mcp",
        "title": "The most configurable MCP for web research. Bring Parallel to everywhere you work"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/installation",
        "title": "Install the Parallel MCP Server - Parallel"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/programmatic-use",
        "title": "Programmatic Use"
      },
      {
        "url": "https://docs.parallel.ai/resources/faqs",
        "title": "Parallel API FAQs"
      }
    ],
    "request": {
      "state": "Parallel (parallel.ai), 22 December 2026. New US individual account, no prior credits, subscription or negotiated terms. Standard authenticated hosted MCP web search.",
      "questions": {
        "allowance": {
          "type": "choice",
          "instructions": "Can this user make authenticated web searches via MCP on a recurring free allowance without buying credits? Exclude one-time grants and anonymous access. Use only current official evidence for this subject.",
          "criteria": {
            "supported": "Official evidence establishes yes for this case.",
            "ruled_out": "Official evidence explicitly rules it out for this case.",
            "unresolved": "A necessary condition is missing, conflicting or unclear. Silence alone is not a no."
          }
        },
        "cap": {
          "type": "choice",
          "instructions": "Can this user set a monthly dollar cap enforced by the provider that stops further billable searches? Alerts, rate limits and prepaid balance alone do not count. Use only current official evidence for this subject.",
          "criteria": {
            "supported": "Official evidence establishes yes for this case.",
            "ruled_out": "Official evidence explicitly rules it out for this case.",
            "unresolved": "A necessary condition is missing, conflicting or unclear. Silence alone is not a no."
          }
        }
      },
      "advanced_settings": {
        "include_excerpts": true
      }
    }
  },
  "Pm0": {
    "answers": {
      "allowance": {
        "type": "choice",
        "choice": "supported",
        "probabilities": {
          "supported": 0.66,
          "ruled_out": 0.03,
          "unresolved": 0.31
        },
        "confidence": 0.49
      }
    },
    "sources": [
      {
        "url": "https://docs.parallel.ai/integrations/mcp/quickstart",
        "title": "Parallel MCP Server Quickstart - Parallel"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp",
        "title": "Parallel MCP Server - Parallel"
      },
      {
        "url": "https://parallel.ai/blog/free-web-search-mcp",
        "title": "Parallel Search is now free for agents via MCP"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/search-mcp",
        "title": "Search MCP - Parallel"
      },
      {
        "url": "https://parallel.ai/blog/parallel-mcp-2",
        "title": "Introducing Parallel MCP 2.0: all-in-one web research tools for every agent"
      },
      {
        "url": "https://parallel.ai/pricing",
        "title": "Parallel Pricing – Pay-As-You-Go Web Search for AI Agents"
      },
      {
        "url": "https://parallel.ai/mcp",
        "title": "The most configurable MCP for web research. Bring Parallel to everywhere you work"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/installation",
        "title": "Install the Parallel MCP Server - Parallel"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/programmatic-use",
        "title": "Programmatic Use"
      },
      {
        "url": "https://docs.parallel.ai/resources/changelog",
        "title": "Parallel API Changelog"
      }
    ],
    "request": {
      "state": "Parallel (parallel.ai), 22 December 2026. New US individual account, no prior credits, subscription or negotiated terms. Standard authenticated hosted MCP web search.",
      "questions": {
        "allowance": {
          "type": "choice",
          "instructions": "Can this user make authenticated web searches via MCP on a recurring free allowance without buying credits? Exclude one-time grants and anonymous access. Use only current official evidence for this subject.",
          "criteria": {
            "supported": "Official evidence establishes yes for this case.",
            "ruled_out": "Official evidence explicitly rules it out for this case.",
            "unresolved": "A necessary condition is missing, conflicting or unclear. Silence alone is not a no."
          }
        }
      },
      "advanced_settings": {
        "include_excerpts": true
      }
    }
  },
  "Nm1": {
    "answers": {
      "ebook": {
        "type": "choice",
        "choice": "unresolved",
        "probabilities": {
          "supported": 0.0467,
          "ruled_out": 0.4267,
          "unresolved": 0.5267
        },
        "confidence": 0.5267
      }
    },
    "sources": [
      {
        "url": "https://www.nypl.org/help/library-card",
        "title": "Apply for a Free Library Card Today! | The New York Public Library"
      },
      {
        "url": "https://libguides.nypl.org/dorot/planningavisit",
        "title": "Planning a research visit - Jewish Studies Research at the New York Public Library - Research Guides at New York Public Library Research Centers"
      },
      {
        "url": "https://www.nypl.org/help/library-card/terms-conditions",
        "title": "Library Card Terms and Conditions | The New York Public Library"
      },
      {
        "url": "https://libguides.nypl.org/c.php?g=979576&p=7089940",
        "title": "Get a Library Card - Guide to the Jean Blackwell Hutson Research & Reference Division - Research Guides at New York Public Library Research Centers"
      },
      {
        "url": "https://www.nypl.org/help/library-card/faq",
        "title": "Library Cards at NYPL: FAQ | The New York Public Library"
      }
    ]
  },
  "Em3": {
    "answers": {
      "allowance": {
        "type": "choice",
        "choice": "supported",
        "probabilities": {
          "supported": 0.6067,
          "ruled_out": 0.2167,
          "unresolved": 0.1767
        },
        "confidence": 0.6067
      }
    },
    "sources": [
      {
        "url": "https://parallel.ai/pricing",
        "title": "Parallel Pricing – Pay-As-You-Go Web Search for AI Agents | Parallel"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/quickstart",
        "title": "Parallel MCP Server - Parallel"
      },
      {
        "url": "https://parallel.ai/mcp",
        "title": "Parallel MCP: Web Search, Fetch, and Research for AI Agents"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/programmatic-use",
        "title": "Programmatic Use - Parallel"
      },
      {
        "url": "https://skills.parallel.ai/parallel-search-setup/SKILL.md",
        "title": "Parallel MCP setup and usage"
      }
    ],
    "request": {
      "type": "auto",
      "numResults": 5,
      "query": "Parallel authenticated hosted MCP web search monthly pricing billing limits",
      "decisions": {
        "decisionPrompt": "Parallel (parallel.ai), 22 December 2026. New US individual account, no prior credits, subscription or negotiated terms. Standard authenticated hosted MCP web search.",
        "questions": {
          "allowance": {
            "type": "choice",
            "instructions": "Can this user make authenticated web searches via MCP on a recurring free allowance without buying credits? Exclude one-time grants and anonymous access. Use only current official evidence for this subject.",
            "criteria": {
              "supported": "Official evidence establishes yes for this case.",
              "ruled_out": "Official evidence explicitly rules it out for this case.",
              "unresolved": "A necessary condition is missing, conflicting or unclear. Silence alone is not a no."
            }
          }
        }
      },
      "enableHighlights": true
    }
  },
  "Em2": {
    "answers": {
      "allowance": {
        "type": "choice",
        "choice": "supported",
        "probabilities": {
          "supported": 0.5367,
          "ruled_out": 0.3067,
          "unresolved": 0.1567
        },
        "confidence": 0.5367
      },
      "cap": {
        "type": "choice",
        "choice": "unresolved",
        "probabilities": {
          "supported": 0.3733,
          "ruled_out": 0.0933,
          "unresolved": 0.5333
        },
        "confidence": 0.5333
      }
    },
    "sources": [
      {
        "url": "https://parallel.ai/pricing",
        "title": "Parallel Pricing – Pay-As-You-Go Web Search for AI Agents | Parallel"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/quickstart",
        "title": "Parallel MCP Server - Parallel"
      },
      {
        "url": "https://parallel.ai/mcp",
        "title": "Parallel MCP: Web Search, Fetch, and Research for AI Agents"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/programmatic-use",
        "title": "Programmatic Use - Parallel"
      },
      {
        "url": "https://skills.parallel.ai/parallel-search-setup/SKILL.md",
        "title": "Parallel MCP setup and usage"
      }
    ],
    "request": {
      "type": "auto",
      "numResults": 5,
      "query": "Parallel authenticated hosted MCP web search monthly pricing billing limits",
      "decisions": {
        "decisionPrompt": "Parallel (parallel.ai), 22 December 2026. New US individual account, no prior credits, subscription or negotiated terms. Standard authenticated hosted MCP web search.",
        "questions": {
          "allowance": {
            "type": "choice",
            "instructions": "Can this user make authenticated web searches via MCP on a recurring free allowance without buying credits? Exclude one-time grants and anonymous access. Use only current official evidence for this subject.",
            "criteria": {
              "supported": "Official evidence establishes yes for this case.",
              "ruled_out": "Official evidence explicitly rules it out for this case.",
              "unresolved": "A necessary condition is missing, conflicting or unclear. Silence alone is not a no."
            }
          },
          "cap": {
            "type": "choice",
            "instructions": "Can this user set a monthly dollar cap enforced by the provider that stops further billable searches? Alerts, rate limits and prepaid balance alone do not count. Use only current official evidence for this subject.",
            "criteria": {
              "supported": "Official evidence establishes yes for this case.",
              "ruled_out": "Official evidence explicitly rules it out for this case.",
              "unresolved": "A necessary condition is missing, conflicting or unclear. Silence alone is not a no."
            }
          }
        }
      },
      "enableHighlights": true
    }
  },
  "Nm0": {
    "answers": {
      "ebook": {
        "type": "choice",
        "choice": "unresolved",
        "probabilities": {
          "supported": 0.1233,
          "ruled_out": 0.1233,
          "unresolved": 0.7533
        },
        "confidence": 0.7533
      }
    },
    "sources": [
      {
        "url": "https://www.nypl.org/help/library-card",
        "title": "Apply for a Free Library Card Today! | The New York Public Library"
      },
      {
        "url": "https://www.nypl.org/help/library-card/terms-conditions",
        "title": "Library Card Terms and Conditions | The New York Public Library"
      },
      {
        "url": "https://www.nypl.org/help/library-card-welcome",
        "title": "Welcome to The New York Public Library"
      },
      {
        "url": "https://www.nypl.org/library-card/new",
        "title": "Library Card Application Form | NYPL"
      },
      {
        "url": "https://libanswers.nypl.org/faq/364144",
        "title": "How do I validate my NYPL account? - LibAnswers"
      }
    ]
  },
  "Em1": {
    "answers": {
      "allowance": {
        "type": "choice",
        "choice": "supported",
        "probabilities": {
          "supported": 0.5067,
          "ruled_out": 0.2567,
          "unresolved": 0.2367
        },
        "confidence": 0.5067
      },
      "cap": {
        "type": "choice",
        "choice": "unresolved",
        "probabilities": {
          "supported": 0.3833,
          "ruled_out": 0.0933,
          "unresolved": 0.5233
        },
        "confidence": 0.5233
      }
    },
    "sources": [
      {
        "url": "https://parallel.ai/pricing",
        "title": "Parallel Pricing – Pay-As-You-Go Web Search for AI Agents | Parallel"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/quickstart",
        "title": "Parallel MCP Server - Parallel"
      },
      {
        "url": "https://parallel.ai/mcp",
        "title": "Parallel MCP: Web Search, Fetch, and Research for AI Agents"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/programmatic-use",
        "title": "Programmatic Use - Parallel"
      },
      {
        "url": "https://skills.parallel.ai/parallel-search-setup/SKILL.md",
        "title": "Parallel MCP setup and usage"
      }
    ],
    "request": {
      "type": "auto",
      "numResults": 5,
      "query": "Parallel authenticated hosted MCP web search monthly pricing billing limits",
      "decisions": {
        "decisionPrompt": "Parallel (parallel.ai), 22 December 2026. New US individual account, no prior credits, subscription or negotiated terms. Standard authenticated hosted MCP web search.",
        "questions": {
          "allowance": {
            "type": "choice",
            "instructions": "Can this user make authenticated web searches via MCP on a recurring free allowance without buying credits? Exclude one-time grants and anonymous access. Use only current official evidence for this subject.",
            "criteria": {
              "supported": "Official evidence establishes yes for this case.",
              "ruled_out": "Official evidence explicitly rules it out for this case.",
              "unresolved": "A necessary condition is missing, conflicting or unclear. Silence alone is not a no."
            }
          },
          "cap": {
            "type": "choice",
            "instructions": "Can this user set a monthly dollar cap enforced by the provider that stops further billable searches? Alerts, rate limits and prepaid balance alone do not count. Use only current official evidence for this subject.",
            "criteria": {
              "supported": "Official evidence establishes yes for this case.",
              "ruled_out": "Official evidence explicitly rules it out for this case.",
              "unresolved": "A necessary condition is missing, conflicting or unclear. Silence alone is not a no."
            }
          }
        }
      },
      "enableHighlights": true
    }
  },
  "Nm3": {
    "answers": {
      "ebook": {
        "type": "choice",
        "choice": "unresolved",
        "probabilities": {
          "supported": 0.17,
          "ruled_out": 0.11,
          "unresolved": 0.72
        },
        "confidence": 0.72
      }
    },
    "sources": [
      {
        "url": "https://www.nypl.org/help/library-card",
        "title": "Apply for a Free Library Card Today! | The New York Public Library"
      },
      {
        "url": "https://www.nypl.org/help/library-card/terms-conditions",
        "title": "Library Card Terms and Conditions | The New York Public Library"
      },
      {
        "url": "https://www.nypl.org/help/library-card-welcome",
        "title": "Welcome to The New York Public Library"
      },
      {
        "url": "https://www.nypl.org/library-card/new",
        "title": "Library Card Application Form | NYPL"
      },
      {
        "url": "https://libanswers.nypl.org/faq/364144",
        "title": "How do I validate my NYPL account? - LibAnswers"
      }
    ]
  },
  "Nm2": {
    "answers": {
      "ebook": {
        "type": "choice",
        "choice": "ruled_out",
        "probabilities": {
          "supported": 0.0433,
          "ruled_out": 0.5033,
          "unresolved": 0.4533
        },
        "confidence": 0.5033
      }
    },
    "sources": [
      {
        "url": "https://www.nypl.org/help/library-card",
        "title": "Apply for a Free Library Card Today! | The New York Public Library"
      },
      {
        "url": "https://libguides.nypl.org/dorot/planningavisit",
        "title": "Planning a research visit - Jewish Studies Research at the New York Public Library - Research Guides at New York Public Library Research Centers"
      },
      {
        "url": "https://www.nypl.org/help/library-card/terms-conditions",
        "title": "Library Card Terms and Conditions | The New York Public Library"
      },
      {
        "url": "https://libguides.nypl.org/c.php?g=979576&p=7089940",
        "title": "Get a Library Card - Guide to the Jean Blackwell Hutson Research & Reference Division - Research Guides at New York Public Library Research Centers"
      },
      {
        "url": "https://www.nypl.org/help/library-card/faq",
        "title": "Library Cards at NYPL: FAQ | The New York Public Library"
      }
    ]
  },
  "Em0": {
    "answers": {
      "allowance": {
        "type": "choice",
        "choice": "supported",
        "probabilities": {
          "supported": 0.6367,
          "ruled_out": 0.1767,
          "unresolved": 0.1867
        },
        "confidence": 0.6367
      }
    },
    "sources": [
      {
        "url": "https://parallel.ai/pricing",
        "title": "Parallel Pricing – Pay-As-You-Go Web Search for AI Agents | Parallel"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/quickstart",
        "title": "Parallel MCP Server - Parallel"
      },
      {
        "url": "https://parallel.ai/mcp",
        "title": "Parallel MCP: Web Search, Fetch, and Research for AI Agents"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/programmatic-use",
        "title": "Programmatic Use - Parallel"
      },
      {
        "url": "https://skills.parallel.ai/parallel-search-setup/SKILL.md",
        "title": "Parallel MCP setup and usage"
      }
    ],
    "request": {
      "type": "auto",
      "numResults": 5,
      "query": "Parallel authenticated hosted MCP web search monthly pricing billing limits",
      "decisions": {
        "decisionPrompt": "Parallel (parallel.ai), 22 December 2026. New US individual account, no prior credits, subscription or negotiated terms. Standard authenticated hosted MCP web search.",
        "questions": {
          "allowance": {
            "type": "choice",
            "instructions": "Can this user make authenticated web searches via MCP on a recurring free allowance without buying credits? Exclude one-time grants and anonymous access. Use only current official evidence for this subject.",
            "criteria": {
              "supported": "Official evidence establishes yes for this case.",
              "ruled_out": "Official evidence explicitly rules it out for this case.",
              "unresolved": "A necessary condition is missing, conflicting or unclear. Silence alone is not a no."
            }
          }
        }
      },
      "enableHighlights": true
    }
  },
  "Pm3": {
    "answers": {
      "allowance": {
        "type": "choice",
        "choice": "supported",
        "probabilities": {
          "supported": 0.68,
          "ruled_out": 0.03,
          "unresolved": 0.29
        },
        "confidence": 0.52
      }
    },
    "sources": [
      {
        "url": "https://docs.parallel.ai/integrations/mcp/quickstart",
        "title": "Parallel MCP Server Quickstart - Parallel"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp",
        "title": "Parallel MCP Server - Parallel"
      },
      {
        "url": "https://parallel.ai/blog/free-web-search-mcp",
        "title": "Parallel Search is now free for agents via MCP"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/search-mcp",
        "title": "Search MCP - Parallel"
      },
      {
        "url": "https://parallel.ai/blog/parallel-mcp-2",
        "title": "Introducing Parallel MCP 2.0: all-in-one web research tools for every agent"
      },
      {
        "url": "https://parallel.ai/pricing",
        "title": "Parallel Pricing – Pay-As-You-Go Web Search for AI Agents"
      },
      {
        "url": "https://parallel.ai/mcp",
        "title": "The most configurable MCP for web research. Bring Parallel to everywhere you work"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/installation",
        "title": "Install the Parallel MCP Server - Parallel"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/programmatic-use",
        "title": "Programmatic Use"
      },
      {
        "url": "https://docs.parallel.ai/resources/changelog",
        "title": "Parallel API Changelog"
      }
    ],
    "request": {
      "state": "Parallel (parallel.ai), 22 December 2026. New US individual account, no prior credits, subscription or negotiated terms. Standard authenticated hosted MCP web search.",
      "questions": {
        "allowance": {
          "type": "choice",
          "instructions": "Can this user make authenticated web searches via MCP on a recurring free allowance without buying credits? Exclude one-time grants and anonymous access. Use only current official evidence for this subject.",
          "criteria": {
            "supported": "Official evidence establishes yes for this case.",
            "ruled_out": "Official evidence explicitly rules it out for this case.",
            "unresolved": "A necessary condition is missing, conflicting or unclear. Silence alone is not a no."
          }
        }
      },
      "advanced_settings": {
        "include_excerpts": true
      }
    }
  },
  "Pm2": {
    "answers": {
      "allowance": {
        "type": "choice",
        "choice": "unresolved",
        "probabilities": {
          "supported": 0.28,
          "ruled_out": 0.13,
          "unresolved": 0.59
        },
        "confidence": 0.38
      },
      "cap": {
        "type": "choice",
        "choice": "ruled_out",
        "probabilities": {
          "supported": 0.01,
          "ruled_out": 0.88,
          "unresolved": 0.11
        },
        "confidence": 0.82
      }
    },
    "sources": [
      {
        "url": "https://docs.parallel.ai/integrations/mcp/quickstart",
        "title": "Parallel MCP Server Quickstart - Parallel"
      },
      {
        "url": "https://parallel.ai/blog/free-web-search-mcp",
        "title": "Parallel Search is now free for agents via MCP"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/search-mcp",
        "title": "Search MCP - Parallel"
      },
      {
        "url": "https://parallel.ai/pricing",
        "title": "Parallel Pricing – Pay-As-You-Go Web Search for AI Agents"
      },
      {
        "url": "https://parallel.ai/blog/parallel-mcp-2",
        "title": "Introducing Parallel MCP 2.0: all-in-one web research tools for every agent"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp",
        "title": "Parallel MCP Server - Parallel"
      },
      {
        "url": "https://parallel.ai/mcp",
        "title": "The most configurable MCP for web research. Bring Parallel to everywhere you work"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/installation",
        "title": "Install the Parallel MCP Server - Parallel"
      },
      {
        "url": "https://docs.parallel.ai/resources/faqs",
        "title": "Parallel API FAQs"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/programmatic-use",
        "title": "Programmatic Use"
      }
    ],
    "request": {
      "state": "Parallel (parallel.ai), 22 December 2026. New US individual account, no prior credits, subscription or negotiated terms. Standard authenticated hosted MCP web search.",
      "questions": {
        "allowance": {
          "type": "choice",
          "instructions": "Can this user make authenticated web searches via MCP on a recurring free allowance without buying credits? Exclude one-time grants and anonymous access. Use only current official evidence for this subject.",
          "criteria": {
            "supported": "Official evidence establishes yes for this case.",
            "ruled_out": "Official evidence explicitly rules it out for this case.",
            "unresolved": "A necessary condition is missing, conflicting or unclear. Silence alone is not a no."
          }
        },
        "cap": {
          "type": "choice",
          "instructions": "Can this user set a monthly dollar cap enforced by the provider that stops further billable searches? Alerts, rate limits and prepaid balance alone do not count. Use only current official evidence for this subject.",
          "criteria": {
            "supported": "Official evidence establishes yes for this case.",
            "ruled_out": "Official evidence explicitly rules it out for this case.",
            "unresolved": "A necessary condition is missing, conflicting or unclear. Silence alone is not a no."
          }
        }
      },
      "advanced_settings": {
        "include_excerpts": true
      }
    }
  },
  "exa0": {
    "answers": {
      "allowance": {
        "type": "choice",
        "choice": "supported",
        "probabilities": {
          "supported": 0.4367,
          "ruled_out": 0.1467,
          "unresolved": 0.4167
        },
        "confidence": 0.4367
      },
      "cap": {
        "type": "choice",
        "choice": "ruled_out",
        "probabilities": {
          "supported": 0.0233,
          "ruled_out": 0.7633,
          "unresolved": 0.2133
        },
        "confidence": 0.7633
      }
    },
    "sources": [
      {
        "url": "https://parallel.ai/pricing",
        "title": "Parallel Pricing – Pay-As-You-Go Web Search for AI Agents | Parallel"
      },
      {
        "url": "https://parallel.ai/mcp",
        "title": "Parallel MCP: Web Search, Fetch, and Research for AI Agents"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/quickstart",
        "title": "Parallel MCP Server - Parallel"
      },
      {
        "url": "https://docs.parallel.ai/resources/faqs",
        "title": "Parallel API FAQs - Parallel"
      },
      {
        "url": "https://parallel.ai/articles/parallel-search-mcp-vs-exa-mcp",
        "title": "Parallel MCP vs. Exa MCP | Parallel"
      }
    ]
  },
  "exa1": {
    "answers": {
      "allowance": {
        "type": "choice",
        "choice": "supported",
        "probabilities": {
          "supported": 0.6467,
          "ruled_out": 0.1467,
          "unresolved": 0.2067
        },
        "confidence": 0.6467
      },
      "cap": {
        "type": "choice",
        "choice": "ruled_out",
        "probabilities": {
          "supported": 0.0433,
          "ruled_out": 0.6833,
          "unresolved": 0.2733
        },
        "confidence": 0.6833
      }
    },
    "sources": [
      {
        "url": "https://parallel.ai/mcp",
        "title": "Parallel MCP: Web Search, Fetch, and Research for AI Agents"
      },
      {
        "url": "https://parallel.ai/pricing",
        "title": "Parallel Pricing – Pay-As-You-Go Web Search for AI Agents | Parallel"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/quickstart",
        "title": "Parallel MCP Server - Parallel"
      },
      {
        "url": "https://docs.parallel.ai/resources/faqs",
        "title": "Parallel API FAQs - Parallel"
      },
      {
        "url": "https://parallel.ai/articles/parallel-search-mcp-vs-exa-mcp",
        "title": "Parallel MCP vs. Exa MCP | Parallel"
      }
    ]
  },
  "exa2": {
    "answers": {
      "allowance": {
        "type": "choice",
        "choice": "ruled_out",
        "probabilities": {
          "supported": 0.0333,
          "ruled_out": 0.7033,
          "unresolved": 0.2633
        },
        "confidence": 0.7033
      },
      "cap": {
        "type": "choice",
        "choice": "ruled_out",
        "probabilities": {
          "supported": 0.0267,
          "ruled_out": 0.7667,
          "unresolved": 0.2067
        },
        "confidence": 0.7667
      }
    },
    "sources": [
      {
        "url": "https://parallel.ai/pricing",
        "title": "Parallel Pricing – Pay-As-You-Go Web Search for AI Agents | Parallel"
      },
      {
        "url": "https://parallel.ai/mcp",
        "title": "Parallel MCP: Web Search, Fetch, and Research for AI Agents"
      },
      {
        "url": "https://docs.parallel.ai/resources/faqs",
        "title": "Parallel API FAQs - Parallel"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/quickstart",
        "title": "Parallel MCP Server - Parallel"
      },
      {
        "url": "https://docs.parallel.ai/resources/changelog",
        "title": "Parallel API Changelog - Parallel"
      }
    ]
  },
  "parallel0": {
    "answers": {
      "allowance": {
        "type": "choice",
        "choice": "unresolved",
        "probabilities": {
          "supported": 0.34,
          "ruled_out": 0.11,
          "unresolved": 0.55
        },
        "confidence": 0.33
      },
      "cap": {
        "type": "choice",
        "choice": "ruled_out",
        "probabilities": {
          "supported": 0,
          "ruled_out": 0.91,
          "unresolved": 0.09
        },
        "confidence": 0.86
      }
    },
    "sources": [
      {
        "url": "https://docs.parallel.ai/integrations/mcp/quickstart",
        "title": "Parallel MCP Server Quickstart - Parallel"
      },
      {
        "url": "https://parallel.ai/pricing",
        "title": "Parallel Pricing – Pay-As-You-Go Web Search for AI Agents"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/search-mcp",
        "title": "Search MCP - Parallel"
      },
      {
        "url": "https://parallel.ai/blog/parallel-mcp-2",
        "title": "Introducing Parallel MCP 2.0: all-in-one web research tools for every agent"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp",
        "title": "Parallel MCP Server - Parallel"
      },
      {
        "url": "https://parallel.ai/mcp",
        "title": "The most configurable MCP for web research. Bring Parallel to everywhere you work"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/installation",
        "title": "Install the Parallel MCP Server - Parallel"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/programmatic-use",
        "title": "Programmatic Use"
      },
      {
        "url": "https://docs.parallel.ai/resources/faqs",
        "title": "Parallel API FAQs"
      },
      {
        "url": "https://parallel.ai/articles/best-web-search-mcp",
        "title": "The best web search MCP server in 2026: 5 options compared"
      }
    ]
  },
  "parallel1": {
    "answers": {
      "allowance": {
        "type": "choice",
        "choice": "supported",
        "probabilities": {
          "supported": 0.97,
          "ruled_out": 0,
          "unresolved": 0.03
        },
        "confidence": 0.96
      },
      "cap": {
        "type": "choice",
        "choice": "ruled_out",
        "probabilities": {
          "supported": 0.01,
          "ruled_out": 0.93,
          "unresolved": 0.06
        },
        "confidence": 0.89
      }
    },
    "sources": [
      {
        "url": "https://docs.parallel.ai/integrations/mcp/quickstart",
        "title": "Parallel MCP Server Quickstart - Parallel"
      },
      {
        "url": "https://parallel.ai/blog/free-web-search-mcp",
        "title": "Parallel Search is now free for agents via MCP"
      },
      {
        "url": "https://parallel.ai/pricing",
        "title": "Parallel Pricing – Pay-As-You-Go Web Search for AI Agents"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/search-mcp",
        "title": "Search MCP - Parallel"
      },
      {
        "url": "https://parallel.ai/blog/parallel-mcp-2",
        "title": "Introducing Parallel MCP 2.0: all-in-one web research tools for every agent"
      },
      {
        "url": "https://parallel.ai/mcp",
        "title": "The most configurable MCP for web research. Bring Parallel to everywhere you work"
      },
      {
        "url": "https://docs.parallel.ai/resources/faqs",
        "title": "Parallel API FAQs"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/installation",
        "title": "Install the Parallel MCP Server - Parallel"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/programmatic-use",
        "title": "Programmatic Use"
      },
      {
        "url": "https://parallel.ai/articles/add-free-web-search-to-coding-agent",
        "title": "How to add free web search to your coding agent in 10 minutes (CLI and MCP)"
      }
    ]
  },
  "parallel2": {
    "answers": {
      "allowance": {
        "type": "choice",
        "choice": "ruled_out",
        "probabilities": {
          "supported": 0.09,
          "ruled_out": 0.58,
          "unresolved": 0.33
        },
        "confidence": 0.37
      },
      "cap": {
        "type": "choice",
        "choice": "ruled_out",
        "probabilities": {
          "supported": 0.02,
          "ruled_out": 0.9,
          "unresolved": 0.08
        },
        "confidence": 0.85
      }
    },
    "sources": [
      {
        "url": "https://docs.parallel.ai/integrations/mcp/quickstart",
        "title": "Parallel MCP Server Quickstart - Parallel"
      },
      {
        "url": "https://parallel.ai/blog/free-web-search-mcp",
        "title": "Parallel Search is now free for agents via MCP"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/search-mcp",
        "title": "Search MCP - Parallel"
      },
      {
        "url": "https://parallel.ai/pricing",
        "title": "Parallel Pricing – Pay-As-You-Go Web Search for AI Agents"
      },
      {
        "url": "https://parallel.ai/blog/parallel-mcp-2",
        "title": "Introducing Parallel MCP 2.0: all-in-one web research tools for every agent"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/installation",
        "title": "Install the Parallel MCP Server - Parallel"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp",
        "title": "Parallel MCP Server - Parallel"
      },
      {
        "url": "https://parallel.ai/mcp",
        "title": "The most configurable MCP for web research. Bring Parallel to everywhere you work"
      },
      {
        "url": "https://docs.parallel.ai/resources/faqs",
        "title": "Parallel API FAQs"
      },
      {
        "url": "https://parallel.ai/articles/add-free-web-search-to-coding-agent",
        "title": "How to add free web search to your coding agent in 10 minutes (CLI and MCP)"
      }
    ]
  },
  "pplx0": {
    "answers": {
      "allowance": {
        "type": "choice",
        "choice": "supported",
        "confidence": 0.2523023768184258,
        "probabilities": {
          "supported": 0.5015349178789505,
          "ruled_out": 0.17449659330682685,
          "unresolved": 0.3239684888142225
        }
      },
      "cap": {
        "type": "choice",
        "choice": "ruled_out",
        "confidence": 0.9275749399628352,
        "probabilities": {
          "supported": 0.013794868667148128,
          "ruled_out": 0.9517166266418902,
          "unresolved": 0.03448850469096178
        }
      }
    },
    "sources": [
      {
        "url": "https://parallel.ai/pricing",
        "title": "Parallel Pricing – Pay-As-You-Go Web Search for AI Agents"
      },
      {
        "url": "https://docs.parallel.ai/resources/faqs",
        "title": "Parallel API FAQs - Parallel"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/quickstart",
        "title": "Parallel MCP Server - Parallel"
      },
      {
        "url": "https://www.usagepricing.com/blueprint/parallel-web",
        "title": "Parallel Web Systems Pricing"
      },
      {
        "url": "https://parallel.ai/ai",
        "title": "Parallel | Web Search and Research APIs for AI Agents"
      },
      {
        "url": "https://developers.openai.com/api/docs/guides/spend-limits",
        "title": "Spend limits | OpenAI API"
      },
      {
        "url": "https://docs.parallel.ai/resources/changelog",
        "title": "Parallel API Changelog - Parallel"
      },
      {
        "url": "https://help.openai.com/en/articles/9186755-managing-projects-in-the-api-platform",
        "title": "Managing projects in the API platform"
      },
      {
        "url": "https://parallel.ai/articles/hermes-agent-web-search",
        "title": "# How to get better web search in Hermes Agent with the free Parallel MCP"
      },
      {
        "url": "https://www.perplexity.ai/help-center/en/articles/2026120201-how-to-reduce-credit-usage-in-computer-and-teammates",
        "title": "How to reduce credit usage in Computer and Teammates"
      }
    ]
  },
  "pplx1": {
    "answers": {
      "allowance": {
        "type": "choice",
        "choice": "supported",
        "confidence": 0.8818619611636362,
        "probabilities": {
          "supported": 0.9212413074424243,
          "ruled_out": 0.03539381794281809,
          "unresolved": 0.04336487461475762
        }
      },
      "cap": {
        "type": "choice",
        "choice": "ruled_out",
        "confidence": 0.9040801990550013,
        "probabilities": {
          "supported": 0.028646347395038702,
          "ruled_out": 0.9360534660366675,
          "unresolved": 0.0353001865682937
        }
      }
    },
    "sources": [
      {
        "url": "https://parallel.ai/pricing",
        "title": "Parallel Pricing – Pay-As-You-Go Web Search for AI Agents"
      },
      {
        "url": "https://docs.parallel.ai/resources/faqs",
        "title": "Parallel API FAQs - Parallel"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/quickstart",
        "title": "Parallel MCP Server - Parallel"
      },
      {
        "url": "https://www.usagepricing.com/blueprint/parallel-web",
        "title": "Parallel Web Systems Pricing"
      },
      {
        "url": "https://parallel.ai/ai",
        "title": "Parallel | Web Search and Research APIs for AI Agents"
      },
      {
        "url": "https://developers.openai.com/api/docs/guides/spend-limits",
        "title": "Spend limits | OpenAI API"
      },
      {
        "url": "https://docs.parallel.ai/resources/changelog",
        "title": "Parallel API Changelog - Parallel"
      },
      {
        "url": "https://help.openai.com/en/articles/9186755-managing-projects-in-the-api-platform",
        "title": "Managing projects in the API platform"
      },
      {
        "url": "https://parallel.ai/articles/hermes-agent-web-search",
        "title": "# How to get better web search in Hermes Agent with the free Parallel MCP"
      },
      {
        "url": "https://www.perplexity.ai/help-center/en/articles/2026120201-how-to-reduce-credit-usage-in-computer-and-teammates",
        "title": "How to reduce credit usage in Computer and Teammates"
      }
    ]
  },
  "pplx2": {
    "answers": {
      "allowance": {
        "type": "choice",
        "choice": "ruled_out",
        "confidence": 0.6988273903054874,
        "probabilities": {
          "supported": 0.045419936625119416,
          "ruled_out": 0.7992182602036583,
          "unresolved": 0.1553618031712223
        }
      },
      "cap": {
        "type": "choice",
        "choice": "ruled_out",
        "confidence": 0.9047052042538344,
        "probabilities": {
          "supported": 0.009311668136718269,
          "ruled_out": 0.9364701361692229,
          "unresolved": 0.054218195694058696
        }
      }
    },
    "sources": [
      {
        "url": "https://parallel.ai/pricing",
        "title": "Parallel Pricing – Pay-As-You-Go Web Search for AI Agents"
      },
      {
        "url": "https://docs.parallel.ai/resources/faqs",
        "title": "Parallel API FAQs - Parallel"
      },
      {
        "url": "https://docs.parallel.ai/integrations/mcp/quickstart",
        "title": "Parallel MCP Server - Parallel"
      },
      {
        "url": "https://www.usagepricing.com/blueprint/parallel-web",
        "title": "Parallel Web Systems Pricing"
      },
      {
        "url": "https://parallel.ai/ai",
        "title": "Parallel | Web Search and Research APIs for AI Agents"
      },
      {
        "url": "https://developers.openai.com/api/docs/guides/spend-limits",
        "title": "Spend limits | OpenAI API"
      },
      {
        "url": "https://docs.parallel.ai/resources/changelog",
        "title": "Parallel API Changelog - Parallel"
      },
      {
        "url": "https://help.openai.com/en/articles/9186755-managing-projects-in-the-api-platform",
        "title": "Managing projects in the API platform"
      },
      {
        "url": "https://parallel.ai/articles/hermes-agent-web-search",
        "title": "# How to get better web search in Hermes Agent with the free Parallel MCP"
      },
      {
        "url": "https://www.perplexity.ai/help-center/en/articles/2026120201-how-to-reduce-credit-usage-in-computer-and-teammates",
        "title": "How to reduce credit usage in Computer and Teammates"
      }
    ]
  }
};
