/**
 * German translations
 */
import type { SiteStrings } from './en';

export const de = {
  site: {
    name: 'We Shall Build',
    // Brand tagline stays English in every locale, like the philosophy one-liners.
    tagline: 'Build What Matters',
    // "Teamleiter Softwareentwicklung" is the term German job portals use for this
    // role: the anglicism "Lead" reads as a sales prospect in German, and
    // "engineering" alone evokes manufacturing, so the term pins it to software.
    description:
      'Für Gründer und Teamleiter der Softwareentwicklung vor den Entscheidungen, die Zeit und Geld kosten: bauen oder kaufen, wen einstellen, ob das KI-Gebaute hält.',
  },
  nav: {
    home: 'Startseite',
    about: 'Über mich',
    blog: 'Blog',
    skills: 'Skills',
    philosophy: 'So bauen wir',
    services: 'Was ich mache',
    contact: 'Kontakt',
    features: 'Funktionen',
    docs: 'Dokumentation',
    getStarted: 'Loslegen',
  },
  common: {
    readMore: 'Weiterlesen',
    loading: 'Laden...',
    error: 'Ein Fehler ist aufgetreten',
    notFound: 'Seite nicht gefunden',
    backHome: 'Zurück zur Startseite',
    notFoundDescription: 'Die gesuchte Seite existiert nicht.',
    notFoundMessage: 'Die gesuchte Seite konnte nicht gefunden werden.',
    copied: 'Kopiert!',
    copy: 'Kopieren',
  },
  // Hero Section
  hero: {
    title: 'Build what matters.',
    bridge:
      'Für Gründer und Teamleiter der Softwareentwicklung vor den Entscheidungen, die Zeit und Geld kosten: selbst bauen oder kaufen, wen einstellen und ob das hält, was KI gebaut hat. Ich mache diese Entscheidungen seit zwanzig Jahren im Produktivbetrieb.',
    cta: {
      primary: 'Gespräch vereinbaren',
      secondary: 'Neueste Artikel lesen',
    },
    rightColumn: {
      name: 'Vishal Shanbhag',
      lead: 'From circuit board to boardroom.',
      headline:
        'Hardware-Fundamente. Enterprise-Software. KI-Agenten, von der Demo bis zur Produktion.',
      value: 'Zwanzig Jahre Engineering-Urteilskraft im Produktivbetrieb.',
      worksAcross: 'Aktiv in',
      domains: 'Fintech · SaaS · Climate-Tech',
      aboutLink: 'Über mich',
    },
  },
  techStack: {
    astro: {
      name: 'Astro 7',
      desc: 'Server Islands & Content Layer',
    },
    tailwind: {
      name: 'Tailwind v4',
      desc: 'Zero-Runtime CSS-Engine',
    },
    typescript: {
      name: 'TypeScript',
      desc: 'Strikte Typensicherheit als Standard',
    },
    motion: {
      name: 'Motion',
      desc: 'Deklarative Animationen',
    },
  },
  features: {
    sectionTitle: 'Alles, was Sie brauchen.',
    sectionTitleHighlight: 'Nichts, was Sie nicht brauchen.',
    sectionDescription:
      'Wir haben den Ballast entfernt und nur die Grundbausteine behalten, die Agenturen und Freiberufler wirklich beschleunigen.',
    tabs: {
      design: {
        label: 'Designsystem',
        desc: 'Globale Tokens & Typografie',
        title: 'CSS-First Design Tokens',
        content:
          'Velocity implementiert ein vollständiges Designsystem mit der neuen CSS-First-Konfiguration von Tailwind v4. Keine unübersichtlichen JavaScript-Konfigurationsdateien für Theme-Werte.',
      },
      seo: {
        label: 'SEO & Meta',
        desc: 'OpenGraph & Sitemaps',
        title: 'Automatisierte SEO-Verwaltung',
        content:
          'Astros Content Collections ermöglichen streng typisierte Metadaten-Injektion für jede Seite. Social-Share-Bilder werden automatisch generiert.',
      },
      perf: {
        label: 'Leistung',
        desc: '100/100 Core Web Vitals',
        title: 'Standardmäßig kein JavaScript',
        content:
          'Wir nutzen Astro-Inselarchitektur, um sicherzustellen, dass Ihre Marketingseiten 0 KB JavaScript an den Client ausliefern, sofern nicht explizit interaktiv.',
      },
      components: {
        label: 'Komponenten',
        desc: 'Wiederverwendbare UI-Primitive',
        title: 'Typsichere Komponenten',
        content:
          'Bauen Sie mit Vertrauen dank TypeScript-First-Komponenten. Vollständige Prop-Validierung und IDE-Autovervollständigung direkt aus der Box.',
      },
      i18n: {
        label: 'Internationalisierung',
        desc: 'Mehrsprachige Unterstützung',
        title: 'Integrierte Internationalisierung',
        content:
          'Erstklassige Unterstützung für mehrsprachige Websites mit typsicheren Übersetzungen, automatischer Spracherkennung und SEO-freundlichen URL-Strukturen.',
      },
    },
  },
  credibility: {
    badge: 'Produktionsgetestet',
    title: 'Entwickelt vom We shall build Team. Entstanden aus',
    titleHighlight: 'Termindruck',
    paragraph1:
      'Wir sind eine digitale Agentur, die leistungsstarke Marketing-Websites ausliefert. Wir wurden es leid, die ersten drei Tage jedes Projekts damit zu verbringen, dieselben Tools, SEO-Konfigurationen und Typdefinitionen einzurichten.',
    paragraph2:
      'Velocity ist kein theoretisches Konzept. Es ist genau die Codebasis, die wir verwenden, um Kundenprojekte in 14–21 Tagen statt in den branchenüblichen 60 Tagen auszuliefern.',
    stats: {
      lighthouse: {
        score: 'Perfekt',
        label: 'Lighthouse-Werte',
      },
      delivery: {
        days: '14 Tage',
        label: 'Durchschnittliche Lieferzeit',
      },
    },
    standard: {
      title: 'Der Velocity-Standard',
      items: [
        'Kein ungenutztes CSS in der Produktion',
        'Bilder werden zur Build-Zeit optimiert',
        'Typsichere Content Collections',
        'Barrierefreie Primitive vorkonfiguriert',
      ],
    },
    testimonial: {
      quote: '„Das sauberste Boilerplate, das ich 2024 gesehen habe. Es streicht den Ballast."',
      author: '— Alex C., Senior Frontend-Entwickler',
    },
  },
  cta: {
    title: 'Build what matters.',
    titleHighlight: '',
    description:
      'Jedes Projekt beginnt mit einem Gespräch über das, was Sie bauen, und wie Sie es ans Ziel bringen.',
    button: 'Gespräch vereinbaren',
    docs: '',
    command: '',
  },
  footer: {
    tagline:
      'Für Gründer und Teamleiter der Softwareentwicklung vor den Entscheidungen, die Zeit und Geld kosten: selbst bauen oder kaufen, wen einstellen und ob das hält, was KI gebaut hat.',
    copyright: '© {year} We Shall Build. Alle Rechte vorbehalten.',
    madeWith: 'Erstellt mit',
    maintainedBy: 'Betreut von',
    aiUseInPublishing: 'KI-Einsatz bei der Veröffentlichung',
    agentSkills: 'KI-Agent-Skills',
    links: {
      documentation: 'Dokumentation',
      github: 'GitHub',
      linkedin: 'LinkedIn',
      twitter: 'Twitter',
      license: 'Lizenz',
    },
  },
  // Home page
  home: {
    blog: {
      title: 'Neueste Artikel',
    },
    stories: {
      title: 'Projektgeschichten',
      items: [
        {
          id: 'bluemoney',
          title: 'Ein Team vom Bauen abgebracht und den Launch gerettet',
          subtitle: 'Kurzfristkredite, Nigeria',
          paragraphs: [
            '<em>BlueMoney</em> ist ein regulierter Kurzfristkreditgeber in Nigeria. Ich habe ein dreiköpfiges Gründer-Team von der Lagerbestandsfinanzierung weggelenkt und sie überzeugt, ausgereifte Plattformen zu kaufen, statt bei null zu bauen. Launch im Januar\u00a02026 nach regulatorischen Verzögerungen. Monatliche Sounding-Board-Sitzungen laufen weiter.',
          ],
        },
        {
          id: 'inbotiqa',
          title: 'Von 40 % auf 95 % Compliance in einem System, das Banken wirklich betreiben',
          subtitle: 'Unternehmens-E-Mail-Verarbeitung, globales Bankwesen',
          paragraphs: [
            'Bei <em>Inbotiqa</em>, wo ich Gründungsingenieur war, verarbeitet die Plattform täglich über 100.000 transaktionale E-Mails für globale Banken bei 99,9 % Verfügbarkeit. Turnaround-Time-Compliance von 40 % auf 95 %, Same-Day-Close-out von 22 % auf 85 %.',
          ],
        },
        {
          id: 'hdfc',
          title: 'Eine Serverless-Evaluation geleitet, Jahre bevor sie Mainstream wurde',
          subtitle: 'Strategische Architekturberatung, Indien',
          paragraphs: [
            '2015 habe ich bei <em>HDFC Life</em> eine Serverless-/MBaaS-Plattform-Evaluation geleitet, Jahre bevor sie Mainstream wurde. Dazu habe ich eine interne Mobile-Plattform entworfen, mit der die Familien der Versicherten für ältere Eltern verifizierte häusliche Pflege anfordern konnten. Build-versus-buy im großen Maßstab.',
          ],
        },
      ],
    },
    testimonials: {
      title: 'Was Kunden sagen',
      photoAlt: 'Foto von {author}',
      logoAlt: '{company}-Logo',
      // Client quotes stay in the language they were provided in, verbatim in
      // every locale: translating would misattribute words their authors never
      // approved (all current quotes were provided in English).
      items: [
        {
          id: 'bauai',
          company: 'BauAI',
          tag: 'KI-Agenten-Härtung · vom Prototyp zum Pilotkunden',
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
          tag: 'Build-vs-Buy · regulierter Kreditgeber',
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
          tag: 'E-Mail-Plattform für Banken · Inbotiqa',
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
          tag: 'Beratung zum Aufbau des Tech-Teams',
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
          tag: 'Lieferung in komplexem, mehrdeutigem Umfeld',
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
      title: 'Was ich mache',
      description:
        'Produktisierte Senior-Architekt-Angebote: kostenloses 15-Minuten-Gespräch, ehrliche Stunde, kurzer Sprint oder monatliche Beratung, so weit das Problem reicht.',
    },
    hero: {
      title: 'Manche Entscheidungen kosten Sie, wenn Sie sie falsch treffen.',
      description:
        'Für Gründer und Teamleiter der Softwareentwicklung in Wachstumsunternehmen, die einen zweiten Senior-Operator im Raum brauchen. Kein Belehrer, kein Slide-Deck, kein selbstüberschätzender Halluzinierer. Ein Ingenieur, der die Muster gesehen hat und Ihnen hilft, sich durch sie zu navigieren.',
    },
    howwork: {
      title: 'Wie ich arbeite',
      paragraphs: [
        'Ich arbeite mit Gründern und Teamleitern der Softwareentwicklung an einer Entscheidung, einer Einstellung, einem unausgereiften KI-Build oder einem Sanity Check.',
        'Die Beziehung beginnt mit einem kostenlosen fünfzehnminütigen Gespräch, um herauszufinden, ob sich ein längeres davon lohnt. Kein Pitch, keine Verpflichtung, kein Verkaufsprozess.',
        'Gemeinsam finden wir heraus, was als Nächstes passieren muss. Manchmal ist es ein einziges Gespräch. Manchmal führt es zu einer laufenden Zusammenarbeit. Die Form des Engagements folgt der Form des Problems.',
      ],
    },
    cta: {
      title: 'Es beginnt mit einem Gespräch.',
      description:
        'Und es geht so weit, wie es das Problem braucht. Ein fünfzehnminütiges Kennenlerngespräch, kein Pitch, keine Verpflichtung. Wenn es sich lohnt, weiterzugehen: eine ehrliche Stunde, ein kurzer Sprint oder laufende Beratung.',
      button: 'Gespräch vereinbaren',
    },
  },
  // About page
  about: {
    meta: {
      title: 'Über mich',
      description:
        'Builder, Senior-Architekt und Hands-on-Engineer. 20+ Jahre von Mumbai nach Köln.',
    },
    origin: {
      title: 'Vishal Shanbhag',
      paragraphs: [
        'Ich komme aus Mumbai, Indien. Heute lebe ich in Hürth, bei Köln, Deutschland.',
        'Ich habe 2002 als Elektroingenieur an der Mumbai University abgeschlossen. Ich bin in die Softwarewelt gerutscht: Nach den Anschlägen vom 11. September 2001 trockneten die Jobs aus und eine Finanzkrise stand bevor. Die Softwareindustrie war die Erste, die eingestellt hat. Seitdem baue ich Produktivsysteme.',
        'Ich bin 2023 nach Deutschland gekommen, weil meine Frau versetzt wurde. Ich reise gerne, und die Startup-, Software- und Climate-Tech-Szene hier? Das gefällt mir. Ich bleibe.',
        'Ich spreche fünf Sprachen, in unterschiedlichem Verfallszustand: Englisch muttersprachlich, Hindi und Marathi muttersprachlich, Konkani auf Gesprächsniveau, Deutsch auf B1-Niveau – Tendenz steigend.',
      ],
    },
    whatido: {
      title: 'Wie ich baue',
      paragraphs: [
        'Ich bin von Natur aus ein Builder. Meine Arbeit beginnt meistens so: ein Whiteboard oder eine Zeichnung auf einer Serviette, ein Gründer, der sagt: „Ich habe eine Idee, die Software braucht, um lebendig zu werden." Innerhalb weniger Monate wird aus dieser Idee ein funktionierender Prototyp – und Prototypen, wenn sie etwas Echtes lösen, ziehen Nutzer, Finanzierung und ein Team an.',
        'Wenn das System bereits existiert und das Team an die Grenze dessen stößt, was die aktuelle Architektur noch tragen kann, greift derselbe Instinkt. Ich setze mich mit einem Gründer oder CTO und einigen Senior Engineers in einen Raum und zerlege das System gemeinsam mit ihnen, bis wir alle sehen, was tatsächlich da ist. Dann setzen wir es wieder zusammen – so geordnet, dass das Unternehmen skalieren und das Team seine Arbeit umsetzen kann.',
        'Ich arbeite mit Unternehmen, die festen Boden unter den Füßen gefunden haben und die Systeme bauen müssen, die sie durch die nächste Phase tragen, ohne das bisher Funktionierende zu zerstören.',
      ],
    },
    beliefs: {
      title: 'Woran ich glaube',
      // The "We shall …" imperative one-liners stay in English in every
      // locale (brand voice, same convention as the philosophy page);
      // only the tie lines below them are translated.
      commandments: [
        {
          title: 'We shall ask WHY before we ask HOW.',
          tie: 'Jedes Engagement beginnt hier, bevor jemand nach dem Wie fragt: warum das bauen, warum jetzt, für wen.',
        },
        {
          title: 'We shall build for outcomes, not features.',
          tie: 'Wir arbeiten rückwärts vom Ergebnis, das Sie brauchen; die Feature-Anfrage ist nur ein Symptom davon.',
        },
        {
          title: 'We shall prototype before we commit.',
          tie: 'Ein grober Prototyp, der diese Woche scheitert, kostet eine Woche. Ein fertiger Build, der im Markt scheitert, kostet ein Quartal.',
        },
      ],
      fullTen: 'So bauen wir →',
    },
    careerarc: {
      title: 'Der Karriereweg, kurz erzählt',
      paragraphs: [
        'Mein erster großer Job nach der Universität war bei <strong>Infosys</strong> in der Gruppe Banking & Capital Markets. Dort bekam ich meine erste internationale Erfahrung: vor Ort in Richmond, Virginia, für eine große US-Bank – ich harmonisierte ein relationales Datenmodell über mehr als 500 Tabellen hinweg.',
        '2006 führte es mich zu <strong>Lehman Brothers</strong> nach Mumbai. Ich habe die Insolvenz von 2008 überlebt und dort meinen späteren Mitgründer kennengelernt.',
        'Bei <strong>Nomura</strong> blieb ich im selben Team, im selben Gebäude. Einige Jahre später, 2011, habe ich <strong>Inbotiqa</strong> zusammen mit dem Kollegen mitgegründet, den ich bei Lehman kennengelernt hatte.',
      ],
      highlights: [
        {
          name: 'Inbotiqa / YUDOmail',
          description:
            ' ist die Arbeit, nach der ich am häufigsten gefragt werde. Ich habe das System gebaut, das für das globale Bankwesen über 100.000 transaktionale E-Mails pro Tag bei 99,9 % Verfügbarkeit verarbeitet. Die Zahlen, die mich interessieren, sind die operativen: Die Turnaround-Time-Compliance stieg von 40–60 % auf über 95 %, der Same-Day-Close-out von 22 % auf 85 %, das E-Mail-Volumen sank um 43 % und Beschwerden gingen auf null. Inbotiqa ist ein Techstars-Portfolio-Unternehmen und durchlief 2019 deren Fintech-Accelerator in London.',
        },
        {
          name: 'BauAI',
          description:
            ' (Sep. 2025 – Feb. 2026) ist die jüngste. Eine per Vibe-Coding generierte Codebasis, die zu einem skalierbaren, produktionsreifen Produkt werden musste. Die Arbeit bestand weniger aus „mehr KI“ und mehr aus „entscheiden, welche KI-generierten Entscheidungen den Kontakt mit Nutzern überstehen“.',
        },
      ],
      earlier:
        'Zuvor: <strong>HDFC Life Insurance</strong> (frühes Serverless, 2015), <strong>Progress Software</strong> (2011).',
      linkedin: {
        text: 'Vernetzen Sie sich mit mir auf LinkedIn',
        url: 'https://www.linkedin.com/in/vishal-shanbhag-70b679a/',
        note: '; schreiben Sie mir beim Vernetzen eine kurze Nachricht, sonst filtere ich Sie möglicherweise als Spam.',
      },
    },
    speaking: {
      title: 'Vorträge, Schreiben, Mentoring',
      talks: {
        title: 'Vorträge',
        items: [
          {
            event: 'Jcon Gen AI (Ljubljana, 2025)',
            title: "Hitchhiker's Guide to the AI Galaxy – for Java Developers",
            description:
              'Eine 60-minütige Session für über 100 Entwickler zum Einstieg in das GenAI-Universum: lokale LLMs, GraalVM-Polyglot-Setups und MCP-gestützte Java-Services.',
          },
        ],
      },
      articles: {
        title: 'Ausgewählte Artikel',
        intro: 'Ich schreibe für JavaPro und Baeldung – zwei Namen, die jeder Java-Profi kennt.',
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
            // Published article title — kept in English
            title: "Flutter ain't going away",
            url: 'https://medium.com/@vvsvish',
            platform: 'Level Up Coding',
          },
          {
            // Published article title — kept in English
            title: "Why you shouldn't use Langchain's indexing API?",
            url: 'https://medium.com/@vvsvish',
            platform: 'Level Up Coding',
          },
          {
            title: 'Baeldung-Autorenseite',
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
              'Mentor (2024 – heute), Beratung von Start-ups in der Frühphase bei Produkt- und Technikstrategie.',
          },
          {
            org: 'ReDI School',
            detail:
              'Ehrenamtliche Lehrkraft (2023), Mentoring von Studierenden in HTML/CSS für Integration und berufliche Entwicklung.',
          },
        ],
      },
    },
    offtheclock: {
      title: 'Feierabend',
      paragraphs: [
        'Ich wandere, ich reise, ich schreibe, in aufsteigender Frequenz. Ich reise meistens mit öffentlichen Verkehrsmitteln. Ich koche selten, schlecht und begeistert (alle drei hängen zusammen). Ich lebe, um zu essen. Wie jeder Inder, der auf sich hält, bin ich ein Fan von scharfen Speisen, besonders dem Malwani-Stil Bombay Duck – das ist ein Fisch, kein Vogel, benannt nach meiner Heimatstadt. Ja, es verwirrt alle.',
        'Ich mag Geschichten auf der großen Leinwand. Ich schaue Bollywood- und Hollywood-Filme. Ich bin mit der Musik von Kishore Kumar, Asha Bhosle und R.D. Burman aufgewachsen und versuche jetzt, deutscher Musik beizukommen. Die Mahabharata, die englische Kurzfassung von R.K. Narayan, ist das eine Buch, das mir geblieben ist. Als Kind war ich fasziniert von Technik. Ich wollte immer alles auseinandernehmen und wieder zusammenbauen. Ich nannte es Reverse Engineering. Heute erkunde ich Software-Builds mit derselben Neugier und schreibe auf, was ich lerne, manchmal mit Metaphern und Analogien aus Hollywood- oder Bollywood-Filmen.',
      ],
      closingLead: 'Wenn Sie eine Idee haben, die Software braucht, um lebendig zu werden, ',
      closing: 'lassen Sie uns sprechen.',
    },
    editorialStandards: {
      title: 'Redaktionelle Standards',
      statement:
        'KI kann bei Recherche, Entwürfen, Plausibilitätsprüfungen und Reviews unterstützen. Jeder Artikel durchläuft ein menschliches Review-Gate. Text, Meinungen und Beobachtungen bleiben die eigenen des Autors. Die deutsche Ausgabe wurde maschinell übersetzt und unter der Leitung des Autors sprachlich überarbeitet, dann vom Autor geprüft. Eine Prüfung durch einen Muttersprachler steht noch aus. Kundenstimmen bleiben in der Sprache, in der sie verfasst wurden und werden wörtlich so zitiert, wie ihre Autoren sie freigegeben haben.',
    },
    cta: {
      title: 'Ein Problem, das es wert ist, gelöst zu werden?',
      button: 'Gespräch vereinbaren',
    },
  },
  contact: {
    meta: {
      title: 'Kontakt',
      description:
        'Fünfzehn Minuten, keine Verpflichtung, kein Pitch. Eine klare Antwort darauf, ob sich ein längeres Gespräch lohnt, auch wenn die Antwort nein lautet.',
    },
    hero: {
      title: 'Melden Sie sich.',
    },
    free: {
      description:
        'Fünfzehn Minuten mit einem Founder-Engineer, der zwanzig Jahre lang die Entscheidungen getroffen hat, die Zeit und Geld kosten: selbst bauen oder kaufen, wen einstellen und ob das hält, was KI gebaut hat. Kein Pitch, keine Verpflichtung. Sie wissen danach, ob sich ein längeres Gespräch lohnt.',
      button: 'Gespräch vereinbaren',
      url: 'https://cal.com/vshanbhag/conversation-with-vishal',
    },
    paid: {
      title: 'Sie wissen schon, was Sie brauchen?',
      description:
        'Eine ehrliche Stunde an Ihrem Problem mit einem Senior-Architekten: Sie wissen danach, was als Nächstes zu tun ist.',
      button: 'Die ehrliche Stunde buchen',
      url: 'https://www.upwork.com/services/consultation/development-it-vishal-1688119352130330624?ref=project_share',
    },
  },
  form: {
    name: 'Name',
    email: 'E-Mail',
    message: 'Nachricht',
    submit: 'Absenden',
    sending: 'Wird gesendet...',
    success: 'Nachricht erfolgreich gesendet!',
    error: 'Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es später erneut.',
  },
  skills: {
    meta: {
      title: 'KI-Agent-Skills',
      description:
        'Open-Source-Agent-Skills von weshall.build — schlichte SKILL.md-Dateien für jeden Agent-Harness.',
    },
    hero: {
      title: 'KI-Agent-Skills',
      description:
        'Skills, die wir für jeden Agent-Harness veröffentlichen. Jedes ist eine schlichte SKILL.md unter MIT-Lizenz — nehmen Sie es, benutzen Sie es, ändern Sie es.',
    },
    relatedArticle: 'Zugehöriger Beitrag',
    empty: 'Noch keine Skills veröffentlicht.',
  },
  blog: {
    title: 'Erkenntnisse und Engineering-Philosophie',
    description:
      'Erkenntnisse, Wissenstransfer und Engineering-Philosophie aus zwanzig Jahren Softwareentwicklung und Deployment im Produktivbetrieb.',
    allPosts: 'Alle Beiträge',
    featured: 'Hervorgehoben',
    noPosts: 'Keine Beiträge gefunden',
    englishOnlyNotice: 'Hinweis: Der Blog ist bis auf Weiteres nur auf Englisch.',
    relatedPosts: 'Verwandte Beiträge',
    backToBlog: 'Zurück zum Blog',
    authorBio:
      'Senior-Java-Architect, Startup-CTO und Cloud- und AI-Ingenieur. Zwanzig Jahre Produktionssysteme, von Banking bis AI-Agenten.',
    authorAboutLink: 'Mehr über mich',
    authorAboutLinkExternal: 'Mehr über {author}',
    subscribe: 'Abonnieren',
    subscribeDescription: 'Erhalten Sie die neuesten Artikel und Updates direkt in Ihr Postfach.',
    emailPlaceholder: 'Geben Sie Ihre E-Mail-Adresse ein',
    subscribeButton: 'Abonnieren',
  },
  components: {
    meta: {
      title: 'Komponenten',
      description:
        'Entdecken Sie Velocitys umfassende UI-Komponentenbibliothek. Produktionsreif, barrierefrei und schön gestaltet.',
    },
    hero: {
      badge: 'Produktionskomponenten',
      title: 'Komponenten-',
      titleHighlight: 'Bibliothek',
      description:
        'Produktionsreife UI-Primitive, entwickelt mit Blick auf Barrierefreiheit und Leistung. Kopieren, einfügen und an Ihre Marke anpassen.',
      browseComponents: 'Komponenten durchsuchen',
      viewSource: 'Quellcode anzeigen',
    },
    categories: {
      buttons: 'Schaltflächen',
      inputs: 'Formulareingaben',
      feedback: 'Feedback',
      overlays: 'Overlays',
      data: 'Datenanzeige',
      loading: 'Laden',
    },
    sections: {
      buttons: {
        title: 'Schaltflächen',
        description:
          'Interaktive Elemente für Aktionen und Navigation. Alle Varianten unterstützen Icons, Ladezustände und vollständige Barrierefreiheit.',
        variants: 'Varianten',
        variantsHint: '6 Stile für verschiedene Kontexte',
        sizes: 'Größen',
        sizesHint: 'Responsive Skalierung',
        states: 'Zustände',
        withIcons: 'Mit Icons',
        primary: 'Primär',
        secondary: 'Sekundär',
        outline: 'Umriss',
        ghost: 'Geist',
        link: 'Link',
        destructive: 'Destruktiv',
        small: 'Klein',
        medium: 'Mittel',
        large: 'Groß',
        default: 'Standard',
        loading: 'Lädt',
        disabled: 'Deaktiviert',
        send: 'Senden',
        export: 'Exportieren',
        star: 'Markieren',
      },
      inputs: {
        title: 'Formulareingaben',
        description:
          'Textfelder, Auswahllisten, Kontrollkästchen und mehr. Mit nativer Validierung und ARIA-Unterstützung.',
        textInput: 'Texteingabe',
        textInputHint: 'Mit Beschriftungen & Validierung',
        textarea: 'Textbereich',
        textareaHint: 'Mehrzeilige Texteingabe',
        select: 'Auswahl',
        selectHint: 'Native Dropdown-Liste',
        checkboxes: 'Kontrollkästchen',
        checkboxesHint: 'Mehrfachauswahl-Steuerelemente',
        planSelection: 'Planauswahl',
        planSelectionHint: 'Kartenförmige Radio-Optionen',
        emailLabel: 'E-Mail-Adresse',
        emailPlaceholder: 'sie@beispiel.de',
        passwordLabel: 'Passwort',
        passwordPlaceholder: '••••••••',
        passwordHint: 'Muss mindestens 8 Zeichen lang sein',
        disabledLabel: 'Deaktiviert',
        disabledPlaceholder: 'Kann nicht bearbeitet werden',
        messageLabel: 'Nachricht',
        messagePlaceholder: 'Schreiben Sie Ihre Nachricht hier...',
        messageHint: 'Unterstützt Markdown-Formatierung',
        countryLabel: 'Land',
        selectCountry: 'Wählen Sie ein Land...',
        termsLabel: 'Ich stimme den Nutzungsbedingungen zu',
        updatesLabel: 'Senden Sie mir Produktupdates',
        notificationsLabel: 'Benachrichtigungen aktivieren',
        notificationsDesc: 'Erhalten Sie Benachrichtigungen über wichtige Updates',
        planFree: 'Kostenlos',
        planFreeDesc: 'Basis-Funktionen für persönliche Projekte',
        planPro: 'Pro',
        planProDesc: 'Erweiterte Tools für Profis',
        planTeam: 'Team',
        planTeamDesc: 'Kollaborationsfunktionen für Teams',
      },
      feedback: {
        title: 'Feedback',
        description:
          'Abzeichen, Warnungen und Statusanzeigen zur Kommunikation von Zuständen und zur Benutzerführung.',
        badges: 'Abzeichen',
        badgesHint: 'Statusanzeigen',
        alerts: 'Warnungen',
        alertsHint: 'Kontextbezogene Nachrichten',
        default: 'Standard',
        success: 'Erfolg',
        warning: 'Warnung',
        error: 'Fehler',
        info: 'Info',
        tipTitle: 'Tipp',
        tipContent: 'Nutzen Sie Tastaturkürzel, um schneller zu navigieren. Drücken Sie',
        tipKey: '⌘K',
        tipEnd: ', um die Befehlspalette zu öffnen.',
        deployTitle: 'Bereitstellung erfolgreich',
        deployContent: 'Ihre Änderungen sind jetzt live unter',
        limitTitle: 'Grenze erreicht',
        limitContent:
          'Sie haben 80 % Ihres monatlichen API-Kontingents verbraucht. Erwägen Sie ein Upgrade Ihres Tarifs.',
        buildTitle: 'Build fehlgeschlagen',
        buildContent: 'Fehler in',
        buildError: 'erforderliche Eigenschaft "variant" fehlt',
      },
      overlays: {
        title: 'Overlays',
        description:
          'Dialoge, Dropdowns, Tooltips und Tabs. Vollständige Tastaturnavigation und Fokusverwaltung.',
        dialog: 'Dialog',
        dialogHint: 'Modales Overlay',
        dropdown: 'Dropdown',
        dropdownHint: 'Aktionsmenü',
        tooltips: 'Tooltipps',
        tooltipsHint: 'Kontexthinweise',
        tabs: 'Tabs',
        tabsHint: 'Inhaltsorganisation',
        openDialog: 'Dialog öffnen',
        deleteTitle: 'Projekt löschen?',
        deleteDesc: 'Diese Aktion kann nicht rückgängig gemacht werden.',
        deleteConfirm: 'Sind Sie sicher, dass Sie löschen möchten',
        deleteWarning: 'Alle Dateien, Bereitstellungen und Analysedaten werden dauerhaft entfernt.',
        cancel: 'Abbrechen',
        deleteProject: 'Projekt löschen',
        actions: 'Aktionen',
        edit: 'Bearbeiten',
        duplicate: 'Duplizieren',
        share: 'Teilen',
        archive: 'Archivieren',
        delete: 'Löschen',
        top: 'Oben',
        bottom: 'Unten',
        left: 'Links',
        right: 'Rechts',
        tooltipTop: 'Tooltip oben',
        tooltipBottom: 'Tooltip unten',
        tooltipLeft: 'Tooltip links',
        tooltipRight: 'Tooltip rechts',
        overview: 'Übersicht',
        analytics: 'Analysen',
        settings: 'Einstellungen',
        overviewContent:
          'Projektübersicht mit wichtigen Kennzahlen und aktuellen Aktivitäten. Tabs unterstützen vollständige Tastaturnavigation.',
        analyticsContent:
          'Analysedaten mit Diagrammen und Leistungseinblicken. Drücken Sie die Pfeiltasten, um zwischen den Tabs zu navigieren.',
        settingsContent:
          'Konfigurieren Sie Ihre Projekteinstellungen. Verwenden Sie Pos1/Ende, um zum ersten/letzten Tab zu springen.',
      },
      data: {
        title: 'Datenanzeige',
        description:
          'Karten, Avatare und Symbole zur Darstellung von Inhalten und Benutzerinformationen.',
        cards: 'Karten',
        cardsHint: 'Inhaltscontainer',
        avatars: 'Avatare',
        avatarsHint: 'Benutzerdarstellungen',
        icons: 'Symbole',
        iconsHint: 'Lucide-Icon-Set: 24 enthalten',
        stacked: 'Gestapelt',
        performance: 'Leistung',
        performanceScore: '100/100 Lighthouse',
        performanceDesc:
          'Standardmäßig kein JavaScript. Inselarchitektur mit selektiver Hydratation für optimale Geschwindigkeit.',
        typeSafe: 'Typsicher',
        typeSafeScore: 'Vollständig TypeScript',
        typeSafeDesc:
          'Strikte Typen durchgehend mit IDE-Autovervollständigung und Kompilierzeit-Fehlerprüfung.',
        i18nReady: 'i18n bereit',
        i18nScore: 'Mehrsprachig',
        i18nDesc:
          'Integriertes Übersetzungssystem mit SEO-freundlichen URLs und automatischer Spracherkennung.',
      },
      loading: {
        title: 'Laden',
        description:
          'Skeleton-Loader für die wahrgenommene Leistung, während Inhalte geladen werden.',
        skeletonTypes: 'Skeleton-Typen',
        skeletonTypesHint: 'Text, kreisförmig, rechteckig',
        cardSkeleton: 'Karten-Skeleton',
        cardSkeletonHint: 'Zusammengesetzter Ladezustand',
      },
    },
    cta: {
      title: 'Bereit zu bauen?',
      description:
        'Diese Komponenten sind erst der Anfang. Klonen Sie Velocity und liefern Sie schneller aus.',
      cloneRepo: 'Repository klonen',
      readDocs: 'Dokumentation lesen',
    },
  },
  consent: {
    heading: 'Cookie-Einstellungen',
    description:
      'Wir verwenden Cookies, um Ihr Surfingerlebnis zu verbessern, personalisierte Inhalte bereitzustellen und unseren Datenverkehr zu analysieren.',
    acceptAll: 'Alle akzeptieren',
    declineAll: 'Alle ablehnen',
    customize: 'Anpassen',
    savePreferences: 'Einstellungen speichern',
    settingsHeading: 'Datenschutzeinstellungen',
    privacyPolicyLabel: 'Datenschutzerklärung',
    alwaysOn: 'Immer aktiv',
  },

  // Sibling of en's redirect block: the shims render t('redirect.*',
  // defaultLocale), so this entry displays only while this locale is the
  // default — kept type-complete per SiteStrings.
  redirect: {
    home: 'Zur deutschen Startseite',
    title: 'Weiterleitung...',
    toArticle: 'Weiterleitung zu',
    articleName: 'dem Artikel',
  },
} as const satisfies SiteStrings;

export type TranslationKeys = typeof de;
