/**
 * Omar Tarshan Portfolio v3 — Verified Site Config & 7 Projects Data
 * ------------------------------------------------------------------
 * All live URLs verified against github.com/OmarTarshan public repos.
 */

window.PORTFOLIO_CONFIG = {
  email: 'omarturshan9@gmail.com',
  // Official WhatsApp username link (phone number never exposed)
  whatsappUrl: 'https://wa.me/Omar_Tarshan',
  whatsappHandle: 'Omar_Tarshan',
  socials: {
    linkedin: 'https://linkedin.com/in/omartarshan',
    github: 'https://github.com/OmarTarshan',
    facebook: 'https://www.facebook.com/OmarTharshan7',
    instagram: 'https://instagram.com/omar_tarshan',
    linksHub: 'links/'
  }
};

window.PROJECTS_DATA = [
  {
    id: 'thamra',
    num: '01',
    title: 'Thamra · ثمرة',
    tagline: 'Smart Arabic Productivity App',
    badge: 'Flutter Native · Android APK',
    accent: 'emerald',
    coverType: 'thamra',
    summary:
      'Native Arabic Android productivity app combining daily tasks, personal workspace, focus timer, and an AI assistant with offline-first storage and cloud database sync.',
    tech: ['Flutter', 'Dart', 'Cloud Database', 'AI APIs', 'Offline-First'],
    interaction: 'modal',
    screenshots: [], // Optional: add screenshot paths later
    githubRepo: 'OmarTarshan/Thamra',
    fallbackApkUrl: 'https://github.com/OmarTarshan/Thamra/releases/latest/download/Thamra.apk',
    modal: {
      defaultLang: 'ar',
      headerMeta: 'FLUTTER NATIVE · ANDROID · RTL',
      ar: {
        title: 'ثمرة — تطبيق إنتاجية ذكي للأندرويد',
        overview:
          'تطبيق أندرويد أصلي (Native Flutter) مصمم بالكامل باللغة العربية عشان يجمعلك تنظيم مهامك اليومية، مساحتك الشخصية، مؤقت التركيز، ومساعد ذكاء اصطناعي في مكان واحد بتجربة استخدام سلسة وخفيفة.',
        howItWorksTitle: 'إزاي التطبيق شغال؟',
        features: [
          {
            icon: 'fa-list-check',
            accent: 'emerald',
            title: 'إدارة المهام (المهام)',
            desc: 'تنظيم المهام اليومية والأولويات بواجهة عربية مريحة وسريعة.'
          },
          {
            icon: 'fa-folder-open',
            accent: 'cobalt',
            title: 'مساحتي (مساحتي)',
            desc: 'مساحة شخصية لحفظ ملاحظاتك وأفكارك وملفاتك المهمة بعيدًا عن الزحمة.'
          },
          {
            icon: 'fa-wand-magic-sparkles',
            accent: 'purple',
            title: 'المساعد الذكي (المساعد)',
            desc: 'مساعد ذكاء اصطناعي مدمج عبر AI APIs يساعدك تخطط يومك، تلخّص أفكارك، وتنجز شغلك أسرع.'
          },
          {
            icon: 'fa-stopwatch',
            accent: 'amber',
            title: 'مؤقت التركيز والإحصائيات',
            desc: 'متابعة جلسات التركيز والإنتاجية اليومية برسوم وإحصائيات واضحة.'
          },
          {
            icon: 'fa-cloud-arrow-up',
            accent: 'cobalt',
            title: 'مزامنة ذكية ووضع الزائر',
            desc: 'شغال Offline-First محليًا على جهازك مع مزامنة سحابية عبر Cloud Database، وإمكانية الدخول السريع كزائر (تصفح كزائر) أو بحسابك عبر كود تحقق (OTP).'
          },
          {
            icon: 'fa-palette',
            accent: 'coral',
            title: 'تصميم عربي أصيل',
            desc: 'واجهة RTL مصقولة تدعم الوضع الفاتح والداكن بخطوط عربية واضحة وتجربة لمسية سريعة.'
          }
        ],
        stackTitle: 'التقنيات والمعمارية',
        apkCta: 'تحميل أحدث إصدار (APK)',
        closeCta: 'إغلاق'
      },
      en: {
        title: 'Thamra — Arabic Smart Productivity App',
        overview:
          'A native Flutter Android productivity app crafted natively in Arabic, unifying daily task management, a personal workspace, focus tracking, and an AI assistant into one fluid offline-first experience.',
        howItWorksTitle: 'How It Works',
        features: [
          {
            icon: 'fa-list-check',
            accent: 'emerald',
            title: 'Daily Tasks & Focus Stats',
            desc: 'Clean Arabic task organization paired with a focus timer and clear daily productivity metrics.'
          },
          {
            icon: 'fa-folder-open',
            accent: 'cobalt',
            title: 'Personal Workspace (مساحتي)',
            desc: 'Dedicated personal vault for notes, ideas, and key references kept separate from daily task noise.'
          },
          {
            icon: 'fa-wand-magic-sparkles',
            accent: 'purple',
            title: 'Integrated AI Assistant',
            desc: 'Powered by REST & AI APIs to help structure your day, summarize notes, and accelerate workflows.'
          },
          {
            icon: 'fa-cloud-arrow-up',
            accent: 'amber',
            title: 'Offline-First + Cloud Sync',
            desc: 'Instant local persistence with cloud database sync, Email OTP sign-in, and zero-friction Guest Mode.'
          },
          {
            icon: 'fa-palette',
            accent: 'coral',
            title: 'Polished RTL Experience',
            desc: 'Native RTL typography and ergonomics with Light & Dark themes built for everyday speed.'
          }
        ],
        stackTitle: 'Tech & Architecture',
        apkCta: 'Download Latest APK',
        closeCta: 'Close'
      }
    }
  },
  {
    id: 'mafioso',
    num: '02',
    title: 'Mafioso · مافيوسو',
    tagline: 'Arabic Mystery & Social Deduction Game',
    badge: 'Flutter Native · Android APK',
    accent: 'coral',
    coverType: 'mafioso',
    summary:
      'Native Flutter Arabic detective & social deduction game for 4–8 players featuring online real-time rooms, offline Pass & Play with Hybrid QR, and AI-generated mystery cases.',
    tech: ['Flutter Native', 'Real-Time Sync', 'AI Cloud APIs', 'Hybrid QR', 'Android'],
    interaction: 'modal',
    screenshots: [],
    githubRepo: 'OmarTarshan/Mafioso',
    fallbackApkUrl: 'https://github.com/OmarTarshan/Mafioso/releases/latest/download/Mafioso.apk',
    links: {
      github: 'https://github.com/OmarTarshan/Mafioso'
    },
    modal: {
      defaultLang: 'ar',
      headerMeta: 'FLUTTER NATIVE · 4–8 PLAYERS · APK',
      ar: {
        title: 'مافيوسو — لعبة تحقيق وغموض جماعية (Flutter Native)',
        overview:
          'لعبة تحقيق وغموض عربية مبنية بالكامل بـ Flutter Native للعب الجماعي مع صحابك (من 4 إلى 8 لاعبين)، بطابع ملفات التحقيق البوليسية (Dark Noir Detective Dossier) وتجربة صوتية وحركية مميزة.',
        howItWorksTitle: 'إزاي اللعبة ماشية؟',
        features: [
          {
            icon: 'fa-tower-broadcast',
            accent: 'coral',
            title: 'وضعين للعب (أونلاين وأوفلاين)',
            desc: 'غرف جماعية أونلاين بمزامنة لحظية (Real-Time Backend Sync) بكود غرفة من 6 حروف وإعادة جولة بضغطة واحدة، أو لعب على موبايل واحد (Pass & Play) بنظام Hybrid QR والضغط المطوّل لكشف الدور بأمان.'
          },
          {
            icon: 'fa-wand-magic-sparkles',
            accent: 'amber',
            title: 'قضايا مصرية + توليد ذكي بالـ AI',
            desc: 'أكتر من 20 قضية مكتوبة بالعامية المصرية شغالة Offline بالكامل، بالإضافة لتوليد قضايا جديدة بالذكاء الاصطناعي عبر Cloud AI APIs مع حفظ محلي.'
          },
          {
            icon: 'fa-user-secret',
            accent: 'cobalt',
            title: 'تحدي 1 أو 2 مافيوسو + هيئة المحلفين',
            desc: 'في الجولات الكبيرة (6–8 لاعبين) تقدر تلعب بمافيوسو واحد أو عصابة من اتنين، مع مواجهة نهائية حاسمة (Final Showdown) وتصويت هيئة المحلفين من الأبرياء المستبعدين.'
          },
          {
            icon: 'fa-volume-high',
            accent: 'emerald',
            title: 'توزيع عادل وتجربة أصلية',
            desc: 'بطاقات شخصيات ذكية بدون حرق للأدلة، مؤثرات صوتية بوليسية، واهتزازات لمسية (Haptics) بتصميم نيتف سلس.'
          }
        ],
        stackTitle: 'التقنيات والمعمارية',
        apkCta: 'تحميل أحدث إصدار (APK)',
        githubCta: 'الكود على GitHub',
        closeCta: 'إغلاق'
      },
      en: {
        title: 'Mafioso — Native Arabic Detective & Deduction Game',
        overview:
          'A native Flutter Arabic social deduction & mystery game for 4–8 players styled as a Dark Noir Detective Dossier, supporting both online multi-device rooms and offline party play.',
        howItWorksTitle: 'How It Works',
        features: [
          {
            icon: 'fa-tower-broadcast',
            accent: 'coral',
            title: 'Online Real-Time & Offline Pass & Play',
            desc: 'Multi-device online lobbies with real-time backend sync (6-char room codes, secret role delivery, one-tap rematch) plus single-device Pass & Play with Hybrid QR & hold-to-reveal.'
          },
          {
            icon: 'fa-wand-magic-sparkles',
            accent: 'amber',
            title: '20+ Egyptian Cases + AI Generator',
            desc: 'Over 20 handcrafted offline Egyptian Arabic mystery cases plus on-demand AI case generation via cloud APIs with local caching.'
          },
          {
            icon: 'fa-user-secret',
            accent: 'cobalt',
            title: '1 or 2-Mafioso Mode & Jury Showdown',
            desc: 'Optional 2-Mafioso gang mode for 6–8 player lobbies, complete with Final Showdown and Eliminated Innocents Jury voting.'
          },
          {
            icon: 'fa-volume-high',
            accent: 'emerald',
            title: 'Spoiler-Free Dossiers & Native Haptics',
            desc: 'Smart character cards that keep clues fair, noir sound effects, and responsive native haptics.'
          }
        ],
        stackTitle: 'Tech & Architecture',
        apkCta: 'Latest Release (APK)',
        githubCta: 'View on GitHub',
        closeCta: 'Close'
      }
    }
  },
  {
    id: 'codepath',
    num: '03',
    title: 'CodePath · مسارك',
    tagline: 'Interactive Tech Roadmaps',
    badge: 'Web Platform',
    accent: 'amber',
    coverType: 'codepath',
    summary:
      'Interactive Arabic tech career roadmap platform guiding beginners across Web, Mobile, Cybersecurity, and AI tracks with structured milestones and curated resources.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'RTL Architecture'],
    interaction: 'link',
    liveUrl: 'https://omartarshan.github.io/IT-Tracks/',
    ctaLabel: 'Launch Platform'
  },
  {
    id: 'focus',
    num: '04',
    title: 'Focus',
    tagline: 'Task & Deep-Work Workspace',
    badge: 'Web App',
    accent: 'cobalt',
    coverType: 'focus',
    summary:
      'Neo-Brutalist task manager with Timeline & Archive views, Pomodoro timer, drag-and-drop prioritization, Web Audio SFX, and instant JSON backup/restore.',
    tech: ['HTML5', 'Tailwind CSS', 'Vanilla JS', 'Local Persistence'],
    interaction: 'link',
    liveUrl: 'https://omartarshan.github.io/Focus/',
    ctaLabel: 'Launch Workspace'
  },
  {
    id: 'electronics-revision',
    num: '05',
    title: 'Electronics Revision · مراجعة الإلكترونيات',
    tagline: 'Interactive Study & Exam Revision Platform',
    badge: 'EdTech · AR/EN',
    accent: 'emerald',
    coverType: 'electronics',
    summary:
      'Interactive bilingual electronics study & exam revision platform featuring simplified lecture summaries, step-by-step solved numerical problems, an 80-question practice bank, timed exams, and a formula library.',
    tech: ['HTML5', 'CSS3', 'Vanilla JS', 'AR/EN Bilingual'],
    interaction: 'link',
    liveUrl: 'https://omartarshan.github.io/Electronics/',
    repoUrl: 'https://github.com/OmarTarshan/Electronics',
    ctaLabel: 'Open Revision Hub'
  },
  {
    id: 'db-revision',
    num: '06',
    title: 'SQL & DB Revision · مراجعة قواعد البيانات',
    tagline: 'Database Systems (IT205) Revision Platform',
    badge: 'EdTech · Arabic RTL',
    accent: 'cobalt',
    coverType: 'database',
    summary:
      'Interactive Arabic RTL Database & SQL revision platform covering Theory & ERD modeling, Relational Mapping, SQL (DDL & DML), SELECT queries, a technical Glossary, and practice exams.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'SQL & ERD'],
    interaction: 'link',
    liveUrl: 'https://omartarshan.github.io/DataBase/',
    ctaLabel: 'Open DB Revision'
  },
  {
    id: 'winforms-hub',
    num: '07',
    title: 'WinForms Hub',
    tagline: 'C# Windows Forms Tools & Showcase',
    badge: 'Desktop · .NET',
    accent: 'purple',
    coverType: 'winforms',
    summary:
      'Interactive C# & .NET Windows Forms showcase (IT202) covering desktop controls, clean UI architecture, relational SQL database integration, and practical engineering tools.',
    tech: ['C#', '.NET', 'Windows Forms', 'SQL'],
    interaction: 'link',
    liveUrl: 'https://omartarshan.github.io/Windows-Form/',
    ctaLabel: 'Visit WinForms Hub'
  },
  {
    id: 'web-revision',
    num: '08',
    title: 'Web Revision (IT 201)',
    tagline: 'Interactive HTML, CSS & ASP.NET Platform',
    badge: 'EdTech · Live Compiler',
    accent: 'cobalt',
    coverType: 'web',
    summary:
      'Interactive revision platform for HTML, CSS, and ASP.NET featuring a live HTML+CSS compiler with smart DOM & computed-style validation, inline ASP.NET video lectures & PDFs, 3D flashcards, and exams.',
    tech: ['React', 'TypeScript', 'HTML5 & CSS3', 'ASP.NET', 'PDF.js'],
    interaction: 'link',
    liveUrl: 'https://omartarshan.github.io/Web/',
    repoUrl: 'https://github.com/OmarTarshan/Web',
    ctaLabel: 'Open Web Revision'
  },
  {
    id: 'revisions-hub',
    num: '09',
    title: 'Revisions Hub',
    tagline: 'Unified University Course Revision Portal',
    badge: 'EdTech · React & Vite',
    accent: 'emerald',
    coverType: 'revisions',
    summary:
      'Unified study hub bringing together all 4 university course revision platforms (Electronics, Windows Forms, Database, Web) with instant topic search, quick jumps, and Light/Dark themes.',
    tech: ['React', 'TypeScript', 'Vite', 'Neo-Brutalist UI'],
    interaction: 'link',
    liveUrl: 'https://omartarshan.github.io/Revisions/',
    repoUrl: 'https://github.com/OmarTarshan/Revisions',
    ctaLabel: 'Open Revisions Hub'
  }
];
