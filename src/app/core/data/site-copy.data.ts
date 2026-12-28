import { SiteCopy } from '../models/site.model';

export const AR_COPY: SiteCopy = {
  brandAr: 'كيوبيكس تك',
  brandEn: 'Qubix Tech',
  nav: {
    services: 'الخدمات',
    work: 'الأعمال',
    process: 'طريقة العمل',
    faq: 'الأسئلة الشائعة',
    cta: 'تواصل عبر واتساب',
    langSwitch: 'EN',
    menuLabel: 'فتح القائمة'
  },
  hero: {
    eyebrow: 'عمّان، الأردن — تطوير أنظمة وتطبيقات للشركات',
    title: 'نبني أنظمة إدارة وتطبيقات موبايل ترتّب شغل شركتك.',
    subtitle:
      'نحوّل عملياتك اليومية من ملفات Excel ورسائل الواتساب المبعثرة إلى أنظمة ويب وتطبيقات موبايل واضحة ومستقرة: إدارة مستودعات، خدمات متنقلة، وتتبع مركبات.',
    primaryCta: 'اطلب عرض سعر عبر واتساب',
    secondaryCta: 'اطّلع على الأعمال المنفّذة'
  },
  capabilities: {
    eyebrow: 'الخدمات',
    title: 'برمجيات مصمّمة لطبيعة شغلك اليومي.',
    subtitle:
      'نركز على الأنظمة التشغيلية اللي بتحل مشاكل حقيقية في الشركات الصغيرة والمتوسطة بالأردن والخليج.',
    wmsTitle: 'أنظمة إدارة المستودعات والمخزون (WMS)',
    wmsDesc:
      'لوحة تحكم لمتابعة الأصناف، تنبيهات انخفاض الكمية، بحث وفلترة سريعة على السيرفر، وصلاحيات واضحة للمدير والمحاسب والمدقق بدل الجداول اليدوية.',
    mobileTitle: 'تطبيقات الحجز والخدمات المتنقلة',
    mobileDesc:
      'تطبيقات Flutter عربية بالكامل لشركات غسيل السيارات، الصيانة المنزلية، والخدمات الميدانية مع تحديد الموقع على الخريطة، تتبع مراحل الطلب، والفوترة.',
    fleetTitle: 'إدارة المركبات ومواقع الشركات',
    fleetDesc:
      'أنظمة متابعة للمركبات والأساطيل الصغيرة على خريطة تفاعلية، بالإضافة إلى مواقع تعريفية سريعة للشركات تربط العميل بك مباشرة.'
  },
  work: {
    eyebrow: 'أعمال منفّذة',
    title: 'أنظمة وتطبيقات حقيقية جاهزة للمعاينة.',
    subtitle:
      'جميع المشاريع التالية مبنية بالكامل من الصفر بتقنيات .NET و Angular و Flutter و React ويمكنك استعراض الكود المصدري على GitHub.',
    githubLink: 'تصفّح جميع المستودعات على GitHub',
    repoCta: 'عرض المشروع على GitHub',
    items: [
      {
        id: 'wms',
        title: 'نظام إدارة المستودعات — WareHouse WMS',
        category: 'نظام ويب إداري',
        stack: 'ASP.NET Core • EF Core • SQL Server • Angular',
        summary:
          'نظام مستودعات كامل بلوحة مؤشرات تشغيلية، تنبيهات نقص المخزون، وتقارير أكثر وأقل 10 أصناف حركة.',
        details:
          'يتضمن صلاحيات مستخدمين (إدارة، مشرف، مدقق)، سجل تدقيق وحذف آمن (Soft Delete)، وبحث وفلترة سريعة على السيرفر.',
        repoUrl: 'https://github.com/OMARSALEH33'
      },
      {
        id: 'gasla',
        title: 'تطبيق غسلة — Gasla للخدمات المتنقلة',
        category: 'تطبيق موبايل عربي (RTL)',
        stack: 'Flutter • Dart • ASP.NET Core • OpenStreetMap',
        summary:
          'منصة حجز غسيل سيارات متنقل بتجربة عربية كاملة، تشمل تسجيل الدخول برمز OTP وحجز متعدد الخطوات.',
        details:
          'تحديد الموقع على خرائط OpenStreetMap، تتبع حي لمراحل الطلب، محفظة رقمية داخل التطبيق، وفواتير وتقييمات تلقائية.',
        repoUrl: 'https://github.com/OMARSALEH33'
      },
      {
        id: 'vega',
        title: 'منصة فيجا — Vega لإدارة المركبات',
        category: 'إدارة أساطيل وخرائط',
        stack: 'ASP.NET Core • SQL Server • Angular • TypeScript',
        summary:
          'منصة لمتابعة المركبات مع لوحة رسوم بيانية وخريطة تفاعلية لعرض وتحديث مواقع المركبات بشكل فوري.',
        details:
          'واجهات إدارة مرنة بنماذج محقّقة، بحث وتقسيم صفحات على السيرفر، ونظام صلاحيات JWT (Admin / SuperAdmin).',
        repoUrl: 'https://github.com/OMARSALEH33'
      },
      {
        id: 'plant',
        title: 'مراقبة الري الذكي — Smart Plant Monitor',
        category: 'إنترنت الأشياء (IoT)',
        stack: 'ESP32 • ASP.NET Core • SQL Server • React',
        summary:
          'نظام مراقبة وري ذكي يربط حساسات الرطوبة والحرارة والإضاءة بلوحة تحكم ويب لحظية.',
        details:
          'يدعم جدولة الري اليدوي والتلقائي، رسوم بيانية للقراءات البيئية، وتنبيهات فورية عند تغيّر حالة التربة.',
        repoUrl: 'https://github.com/OMARSALEH33'
      }
    ]
  },
  process: {
    eyebrow: 'طريقة العمل',
    title: 'أربع خطوات واضحة من الفكرة للتسليم.',
    steps: [
      {
        num: '01',
        title: 'جلسة فهم الاحتياج',
        description:
          'نتواصل على واتساب أو بمكالمة سريعة لنفهم طبيعة شغلك اليومي والمشكلة التي تريد حلها بالضبط.'
      },
      {
        num: '02',
        title: 'عرض السعر والمدة',
        description:
          'نبعث لك نطاق عمل مكتوب وواضح، مدة التسليم المتوقعة، والتكلفة الإجمالية مقسّمة على مراحل بدون مفاجآت.'
      },
      {
        num: '03',
        title: 'نسخة تجريبية تتابعها',
        description:
          'نبدأ بالبناء ونعرض عليك نسخة شغالة أولاً بأول لتجرّبها بنفسك وتطلب أي تعديل قبل الإطلاق.'
      },
      {
        num: '04',
        title: 'التسليم والدعم',
        description:
          'نرفع النظام على الاستضافة، ندرّب فريقك على استخدامه، ونبقى معك للمتابعة وحل أي ملاحظات فنية.'
      }
    ]
  },
  why: {
    eyebrow: 'ليش كيوبيكس تك والتقنيات',
    title: 'شغل هندسي نظيف وتواصل مباشر بدون وسطاء.',
    advantages: [
      {
        title: 'تواصل مباشر مع المطوّر',
        description:
          'بتحكي مباشرة مع المهندس اللي ببني نظامك — بدون وسطاء أو تأخير في توصيل التعديلات.'
      },
      {
        title: 'الكود والبيانات ملكك بالكامل',
        description:
          'بعد التسليم تحصل على السورس كود الكامل وقواعد البيانات بدون أي تقييد أو اشتراك إجباري مقفل.'
      },
      {
        title: 'دعم عربي أصيل (RTL) وإنجليزي',
        description:
          'الواجهات والتقارير والفواتير تُبنى للعربية من الأساس بشكل صحيح ومرتب، مع إمكانية إضافة الإنجليزية.'
      }
    ],
    stack: [
      { name: 'ASP.NET Core', role: 'الأنظمة الخلفية و APIs' },
      { name: 'Angular', role: 'لوحات التحكم والويب' },
      { name: 'Flutter', role: 'تطبيقات Android و iOS' },
      { name: 'React', role: 'واجهات الويب التفاعلية' },
      { name: 'SQL Server', role: 'قواعد البيانات العلائقية' },
      { name: 'ESP32 / IoT', role: 'أنظمة الحساسات والري الذكي' }
    ]
  },
  faq: {
    eyebrow: 'الأسئلة الشائعة',
    title: 'إجابات سريعة قبل ما نتواصل.',
    items: [
      {
        question: 'كم بياخد وقت بناء النظام أو التطبيق؟',
        answer:
          'المواقع التعريفية عادةً تأخذ من 5 إلى 7 أيام، أنظمة الإدارة المخصصة من أسبوعين إلى ثلاثة أسابيع، وتطبيقات الموبايل مع لوحة التحكم من 3 إلى 4 أسابيع حسب حجم المتطلبات.'
      },
      {
        question: 'كيف بتم التسعير وطريقة الدفع؟',
        answer:
          'التسعير بكون حسب نطاق المشروع بالضبط بعد جلسة الفهم. الدفع يُقسّم على 3 مراحل واضحة: دفعة أولى عند الاتفاق، دفعة عند معاينة النسخة التجريبية، والدفعة الأخيرة عند التسليم النهائي.'
      },
      {
        question: 'هل السورس كود بكون ملكي بعد التسليم؟',
        answer:
          'نعم بالكامل. عند إتمام التسليم يتم تسليمك الكود المصدري الكامل وحسابات الاستضافة وقواعد البيانات باسم شركتك.'
      },
      {
        question: 'هل بقدر أضيف ميزات أو أعدّل على النظام لاحقاً؟',
        answer:
          'أكيد. نبني الكود ببنية منظمة وقابلة للتوسع (Modular Architecture) بحيث تقدر تضيف أي وحدة أو ميزة جديدة مستقبلاً بسهولة.'
      }
    ]
  },
  cta: {
    title: 'عندك مشروع أو نظام بدك تبنيه لشركتك؟',
    subtitle:
      'ابعتلنا تفاصيل بسيطة عن شغلك على واتساب، وبنرد عليك بتصور واضح وعرض سعر مناسب حسب نطاق المشروع.',
    whatsappBtn: 'راسلنا على واتساب',
    emailLabel: 'omarbassam188@gmail.com'
  },
  footer: {
    tagline: 'تطوير أنظمة إدارة وتطبيقات موبايل مخصصة للشركات.',
    privacy: 'سياسة الخصوصية',
    location: 'عمّان، الأردن',
    rights: 'كيوبيكس تك (Qubix Tech). جميع الحقوق محفوظة.'
  },
  privacy: {
    badge: 'مسودة للمراجعة قبل النشر النهائي',
    title: 'سياسة الخصوصية',
    updated: 'آخر تحديث: ديسمبر 2026',
    draftNotice:
      'ملاحظة لصاحب الموقع (عمر): هذه المسودة مبنية فقط على ما يجمعه الموقع حالياً (روابط تواصل مباشرة بدون نماذج تخزين أو أدوات تتبع). يرجى مراجعتها قبل الإطلاق الرسمي.',
    backHome: 'العودة إلى الصفحة الرئيسية',
    sections: [
      {
        heading: '1. البيانات التي يجمعها هذا الموقع',
        body: 'هذا الموقع تعريفي فقط ولا يحتوي على نماذج تسجيل أو ملفات تعريف ارتباط (Cookies) إعلانية أو أدوات تتبع لسلوك الزوار. لا نقوم بتخزين أي بيانات شخصية داخل الموقع.'
      },
      {
        heading: '2. التواصل عبر واتساب والبريد الإلكتروني',
        body: 'عند اختيارك الضغط على زر واتساب أو البريد الإلكتروني للتواصل معنا، فإنك تشارك رقم هاتفك أو بريدك وتفاصيل مشروعك بمبادرة منك، ونستخدم هذه المعلومات فقط للرد على استفسارك وتجهيز عرض السعر.'
      },
      {
        heading: '3. مشاركة البيانات مع أطراف ثالثة',
        body: 'لا نبيع أو نشارك بيانات تواصلك مع أي جهة خارجية. يتم التعامل مع تفاصيل مشروعك بسرية تامة.'
      },
      {
        heading: '4. التواصل بخصوص الخصوصية',
        body: 'لأي استفسار حول بياناتك أو لطلب حذف سجل مراسلاتنا، يمكنك مراسلتنا مباشرة على البريد الإلكتروني omarbassam188@gmail.com أو عبر واتساب على الرقم +962 78 064 9161.'
      }
    ]
  },
  notFound: {
    heading: 'الصفحة غير موجودة',
    body: 'الرابط الذي حاولت الوصول إليه غير موجود أو تم نقله. يمكنك العودة إلى الصفحة الرئيسية لتصفح خدماتنا وأعمالنا.',
    backHome: 'العودة إلى الصفحة الرئيسية'
  }
};

export const EN_COPY: SiteCopy = {
  brandAr: 'كيوبيكس تك',
  brandEn: 'Qubix Tech',
  nav: {
    services: 'Services',
    work: 'Work',
    process: 'Process',
    faq: 'FAQ',
    cta: 'Chat on WhatsApp',
    langSwitch: 'عربي',
    menuLabel: 'Toggle menu'
  },
  hero: {
    eyebrow: 'Amman, Jordan — Custom Software & Mobile Apps',
    title: 'We build management systems and mobile apps that organize your operations.',
    subtitle:
      'Move your daily business workflows off scattered spreadsheets and WhatsApp messages into reliable web dashboards and mobile apps: warehouse management, on-demand services, and fleet tracking.',
    primaryCta: 'Request a Quote on WhatsApp',
    secondaryCta: 'Explore Built Systems'
  },
  capabilities: {
    eyebrow: 'Capabilities',
    title: 'Practical software built around your daily operations.',
    subtitle:
      'We focus on operational web and mobile software that solves concrete bottlenecks for SMEs across Jordan and the Gulf.',
    wmsTitle: 'Warehouse & Inventory Management (WMS)',
    wmsDesc:
      'Operational dashboards for stock levels, low-inventory alerts, fast server-side search and filtering, and role-based access for admins, staff, and auditors.',
    mobileTitle: 'On-Demand & Booking Mobile Apps',
    mobileDesc:
      'Arabic-first (RTL) and English Flutter apps for mobile car washes, home maintenance, and field services with map pinning, live order status, and automated invoicing.',
    fleetTitle: 'Fleet Management & Business Websites',
    fleetDesc:
      'Interactive map dashboards to track vehicles and fleet data, alongside fast company websites built to convert visitors into direct WhatsApp inquiries.'
  },
  work: {
    eyebrow: 'Featured Work',
    title: 'Real systems and apps ready to inspect.',
    subtitle:
      'All four projects below are built end-to-end with ASP.NET Core, Angular, Flutter, and React, with source repositories available on GitHub.',
    githubLink: 'View all repositories on GitHub',
    repoCta: 'View on GitHub',
    items: [
      {
        id: 'wms',
        title: 'WareHouse WMS — Warehouse Management System',
        category: 'Enterprise Web System',
        stack: 'ASP.NET Core • EF Core • SQL Server • Angular',
        summary:
          'Full-stack inventory platform featuring KPI dashboards, low-stock alerts, and Top/Bottom 10 item analytics.',
        details:
          'Includes role-based access control (Admin, Management, Auditor), audit fields, soft delete, and server-side search, sorting, and pagination.',
        repoUrl: 'https://github.com/OMARSALEH33'
      },
      {
        id: 'gasla',
        title: 'Gasla — On-Demand Car Wash App',
        category: 'Arabic RTL Mobile App',
        stack: 'Flutter • Dart • ASP.NET Core • OpenStreetMap',
        summary:
          'Full-stack Arabic mobile booking platform with phone/OTP login, multi-step scheduling, and vehicle/address management.',
        details:
          'Integrated OpenStreetMap pinning, live order status stepper, in-app digital wallet, automated invoicing, and service ratings.',
        repoUrl: 'https://github.com/OMARSALEH33'
      },
      {
        id: 'vega',
        title: 'Vega — Vehicle Management Platform',
        category: 'Fleet & Real-Time Maps',
        stack: 'ASP.NET Core • SQL Server • Angular • TypeScript',
        summary:
          'Vehicle tracking and management system with an analytics dashboard and an interactive map to update locations in real time.',
        details:
          'Layered REST APIs with server-side search/pagination, validated reactive forms, and JWT role-based access (Admin / SuperAdmin).',
        repoUrl: 'https://github.com/OMARSALEH33'
      },
      {
        id: 'plant',
        title: 'Smart Plant Monitor — IoT Smart Irrigation',
        category: 'IoT & Telemetry',
        stack: 'ESP32 • ASP.NET Core • SQL Server • React',
        summary:
          'Full-stack IoT monitoring and smart irrigation system connecting ESP32 sensors to a live web dashboard.',
        details:
          'Tracks soil moisture, temperature, humidity, and light with manual and automated irrigation scheduling, analytics charts, and alerts.',
        repoUrl: 'https://github.com/OMARSALEH33'
      }
    ]
  },
  process: {
    eyebrow: 'How We Work',
    title: 'Four clear steps from first call to launch.',
    steps: [
      {
        num: '01',
        title: 'Discovery Call',
        description:
          'A quick WhatsApp chat or call to understand your daily workflow and the exact operational problem you want to solve.'
      },
      {
        num: '02',
        title: 'Scope & Quote',
        description:
          'You receive a written scope, clear delivery timeline, and milestone-based pricing tailored to your project.'
      },
      {
        num: '03',
        title: 'Working Prototype',
        description:
          'We build in visible stages so you can test a working version early and request adjustments before launch.'
      },
      {
        num: '04',
        title: 'Launch & Support',
        description:
          'We deploy your system, walk your team through using it, and stay available for post-launch technical support.'
      }
    ]
  },
  why: {
    eyebrow: 'Why Qubix Tech & Stack',
    title: 'Clean engineering and direct communication.',
    advantages: [
      {
        title: 'Direct engineer communication',
        description:
          'You speak directly with the engineer building your software — no middlemen or lost requirements.'
      },
      {
        title: 'Full source-code ownership',
        description:
          'Upon delivery, you receive full ownership of the source code, databases, and deployment accounts with zero lock-in.'
      },
      {
        title: 'Native Arabic RTL & English',
        description:
          'Interfaces, dashboards, and invoices are engineered properly for Arabic RTL from day one, with full English support.'
      }
    ],
    stack: [
      { name: 'ASP.NET Core', role: 'Backend & REST APIs' },
      { name: 'Angular', role: 'Enterprise Web Dashboards' },
      { name: 'Flutter', role: 'Android & iOS Apps' },
      { name: 'React', role: 'Interactive Web UIs' },
      { name: 'SQL Server', role: 'Relational Databases' },
      { name: 'ESP32 / IoT', role: 'Sensors & Automation' }
    ]
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Common questions before we start.',
    items: [
      {
        question: 'How long does a typical project take?',
        answer:
          'Business websites typically take 5–7 days, custom management dashboards take 2–3 weeks, and mobile apps with a backend dashboard take 3–4 weeks depending on scope.'
      },
      {
        question: 'How do pricing and payments work?',
        answer:
          'Pricing is quoted per project after understanding your requirements. Payments are split into 3 clear stages: kickoff deposit, working prototype review, and final delivery.'
      },
      {
        question: 'Do I own the source code after delivery?',
        answer:
          'Yes, 100%. Once delivered, all source code, database schemas, and hosting credentials belong to your business.'
      },
      {
        question: 'Can we add new features later?',
        answer:
          'Yes. Every system is built with a clean, modular architecture so new modules or integrations can be added smoothly as your business grows.'
      }
    ]
  },
  cta: {
    title: 'Ready to build your system?',
    subtitle:
      'Send us a short message on WhatsApp about what your business needs, and we will reply with a clear plan and project quote.',
    whatsappBtn: 'Chat on WhatsApp',
    emailLabel: 'omarbassam188@gmail.com'
  },
  footer: {
    tagline: 'Custom business management systems and mobile apps.',
    privacy: 'Privacy Policy',
    location: 'Amman, Jordan',
    rights: 'Qubix Tech. All rights reserved.'
  },
  privacy: {
    badge: 'Draft for owner review before launch',
    title: 'Privacy Policy',
    updated: 'Last updated: December 2026',
    draftNotice:
      'Note for Omar: This draft reflects only what the site actually collects today (direct WhatsApp/Email links with no tracking cookies or stored forms). Please review before publishing.',
    backHome: 'Back to Home',
    sections: [
      {
        heading: '1. Data This Website Collects',
        body: 'This website is an informational portfolio and service site. It does not run advertising cookies, behavioral analytics trackers, or account registration forms, and it does not store visitor personal data.'
      },
      {
        heading: '2. WhatsApp & Email Inquiries',
        body: 'When you choose to contact us via WhatsApp or email, you voluntarily share your contact details and project description. We use that information solely to reply and prepare your project quote.'
      },
      {
        heading: '3. Third-Party Sharing',
        body: 'We do not sell or share your contact information with third parties. All project details you share are kept confidential.'
      },
      {
        heading: '4. Privacy Requests',
        body: 'If you have questions or would like us to delete our message history, contact us at omarbassam188@gmail.com or via WhatsApp at +962 78 064 9161.'
      }
    ]
  },
  notFound: {
    heading: 'Page not found',
    body: 'The page you are looking for does not exist or has been moved. Return to the homepage to explore our services and built systems.',
    backHome: 'Back to Home'
  }
};
