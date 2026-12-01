/* ==========================================================================
   LÊ CÔNG TUẤN ANH — PORTFOLIO INTERACTIVITY & BILINGUAL ENGINE
   Pure Vanilla JavaScript (Zero external dependencies)
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. BILINGUAL DICTIONARY (VI / EN)
     ------------------------------------------------------------------------ */
  const I18N = {
    vi: {
      'nav.about': 'About',
      'nav.achievements': 'Achievements',
      'nav.skills': 'Skills',
      'nav.projects': 'Projects',
      'nav.showcase': 'Showcase',
      'nav.cv': 'Tải CV',
      'nav.contact': 'Contact Me',

      'hero.eyebrow': 'PORTFOLIO / CV CÁ NHÂN',
      'hero.role3': 'UI/UX Design (Figma), Mạng máy tính & Dựng video',
      'hero.swapBtn': 'Đổi lớp ảnh',
      'hero.layerRealTop': 'Ảnh thật → Rê chuột để lộ nét chì',
      'hero.layerArtTop': 'Nét vẽ chì → Rê chuột để lộ ảnh thật',
      'hero.hint': 'Di chuyển chuột hoặc chạm để khám phá',
      'hero.quickIdLabel': 'MSSV',
      'hero.quickPhoneLabel': 'SĐT',
      'hero.status': 'Sẵn sàng nhận dự án / Thực tập',
      'hero.viewCvBtn': 'Trang tải CV →',
      'hero.dlPdfBtn': 'Tải PDF',
      'hero.scroll': 'CUỘN XUỐNG',

      'about.kicker': 'GIỚI THIỆU BẢN THÂN',
      'about.title': 'ABOUT ME',
      'about.bio':
        'Mình là Lê Công Tuấn Anh (MSSV: 125000005), một người đam mê công nghệ với định hướng kết hợp giữa lập trình hiện đại và tư duy thẩm mỹ sáng tạo. Bên cạnh nền tảng về Code (React, Three.js) và Mạng máy tính, mình còn thiết kế giao diện trên Figma và dựng video để kể câu chuyện sản phẩm một cách trực quan nhất. Mình luôn hướng tới việc xây dựng những sản phẩm web mượt mà, ứng dụng thực tế cao và tối ưu trải nghiệm người dùng.',
      'about.labelName': 'Họ và tên',
      'about.labelId': 'MSSV',
      'about.labelPhone': 'Số điện thoại',
      'about.labelFocus': 'Định hướng',
      'about.valueFocus': 'Web Development (React, Three.js), Networking & Creative Design',

      'achievements.kicker': 'THÀNH TỰU & CHỨNG CHỈ',
      'achievements.itTag': 'CHỨNG CHỈ CHUYÊN MÔN',
      'achievements.itTitle': 'CHỨNG CHỈ TIN HỌC',
      'achievements.itDesc':
        'Nắm vững kỹ năng tin học ứng dụng, xử lý dữ liệu và công cụ văn phòng/kỹ thuật chuyên nghiệp.',
      'achievements.toeicTag': 'NGOẠI NGỮ QUỐC TẾ',
      'achievements.toeicTitle': 'CHỨNG CHỈ TOEIC',
      'achievements.toeicDesc':
        'Đạt chuẩn năng lực tiếng Anh quốc tế TOEIC, hỗ trợ đọc hiểu tài liệu kỹ thuật, giao tiếp và làm việc trong môi trường chuyên nghiệp.',

      'skills.kicker': 'NĂNG LỰC CHUYÊN MÔN',
      'skills.c1Title': 'CODE & WEB DEVELOPMENT',
      'skills.c1Desc':
        'Xây dựng giao diện web tương tác cao, hiệu năng mượt mà từ nền tảng Frontend đến đồ họa 3D thời gian thực.',
      'skills.c1Item3': 'Three.js (đồ họa & tương tác 3D trên web)',
      'skills.c2Title': 'MẠNG MÁY TÍNH & HỆ THỐNG',
      'skills.c2Desc':
        'Hiểu rõ kiến trúc truyền thông dữ liệu, cấu hình hạ tầng mạng và tư duy bảo vệ an toàn hệ thống.',
      'skills.c2Item1': 'Mạng máy tính (Computer Networking)',
      'skills.c2Item2': 'Cấu hình & vận hành mạng',
      'skills.c2Item3': 'Tư duy giải pháp an ninh hệ thống',
      'skills.c3Title': 'THIẾT KẾ & DỰNG VIDEO',
      'skills.c3Desc':
        'Kết hợp tư duy thị giác, tạo mẫu UI/UX trên Figma và biên tập video kể chuyện sản phẩm trực quan.',
      'skills.c3Item2': 'Thiết kế đồ họa trực quan',
      'skills.c3Item3': 'Dựng & biên tập video',

      'projects.kicker': 'DỰ ÁN NỔI BẬT',
      'projects.p1Title': 'WEBSITE XÂY DỰNG',
      'projects.p1Sub': 'Build Website Xây dựng',
      'projects.p1Desc':
        'Thiết kế và lập trình website giới thiệu doanh nghiệp xây dựng, danh mục công trình, báo giá dịch vụ với bố cục chuyên nghiệp, chuẩn responsive trên mọi thiết bị.',
      'projects.p2Title': 'CỔNG CHỐNG TRỘM AN NINH',
      'projects.p2Desc':
        'Xây dựng giải pháp cổng chống trộm và giám sát an ninh tự động, hỗ trợ phát hiện xâm nhập và kích hoạt cảnh báo kịp thời giúp bảo vệ khu vực an toàn.',
      'projects.p3Title': 'BẤT ĐỘNG SẢN DEV',
      'projects.p3Desc':
        'Phát triển nền tảng web bất động sản hiện đại sử dụng React & Three.js/Figma UI, tối ưu tìm kiếm dự án, xem thông tin nhà đất trực quan và nâng cao trải nghiệm khách hàng.',
      'projects.detailsBtn': 'DETAILS →',

      'showcase.kicker': 'UI/UX & VIDEO PRODUCTION',
      'showcase.sub1Title': 'FEATURED UI & 3D WEB',
      'showcase.ui1Title': 'HỆ THỐNG GIAO DIỆN & PROTOTYPE FIGMA',
      'showcase.ui1Desc':
        'Thiết kế Wireframe, Design System chuẩn Component, Auto-Layout và Interactive Prototype tối ưu luồng trải nghiệm người dùng cho ứng dụng web hiện đại.',
      'showcase.ui2Title': 'ĐỒ HỌA WEB 3D & TƯƠNG TÁC THỜI GIAN THỰC',
      'showcase.ui2Desc':
        'Thử nghiệm không gian 3D tương tác trực tiếp trên trình duyệt với quỹ đạo xoay mượt theo chuột, ánh sáng động và hiệu ứng thị giác tối giản.',
      'showcase.liveDemoBtn': 'LIVE DEMO →',
      'showcase.sub2Title': 'DESIGN & VIDEO REEL',
      'showcase.reelIntro':
        'Tuyển tập các sản phẩm thiết kế thị giác, motion intro và video kể chuyện sản phẩm được biên tập chỉn chu về nhịp điệu và màu sắc.',
      'showcase.r1Title': 'VIDEO GIỚI THIỆU SẢN PHẨM',
      'showcase.r2Title': 'BỘ NHẬN DIỆN & KEY VISUAL',
      'showcase.r3Title': 'SHOWREEL DỰNG PHIM & UI',
      'showcase.previewBtn': 'Xem trước →',

      'contact.kicker': 'KẾT NỐI & HỢP TÁC',
      'contact.title': "LET'S WORK TOGETHER",
      'contact.lead':
        'Luôn sẵn sàng trao đổi về cơ hội thực tập, dự án Web (React / Three.js), Mạng máy tính hoặc Thiết kế & Dựng video.',
      'contact.phoneLabel': 'ĐIỆN THOẠI TRỰC TIẾP',
      'contact.copyBtn': 'Sao chép',
      'contact.callBtn': 'Gọi ngay',
      'contact.openCvBtn': 'Xem trang CV →',
      'contact.downloadCvBtn': 'Tải CV (PDF)',

      'footer.rights': 'Minimalist Editorial Portfolio.',
      'footer.top': 'Lên đầu trang',
      'common.viewDetails': 'Xem chi tiết',
      'toast.copied': 'Đã sao chép số điện thoại: 0384 222 942'
    },
    en: {
      'nav.about': 'About',
      'nav.achievements': 'Achievements',
      'nav.skills': 'Skills',
      'nav.projects': 'Projects',
      'nav.showcase': 'Showcase',
      'nav.cv': 'Download CV',
      'nav.contact': 'Contact Me',

      'hero.eyebrow': 'PERSONAL PORTFOLIO / CV',
      'hero.role3': 'UI/UX Design (Figma), Computer Networking & Video Editing',
      'hero.swapBtn': 'Swap Layer',
      'hero.layerRealTop': 'Real Photo → Hover to reveal pencil sketch',
      'hero.layerArtTop': 'Pencil Sketch → Hover to reveal real photo',
      'hero.hint': 'Move cursor or touch to reveal',
      'hero.quickIdLabel': 'Student ID',
      'hero.quickPhoneLabel': 'Phone',
      'hero.status': 'Available for Projects / Internship',
      'hero.viewCvBtn': 'CV Page →',
      'hero.dlPdfBtn': 'Get PDF',
      'hero.scroll': 'SCROLL DOWN',

      'about.kicker': 'INTRODUCTION',
      'about.title': 'ABOUT ME',
      'about.bio':
        "I'm Lê Công Tuấn Anh (Student ID: 125000005), a technology enthusiast focused on blending modern web engineering with creative visual aesthetics. Alongside my foundation in Code (React, Three.js) and Computer Networking, I design interfaces in Figma and edit videos to tell product stories visually. I aim to build smooth, practical web products with refined user experiences.",
      'about.labelName': 'Full Name',
      'about.labelId': 'Student ID',
      'about.labelPhone': 'Phone Number',
      'about.labelFocus': 'Focus Areas',
      'about.valueFocus': 'Web Development (React, Three.js), Networking & Creative Design',

      'achievements.kicker': 'CERTIFICATIONS & MILESTONES',
      'achievements.itTag': 'TECHNICAL CERTIFICATION',
      'achievements.itTitle': 'INFORMATICS CERTIFICATE',
      'achievements.itDesc':
        'Solid mastery of applied informatics, data processing, and professional office & technical tooling.',
      'achievements.toeicTag': 'INTERNATIONAL ENGLISH',
      'achievements.toeicTitle': 'TOEIC CERTIFICATE',
      'achievements.toeicDesc':
        'Certified international English proficiency (TOEIC), supporting technical documentation reading, communication, and professional teamwork.',

      'skills.kicker': 'CORE CAPABILITIES',
      'skills.c1Title': 'CODE & WEB DEVELOPMENT',
      'skills.c1Desc':
        'Building interactive, smooth-performing web interfaces from core Frontend fundamentals to real-time 3D web graphics.',
      'skills.c1Item3': 'Three.js (3D graphics & web interaction)',
      'skills.c2Title': 'NETWORKING & SYSTEMS',
      'skills.c2Desc':
        'Understanding data communication architecture, network configuration & operations, and system security thinking.',
      'skills.c2Item1': 'Computer Networking',
      'skills.c2Item2': 'Network Configuration & Operations',
      'skills.c2Item3': 'System Security Solution Thinking',
      'skills.c3Title': 'DESIGN & VIDEO PRODUCTION',
      'skills.c3Desc':
        'Combining visual thinking, Figma UI/UX prototyping, and video editing to present digital products compellingly.',
      'skills.c3Item2': 'Visual Graphic Design',
      'skills.c3Item3': 'Video Editing & Post-Production',

      'projects.kicker': 'SELECTED WORKS',
      'projects.p1Title': 'CONSTRUCTION WEBSITE',
      'projects.p1Sub': 'Build Website Xây dựng',
      'projects.p1Desc':
        'Designed and developed a corporate construction showcase featuring project portfolios and service quotations with a clean, fully responsive layout.',
      'projects.p2Title': 'SECURITY ANTI-THEFT GATE',
      'projects.p2Desc':
        'Engineered an automated security gate and intrusion monitoring solution that detects unauthorized entry and triggers instant alerts to safeguard premises.',
      'projects.p3Title': 'REAL ESTATE DEV PLATFORM',
      'projects.p3Desc':
        'Developed a modern real estate web platform powered by React, Three.js, and Figma UI for intuitive property discovery and elevated user experience.',
      'projects.detailsBtn': 'DETAILS →',

      'showcase.kicker': 'UI/UX & VIDEO PRODUCTION',
      'showcase.sub1Title': 'FEATURED UI & 3D WEB',
      'showcase.ui1Title': 'FIGMA DESIGN SYSTEM & PROTOTYPES',
      'showcase.ui1Desc':
        'Crafted wireframes, component-driven design systems, Auto-Layout grids, and interactive prototypes tailored for modern web applications.',
      'showcase.ui2Title': 'REAL-TIME 3D WEB & INTERACTIVE GRAPHICS',
      'showcase.ui2Desc':
        'Interactive browser-based 3D canvas geometry with smooth cursor-reactive orbital motion, dynamic lighting, and minimalist aesthetics.',
      'showcase.liveDemoBtn': 'LIVE DEMO →',
      'showcase.sub2Title': 'DESIGN & VIDEO REEL',
      'showcase.reelIntro':
        'A curated reel of visual design systems, motion intros, and product storytelling videos edited with tight pacing and cohesive color grading.',
      'showcase.r1Title': 'PRODUCT INTRO MOTION',
      'showcase.r2Title': 'BRAND VISUAL & KEY ART',
      'showcase.r3Title': 'VIDEO EDITING & UI SHOWREEL',
      'showcase.previewBtn': 'Preview →',

      'contact.kicker': 'GET IN TOUCH',
      'contact.title': "LET'S WORK TOGETHER",
      'contact.lead':
        'Open to discussing internships, Web projects (React / Three.js), Computer Networking, or UI/UX Design & Video Production.',
      'contact.phoneLabel': 'DIRECT PHONE',
      'contact.copyBtn': 'Copy',
      'contact.callBtn': 'Call Now',
      'contact.openCvBtn': 'Open CV Page →',
      'contact.downloadCvBtn': 'Download CV (PDF)',

      'footer.rights': 'Minimalist Editorial Portfolio.',
      'footer.top': 'Back to Top',
      'common.viewDetails': 'View Details',
      'toast.copied': 'Phone number copied: 0384 222 942'
    }
  };

  /* ------------------------------------------------------------------------
     2. MODAL DATA (VI / EN)
     ------------------------------------------------------------------------ */
  const MODALS = {
    'cert-it': {
      img: 'assets/images/cert-it.svg',
      badgeClass: 'badge-accent--blue',
      vi: {
        badge: 'CHỨNG CHỈ CHUYÊN MÔN',
        title: 'CHỨNG CHỈ TIN HỌC ỨNG DỤNG',
        tags: ['Tin học văn phòng', 'Xử lý dữ liệu', 'Công cụ kỹ thuật'],
        desc: 'Chứng nhận năng lực sử dụng thành thạo hệ thống máy tính, xử lý bảng tính dữ liệu nâng cao, soạn thảo tài liệu kỹ thuật chuẩn hóa và vận hành hiệu quả các công cụ tin học trong môi trường làm việc hiện đại.',
        highlights: [
          'Tổ chức, phân tích và trình bày dữ liệu trực quan, chính xác.',
          'Tối ưu quy trình làm việc văn phòng và tài liệu kỹ thuật.',
          'Nền tảng vững chắc hỗ trợ học tập và triển khai các dự án CNTT.'
        ]
      },
      en: {
        badge: 'TECHNICAL CERTIFICATION',
        title: 'APPLIED INFORMATICS CERTIFICATE',
        tags: ['Office Suite', 'Data Processing', 'Technical Tooling'],
        desc: 'Certifies proficiency in computer systems, advanced spreadsheet data analysis, structured technical documentation, and modern productivity workflows.',
        highlights: [
          'Accurate data organization, analysis, and visual reporting.',
          'Streamlined technical documentation and workflow automation.',
          'Strong foundational tooling for software and networking projects.'
        ]
      }
    },
    'cert-toeic': {
      img: 'assets/images/cert-toeic.svg',
      badgeClass: 'badge-accent--teal',
      vi: {
        badge: 'NGOẠI NGỮ QUỐC TẾ',
        title: 'CHỨNG CHỈ TIẾNG ANH TOEIC',
        tags: ['Listening & Reading', 'Technical English', 'Professional Comm'],
        desc: 'Đạt chuẩn năng lực tiếng Anh giao tiếp quốc tế TOEIC, giúp đọc hiểu nhanh tài liệu chuyên ngành lập trình, tài liệu mạng máy tính và phối hợp hiệu quả trong môi trường công nghệ.',
        highlights: [
          'Đọc hiểu tài liệu kỹ thuật (React, Three.js, Networking Docs) bằng tiếng Anh.',
          'Giao tiếp, trao đổi yêu cầu dự án rõ ràng trong môi trường chuyên nghiệp.',
          'Sẵn sàng tiếp cận nguồn tri thức và tiêu chuẩn quốc tế.'
        ]
      },
      en: {
        badge: 'INTERNATIONAL LANGUAGE',
        title: 'TOEIC ENGLISH PROFICIENCY',
        tags: ['Listening & Reading', 'Technical English', 'Workplace Ready'],
        desc: 'Certified international English communication proficiency, enabling fluent comprehension of engineering docs, networking specifications, and cross-team collaboration.',
        highlights: [
          'Confident reading of English technical docs (React, Three.js, Networking).',
          'Clear written and verbal communication in professional workflows.',
          'Prepared for global engineering standards and collaboration.'
        ]
      }
    },
    'proj-construction': {
      img: 'assets/images/project-construction.jpg',
      badgeClass: 'badge-accent--teal',
      vi: {
        badge: 'WEB DEVELOPMENT',
        title: 'WEBSITE XÂY DỰNG (BUILD WEBSITE XÂY DỰNG)',
        tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
        desc: 'Dự án thiết kế và phát triển website doanh nghiệp xây dựng hoàn chỉnh: giới thiệu năng lực nhà thầu, danh mục công trình tiêu biểu, quy trình thi công và biểu mẫu nhận báo giá nhanh.',
        highlights: [
          'Bố cục biên tập hiện đại, phân cấp thông tin rõ ràng cho khách hàng B2B & cá nhân.',
          'Thư viện dự án công trình với bộ lọc mượt mà và tối ưu tốc độ tải trang.',
          'Hiển thị chuẩn xác trên Desktop, Tablet và Mobile.'
        ]
      },
      en: {
        badge: 'WEB DEVELOPMENT',
        title: 'CONSTRUCTION CORPORATE WEBSITE',
        tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
        desc: 'Designed and built a full corporate construction showcase featuring company capabilities, project portfolio galleries, engineering workflows, and instant quotation inquiry.',
        highlights: [
          'Clean editorial grid with clear hierarchy for B2B and residential clients.',
          'Interactive project gallery with smooth filtering and fast asset loading.',
          'Fully responsive across Desktop, Tablet, and Mobile viewports.'
        ]
      }
    },
    'proj-security': {
      img: 'assets/images/project-security.jpg',
      badgeClass: 'badge-accent--blue',
      vi: {
        badge: 'NETWORKING & SECURITY',
        title: 'CỔNG CHỐNG TRỘM AN NINH',
        tags: ['Computer Networking', 'Sensor Trigger', 'Automated Alert'],
        desc: 'Giải pháp cổng kiểm soát ra vào và chống trộm tự động ứng dụng tư duy mạng máy tính và cảm biến an ninh: phát hiện xâm nhập bất thường, ghi nhận trạng thái và kích hoạt cảnh báo tức thì.',
        highlights: [
          'Cơ chế giám sát liên tục vùng kiểm soát với độ trễ phản hồi thấp.',
          'Kích hoạt tín hiệu cảnh báo trực quan khi phát hiện truy cập trái phép.',
          'Tích hợp tư duy an ninh hệ thống và kết nối mạng ổn định.'
        ]
      },
      en: {
        badge: 'NETWORKING & SECURITY',
        title: 'SMART ANTI-THEFT SECURITY GATE',
        tags: ['Computer Networking', 'Sensor Trigger', 'Automated Alert'],
        desc: 'Automated perimeter security gate and intrusion detection solution combining networking principles with sensor triggers to detect unauthorized entry and fire real-time alerts.',
        highlights: [
          'Low-latency perimeter monitoring and state verification.',
          'Immediate multi-channel alert activation upon intrusion detection.',
          'Built with system reliability and network security best practices.'
        ]
      }
    },
    'proj-realestate': {
      img: 'assets/images/project-realestate.jpg',
      badgeClass: 'badge-accent--teal',
      vi: {
        badge: 'REACT & THREE.JS',
        title: 'BẤT ĐỘNG SẢN DEV (WEBSITE BẤT ĐỘNG SẢN)',
        tags: ['React', 'Three.js', 'Figma UI/UX', 'Interactive Search'],
        desc: 'Nền tảng web bất động sản thế hệ mới kết hợp kiến trúc component của React, giao diện thiết kế từ Figma và trải nghiệm xem không gian dự án trực quan trên nền Three.js.',
        highlights: [
          'Tìm kiếm, lọc dự án theo phân khúc, vị trí và diện tích tức thì.',
          'Trình bày mặt bằng và không gian trực quan giúp nâng cao tỷ lệ tương tác.',
          'Thiết kế UI/UX tinh gọn trên Figma trước khi chuyển hóa thành mã React.'
        ]
      },
      en: {
        badge: 'REACT & THREE.JS',
        title: 'REAL ESTATE DEV PLATFORM',
        tags: ['React', 'Three.js', 'Figma UI/UX', 'Interactive Search'],
        desc: 'Next-generation real estate web platform combining modular React architecture, Figma UI/UX craft, and Three.js spatial visualization for intuitive property exploration.',
        highlights: [
          'Instant property filtering by segment, location, and floor area.',
          'Interactive spatial presentation increasing buyer engagement.',
          'End-to-end workflow from Figma design system to React implementation.'
        ]
      }
    },
    'demo-figma': {
      img: 'assets/images/showcase-figma.jpg',
      badgeClass: 'badge-accent--blue',
      vi: {
        badge: 'FIGMA DESIGN SYSTEM',
        title: 'HỆ THỐNG GIAO DIỆN & PROTOTYPE FIGMA',
        tags: ['Figma', 'Auto-Layout', 'Component Tokens', 'Prototyping'],
        desc: 'Quy trình thiết kế UI/UX bài bản trên Figma: từ Wireframe cấu trúc thông tin, hệ thống màu sắc & Typography đến bộ Component tái sử dụng và Prototype tương tác mượt mà.',
        highlights: [
          'Chuẩn hóa Grid 12 cột, spacing tokens và trạng thái hover/active.',
          'Interactive Prototype mô phỏng đầy đủ luồng thao tác người dùng.',
          'Bàn giao thông số chuẩn xác cho đội ngũ Frontend React.'
        ]
      },
      en: {
        badge: 'FIGMA DESIGN SYSTEM',
        title: 'FIGMA DESIGN SYSTEM & PROTOTYPES',
        tags: ['Figma', 'Auto-Layout', 'Component Tokens', 'Prototyping'],
        desc: 'Structured UI/UX workflow in Figma: information architecture wireframes, typography & color tokens, reusable Auto-Layout components, and clickable prototypes.',
        highlights: [
          'Standardized 12-column grid, spacing tokens, and component states.',
          'Interactive flows validating usability prior to engineering.',
          'Developer-ready handoff tailored for React & CSS implementation.'
        ]
      }
    },
    'demo-3d': {
      isInteractive3D: true,
      badgeClass: 'badge-accent--teal',
      vi: {
        badge: 'INTERACTIVE 3D WEB DEMO',
        title: 'MÔ PHỎNG KHÔNG GIAN 3D TƯƠNG TÁC',
        tags: ['Three.js Concept', '3D Projection', '60FPS Canvas', 'Mouse Orbit'],
        desc: 'Trình diễn khối hình học không gian 3D tương tác thời gian thực. Di chuyển chuột trên khung hình bên trên để điều khiển góc xoay quỹ đạo và quan sát hiệu ứng chiều sâu.',
        highlights: [
          'Phép chiếu phối cảnh 3D thời gian thực mượt mà ở 60FPS.',
          'Phản hồi theo chuyển động chuột với độ trễ nội suy (lerp) êm ái.',
          'Ứng dụng vào hero website, showroom sản phẩm và dự án Bất động sản 3D.'
        ]
      },
      en: {
        badge: 'INTERACTIVE 3D WEB DEMO',
        title: 'REAL-TIME 3D GEOMETRIC PLAYGROUND',
        tags: ['Three.js Concept', '3D Projection', '60FPS Canvas', 'Mouse Orbit'],
        desc: 'Interactive real-time 3D spatial geometry demo. Move your cursor over the canvas above to orbit the mesh and inspect depth lighting.',
        highlights: [
          'Smooth 60FPS real-time 3D perspective projection.',
          'Fluid lerp-interpolated cursor orbit response.',
          'Applied to interactive heroes, product showcases, and 3D real estate.'
        ]
      }
    },
    'reel-1': {
      img: 'assets/images/reel-motion.jpg',
      badgeClass: 'badge-accent--blue',
      vi: {
        badge: 'MOTION & VIDEO EDIT',
        title: 'VIDEO GIỚI THIỆU SẢN PHẨM',
        tags: ['Motion Graphics', 'Sound Sync', 'Product Storytelling'],
        desc: 'Biên tập video giới thiệu tính năng sản phẩm công nghệ với nhịp cắt dứt khoát, kinetic typography hiện đại và đồng bộ âm thanh chuyên nghiệp.',
        highlights: [
          'Xây dựng kịch bản hình ảnh (Storyboard) làm nổi bật giá trị cốt lõi.',
          'Chuyển cảnh mượt mà, kết hợp UI mockup động.',
          'Tối ưu tỷ lệ khung hình cho Website và mạng xã hội.'
        ]
      },
      en: {
        badge: 'MOTION & VIDEO EDIT',
        title: 'PRODUCT INTRO MOTION',
        tags: ['Motion Graphics', 'Sound Sync', 'Product Storytelling'],
        desc: 'Edited a tech product launch video featuring crisp pacing, kinetic typography, and tight audio-visual synchronization.',
        highlights: [
          'Focused visual storyboarding highlighting core product value.',
          'Seamless transitions paired with animated UI mockups.',
          'Delivered in crisp formats ready for web embeds and social channels.'
        ]
      }
    },
    'reel-2': {
      img: 'assets/images/reel-visual.jpg',
      badgeClass: 'badge-accent--teal',
      vi: {
        badge: 'GRAPHIC DESIGN',
        title: 'BỘ NHẬN DIỆN & KEY VISUAL',
        tags: ['Editorial Layout', 'Typography', 'Color Grading'],
        desc: 'Thiết kế hệ thống Key Visual, poster truyền thông và bộ nhận diện tối giản mang đậm tinh thần Typography hiện đại.',
        highlights: [
          'Cân bằng giữa tương phản kiểu chữ Display đậm và khoảng thở tối giản.',
          'Hệ thống màu sắc nhất quán cho ấn phẩm số và giao diện web.',
          'Sẵn sàng mở rộng thành template truyền thông đa kênh.'
        ]
      },
      en: {
        badge: 'GRAPHIC DESIGN',
        title: 'BRAND VISUAL & KEY ART',
        tags: ['Editorial Layout', 'Typography', 'Color Grading'],
        desc: 'Crafted minimalist key visuals, campaign posters, and editorial typography systems with strong visual contrast.',
        highlights: [
          'Balanced bold display typography with clean negative space.',
          'Cohesive palette bridging digital graphics and web interfaces.',
          'Scalable visual templates for multi-channel campaigns.'
        ]
      }
    },
    'reel-3': {
      img: 'assets/images/reel-showreel.jpg',
      badgeClass: 'badge-accent--blue',
      vi: {
        badge: 'VIDEO REEL',
        title: 'SHOWREEL DỰNG PHIM & UI',
        tags: ['Color Grading', 'Video Editing', '3D & UI Reel'],
        desc: 'Showreel tổng hợp các phân đoạn dựng video, hiệu ứng chuyển động giao diện web và mô phỏng kiến trúc 3D trong các dự án cá nhân.',
        highlights: [
          'Chỉnh màu (Color Grading) đồng nhất tạo cảm xúc điện ảnh hiện đại.',
          'Kết hợp mượt mà giữa quay dựng thực tế và đồ họa kỹ thuật số.',
          'Thể hiện tư duy kể chuyện bằng hình ảnh đa phương tiện.'
        ]
      },
      en: {
        badge: 'VIDEO REEL',
        title: 'VIDEO EDITING & UI SHOWREEL',
        tags: ['Color Grading', 'Video Editing', '3D & UI Reel'],
        desc: 'Compilation reel blending live-action edits, animated UI interactions, and 3D architectural sequences from personal works.',
        highlights: [
          'Consistent modern color grading for cohesive visual mood.',
          'Seamless blend of real footage and digital motion graphics.',
          'Demonstrates end-to-end multimedia storytelling.'
        ]
      }
    }
  };

  /* ------------------------------------------------------------------------
     STATE & DOM REFERENCES
     ------------------------------------------------------------------------ */
  let currentLang = localStorage.getItem('portfolio_lang') === 'en' ? 'en' : 'vi';
  let activeModalId = null;

  const langToggle = document.getElementById('langToggle');
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const copyPhoneBtn = document.getElementById('copyPhoneBtn');
  const backToTopBtn = document.getElementById('backToTopBtn');
  const toastEl = document.getElementById('toast');

  const modalEl = document.getElementById('detailModal');
  const modalMedia = document.getElementById('modalMedia');
  const modalBadge = document.getElementById('modalBadge');
  const modalTitle = document.getElementById('modalTitle');
  const modalTags = document.getElementById('modalTags');
  const modalDesc = document.getElementById('modalDesc');
  const modalHighlights = document.getElementById('modalHighlights');

  /* ------------------------------------------------------------------------
     3. LANGUAGE SWITCHER
     ------------------------------------------------------------------------ */
  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('portfolio_lang', lang);
    document.documentElement.lang = lang;
    document.documentElement.dataset.lang = lang;

    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    if (langToggle) {
      langToggle.querySelectorAll('[data-lang-opt]').forEach((opt) => {
        opt.classList.toggle('is-active', opt.getAttribute('data-lang-opt') === lang);
      });
    }

    // Update hero layer state label according to current layer order
    if (window.__updateHeroLayerLabel) {
      window.__updateHeroLayerLabel();
    }

    // If modal is currently open, refresh its localized content
    if (activeModalId && modalEl.classList.contains('is-open')) {
      renderModalContent(activeModalId);
    }
  }

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      applyLanguage(currentLang === 'vi' ? 'en' : 'vi');
    });
  }

  /* ------------------------------------------------------------------------
     4. MOBILE MENU & NAVIGATION
     ------------------------------------------------------------------------ */
  if (menuToggle && mobileMenu) {
    const closeMenu = () => {
      menuToggle.classList.remove('is-open');
      mobileMenu.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileMenu.setAttribute('aria-hidden', 'true');
    };

    menuToggle.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('is-open');
      menuToggle.classList.toggle('is-open', isOpen);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      mobileMenu.setAttribute('aria-hidden', String(!isOpen));
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });
  }

  // Active nav highlighting on scroll
  const navLinks = Array.from(document.querySelectorAll('.navbar__link'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((l) => {
            l.classList.toggle('is-active', l.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -50% 0px' }
  );

  sections.forEach((sec) => navObserver.observe(sec));

  /* ------------------------------------------------------------------------
     5. HERO ORGANIC MASK PORTRAIT (Canvas + Lerp + Swap Layer)
     ------------------------------------------------------------------------ */
  function initHeroPortraitMask() {
    const stage = document.getElementById('portraitStage');
    const canvas = document.getElementById('portraitCanvas');
    const swapBtn = document.getElementById('swapLayerBtn');
    const layerLabel = document.getElementById('layerStateLabel');
    if (!stage || !canvas) return;

    const ctx = canvas.getContext('2d');
    const realSrc = stage.dataset.realSrc;
    const artSrc = stage.dataset.artSrc;

    const imgReal = new Image();
    const imgArt = new Image();
    let loadedCount = 0;
    let isRealOnTop = true;

    const updateLayerLabel = () => {
      if (!layerLabel) return;
      const key = isRealOnTop ? 'hero.layerRealTop' : 'hero.layerArtTop';
      layerLabel.textContent = I18N[currentLang][key];
    };
    window.__updateHeroLayerLabel = updateLayerLabel;

    const onImageLoad = () => {
      loadedCount += 1;
      if (loadedCount === 2) {
        stage.classList.add('is-ready');
        resizeCanvas();
      }
    };

    imgReal.onload = onImageLoad;
    imgArt.onload = onImageLoad;
    imgReal.src = realSrc;
    imgArt.src = artSrc;

    // Mask physics state
    const state = {
      width: 440,
      height: 586,
      dpr: Math.min(window.devicePixelRatio || 1, 2),
      active: false,
      targetX: 220,
      targetY: 240,
      cx: 220,
      cy: 240,
      prevCx: 220,
      prevCy: 240,
      vx: 0,
      vy: 0,
      radius: 0,
      targetRadius: 0,
      swapPulse: 0,
      time: 0
    };

    function resizeCanvas() {
      const rect = stage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      state.dpr = Math.min(window.devicePixelRatio || 1, 2);
      state.width = rect.width;
      state.height = rect.height;
      canvas.width = Math.round(rect.width * state.dpr);
      canvas.height = Math.round(rect.height * state.dpr);
      ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);

      if (!state.active) {
        state.cx = state.targetX = state.width * 0.5;
        state.cy = state.targetY = state.height * 0.4;
      }
    }

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(resizeCanvas);
      ro.observe(stage);
    } else {
      window.addEventListener('resize', resizeCanvas);
    }

    function drawImageCover(img) {
      if (!img.complete || !img.naturalWidth) return;
      const cw = state.width;
      const ch = state.height;
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      const scale = Math.max(cw / iw, ch / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (cw - dw) * 0.5;
      const dy = (ch - dh) * 0.08; // Slight top-biased framing for portraits
      ctx.drawImage(img, dx, dy, dw, dh);
    }

    function buildOrganicBlobPath(cx, cy, baseR, vx, vy, t) {
      const pointsCount = 28;
      const speed = Math.min(Math.hypot(vx, vy), 34);
      const moveAngle = Math.atan2(vy, vx);
      const stretch = 1 + speed * 0.012;
      const squash = 1 / Math.sqrt(stretch);
      const pts = [];

      for (let i = 0; i < pointsCount; i++) {
        const theta = (i / pointsCount) * Math.PI * 2;
        // Multi-harmonic organic edge undulation
        const wobble =
          Math.sin(theta * 3 + t * 2.4) * 0.085 +
          Math.cos(theta * 5 - t * 1.9) * 0.05 +
          Math.sin(theta * 2 + t * 1.3) * 0.06;

        const rLocal = baseR * (1 + wobble);
        // Velocity stretch along trajectory
        const relAngle = theta - moveAngle;
        const lx = Math.cos(relAngle) * rLocal * stretch;
        const ly = Math.sin(relAngle) * rLocal * squash;

        const rx = cx + lx * Math.cos(moveAngle) - ly * Math.sin(moveAngle);
        const ry = cy + lx * Math.sin(moveAngle) + ly * Math.cos(moveAngle);
        pts.push({ x: rx, y: ry });
      }

      ctx.beginPath();
      const firstMidX = (pts[pointsCount - 1].x + pts[0].x) * 0.5;
      const firstMidY = (pts[pointsCount - 1].y + pts[0].y) * 0.5;
      ctx.moveTo(firstMidX, firstMidY);

      for (let i = 0; i < pointsCount; i++) {
        const curr = pts[i];
        const next = pts[(i + 1) % pointsCount];
        const midX = (curr.x + next.x) * 0.5;
        const midY = (curr.y + next.y) * 0.5;
        ctx.quadraticCurveTo(curr.x, curr.y, midX, midY);
      }
      ctx.closePath();
    }

    function renderLoop() {
      state.time += 0.016;

      // Smooth lerp cursor & radius
      state.prevCx = state.cx;
      state.prevCy = state.cy;
      state.cx += (state.targetX - state.cx) * 0.14;
      state.cy += (state.targetY - state.cy) * 0.14;
      state.vx = state.cx - state.prevCx;
      state.vy = state.cy - state.prevCy;

      const activeRadius = Math.min(state.width, state.height) * 0.25;
      const goalR = state.active ? activeRadius : state.swapPulse > 0.02 ? activeRadius * state.swapPulse : 0;
      state.radius += (goalR - state.radius) * 0.14;
      if (state.swapPulse > 0) {
        state.swapPulse *= 0.96;
        if (state.swapPulse < 0.01) state.swapPulse = 0;
      }

      ctx.clearRect(0, 0, state.width, state.height);

      if (loadedCount >= 2) {
        const topImg = isRealOnTop ? imgReal : imgArt;
        const revealImg = isRealOnTop ? imgArt : imgReal;

        // 1. Base (Top) Layer
        drawImageCover(topImg);

        // 2. Organic Masked Reveal Layer
        if (state.radius > 1.5) {
          ctx.save();
          buildOrganicBlobPath(state.cx, state.cy, state.radius, state.vx, state.vy, state.time);
          ctx.clip();
          ctx.clearRect(0, 0, state.width, state.height);
          drawImageCover(revealImg);
          ctx.restore();

          // 3. Glowing Amber/Gold Contour Line
          ctx.save();
          buildOrganicBlobPath(state.cx, state.cy, state.radius, state.vx, state.vy, state.time);
          const grad = ctx.createLinearGradient(
            state.cx - state.radius,
            state.cy - state.radius,
            state.cx + state.radius,
            state.cy + state.radius
          );
          grad.addColorStop(0, '#FBBF24');
          grad.addColorStop(0.5, '#F59E0B');
          grad.addColorStop(1, '#F97316');

          ctx.strokeStyle = grad;
          ctx.lineWidth = 2.4;
          ctx.shadowColor = 'rgba(245, 158, 11, 0.72)';
          ctx.shadowBlur = 16;
          ctx.stroke();
          ctx.restore();
        }
      }

      requestAnimationFrame(renderLoop);
    }

    function updatePointerFromEvent(clientX, clientY) {
      const rect = stage.getBoundingClientRect();
      state.targetX = Math.max(0, Math.min(rect.width, clientX - rect.left));
      state.targetY = Math.max(0, Math.min(rect.height, clientY - rect.top));
    }

    // Pointer Events (Mouse + Touch unified)
    stage.addEventListener('pointerenter', (e) => {
      state.active = true;
      stage.classList.add('is-interacting');
      updatePointerFromEvent(e.clientX, e.clientY);
      state.cx = state.targetX;
      state.cy = state.targetY;
    });

    stage.addEventListener('pointermove', (e) => {
      state.active = true;
      stage.classList.add('is-interacting');
      updatePointerFromEvent(e.clientX, e.clientY);
    });

    stage.addEventListener('pointerdown', (e) => {
      state.active = true;
      stage.classList.add('is-interacting');
      updatePointerFromEvent(e.clientX, e.clientY);
    });

    stage.addEventListener('pointerleave', () => {
      state.active = false;
      stage.classList.remove('is-interacting');
    });

    stage.addEventListener('pointercancel', () => {
      state.active = false;
      stage.classList.remove('is-interacting');
    });

    // Layer Swap Button
    if (swapBtn) {
      swapBtn.addEventListener('click', () => {
        isRealOnTop = !isRealOnTop;
        state.cx = state.targetX = state.width * 0.5;
        state.cy = state.targetY = state.height * 0.42;
        state.swapPulse = 1.25;
        updateLayerLabel();
      });
    }

    updateLayerLabel();
    resizeCanvas();
    requestAnimationFrame(renderLoop);
  }

  /* ------------------------------------------------------------------------
     6. INTERACTIVE 3D GEOMETRY CANVAS (For Showcase & Modal)
     ------------------------------------------------------------------------ */
  function mountInteractive3D(canvasEl) {
    if (!canvasEl) return () => {};
    const ctx = canvasEl.getContext('2d');
    let rafId = null;
    let width = 400;
    let height = 260;

    // Build subdivided geodesic-like cube/octahedron + architectural ring nodes
    const vertices = [];
    const edges = [];

    // Outer icosahedron vertices
    const phi = (1 + Math.sqrt(5)) / 2;
    const rawIco = [
      [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
      [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
      [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]
    ];
    rawIco.forEach(([x, y, z]) => {
      const len = Math.hypot(x, y, z);
      vertices.push({ x: x / len, y: y / len, z: z / len, ring: false });
    });

    for (let i = 0; i < 12; i++) {
      for (let j = i + 1; j < 12; j++) {
        const d = Math.hypot(
          vertices[i].x - vertices[j].x,
          vertices[i].y - vertices[j].y,
          vertices[i].z - vertices[j].z
        );
        if (d < 1.15) edges.push([i, j]);
      }
    }

    // Inner orbital ring
    const ringStart = vertices.length;
    const ringCount = 16;
    for (let i = 0; i < ringCount; i++) {
      const a = (i / ringCount) * Math.PI * 2;
      vertices.push({ x: Math.cos(a) * 1.45, y: Math.sin(a) * 0.25, z: Math.sin(a) * 1.45, ring: true });
      edges.push([ringStart + i, ringStart + ((i + 1) % ringCount)]);
    }

    let rotX = 0.35;
    let rotY = 0;
    let targetTiltX = 0;
    let targetTiltY = 0;

    function resize() {
      const rect = canvasEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvasEl.width = Math.round(width * dpr);
      canvasEl.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    const onMove = (e) => {
      const rect = canvasEl.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetTiltY = nx * 0.8;
      targetTiltX = ny * 0.6;
    };

    const onLeave = () => {
      targetTiltX = 0;
      targetTiltY = 0;
    };

    canvasEl.addEventListener('pointermove', onMove);
    canvasEl.addEventListener('pointerleave', onLeave);

    let ro = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(resize);
      ro.observe(canvasEl);
    }

    function draw() {
      rotY += 0.009 + targetTiltY * 0.025;
      rotX += (0.38 + targetTiltX - rotX) * 0.06;

      ctx.clearRect(0, 0, width, height);

      // Subtle background glow
      const bgGrad = ctx.createRadialGradient(width * 0.5, height * 0.5, 10, width * 0.5, height * 0.5, width * 0.55);
      bgGrad.addColorStop(0, 'rgba(13, 148, 136, 0.22)');
      bgGrad.addColorStop(1, 'rgba(15, 23, 42, 0)');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      const scale = Math.min(width, height) * 0.29;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const projected = vertices.map((v) => {
        // Rotate Y
        const x1 = v.x * cosY - v.z * sinY;
        const z1 = v.x * sinY + v.z * cosY;
        // Rotate X
        const y2 = v.y * cosX - z1 * sinX;
        const z2 = v.y * sinX + z1 * cosX;

        const fov = 3.8 / (3.8 - z2);
        return {
          x: width * 0.5 + x1 * scale * fov,
          y: height * 0.5 + y2 * scale * fov,
          z: z2,
          ring: v.ring
        };
      });

      // Draw edges
      edges.forEach(([a, b]) => {
        const pa = projected[a];
        const pb = projected[b];
        const depthAlpha = Math.max(0.14, Math.min(0.85, (pa.z + pb.z + 2.5) * 0.22));
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.strokeStyle = pa.ring
          ? `rgba(251, 191, 36, ${depthAlpha * 0.65})`
          : `rgba(45, 212, 191, ${depthAlpha})`;
        ctx.lineWidth = pa.ring ? 1.2 : 1.6;
        ctx.stroke();
      });

      // Draw vertices
      projected.forEach((p) => {
        const r = p.ring ? 2.4 : 3.6;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fillStyle = p.ring ? '#FBBF24' : '#F8FAFC';
        ctx.fill();
      });

      rafId = requestAnimationFrame(draw);
    }

    resize();
    rafId = requestAnimationFrame(draw);

    // Return cleanup handle
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      canvasEl.removeEventListener('pointermove', onMove);
      canvasEl.removeEventListener('pointerleave', onLeave);
      if (ro) ro.disconnect();
    };
  }

  /* ------------------------------------------------------------------------
     7. MODAL SYSTEM
     ------------------------------------------------------------------------ */
  let cleanupModal3D = null;

  function renderModalContent(id) {
    const item = MODALS[id];
    if (!item) return;

    const data = item[currentLang];

    if (cleanupModal3D) {
      cleanupModal3D();
      cleanupModal3D = null;
    }

    modalMedia.innerHTML = '';
    if (item.isInteractive3D) {
      const c = document.createElement('canvas');
      c.style.background = 'radial-gradient(circle at 35% 35%, #1E293B 0%, #090D16 100%)';
      modalMedia.appendChild(c);
      requestAnimationFrame(() => {
        cleanupModal3D = mountInteractive3D(c);
      });
    } else {
      const img = document.createElement('img');
      img.src = item.img;
      img.alt = data.title;
      modalMedia.appendChild(img);
    }

    modalBadge.className = `badge-accent ${item.badgeClass}`;
    modalBadge.textContent = data.badge;
    modalTitle.textContent = data.title;

    modalTags.innerHTML = data.tags.map((t) => `<span class="tag">${t}</span>`).join('');
    modalDesc.textContent = data.desc;
    modalHighlights.innerHTML = data.highlights.map((h) => `<li>${h}</li>`).join('');
  }

  function openModal(id) {
    if (!MODALS[id]) return;
    activeModalId = id;
    renderModalContent(id);
    modalEl.classList.add('is-open');
    modalEl.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modalEl.classList.remove('is-open');
    modalEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (cleanupModal3D) {
      cleanupModal3D();
      cleanupModal3D = null;
    }
    activeModalId = null;
  }

  document.querySelectorAll('[data-modal-trigger]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openModal(btn.getAttribute('data-modal-trigger'));
    });
  });

  document.querySelectorAll('[data-modal-close]').forEach((btn) => {
    btn.addEventListener('click', closeModal);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalEl.classList.contains('is-open')) {
      closeModal();
    }
  });

  /* ------------------------------------------------------------------------
     8. COPY PHONE, TOAST, BACK TO TOP & SCROLL REVEAL
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2400);
  }

  if (copyPhoneBtn) {
    copyPhoneBtn.addEventListener('click', async () => {
      const phone = copyPhoneBtn.dataset.phone || '0384222942';
      try {
        await navigator.clipboard.writeText(phone);
      } catch (_) {
        const tmp = document.createElement('input');
        tmp.value = phone;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        document.body.removeChild(tmp);
      }
      showToast(I18N[currentLang]['toast.copied']);
    });
  }

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Intersection Observer for Reveal Animations
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = Number(entry.target.dataset.delay || 0);
          setTimeout(() => {
            entry.target.classList.add('is-visible');
          }, delay);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealEls.forEach((el) => revealObserver.observe(el));

  /* ------------------------------------------------------------------------
     9. INIT
     ------------------------------------------------------------------------ */
  applyLanguage(currentLang);
  initHeroPortraitMask();
  mountInteractive3D(document.getElementById('mini3dCanvas'));
})();
