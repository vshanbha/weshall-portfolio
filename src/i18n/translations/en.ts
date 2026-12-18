/**
 * English translations
 */
export const en = {
  // Site
  site: {
    name: 'We Shall Build',
    tagline: 'Build What Matters',
    description:
      'For founders and technical leads facing the decisions that cost time and money: build or buy, who to hire, and whether what AI built will hold.',
  },

  // Navigation
  nav: {
    home: 'Home',
    about: 'About',
    blog: 'Blog',
    // Label for the skills route; never rendered today (the route's nav.show
    // is false, ruling 2026-12-17), but kept valid for the NavConfig type.
    skills: 'Skills',
    // Label for the philosophy route; never rendered in the navbar today
    // (the route's nav.show is false), but kept valid for the NavConfig type.
    philosophy: 'The way we build',
    services: 'What I do',
    contact: 'Contact',
    features: 'Features',
    docs: 'Docs',
    getStarted: 'Get Started',
  },

  // Common
  common: {
    readMore: 'Read more',
    loading: 'Loading...',
    error: 'An error occurred',
    notFound: 'Page not found',
    backHome: 'Back to home',
    notFoundDescription: "The page you're looking for doesn't exist.",
    notFoundMessage: "Sorry, we couldn't find the page you're looking for.",
    copied: 'Copied!',
    copy: 'Copy',
  },

  // Hero Section
  hero: {
    title: 'Build what matters.',
    bridge:
      "For founders and technical leads facing the decisions whose consequences are paid in time and money: build or buy, who to hire, and whether what AI built will hold. I've been making those decisions in production for twenty years.",
    cta: {
      primary: "Let's talk",
      secondary: 'Read the latest',
    },
    rightColumn: {
      name: 'Vishal Shanbhag',
      lead: 'From circuit board to boardroom.',
      headline: 'Hardware foundations. Enterprise software. AI agents, from demo to production.',
      value: 'Twenty years of engineering judgement in production.',
      worksAcross: 'Works across',
      domains: 'Fintech · SaaS · Climate Tech',
      aboutLink: 'About me',
    },
  },

  // Tech Stack Section
  techStack: {
    astro: {
      name: 'Astro 7',
      desc: 'Server islands & content layer',
    },
    tailwind: {
      name: 'Tailwind v4',
      desc: 'Zero-runtime CSS engine',
    },
    typescript: {
      name: 'TypeScript',
      desc: 'Strict type safety defaults',
    },
    motion: {
      name: 'Motion',
      desc: 'Declarative animations',
    },
  },

  // Feature Tabs Section
  features: {
    sectionTitle: 'Everything you need.',
    sectionTitleHighlight: "Nothing you don't.",
    sectionDescription:
      'We stripped away the bloat and kept the primitives that actually speed up development for agencies and freelancers.',
    tabs: {
      design: {
        label: 'Design System',
        desc: 'Global tokens & typography',
        title: 'CSS-First Design Tokens',
        content:
          "Velocity implements a complete design system using Tailwind v4's new CSS-first configuration. No messy JavaScript config files for theme values.",
      },
      seo: {
        label: 'SEO & Meta',
        desc: 'OpenGraph & sitemaps',
        title: 'Automated SEO Handling',
        content:
          "Astro's content collections power strictly typed metadata injection for every page. Social share images are generated automatically.",
      },
      perf: {
        label: 'Performance',
        desc: '100/100 Core Web Vitals',
        title: 'Zero JS by Default',
        content:
          "We utilize Astro's island architecture to ensure your marketing pages ship 0kb of JavaScript to the client unless explicitly interactive.",
      },
      components: {
        label: 'Components',
        desc: 'Reusable UI primitives',
        title: 'Type-Safe Components',
        content:
          'Build with confidence using TypeScript-first components. Full prop validation and IDE autocompletion out of the box.',
      },
      i18n: {
        label: 'Internationalization',
        desc: 'Multi-language support',
        title: 'Built-in Internationalization',
        content:
          'First-class support for multi-language sites with type-safe translations, automatic locale detection, and SEO-friendly URL structures.',
      },
    },
  },

  // Credibility Section
  credibility: {
    badge: 'Production Tested',
    title: 'Built by We shall build Team. Born from',
    titleHighlight: 'deadline pressure',
    paragraph1:
      "We're a digital agency that ships high-performance marketing sites. We got tired of spending the first 3 days of every project setting up the same tooling, SEO configs, and type definitions.",
    paragraph2:
      "Velocity isn't a theoretical exercise. It's the exact codebase we use to deliver client projects in 14-21 days instead of the industry standard 60.",
    stats: {
      lighthouse: {
        score: 'Perfect',
        label: 'Lighthouse Scores',
      },
      delivery: {
        days: '14 Days',
        label: 'Avg. Delivery Time',
      },
    },
    standard: {
      title: 'The Velocity Standard',
      items: [
        'No unused CSS in production',
        'Images optimized at build time',
        'Type-safe Content Collections',
        'Accessible primitives pre-configured',
      ],
    },
    testimonial: {
      quote: '"The cleanest boilerplate I\'ve seen in 2024. It cuts the fluff."',
      author: '- Alex C., Senior Frontend Dev',
    },
  },

  // CTA Section
  cta: {
    title: 'Build what matters.',
    titleHighlight: '',
    description:
      "Every project starts with a conversation about what you're building, and how to get it across the line.",
    button: "Let's talk",
    docs: '',
    command: '',
  },

  // Footer
  footer: {
    tagline:
      'For founders and technical leads facing the decisions that cost time and money: build or buy, who to hire, and whether what AI built will hold.',
    copyright: '© {year} We Shall Build. All rights reserved.',
    madeWith: 'Made with',
    maintainedBy: 'Maintained by',
    aiUseInPublishing: 'AI use in publishing',
    agentSkills: 'Agent skills',
    links: {
      documentation: 'Documentation',
      github: 'GitHub',
      linkedin: 'LinkedIn',
      twitter: 'Twitter',
      license: 'License',
    },
  },

  // Home page
  home: {
    blog: {
      title: 'Latest articles',
    },
    stories: {
      title: 'Engagement stories',
      items: [
        {
          id: 'bluemoney',
          title: 'Talked a team out of building, and it saved the launch',
          subtitle: 'Short-term lending, Nigeria',
          paragraphs: [
            '<em>BlueMoney</em> is a regulated short-term lender in Nigeria. I pivoted a three-founder team out of inventory lending and convinced them to buy mature platforms rather than build from scratch. Launched January\u00a02026 after regulatory delays. Monthly sounding board sessions continue.',
          ],
        },
        {
          id: 'inbotiqa',
          title: 'From 40% to 95% compliance on a system banks actually run',
          subtitle: 'Enterprise email processing, global banking',
          paragraphs: [
            'At <em>Inbotiqa</em>, where I was a founding engineer, the platform processes 100,000+ transactional emails daily for global banking at 99.9% availability. Turnaround-time compliance went from 40% to 95%. Same-day close-out from 22% to 85%.',
          ],
        },
        {
          id: 'hdfc',
          title: 'Led a serverless evaluation years before it went mainstream',
          subtitle: 'Strategic architecture consulting, India',
          paragraphs: [
            "In 2015, at <em>HDFC Life</em>, I led a serverless/MBaaS platform evaluation, years before it became mainstream. Architected an internal mobile platform enabling policyholders' families to request verified home care for elderly parents. Build-versus-buy at scale.",
          ],
        },
      ],
    },
    testimonials: {
      title: 'What clients say',
      photoAlt: 'Photo of {author}',
      logoAlt: '{company} logo',
      items: [
        {
          id: 'bauai',
          company: 'BauAI',
          tag: 'AI agent hardening · from prototype to pilot',
          image: '/images/testimonials/tushar-adsul.jpg',
          logo: '/images/testimonials/bauai-logo.svg',
          logoDark: '/images/testimonials/bauai-logo-white.svg',
          author: 'Tushar Adsul',
          role: 'Managing Director',
          quote:
            "We had an early prototype that looked great in demos but wasn't production-ready. I was looking for someone who could tell me what was actually broken. Vishal came in as an advisor, reviewed our codebase, and helped us identify our flaws: what to keep, what to cut, and how to build up from the solid parts without a full rewrite. When we pivoted based on customer feedback, he showed us how to integrate new features without breaking what was already working. We shipped two fully working agents and were ready for our first pilot customers.",
          linkedin: 'https://www.linkedin.com/company/bauai/',
          website: 'https://www.bauai.eu/',
        },
        {
          id: 'bluemoney',
          company: 'BlueMoney',
          tag: 'Build vs. buy · regulated lender',
          storyId: 'bluemoney',
          image: '/images/testimonials/arrie-de-waal.jpg',
          wordmark: { a: 'Blue', b: 'Money', aColor: '#005CF0' },
          author: 'Arrie',
          role: 'Founding Engineer',
          quote:
            'Vishal helped us make the right build vs. buy decision under timeline pressure, set up our lending operations with professional SOPs, and continues to be our sounding board as we navigate the real market.',
          linkedin: 'https://www.linkedin.com/in/arrie-de-waal-a19a85110/',
          website: 'https://www.bluemoneyfinance.com/',
        },
        {
          id: 'sable',
          company: 'Sable International',
          tag: 'Banking-grade email platform · Inbotiqa',
          storyId: 'inbotiqa',
          author: 'Leanne Shrosbree',
          role: 'Customer Service & Operations Director',
          quote:
            'Through a genuinely collaborative partnership with Vishal and the Inbotiqa team, we\u2019ve been able to improve, refine and maximise YuDo\u2019s potential. It\u2019s supported our growth, enabled our teams and helped us deliver for our clients consistently. That longevity and value speak volumes about the people behind it. We\u2019re genuinely grateful for the care, support and partnership you\u2019ve shown us over such a long time.',
          linkedin: 'https://www.linkedin.com/in/leanne-shrosbree-74261b53/',
          website: 'https://www.sableinternational.com/',
        },
        {
          id: 'powermarket',
          company: 'PowerMarket',
          tag: 'Technical hiring advisory',
          image: '/images/testimonials/abhinav-jain.jpg',
          logo: '/images/testimonials/powermarket-logo.png',
          logoClass: 'h-16',
          author: 'Abhinav Jain',
          role: 'Founder',
          quote:
            'We had been looking into developing our tech and dev team. However, we needed advice on how to get started, who to hire, what kind of skills to target, and once we had a pipeline of candidates, how to evaluate their tech skills. Vishal was a phenomenal resource who guided us throughout the process, and then went above and beyond. He is one of the most knowledgeable technology resources that we have come across thus far and will definitely go back to him for further help.',
          linkedin: 'https://www.linkedin.com/in/abhinavjainuk/',
          website: 'https://powermarket.net/',
        },
        {
          id: 'ourish',
          company: 'Ourish',
          tag: 'Delivery leadership · complex, ambiguous scope',
          image: '/images/testimonials/kunal-kakar.jpg',
          logo: '/images/testimonials/ourish-logo.png',
          logoClass: 'h-16',
          author: 'Kunal Kakar',
          role: 'Director, Sales and Operations',
          quote:
            'Vishal was fantastic in his engagement. He clearly documented the project work, assisted on the project through and through and went above and beyond in delivering to the requirements in a very complex and ambiguous environment. Thanks Vishal for all the help and insights.',
          linkedin: 'https://www.linkedin.com/in/kunalkakar/',
          website: 'https://ourish.co.uk/',
        },
      ],
    },
  },

  // Services page
  services: {
    meta: {
      title: 'What I do',
      description:
        'Productised senior-architect engagements: a free 15-minute call, an honest hour, a short sprint, or ongoing monthly advisory, as far as the problem needs.',
    },
    hero: {
      title: 'Some decisions cost you when you get them wrong.',
      description:
        'For founders and technical leads at growth-stage companies who need a second senior operator in the room. Not a lecturer, not a slide deck, not an overconfident hallucinator. An engineer who has seen the patterns and can help you navigate them.',
    },
    howwork: {
      title: 'How I work',
      paragraphs: [
        'I work alongside founders and technical leads at a decision, a hire, an unproven AI build, or a sanity check.',
        "The relationship starts with a free fifteen-minute conversation to work out whether it's worth a longer one. No pitch, no obligation, no sales process.",
        'We figure out together what needs to happen next. Sometimes it is a single conversation. Sometimes it leads to ongoing work. The shape of the engagement follows the shape of the problem.',
      ],
    },
    cta: {
      title: 'It starts with a conversation.',
      description:
        "And it goes as far as the problem needs. A fifteen-minute call to meet, no pitch, no obligation. If it's worth continuing: an honest hour, a short working sprint, or ongoing advisory.",
      button: "Let's talk",
    },
  },

  // About page
  about: {
    meta: {
      title: 'About',
      description:
        'Builder, senior architect, and hands-on engineer. 20+ years from Mumbai to Cologne.',
    },
    origin: {
      title: 'Vishal Shanbhag',
      paragraphs: [
        'I come from Mumbai, India. These days I am in Hürth, near Cologne, Germany.',
        'I graduated as an electronics engineer from Mumbai University in 2002. I stumbled into software because, after the 9/11 attacks of 2001, jobs dried up and a financial crisis loomed. The software industry was the first to hire. I have been building production systems ever since.',
        'I came to Germany in 2023 because my wife was transferred. I like to travel, and the startup, software, and climate tech scene here? Das gefällt mir. I am staying.',
        'I speak five languages at varying levels of decline: English native, Hindi and Marathi native, Konkani conversational, German at B1 and counting.',
      ],
    },
    whatido: {
      title: 'How I build',
      paragraphs: [
        'I am, by nature, a builder. Most of my work starts the same way: a whiteboard or a napkin drawing, a founder saying, "I have an idea that needs software to give it life." Within a few months, that idea becomes a working prototype. And prototypes, when they solve something real, attract users, funding, and a team.',
        'When the system already exists, and the team is hitting the ceiling of what the current architecture can carry, the same instinct applies. I sit in a room with a founder or a CTO and a few senior engineers, and we take it apart together until we can all see what is actually there. Then we put it back together, sequenced, in a way the business can scale and the team can execute.',
        'I work with companies that have found their footing and need to build the systems that carry them through the next phase without breaking what is already working.',
      ],
    },
    beliefs: {
      title: 'What I believe',
      commandments: [
        {
          title: 'We shall ask WHY before we ask HOW.',
          tie: 'Every engagement opens here, before anyone says how: why build this, why now, who for.',
        },
        {
          title: 'We shall build for outcomes, not features.',
          tie: 'We work backwards from the outcome you need; the feature request is a symptom of it.',
        },
        {
          title: 'We shall prototype before we commit.',
          tie: 'A rough prototype that fails this week costs a week. A finished build that fails in market costs a quarter.',
        },
      ],
      fullTen: 'The way we build →',
    },
    careerarc: {
      title: 'The career arc, briefly',
      paragraphs: [
        'My first big job out of university was at <strong>Infosys</strong>, in their Banking & Capital Markets group. That is where I got my first global exposure: on-site in Richmond, Virginia, for a major US bank, harmonising a relational data model across 500+ tables.',
        '2006 took me to <strong>Lehman Brothers</strong> in Mumbai. I survived the 2008 bankruptcy. Met my future co-founder there.',
        'At <strong>Nomura</strong> I stayed with the same team, working in the same building. A few years later, in 2011, I co-founded <strong>Inbotiqa</strong> with the colleague I met at Lehman.',
      ],
      highlights: [
        {
          name: 'Inbotiqa / YUDOmail',
          description:
            ' is the work I am asked about most. I built the system that processes 100,000+ transactional emails a day for global banking, at 99.9% availability. The numbers I care about are the operational ones: turnaround-time compliance went from 40–60% to over 95%; same-day close-out from 22% to 85%; email volume dropped 43%, and complaints went to zero. Inbotiqa is a Techstars portfolio company and went through their Fintech accelerator in London in 2019.',
        },
        {
          name: 'BauAI',
          description:
            ' (Sep 2025 – Feb 2026) is the most recent. A vibe-coding-generated codebase that needed to become a scalable, production-ready product. The work was less "add more AI" and more "decide which AI-generated decisions survive contact with users."',
        },
      ],
      earlier:
        'Earlier: <strong>HDFC Life Insurance</strong> (early serverless, 2015), <strong>Progress Software</strong> (2011).',
      linkedin: {
        text: 'Connect with me on LinkedIn',
        url: 'https://www.linkedin.com/in/vishal-shanbhag-70b679a/',
        note: '; drop a note when you connect, or I might filter you as spam.',
      },
    },
    speaking: {
      title: 'Speaking, writing, mentorship',
      talks: {
        title: 'Speaking',
        items: [
          {
            event: 'Jcon Gen AI (Ljubljana, 2025)',
            title: "Hitchhiker's Guide to the AI Galaxy – for Java Developers",
            description:
              'A 60-minute session for 100+ developers on entering the GenAI universe: local LLMs, GraalVM polyglot setups, and MCP-powered Java services.',
          },
        ],
      },
      articles: {
        title: 'Select articles',
        intro: 'I write for JavaPro and Baeldung, two names every Java professional recognises.',
        items: [
          {
            title:
              'Bridging Java and Python for AI/ML in Production: The Case for GraalPy on GraalVM',
            url: 'https://javapro.io/2026/03/10/bridging-java-and-python-for-ai-ml-in-production-the-case-for-graalpy-on-graalvm/',
            platform: 'JavaPro',
          },
          {
            title:
              'Greener Code: Sustainable Java Deployments with Native Builds and Knative Serverless on Kubernetes',
            url: 'https://javapro.io/2025/06/11/greener-code-sustainable-java-deployments-with-native-builds-and-knative-serverless-on-kubernetes/',
            platform: 'JavaPro',
          },
          {
            title: 'How to Secure Ollama Server',
            url: 'https://medium.com/@vvsvish/how-to-secure-ollama-server-64cde5e59971',
            platform: 'Medium',
          },
          {
            title: "Flutter ain't going away",
            url: 'https://medium.com/@vvsvish',
            platform: 'Level Up Coding',
          },
          {
            title: "Why you shouldn't use Langchain's indexing API?",
            url: 'https://medium.com/@vvsvish',
            platform: 'Level Up Coding',
          },
          {
            title: 'Baeldung Author Page',
            url: 'https://www.baeldung.com/author/vishalshanbhag/',
            platform: 'Baeldung',
          },
        ],
      },
      mentoring: {
        title: 'Mentoring',
        items: [
          {
            org: 'Founder Institute',
            detail:
              'Mentor (2024 – present), advising early-stage startups on product and technical strategy.',
          },
          {
            org: 'ReDI School',
            detail:
              'Volunteer teacher (2023), mentoring students in HTML/CSS for integration and career development.',
          },
        ],
      },
    },
    offtheclock: {
      title: 'Off the clock',
      paragraphs: [
        'I trek, I travel, I write, in order of increasing frequency. I travel mostly by public transport. I cook rarely, badly, and enthusiastically (all three are related). I live to eat. I am, like every self-respecting Indian, a fan of spicy food, particularly the Malwani style Bombay duck, which is a fish, not a bird, named after my hometown. Yes, it confuses everyone.',
        "I like stories presented on a bigger screen. I watch Bollywood and Hollywood movies. I grew up listening to music from Kishore Kumar, Asha Bhosle, and R.D. Burman, and am now trying to make sense of German music. The Mahabharata, R.K. Narayan's condensed English version, is the one book that has stayed with me. As a kid, I was fascinated with technology. I always wanted to take things apart and put them back together. I called it reverse engineering. These days, I explore software builds with the same curiosity and write what I learn, sometimes with metaphors and analogies from Hollywood or Bollywood movies.",
      ],
      closingLead: 'If you have an idea that needs software to give it life, ',
      closing: "let's talk.",
    },
    editorialStandards: {
      title: 'Editorial standards',
      statement:
        "AI may assist with research, drafting, sense-checking, and review. Every article passes a human review gate. Writing, opinions, and observations remain the author’s own. The German edition is machine-translated and machine-naturalised under the author's direction, then reviewed by the author. It has not yet passed a native-speaker review. Client testimonials stay in the language in which they were written, quoted verbatim exactly as their authors approved them.",
    },
    cta: {
      title: 'Have a problem worth solving?',
      button: "Let's talk",
    },
  },

  // Contact page
  contact: {
    meta: {
      title: 'Contact',
      description:
        'Fifteen minutes, no commitment, no pitch. A straight answer on whether this is worth a longer conversation, including when the answer is no.',
    },
    hero: {
      title: 'Reach out.',
    },
    free: {
      description:
        'Fifteen minutes with a founder-engineer who has spent twenty years making the decisions that cost time and money: build or buy, who to hire, and whether what AI built will hold. No pitch, no obligation. You leave knowing whether a longer conversation is worth having.',
      button: "Let's talk",
      url: 'https://cal.com/vshanbhag/conversation-with-vishal',
    },
    paid: {
      title: 'Already know what you need?',
      description:
        'An honest hour on your problem with a senior architect: you leave knowing what to do next.',
      button: 'Book the honest hour',
      url: 'https://www.upwork.com/services/consultation/development-it-vishal-1688119352130330624?ref=project_share',
    },
  },

  // Forms
  form: {
    name: 'Name',
    email: 'Email',
    message: 'Message',
    submit: 'Submit',
    sending: 'Sending...',
    success: 'Message sent successfully!',
    error: 'Failed to send message. Please try again.',
  },

  // AI Agent skills
  skills: {
    meta: {
      title: 'AI Agent skills',
      description:
        'Open-source agent skills from weshall.build — plain SKILL.md files for any agent harness.',
    },
    hero: {
      title: 'AI Agent skills',
      description:
        'Skills we publish for any agent harness. Each one is a plain SKILL.md under an MIT licence — take it, run it, change it.',
    },
    relatedArticle: 'Related article',
    empty: 'No skills published yet.',
  },

  // Blog
  blog: {
    title: 'Learnings and Engineering Philosophy',
    description:
      'Learnings, knowledge sharing and engineering philosophy from twenty years of building and deploying software in production.',
    allPosts: 'All posts',
    featured: 'Featured',
    noPosts: 'No posts found',
    englishOnlyNotice: 'Note: the blog is currently published in English only.',
    relatedPosts: 'Related Posts',
    backToBlog: 'Back to Blog',
    authorBio:
      'Senior Java architect, startup CTO and cloud and AI engineer. Twenty years of shipping production systems, from banking to AI agents.',
    authorAboutLink: 'More about me',
    authorAboutLinkExternal: 'More about {author}',
    subscribe: 'Subscribe',
    subscribeDescription: 'Get the latest articles and updates delivered to your inbox.',
    emailPlaceholder: 'Enter your email',
    subscribeButton: 'Subscribe',
  },

  // Components Page
  components: {
    meta: {
      title: 'Components',
      description:
        "Explore Velocity's comprehensive UI component library. Production-ready, accessible, and beautifully designed.",
    },
    hero: {
      badge: 'Production Components',
      title: 'Component',
      titleHighlight: 'Library',
      description:
        'Production-ready UI primitives built with accessibility and performance in mind. Copy, paste, and customize to match your brand.',
      browseComponents: 'Browse Components',
      viewSource: 'View Source',
    },
    categories: {
      buttons: 'Buttons',
      inputs: 'Form Inputs',
      feedback: 'Feedback',
      overlays: 'Overlays',
      data: 'Data Display',
      loading: 'Loading',
    },
    sections: {
      buttons: {
        title: 'Buttons',
        description:
          'Interactive elements for actions and navigation. All variants support icons, loading states, and full accessibility.',
        variants: 'Variants',
        variantsHint: '6 styles for different contexts',
        sizes: 'Sizes',
        sizesHint: 'Responsive scaling',
        states: 'States',
        withIcons: 'With Icons',
        primary: 'Primary',
        secondary: 'Secondary',
        outline: 'Outline',
        ghost: 'Ghost',
        link: 'Link',
        destructive: 'Destructive',
        small: 'Small',
        medium: 'Medium',
        large: 'Large',
        default: 'Default',
        loading: 'Loading',
        disabled: 'Disabled',
        send: 'Send',
        export: 'Export',
        star: 'Star',
      },
      inputs: {
        title: 'Form Inputs',
        description:
          'Text fields, selects, checkboxes, and more. Built with native validation and ARIA support.',
        textInput: 'Text Input',
        textInputHint: 'With labels & validation',
        textarea: 'Textarea',
        textareaHint: 'Multi-line text input',
        select: 'Select',
        selectHint: 'Native dropdown',
        checkboxes: 'Checkboxes',
        checkboxesHint: 'Multi-select controls',
        planSelection: 'Plan Selection',
        planSelectionHint: 'Card-style radio options',
        emailLabel: 'Email address',
        emailPlaceholder: 'you@example.com',
        passwordLabel: 'Password',
        passwordPlaceholder: '••••••••',
        passwordHint: 'Must be at least 8 characters',
        disabledLabel: 'Disabled',
        disabledPlaceholder: 'Cannot edit',
        messageLabel: 'Message',
        messagePlaceholder: 'Write your message here...',
        messageHint: 'Supports markdown formatting',
        countryLabel: 'Country',
        selectCountry: 'Select a country...',
        termsLabel: 'I agree to the terms of service',
        updatesLabel: 'Send me product updates',
        notificationsLabel: 'Enable notifications',
        notificationsDesc: 'Receive alerts for important updates',
        planFree: 'Free',
        planFreeDesc: 'Basic features for personal projects',
        planPro: 'Pro',
        planProDesc: 'Advanced tools for professionals',
        planTeam: 'Team',
        planTeamDesc: 'Collaboration features for teams',
      },
      feedback: {
        title: 'Feedback',
        description:
          'Badges, alerts, and status indicators to communicate state and guide user actions.',
        badges: 'Badges',
        badgesHint: 'Status indicators',
        alerts: 'Alerts',
        alertsHint: 'Contextual messages',
        default: 'Default',
        success: 'Success',
        warning: 'Warning',
        error: 'Error',
        info: 'Info',
        tipTitle: 'Tip',
        tipContent: 'Use keyboard shortcuts to navigate faster. Press',
        tipKey: '⌘K',
        tipEnd: 'to open the command palette.',
        deployTitle: 'Deployment successful',
        deployContent: 'Your changes are now live at',
        limitTitle: 'Approaching limit',
        limitContent: "You've used 80% of your monthly API quota. Consider upgrading your plan.",
        buildTitle: 'Build failed',
        buildContent: 'Error in',
        buildError: 'missing required prop "variant"',
      },
      overlays: {
        title: 'Overlays',
        description:
          'Dialogs, dropdowns, tooltips, and tabs. Full keyboard navigation and focus management.',
        dialog: 'Dialog',
        dialogHint: 'Modal overlay',
        dropdown: 'Dropdown',
        dropdownHint: 'Action menu',
        tooltips: 'Tooltips',
        tooltipsHint: 'Contextual hints',
        tabs: 'Tabs',
        tabsHint: 'Content organization',
        openDialog: 'Open Dialog',
        deleteTitle: 'Delete project?',
        deleteDesc: 'This action cannot be undone.',
        deleteConfirm: 'Are you sure you want to delete',
        deleteWarning: 'All files, deployments, and analytics data will be permanently removed.',
        cancel: 'Cancel',
        deleteProject: 'Delete Project',
        actions: 'Actions',
        edit: 'Edit',
        duplicate: 'Duplicate',
        share: 'Share',
        archive: 'Archive',
        delete: 'Delete',
        top: 'Top',
        bottom: 'Bottom',
        left: 'Left',
        right: 'Right',
        tooltipTop: 'Tooltip on top',
        tooltipBottom: 'Tooltip on bottom',
        tooltipLeft: 'Tooltip on left',
        tooltipRight: 'Tooltip on right',
        overview: 'Overview',
        analytics: 'Analytics',
        settings: 'Settings',
        overviewContent:
          'Project overview with key metrics and recent activity. Tabs support full keyboard navigation.',
        analyticsContent:
          'Analytics data with charts and performance insights. Press arrow keys to navigate between tabs.',
        settingsContent: 'Configure your project settings. Use Home/End to jump to first/last tab.',
      },
      data: {
        title: 'Data Display',
        description: 'Cards, avatars, and icons for presenting content and user information.',
        cards: 'Cards',
        cardsHint: 'Content containers',
        avatars: 'Avatars',
        avatarsHint: 'User representations',
        icons: 'Icons',
        iconsHint: 'Lucide icon set: 24 included',
        stacked: 'Stacked',
        performance: 'Performance',
        performanceScore: '100/100 Lighthouse',
        performanceDesc:
          'Zero JavaScript by default. Islands architecture with selective hydration for optimal speed.',
        typeSafe: 'Type-Safe',
        typeSafeScore: 'Full TypeScript',
        typeSafeDesc:
          'Strict types throughout with IDE autocompletion and compile-time error checking.',
        i18nReady: 'i18n Ready',
        i18nScore: 'Multi-language',
        i18nDesc:
          'Built-in translation system with SEO-friendly URLs and automatic locale detection.',
      },
      loading: {
        title: 'Loading',
        description: 'Skeleton loaders for perceived performance while content is being fetched.',
        skeletonTypes: 'Skeleton Types',
        skeletonTypesHint: 'Text, circular, rectangular',
        cardSkeleton: 'Card Skeleton',
        cardSkeletonHint: 'Composite loading state',
      },
    },
    cta: {
      title: 'Ready to build?',
      description:
        'These components are just the beginning. Clone Velocity and start shipping faster.',
      cloneRepo: 'Clone Repository',
      readDocs: 'Read Documentation',
    },
  },

  // Consent Banner
  consent: {
    heading: 'Cookie Preferences',
    description:
      'We use cookies to enhance your browsing experience, serve personalized content, and analyze our traffic.',
    acceptAll: 'Accept All',
    declineAll: 'Decline All',
    customize: 'Customize',
    savePreferences: 'Save Preferences',
    settingsHeading: 'Privacy Settings',
    privacyPolicyLabel: 'Privacy Policy',
    alwaysOn: 'Always on',
  },

  // Redirect shims (root / and locale-less /blog/…) — visible fallback text
  // while the JS/meta refresh runs. Shims render t('redirect.*',
  // defaultLocale): this entry displays while this locale is the default and
  // is never hardcoded in the pages (docs/STANDARDS.md → String Integrity).
  redirect: {
    home: 'Go to the English homepage',
    title: 'Redirecting...',
    toArticle: 'Redirecting to',
    articleName: 'the article',
  },
} as const;

export type TranslationKeys = typeof en;

/**
 * Recursive union of every dotted translation key path (e.g. 'nav.about').
 */
type NestedKeyOf<T> = T extends object
  ? {
      [K in keyof T]: K extends string
        ? T[K] extends object
          ? `${K}.${NestedKeyOf<T[K]>}`
          : K
        : never;
    }[keyof T]
  : never;

export type TranslationKey = NestedKeyOf<TranslationKeys>;

/**
 * Structure every locale file must satisfy (Velocity's `SiteStrings`
 * pattern): all keys from `en`, with string values widened to `string`.
 * Use with `satisfies` so a missing or extra key is a type error.
 */
export type SiteStrings<T = TranslationKeys> = {
  [K in keyof T]: T[K] extends string ? string : T[K] extends object ? SiteStrings<T[K]> : T[K];
};
