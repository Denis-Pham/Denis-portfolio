// ===========================================
// PERSONAL PORTFOLIO — Data + render
// All your content lives in the 4 arrays below.
// Edit them to update the page. No HTML editing
// needed for the data-driven sections.
//
// Look for [TODO] tags — these are placeholders
// you need to fill with your real info.
// ===========================================

// ---------- i18n (EN/VI) ----------
// Translatable strings are { en: '...', vi: '...' } objects; t() picks the
// current language. Plain strings (tool names, dates, titles) pass through.
// Switching language stores the choice and reloads — scroll-fx splits
// headings into spans at load, so a clean reload beats live re-rendering.
// ?lang=vi|en wins (used by the headless-Chrome CV export to print each language);
// otherwise the saved choice, then the browser's language, then English.
const urlLang = new URLSearchParams(location.search).get('lang');
const LANG = (urlLang === 'en' || urlLang === 'vi')
  ? urlLang
  : (/^vi/i.test(localStorage.getItem('lang') || navigator.language) ? 'vi' : 'en');
// Remember a ?lang= link like a button click, so demo / case-study round trips keep it.
if (urlLang === LANG) localStorage.setItem('lang', LANG);
document.documentElement.lang = LANG;
const t = v => (v && typeof v === 'object' && !Array.isArray(v)) ? v[LANG] : v;

// ---------- 1) SKILLS (grouped by category) ----------
const skills = [
  {
    icon: '⚙️',
    category: { en: 'Operations & Performance Systems', vi: 'Hệ thống vận hành & hiệu suất' },
    items: [
      { en: 'End-to-end performance loop: SOP → daily workflow → KPI scoring',
        vi: 'Vòng lặp hiệu suất trọn gói: SOP → workflow công việc hằng ngày → chấm điểm KPI' },
      { en: 'SOP system management & rollout for retail store operations',
        vi: 'Quản lý & triển khai hệ thống SOP vận hành cho cửa hàng bán lẻ' },
      { en: 'Task workflow design, assignment & tracking per store',
        vi: 'Thiết kế task workflow, giao việc & theo dõi từng cửa hàng' },
      { en: 'KPI framework design for store-staff performance reviews',
        vi: 'Thiết kế khung KPI đánh giá hiệu suất nhân viên cửa hàng' }
    ]
  },
  {
    icon: '📊',
    category: { en: 'Data Analysis', vi: 'Phân tích dữ liệu' },
    items: [
      { en: 'Excel (advanced — pivots, Power Query, complex formulas)',
        vi: 'Excel (nâng cao — pivot, Power Query, công thức phức tạp)' },
      'SQL',
      'Python (pandas, openpyxl)',
      { en: 'KPI design & store-level performance metrics',
        vi: 'Thiết kế KPI & chỉ số hiệu suất cấp cửa hàng' }
    ]
  },
  {
    icon: '📈',
    category: { en: 'Dashboards & Reporting', vi: 'Dashboard & Báo cáo' },
    items: [
      { en: 'Monthly KPI dashboards (300+ retail stores)',
        vi: 'Dashboard KPI hằng tháng (300+ cửa hàng)' },
      { en: 'Anomaly detection / system-error flagging',
        vi: 'Phát hiện bất thường / cảnh báo lỗi hệ thống' },
      { en: 'Combined sales × KPI cross-analytics',
        vi: 'Phân tích chéo doanh số × KPI' },
      { en: 'Heatmap visualizations (Chart.js)',
        vi: 'Trực quan hóa heatmap (Chart.js)' }
    ]
  },
  {
    icon: '🛠',
    category: { en: 'Tools & Workflow', vi: 'Công cụ & Workflow' },
    items: [
      { en: 'Claude Code (daily — building internal tools)',
        vi: 'Claude Code (hằng ngày — xây tool nội bộ)' },
      'Git / GitHub',
      { en: 'FastAPI (Python web APIs)',
        vi: 'FastAPI (web API bằng Python)' }
    ]
  },
  {
    icon: '✅',
    category: { en: 'Quality & Process Management', vi: 'Quản lý chất lượng & quy trình' },
    items: [
      { en: 'Six Sigma Green Belt — 7 QC tools, Lean, JIT',
        vi: 'Six Sigma Green Belt — 7 công cụ QC, Lean, JIT' },
      { en: 'Root-cause analysis (5 Whys, 8D, fishbone, 4M change)',
        vi: 'Phân tích nguyên nhân gốc (5 Whys, 8D, xương cá, 4M)' },
      { en: 'Internal audit planning & execution',
        vi: 'Lập kế hoạch & thực hiện audit nội bộ' },
      { en: 'Quality document systems & non-conformity resolution',
        vi: 'Hệ thống tài liệu chất lượng & xử lý điểm không phù hợp' }
    ]
  },
  {
    icon: '🌐',
    category: { en: 'Web (learning)', vi: 'Web (đang học)' },
    items: [
      'HTML / CSS / JavaScript',
      { en: 'Responsive design (mobile-first)',
        vi: 'Thiết kế responsive (ưu tiên mobile)' },
      { en: 'Static site deployment (GitHub Pages)',
        vi: 'Deploy site tĩnh (GitHub Pages)' },
      { en: 'Brand-consistent design systems',
        vi: 'Hệ thống thiết kế nhất quán thương hiệu' }
    ]
  }
];

// ---------- 2) EXPERIENCE (newest first) ----------
const experience = [
  {
    period: 'Aug 2023 — Present',
    role: 'Operations Performance Specialist',
    company: 'Hasaki.vn · Ho Chi Minh City',
    // brand = monogram badge in the timeline, painted with the company's real brand color.
    // Swap to a real logo file later by adding brand.logo = 'logos/<file>.png' (renderer prefers it).
    brand: { mark: 'H', color: '#2e7d52' },
    bullets: [
      // Wrap numbers/key metrics in **double asterisks** — they render in accent color
      { en: 'Own the operating-performance loop for the Cosmetics division: **SOPs → daily task workflows → compliance tracking → KPI scoring** across **300+** retail stores',
        vi: 'Phụ trách vòng lặp vận hành & hiệu suất của khối Cosmetics: **SOP → workflow công việc hằng ngày → theo dõi tuân thủ → chấm điểm KPI** trên **300+** cửa hàng bán lẻ' },
      { en: 'Manage operating SOPs and translate them into assigned, trackable store tasks, keeping standards, execution and performance reviews aligned',
        vi: 'Quản lý SOP vận hành và chuyển thành đầu việc có người thực hiện, có thể theo dõi tại cửa hàng, giữ tiêu chuẩn, thực thi và đánh giá hiệu suất nhất quán' },
      { en: 'Standardize workflows for recurring retail events, including new-store openings, store closures and liquidation, with clear checklists, handovers and sign-offs',
        vi: 'Chuẩn hóa workflow cho các sự kiện bán lẻ lặp lại, gồm khai trương, đóng cửa & thanh lý, với checklist, bàn giao và xác nhận hoàn tất rõ ràng' },
      { en: 'Structure administrative procurement and vendor evaluation workflows from request and approval through purchasing, receipt logging and weighted quote comparison',
        vi: 'Xây workflow mua hàng hành chính và đánh giá nhà cung cấp từ đề xuất, phê duyệt đến mua, ghi nhận nhập hàng và so sánh báo giá có trọng số' },
      { en: "Designed the KPI framework — formulas reviewed with **BOM/BOD** — and delivered its supporting system with the tech team's BA, covering **300+ stores**, **50+ KPIs** and **100+ data fields**",
        vi: 'Thiết kế khung KPI — công thức rà soát cùng **BOM/BOD** — và hoàn thiện hệ thống hỗ trợ cùng BA team tech, bao phủ **300+ cửa hàng**, **50+ KPI** và **100+ trường dữ liệu**' },
      { en: 'Moved KPI tracking from month-start **5-day** Excel runs to an automated **daily** refresh and cut monthly report preparation from **3 days** to **~30 minutes**; built the interactive dashboard myself with **Claude Code**',
        vi: 'Chuyển theo dõi KPI từ đợt chạy Excel **5 ngày** đầu tháng sang cập nhật tự động **hằng ngày**, rút thời gian làm báo cáo tháng từ **3 ngày** xuống **~30 phút**; tự xây dashboard tương tác bằng **Claude Code**' }
    ]
  },
  {
    period: 'Nov 2021 — Jan 2023',
    role: 'Project Manager',
    company: 'SIPHER · Ho Chi Minh City',
    brand: { mark: 'S', color: '#1c1a33' },
    bullets: [
      { en: 'Defined project scope, goals and deliverables with Animation & VFX leads; ran plans, timelines and budgets for a **~10-person** team co-managed with the art leads',
        vi: 'Xác định phạm vi, mục tiêu và sản phẩm bàn giao cùng các lead Animation & VFX; quản lý kế hoạch, timeline và ngân sách cho đội **~10 người** đồng quản lý cùng lead art' },
      { en: 'Managed outsourced vendors end-to-end — contract signing, cost and delivery negotiation, and production progress tracking to keep assets on schedule',
        vi: 'Quản lý vendor thuê ngoài trọn gói — ký hợp đồng, đàm phán chi phí & tiến độ giao, theo dõi sản xuất để asset đúng hạn' },
      { en: 'Ran cross-department communication: status, progress and risk reporting, project documentation, meetings, agendas and follow-up on decisions',
        vi: 'Vận hành giao tiếp liên phòng ban: báo cáo trạng thái, tiến độ & rủi ro, tài liệu dự án, họp hành, agenda và theo dõi quyết định' }
    ]
  },
  {
    period: 'Nov 2019 — Nov 2021',
    role: 'Quality Assurance Engineer',
    company: 'Allied Technologies · Ho Chi Minh City',
    brand: { mark: 'A', color: '#1e5aa8' },
    bullets: [
      { en: 'Led root-cause investigations of product defects and customer complaints using **5 Whys, 8D, fishbone and 4M-change** analysis',
        vi: 'Dẫn dắt điều tra nguyên nhân gốc lỗi sản phẩm và khiếu nại khách hàng bằng **5 Whys, 8D, xương cá và phân tích thay đổi 4M**' },
      { en: 'Identified manufacturing-process risks, analyzed data trends and implemented preventive measures to minimize defects',
        vi: 'Nhận diện rủi ro quy trình sản xuất, phân tích xu hướng dữ liệu và triển khai biện pháp phòng ngừa giảm thiểu lỗi' },
      { en: 'Prepared monthly in-house quality reports and customer-facing quality documentation (Shipment Approval, RoHS, inspection documents)',
        vi: 'Lập báo cáo chất lượng nội bộ hằng tháng và tài liệu chất lượng cho khách hàng (Shipment Approval, RoHS, tài liệu kiểm tra)' },
      { en: 'Managed **~20** QC inspectors across production lines, planning manpower with HR and line managers to keep quality coverage fully staffed',
        vi: 'Quản lý **~20** nhân viên QC trên các line sản xuất, hoạch định nhân lực cùng HR và quản lý line để phủ kín kiểm soát chất lượng' }
    ]
  },
  {
    period: 'Apr 2019 — Oct 2019',
    role: 'Quality Assurance Inspector',
    company: 'VinMart+ (VinCommerce) · Vietnam',
    brand: { mark: 'V', color: '#d8232a' },
    bullets: [
      { en: 'Inspected stores against checklists covering hygiene, goods display, brand identity, service quality and process compliance',
        vi: 'Kiểm tra cửa hàng theo checklist: vệ sinh, trưng bày hàng hóa, nhận diện thương hiệu, chất lượng dịch vụ và tuân thủ quy trình' },
      { en: 'Supported stores on food-safety and hygiene incidents — direct inspection, complaint handling and removal of non-compliant products',
        vi: 'Hỗ trợ cửa hàng về sự cố an toàn thực phẩm & vệ sinh — kiểm tra trực tiếp, xử lý khiếu nại và loại bỏ sản phẩm không đạt' },
      { en: 'Ran probability-based inventory audits (**10–20** item codes per visit) and appraised inventory-difference explanations',
        vi: 'Kiểm kê xác suất tồn kho (**10–20** mã hàng mỗi lượt) và thẩm định giải trình chênh lệch tồn kho' },
      { en: 'Investigated fraud, loss and theft cases; signed off construction and equipment acceptance for newly opened stores; managed store camera-system operations',
        vi: 'Điều tra gian lận, thất thoát, trộm cắp; nghiệm thu xây dựng & thiết bị cho cửa hàng mới; quản lý vận hành hệ thống camera' }
    ]
  },
  {
    period: 'Mar 2017 — Apr 2019',
    role: 'Quality Assurance Leader',
    company: 'FPT Academic International · Ho Chi Minh City',
    brand: { mark: 'F', color: '#f37021' },
    bullets: [
      { en: 'Implemented the university-wide **KPI plan** for quality data collection and monitored alignment on the **BSC strategy system**',
        vi: 'Triển khai **kế hoạch KPI** toàn trường cho thu thập dữ liệu chất lượng và giám sát bám sát **hệ thống chiến lược BSC**' },
      { en: 'Built the annual internal-audit plan, assigned and led the QA team, and reported audit results and countermeasures to directors',
        vi: 'Xây kế hoạch audit nội bộ hằng năm, phân công & dẫn dắt team QA, báo cáo kết quả audit và biện pháp khắc phục lên ban giám đốc' },
      { en: 'Owned the quality-document system end-to-end: evaluation, non-conformity resolution, releases and cross-department rollout',
        vi: 'Làm chủ hệ thống tài liệu chất lượng trọn gói: đánh giá, xử lý điểm không phù hợp, ban hành và triển khai liên phòng ban' },
      { en: 'Contributed to drafting company decisions, coordinated their release with the clerical department and monitored implementation',
        vi: 'Tham gia soạn thảo quyết định công ty, phối hợp văn thư ban hành và giám sát thực hiện' }
    ]
  },
  {
    period: 'Nov 2015 — Nov 2016',
    role: 'Quality Control Inspector',
    company: 'KIMDUC Co., Ltd · Ho Chi Minh City',
    brand: { mark: 'K', color: '#0e7490' },
    bullets: [
      { en: 'Inspected raw materials (PP fabrics, films, threads, straps) and semi-finished goods across spinning, weaving, cutting and coating stages',
        vi: 'Kiểm tra nguyên liệu (vải PP, màng, chỉ, dây đai) và bán thành phẩm qua các công đoạn kéo sợi, dệt, cắt, tráng phủ' },
      { en: 'Reported material and work-in-progress quality to management; partnered with purchasing and production to resolve quality issues',
        vi: 'Báo cáo chất lượng nguyên liệu & bán thành phẩm cho quản lý; phối hợp thu mua và sản xuất xử lý vấn đề chất lượng' }
    ]
  }
];

// ---------- 3) PROJECTS (first item = Featured) ----------
const projects = [
  {
    title: 'Hasaki KPI System',
    summary: {
      en: 'End-to-end KPI system for 300+ cosmetics retail stores: raw Excel files → automated calculations → automated recording → interactive dashboard. Tracks 50+ KPIs across 100+ data fields and flags anomalies such as negative KPI values and formula-source mismatches. KPI tracking now refreshes daily instead of through month-start 5-day Excel runs, and monthly report preparation fell from 3 days to ~30 minutes.',
      vi: 'Hệ thống KPI trọn gói cho 300+ cửa hàng mỹ phẩm: file Excel thô → tính toán tự động → ghi nhận tự động → dashboard tương tác. Theo dõi 50+ KPI trên 100+ trường dữ liệu và cảnh báo các bất thường như KPI âm hoặc lệch nguồn công thức. Việc theo dõi KPI giờ được cập nhật hằng ngày thay cho đợt chạy Excel 5 ngày đầu tháng, và thời gian làm báo cáo tháng giảm từ 3 ngày xuống ~30 phút.'
    },
    image: 'projects/kpi-dashboard.svg',
    initial: 'K',
    // evidence rows (Context · Problem · My role) + the case-study page this card links to
    caseStudyId: 'hasaki-kpi',
    evidence: {
      context: { en: "Hasaki's Cosmetics division scores 300+ stores on how well they run — numbers that feed real monthly performance reviews.",
                 vi: 'Khối Cosmetics của Hasaki chấm điểm 300+ cửa hàng theo mức độ vận hành — số liệu phục vụ đánh giá hiệu suất hằng tháng thật.' },
      problem: { en: 'Scores lived in hand-compiled Excel: ~5 days to refresh, no single basis to compare stores, and quietly accumulating errors.',
                 vi: 'Điểm số nằm trong Excel tổng hợp tay: ~5 ngày mới cập nhật, không có chuẩn chung để so sánh, và âm thầm tích lũy sai số.' },
      role: { en: "I designed the KPI framework, reviewed the formulas with BOM/BOD, worked with the tech team's BA to automate calculation and recording — and built the dashboard myself with Claude Code.",
              vi: 'Tôi thiết kế khung KPI, rà soát công thức cùng BOM/BOD, phối hợp BA team tech tự động hóa tính toán & ghi nhận — và tự xây dashboard bằng Claude Code.' }
    },
    tags: ['Excel', 'JavaScript', 'Chart.js', 'Automation', 'Anomaly detection'],
    // metrics show as 3 stat boxes on the Featured Project card. Only added to projects[0].
    // `was` renders as a struck-through old value above the new one — before/after at a glance
    metrics: [
      { was: { en: '5 days', vi: '5 ngày' }, value: { en: 'daily', vi: 'hằng ngày' },
        label: { en: 'KPI refresh (was monthly batch)', vi: 'Cập nhật KPI (trước: chạy đầu tháng)' } },
      { was: { en: '3 days', vi: '3 ngày' }, value: { en: '30 min', vi: '30 phút' },
        label: { en: 'To build the monthly report', vi: 'Thời gian làm báo cáo tháng' } },
      { value: '50+ KPIs', label: { en: 'Across 100+ data fields', vi: 'Trên 100+ trường dữ liệu' } }
    ],
    note: { en: 'Internal company system — illustrated with mockups', vi: 'Hệ thống nội bộ công ty — hình minh họa' },
    links: { live: '', github: '', caseStudy: '' }
  },
  {
    title: { en: 'Company-Wide Task Workflow System', vi: 'Hệ thống Kiểm soát Task Workflow Toàn công ty' },
    summary: {
      en: 'The execution layer of the operating loop I run — it turns SOPs into daily task workflows, assigns them to store teams, and tracks completion and compliance across 300+ stores. Head office sees, in one place, whether every store is doing what the standards require — and the results feed straight into KPI scoring.',
      vi: 'Lớp thực thi của vòng lặp vận hành tôi phụ trách — biến SOP thành workflow công việc hằng ngày, giao cho đội cửa hàng và theo dõi mức độ hoàn thành & tuân thủ trên 300+ cửa hàng. Văn phòng nhìn ở một nơi duy nhất biết từng cửa hàng có làm đúng chuẩn không — và kết quả chảy thẳng vào chấm điểm KPI.'
    },
    image: 'projects/task-workflow-system.svg',
    initial: 'W',
    tags: ['Workflow system', 'Task tracking', '300+ stores', 'Compliance'],
    note: { en: 'Internal company system — illustrated with mockups', vi: 'Hệ thống nội bộ công ty — hình minh họa' },
    links: { live: '', github: '', caseStudy: 'case-study.html?id=task-workflow' }
  },
  {
    title: 'Monitor Retail',
    summary: {
      en: 'The follow-up to the KPI system. Three linked pages show Retail operations where something looks wrong and what to do about it. Each page is a single HTML file that opens offline, built by a tested Python pipeline.',
      vi: 'Bước tiếp theo của hệ thống KPI. Ba trang nối nhau cho Khối Retail thấy chỗ nào đang bất thường và cần làm gì với nó. Mỗi trang là một file HTML mở được khi không có mạng, dựng bằng pipeline Python có test.'
    },
    items: [
      { en: '<strong>KPI anomalies</strong> — flags stores and staff whose scores look off, gives the reason, and attaches an action: fix the data, ask the area manager, or keep watching',
        vi: '<strong>KPI bất thường</strong> — chỉ ra cửa hàng, nhân viên có điểm lạ, nói rõ lý do và gắn việc cần làm: sửa số, hỏi quản lý khu vực hoặc theo dõi tiếp' },
      { en: '<strong>Task setup</strong> — checks whether tasks and workflows are configured correctly, where a workflow has gaps, and what to improve',
        vi: '<strong>Cấu hình task</strong> — soát task và workflow đã cấu hình đúng chưa, workflow hở ở đâu, nên cải tiến gì' },
      { en: '<strong>Task execution</strong> — surfaces late tasks, bottleneck steps and overloaded stores',
        vi: '<strong>Vận hành task</strong> — làm nổi task trễ, bước nghẽn và cửa hàng quá tải' }
    ],
    image: 'projects/monitor-retail.svg',
    initial: 'M',
    tags: ['Python', 'JavaScript', 'Anomaly detection', 'Task tracking'],
    note: { en: 'Internal company system — illustrated with mockups', vi: 'Hệ thống nội bộ công ty — hình minh họa' },
    links: { live: '', github: '', caseStudy: '' }
  },
  {
    title: 'Combined Sales × KPI Dashboard',
    summary: {
      en: 'One of the control boards I built around the KPI system: it joins two separate dashboards (Sales + KPI) to surface a key insight — which stores have low sales but suspiciously high KPI, a flag for performance reviews.',
      vi: 'Một trong các board kiểm soát tôi xây quanh hệ thống KPI: ghép hai dashboard riêng (Doanh số + KPI) để lộ ra insight then chốt — cửa hàng nào doanh số thấp nhưng KPI cao bất thường, cờ đỏ cho kỳ đánh giá hiệu suất.'
    },
    image: 'projects/sales-kpi.svg',
    initial: 'C',
    tags: ['Data joining', 'Cross-analytics', 'JavaScript'],
    note: { en: 'Internal company system — illustrated with mockups', vi: 'Hệ thống nội bộ công ty — hình minh họa' },
    links: { live: '', github: '', caseStudy: '' }
  },
  {
    title: { en: 'Operations Workflows', vi: 'Bộ Quy trình Vận hành' },
    summary: {
      en: "Standardized, auditable workflows I've built from zero — and keep improving — for recurring retail-operations events, separate from the daily task-execution system. Each breaks into assigned, tracked tasks so every site runs to the same standard. Four examples:",
      vi: 'Bộ quy trình chuẩn hóa, truy vết được tôi xây từ con số 0 — và liên tục cải tiến — cho các sự kiện vận hành bán lẻ lặp lại, tách biệt với hệ thống thực thi task hằng ngày. Mỗi quy trình chia thành đầu việc có người phụ trách, có theo dõi, để mọi nơi chạy cùng một chuẩn. Bốn ví dụ:'
    },
    items: [
      { en: '<strong>New store opening</strong> — site readiness, fit-out, pre-opening checklist, grand-opening sign-off',
        vi: '<strong>Khai trương chi nhánh</strong> — chuẩn bị mặt bằng, set-up, checklist trước khai trương, xác nhận mở cửa' },
      { en: '<strong>Store closure &amp; liquidation</strong> — inventory count, asset liquidation, handover, close-out',
        vi: '<strong>Thanh lý mặt bằng</strong> — kiểm kê tồn kho, thanh lý tài sản, bàn giao, chốt đóng cửa' },
      { en: '<strong>Admin procurement</strong> — request → approval → purchase → goods-receipt logging',
        vi: '<strong>Mua hàng hành chính</strong> — đề xuất → phê duyệt → mua → ghi nhận nhập hàng' },
      { en: '<strong>Vendor evaluation</strong> — weighted scoring of suppliers from multiple quotes (template + AI skill)',
        vi: '<strong>Đánh giá nhà cung cấp</strong> — chấm điểm NCC có trọng số từ nhiều báo giá (template + skill AI)' }
    ],
    image: 'projects/operations-workflows.svg',
    initial: 'W',
    tags: ['Workflow', 'SOP', 'Compliance', 'Operations'],
    note: { en: 'Internal company system — illustrated with mockups', vi: 'Hệ thống nội bộ công ty — hình minh họa' },
    links: { live: '', github: '', caseStudy: '' }
  },
  {
    title: 'Bills Dashboard',
    summary: {
      en: 'Another control board in the KPI toolkit: turns raw payment-receipt files into a heatmap of bills × hour × day of the week, plus a cash-deposit calculator. FastAPI backend + static frontend.',
      vi: 'Một board kiểm soát khác trong bộ công cụ KPI: biến file phiếu thu thô thành heatmap hóa đơn × giờ × thứ trong tuần, kèm công cụ tính tiền nộp. Backend FastAPI + frontend tĩnh.'
    },
    image: 'projects/bills-heatmap.svg',
    initial: 'B',
    tags: ['Python', 'FastAPI', 'Heatmap', 'JS'],
    note: { en: 'Internal company system — illustrated with mockups', vi: 'Hệ thống nội bộ công ty — hình minh họa' },
    links: { live: '', github: '', caseStudy: '' }
  },
  {
    title: { en: 'Skill Review Dashboard', vi: 'Dashboard Kế hoạch Xử lý Skill' },
    summary: {
      en: 'One board for cleaning up the Retail training-skill catalogue. Every skill gets a decision: keep, merge, cut, use as reference or review. The board flags duplicates and conflicts between documents and skills, and tracks the training plan and its results. It updates from Google Sheets and exports to Excel.',
      vi: 'Một bảng duy nhất để dọn lại bộ skill đào tạo của Khối Retail. Mỗi skill có một quyết định: giữ, gộp, cắt, tham khảo hoặc review. Bảng chỉ ra chỗ trùng, chỗ tài liệu và skill mâu thuẫn, rồi theo dõi kế hoạch training và kết quả. Cập nhật từ Google Sheets, xuất được Excel.'
    },
    image: 'projects/skill-plan.svg',
    initial: 'S',
    tags: ['JavaScript', 'Google Sheets', 'Excel export', 'Training'],
    note: { en: 'Internal company system — illustrated with mockups', vi: 'Hệ thống nội bộ công ty — hình minh họa' },
    links: { live: '', github: '', caseStudy: '' }
  },
  {
    more: true,
    title: { en: 'Family Hub — Home Management App', vi: 'Family Hub — App Quản lý Việc nhà' },
    summary: {
      en: 'The app my family uses every day to run the house, on our phones. I host it on a Mac mini at home. Try the demo: it is the same interface, filled with sample data.',
      vi: 'App cả nhà tôi dùng hằng ngày trên điện thoại để lo việc nhà, chạy trên máy Mac mini đặt tại nhà. Mời bạn bấm thử bản demo: đúng giao diện đó, với dữ liệu mẫu.'
    },
    items: [
      { en: '<strong>Money</strong> — income, spending against each budget, monthly and yearly reports',
        vi: '<strong>Tiền</strong> — thu, chi so với hạn mức từng nhóm, báo cáo tháng và năm' },
      { en: '<strong>Meals and shopping</strong> — plans three days of meals from saved dishes and sends missing ingredients to the shopping list',
        vi: '<strong>Bữa ăn và đi chợ</strong> — tự lên món ba ngày từ món đã lưu, đưa nguyên liệu còn thiếu sang danh sách đi chợ' },
      { en: '<strong>Home and family</strong> — chores, due dates, lunar-calendar anniversaries, family journal, trips',
        vi: '<strong>Nhà cửa, gia đình</strong> — việc nhà, hạn giấy tờ, ngày giỗ và kỷ niệm theo âm lịch, nhật ký, chuyến đi' },
      { en: '<strong>AI helper</strong> — answers questions about the house and proposes changes; nothing is saved until one of us approves it',
        vi: '<strong>AI hỗ trợ</strong> — trả lời chuyện trong nhà và đề xuất thay đổi; có người bấm duyệt mới ghi' }
    ],
    image: 'projects/family-hub.webp',
    initial: 'F',
    badge: { en: 'Side project', vi: 'Dự án cá nhân' },
    tags: ['JavaScript', 'Node.js', 'SQLite', 'AI', 'Self-hosted'],
    note: { en: 'Demo is in Vietnamese and uses sample data; its AI replies are scripted', vi: 'Bản demo dùng dữ liệu mẫu, câu trả lời AI là kịch bản soạn sẵn' },
    links: { live: 'demo/family-hub/', github: '', caseStudy: '' }
  },
  {
    more: true,
    title: { en: 'Neo — Personal AI Assistant', vi: 'Neo — Trợ lý AI Cá nhân' },
    summary: {
      en: 'An AI assistant that runs around the clock on a Mac mini at home. The agent itself is the open-source Hermes Agent; I built the phone app around it, with my tasks, chat and knowledge base in one place. Neo fits tasks into my free hours, and its knowledge base keeps only what I approve.',
      vi: 'Trợ lý AI chạy suốt ngày đêm trên máy Mac mini ở nhà. Phần agent là Hermes Agent mã nguồn mở; tôi xây app điện thoại bao quanh nó, gom việc cần làm, chat và kho tri thức về một chỗ. Neo tự xếp việc vào giờ rảnh, và kho tri thức chỉ giữ điều tôi đã duyệt.'
    },
    image: 'projects/neo-os.webp',
    initial: 'N',
    badge: { en: 'Side project', vi: 'Dự án cá nhân' },
    tags: ['AI agent', 'Hermes Agent', 'Node.js', 'SQLite', 'Self-hosted'],
    note: { en: 'Private app — screenshots use sample data', vi: 'App riêng tư — ảnh chụp với dữ liệu mẫu' },
    links: { live: '', github: '', caseStudy: '' }
  },
  {
    more: true,
    title: { en: 'Teaching Planner', vi: 'Sổ tay Giảng dạy' },
    summary: {
      en: 'A planner I built for a college lecturer: today\'s classes, tasks for each class, exam duty and teaching hours per pay period. It reads the faculty timetable from Excel or a photo and picks out that lecturer\'s sessions, and it understands plain sentences such as "Thursday 13:30 faculty meeting".',
      vi: 'Sổ tay tôi làm cho một giảng viên cao đẳng: buổi dạy hôm nay, việc theo từng lớp, lịch coi thi và số giờ dạy theo kỳ công. App đọc kế hoạch của khối từ Excel hoặc ảnh rồi tự nhặt ra buổi của người đó, và hiểu cả câu gõ thường như «thứ Năm 13:30 họp khoa».'
    },
    image: 'projects/hub-giang-vien.webp',
    initial: 'T',
    badge: { en: 'Side project', vi: 'Dự án cá nhân' },
    tags: ['JavaScript', 'Python', 'Excel import', 'AI'],
    note: { en: 'Demo is in Vietnamese and uses sample data; any file you add returns the sample result', vi: 'Bản demo dùng dữ liệu mẫu; thả tệp nào cũng ra kết quả mẫu' },
    links: { live: 'demo/hub-giang-vien/', github: '', caseStudy: '' }
  },
  {
    more: true,
    title: 'Vivi Soul Landing Page',
    summary: {
      en: 'Dark cinematic landing page for an AI music YouTube channel. Data-driven track cards rendered via JavaScript, fully responsive, deployed to GitHub Pages.',
      vi: 'Landing page tối màu điện ảnh cho kênh YouTube nhạc AI. Card bài hát render từ dữ liệu bằng JavaScript, responsive hoàn chỉnh, deploy lên GitHub Pages.'
    },
    image: 'projects/vivi-soul.svg',
    initial: 'V',
    badge: { en: 'Side project', vi: 'Dự án cá nhân' },
    tags: ['HTML', 'CSS', 'JS', 'GitHub Pages'],
    links: {
      live: 'https://denis-pham.github.io/vivi-soul/',
      github: 'https://github.com/Denis-Pham/vivi-soul',
      caseStudy: ''
    }
  }
];

// ---------- 4) EDUCATION ----------
const education = [
  {
    school: { en: 'University of Social Sciences and Humanities (USSH — VNU-HCM)',
              vi: 'ĐH Khoa học Xã hội & Nhân văn (USSH — ĐHQG TP.HCM)' },
    degree: { en: 'Bachelor of Arts — English Language', vi: 'Cử nhân — Ngôn ngữ Anh' },
    year: '2020 — 2023'
  },
  {
    school: { en: 'Ho Chi Minh City University of Technology (HCMUT — Bách Khoa)',
              vi: 'ĐH Bách Khoa TP.HCM (HCMUT)' },
    degree: { en: 'Bachelor\'s degree — Industrial Management · Quality management focus (7 QC tools, JIT, Lean)',
              vi: 'Cử nhân — Quản lý Công nghiệp · Chuyên sâu quản lý chất lượng (7 công cụ QC, JIT, Lean)' },
    year: '2008 — 2013'
  },
  {
    school: { en: 'Certification', vi: 'Chứng chỉ' },
    degree: { en: 'Quality Auditor — Controller (QA/QC)', vi: 'Quality Auditor — Controller (QA/QC)' },
    year: '2016'
  },
  {
    school: { en: 'Certification', vi: 'Chứng chỉ' },
    degree: 'Six Sigma Green Belt',
    year: '2012'
  }
];

// ---------- 5) CREDIBILITY STRIP (employers below hero) ----------
const credibility = [
  { mark: 'H', color: '#2e7d52', name: 'Hasaki' },
  { mark: 'S', color: '#1c1a33', name: 'SIPHER' },
  { mark: 'A', color: '#1e5aa8', name: 'Allied Technologies' },
  { mark: 'F', color: '#f37021', name: 'FPT' }
];

// ---------- 6) ABOUT EXTRAS — working principles + who this fits ----------
const principles = [
  { title: { en: 'Own the whole loop', vi: 'Làm chủ trọn vòng lặp' },
    body: { en: "When the same person looks after the standard, the task, and the score, it's easier to keep them aligned.",
            vi: 'Khi cùng một người phụ trách chuẩn, việc và điểm, ba thứ dễ khớp nhau hơn.' } },
  { title: { en: 'Automate the boring part first', vi: 'Tự động hoá phần nhàm chán trước' },
    body: { en: 'Remove manual data entry so the numbers refresh themselves — the dashboard is the easy last mile.',
            vi: 'Bỏ nhập liệu thủ công để số tự cập nhật — dashboard chỉ là chặng cuối dễ dàng.' } },
  { title: { en: 'Make every number traceable', vi: 'Làm mọi con số truy vết được' },
    body: { en: "A metric people are reviewed on has to be defensible back to its inputs, or it won't be trusted.",
            vi: 'Một chỉ số dùng để đánh giá người khác phải bảo vệ được về dữ liệu gốc, nếu không sẽ không ai tin.' } },
  { title: { en: 'Build what one person can maintain', vi: 'Xây thứ một người duy trì được' },
    body: { en: 'A practical Excel + JS stack beats a heavier system that needs a whole team to keep running.',
            vi: 'Stack Excel + JS thực dụng thắng một hệ thống nặng cần cả đội mới giữ chạy được.' } }
];
const goodFit = [
  { en: 'Retail or operations teams that need field execution turned into metrics they can trust.',
    vi: 'Đội bán lẻ/vận hành cần biến thực thi hiện trường thành chỉ số đáng tin.' },
  { en: 'Companies that want internal tools and dashboards built fast — without a big engineering team.',
    vi: 'Công ty muốn xây nhanh tool nội bộ & dashboard — không cần đội kỹ thuật lớn.' },
  { en: 'Performance / KPI systems that must hold up under real monthly reviews.',
    vi: 'Hệ thống hiệu suất/KPI phải trụ vững trong đánh giá hằng tháng thật.' }
];

// ---------- 7) CONTACT — good reasons to reach out ----------
const contactReasons = [
  { en: 'Turn field execution into a trustworthy KPI system', vi: 'Biến thực thi hiện trường thành hệ thống KPI đáng tin' },
  { en: 'Build an internal tool or dashboard, fast', vi: 'Xây nhanh một tool nội bộ hoặc dashboard' },
  { en: 'Talk about an operations-performance or project-delivery role', vi: 'Trao đổi về vị trí hiệu suất vận hành hoặc triển khai dự án' }
];

// ===========================================
// RENDER FUNCTIONS — no need to edit below
// ===========================================

// Transforms **text** into <strong class="metric">text</strong>
// so numbers in experience bullets render in accent color.
function highlight(text) {
  return text.replace(/\*\*([^*]+)\*\*/g, '<strong class="metric">$1</strong>');
}

// ---------- colored tech tags ----------
// Known technologies get their signature color (Excel = green, Python = blue…);
// anything else gets a stable color from a soft 5-color rotation, so the same
// tag is always the same color everywhere on the page.
const TAG_COLORS = {
  'excel':             ['#dcfce7', '#15803d'],
  'python':            ['#dbeafe', '#1d4ed8'],
  'sql':               ['#ccfbf1', '#0f766e'],
  'javascript':        ['#fef3c7', '#b45309'],
  'js':                ['#fef3c7', '#b45309'],
  'html':              ['#ffedd5', '#c2410c'],
  'css':               ['#dbeafe', '#1d4ed8'],
  'chart.js':          ['#ede9fe', '#6d28d9'],
  'fastapi':           ['#ccfbf1', '#0f766e'],
  'pptxgenjs':         ['#ffedd5', '#c2410c'],
  'node.js':           ['#dcfce7', '#15803d'],
  'automation':        ['#ede9fe', '#6d28d9'],
  'anomaly detection': ['#fee2e2', '#b91c1c'],
  'github pages':      ['#f3e8ff', '#7e22ce']
};
const TAG_FALLBACK = [
  ['#dbeafe', '#1d4ed8'], ['#ede9fe', '#6d28d9'], ['#ccfbf1', '#0f766e'],
  ['#fef3c7', '#b45309'], ['#fce7f3', '#be185d']
];
function tagHTML(name) {
  const key = name.toLowerCase();
  let pair = TAG_COLORS[key];
  if (!pair) {
    let h = 0;
    for (let i = 0; i < key.length; i++) h = (h + key.charCodeAt(i) * 7) % 997;
    pair = TAG_FALLBACK[h % TAG_FALLBACK.length];
  }
  return `<span class="tag" style="background:${pair[0]};color:${pair[1]};border-color:transparent">${name}</span>`;
}

function renderSkills() {
  const grid = document.getElementById('skills-grid');
  if (!grid) return;
  grid.innerHTML = skills.map(s => `
    <div class="skill-card">
      <div class="skill-icon">${s.icon}</div>
      <h3>${t(s.category)}</h3>
      <ul>${s.items.map(i => `<li>${t(i)}</li>`).join('')}</ul>
    </div>
  `).join('');
}

// Company badge: real logo file if provided (brand.logo), else a monogram in the brand color
function brandBadgeHTML(brand) {
  if (!brand) return '';
  if (brand.logo) return `<img class="co-badge" src="${brand.logo}" alt="" loading="lazy">`;
  return `<span class="co-badge" style="background:${brand.color}">${brand.mark}</span>`;
}

function renderCredibility() {
  const list = document.getElementById('cred-list');
  if (!list) return;
  list.innerHTML = credibility.map(c => `
    <li class="cred-item">${brandBadgeHTML(c)}<span class="cred-name">${c.name}</span></li>
  `).join('');
}

function renderAboutExtras() {
  const grid = document.getElementById('principles-grid');
  if (grid) grid.innerHTML = principles.map((p, i) => `
    <div class="principle">
      <span class="principle-num">${String(i + 1).padStart(2, '0')}</span>
      <div>
        <h4>${t(p.title)}</h4>
        <p>${t(p.body)}</p>
      </div>
    </div>
  `).join('');
  const fit = document.getElementById('goodfit-list');
  if (fit) fit.innerHTML = goodFit.map(g => `<li>${t(g)}</li>`).join('');
}

function renderContactReasons() {
  const list = document.getElementById('contact-reasons');
  if (!list) return;
  list.innerHTML = contactReasons.map(r => `<li>${t(r)}</li>`).join('');
}

function renderTimeline() {
  const timeline = document.getElementById('timeline');
  if (!timeline) return;
  timeline.innerHTML = experience.map((job, i) => `
    <div class="timeline-item${i > 1 ? ' is-more' : ''}">
      <p class="period">${job.period}</p>
      <h3>${job.role}</h3>
      <p class="company">${brandBadgeHTML(job.brand)}${job.company}</p>
      <ul>${job.bullets.map(b => `<li>${highlight(t(b))}</li>`).join('')}</ul>
    </div>
  `).join('');
}

function renderProjectActions(p) {
  const buttons = [];
  if (p.links.live)      buttons.push(`<a class="btn-link" href="${p.links.live}" target="_blank" rel="noopener noreferrer">${t({ en: 'Live demo', vi: 'Xem demo' })} →</a>`);
  if (p.links.github)    buttons.push(`<a class="btn-link" href="${p.links.github}" target="_blank" rel="noopener noreferrer">GitHub →</a>`);
  if (p.links.caseStudy) buttons.push(`<a class="btn-link" href="${p.links.caseStudy}">${t({ en: 'Case study', vi: 'Case study' })} →</a>`);
  return buttons.join('');
}

function renderFeaturedProject() {
  const container = document.getElementById('featured-project-card');
  if (!container) return;
  const p = projects[0];
  const thumb = p.image
    ? `<img src="${p.image}" alt="${t(p.title)}" loading="lazy">`
    : p.initial;

  // Render metrics row if the project has one
  const metricsHTML = p.metrics ? `
    <div class="featured-metrics">
      ${p.metrics.map(m => `
        <div class="metric-block">
          <div class="metric-value">${m.was ? `<s class="was">${t(m.was)}</s>` : ''}${t(m.value)}</div>
          <div class="metric-label">${t(m.label)}</div>
        </div>
      `).join('')}
    </div>
  ` : '';

  // Evidence rows — the case-study system's Context · Problem · My role
  const evidenceHTML = p.evidence ? `
    <dl class="evidence">
      <div><dt>${t({ en: 'Context', vi: 'Bối cảnh' })}</dt><dd>${t(p.evidence.context)}</dd></div>
      <div><dt>${t({ en: 'Problem', vi: 'Vấn đề' })}</dt><dd>${t(p.evidence.problem)}</dd></div>
      <div><dt>${t({ en: 'My role', vi: 'Vai trò' })}</dt><dd>${t(p.evidence.role)}</dd></div>
    </dl>
  ` : '';

  // Footer CTA → the data-driven case-study page (case-study.html?id=<slug>)
  const caseCtaHTML = p.caseStudyId ? `
    <div class="featured-cta">
      <a class="btn btn-primary" href="case-study.html?id=${p.caseStudyId}">${t({ en: 'View case study →', vi: 'Xem case study →' })}</a>
      <span class="featured-cta-note">${t({ en: 'Context · problem · decisions · outcome', vi: 'Bối cảnh · vấn đề · quyết định · kết quả' })}</span>
    </div>
  ` : '';

  container.innerHTML = `
    <div class="featured-figure">
      <div class="featured-project-thumb">${thumb}</div>
      ${p.note ? `<p class="project-note">${t(p.note)}</p>` : ''}
    </div>
    <div class="featured-project-content">
      <h3>${t(p.title)}</h3>
      <p>${t(p.summary)}</p>
      ${evidenceHTML}
    </div>
    <div class="featured-side">
      ${metricsHTML}
      <div class="tags">${p.tags.map(tagHTML).join('')}</div>
      <div class="actions">${renderProjectActions(p)}</div>
      ${caseCtaHTML}
    </div>
  `;
}

function renderProjects() {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;
  // card 0 = lead (full-width horizontal); items[] cards go double-width —
  // both are bento emphasis applied ≥1000px only (see index.html media block)
  grid.innerHTML = projects.slice(1).map((p, i) => {
    const thumb = p.image
      ? `<img src="${p.image}" alt="${t(p.title)}" loading="lazy">`
      : p.initial;
    return `
      <div class="project-card${i === 0 ? ' project-card--lead' : ''}${p.items ? ' project-card--wide' : ''}${p.more ? ' is-more' : ''}">
        <div class="project-thumb">${thumb}</div>
        <div class="project-body">
          ${p.badge ? `<span class="project-badge">${t(p.badge)}</span>` : ''}
          <h3>${t(p.title)}</h3>
          <p>${t(p.summary)}</p>
          ${p.items ? `<ul class="project-items">${p.items.map(it => `<li>${t(it)}</li>`).join('')}</ul>` : ''}
          <div class="tags">${p.tags.map(tagHTML).join('')}</div>
          ${renderProjectActions(p) ? `<div class="actions">${renderProjectActions(p)}</div>` : ''}
          ${p.note ? `<p class="project-note">${t(p.note)}</p>` : ''}
        </div>
      </div>
    `;
  }).join('');
}

// "Show more" under the skills (phones only), the timeline and the project grid. What folds: skill
// lists, roles after the second one (headline stays) and projects marked `more: true`, which are
// the side projects. Printing ignores it (see index.html).
function setupMore() {
  document.querySelectorAll('.more-btn').forEach(btn => {
    const box = document.getElementById(btn.dataset.more);
    const n = box.querySelectorAll('.is-more').length;
    const label = {
      'skills-grid': { en: 'Show what each area covers', vi: 'Xem chi tiết từng nhóm' },
      timeline: { en: `Show details of ${n} earlier roles`, vi: `Xem chi tiết ${n} công việc trước đó` },
      'projects-grid': { en: `Show ${n} side projects, with demos`, vi: `Xem thêm ${n} dự án cá nhân, có demo` }
    }[btn.dataset.more];
    const set = open => {
      box.classList.toggle('is-short', !open);
      btn.setAttribute('aria-expanded', String(open));
      btn.textContent = open ? t({ en: 'Show less', vi: 'Thu gọn' }) : t(label);
      if (window.ScrollTrigger) ScrollTrigger.refresh(); // everything below has moved
    };
    set(false);
    btn.addEventListener('click', () => {
      const open = box.classList.contains('is-short');
      set(open);
      if (!open) btn.scrollIntoView({ block: 'center', behavior: 'instant' }); // stay with the button, not in the next section
    });
  });
}

function renderEducation() {
  const list = document.getElementById('education-list');
  if (!list) return;
  list.innerHTML = education.map(e => `
    <div class="education-item">
      <div>
        <div class="school">${t(e.school)}</div>
        <div class="degree">${t(e.degree)}</div>
      </div>
      <div class="year">${e.year}</div>
    </div>
  `).join('');
}

// ---------- i18n: static page chrome (selector → translation) ----------
// `html: true` entries may contain markup (strong/spans); the rest set textContent.
const UI_I18N = [
  // top nav labels
  { sel: 'nav.links a[href="#about"]',      en: 'About',      vi: 'Giới thiệu' },
  { sel: 'nav.links a[href="#skills"]',     en: 'Skills',     vi: 'Kỹ năng' },
  { sel: 'nav.links a[href="#experience"]', en: 'Experience', vi: 'Kinh nghiệm' },
  { sel: 'nav.links a[href="#projects"]',   en: 'Projects',   vi: 'Dự án' },
  { sel: 'nav.links a[href="#education"]',  en: 'Education',  vi: 'Học vấn' },
  { sel: 'nav.links a[href="#contact"]',    en: 'Contact',    vi: 'Liên hệ' },
  // mobile burger menu links
  { sel: '.mobile-menu nav a[href="#about"]',      en: 'About',      vi: 'Giới thiệu' },
  { sel: '.mobile-menu nav a[href="#skills"]',     en: 'Skills',     vi: 'Kỹ năng' },
  { sel: '.mobile-menu nav a[href="#experience"]', en: 'Experience', vi: 'Kinh nghiệm' },
  { sel: '.mobile-menu nav a[href="#projects"]',   en: 'Projects',   vi: 'Dự án' },
  { sel: '.mobile-menu nav a[href="#education"]',  en: 'Education',  vi: 'Học vấn' },
  { sel: '.mobile-menu nav a[href="#contact"]',    en: 'Contact',    vi: 'Liên hệ' },
  // dot-nav hover tooltips (attribute, not text)
  { sel: '.dot-nav a[href="#about"]',      attr: 'data-label', en: 'About',      vi: 'Giới thiệu' },
  { sel: '.dot-nav a[href="#skills"]',     attr: 'data-label', en: 'Skills',     vi: 'Kỹ năng' },
  { sel: '.dot-nav a[href="#experience"]', attr: 'data-label', en: 'Experience', vi: 'Kinh nghiệm' },
  { sel: '.dot-nav a[href="#projects"]',   attr: 'data-label', en: 'Projects',   vi: 'Dự án' },
  { sel: '.dot-nav a[href="#education"]',  attr: 'data-label', en: 'Education',  vi: 'Học vấn' },
  { sel: '.dot-nav a[href="#contact"]',    attr: 'data-label', en: 'Contact',    vi: 'Liên hệ' },
  // name — brand name in EN, real Vietnamese name in VI (logo, hero, footer)
  { sel: '.logo-name',   en: 'Denis Pham', vi: 'Phạm Mạnh Đức' },
  { sel: '.hero h1',     en: 'Denis Pham', vi: 'Phạm Mạnh Đức' },
  { sel: '.footer-name', en: 'Denis Pham', vi: 'Phạm Mạnh Đức' },
  // hero
  { sel: '.hero .eyebrow', en: 'Open to new opportunities', vi: 'Sẵn sàng cho cơ hội mới' },
  { sel: '.hero .tagline', html: true,
    en: 'I design how <strong>300+ stores</strong> run — then build the systems that measure it. <strong>SOP → daily tasks → KPI scoring</strong>: one loop, one owner.',
    vi: 'Tôi thiết kế cách <strong>300+ cửa hàng</strong> vận hành — rồi tự xây hệ thống đo lường. <strong>SOP → công việc hằng ngày → chấm điểm KPI</strong>: một vòng lặp, một người làm chủ.' },
  { sel: '.hero .cta .btn-primary',   en: 'See the KPI system →', vi: 'Xem hệ thống KPI →' },
  { sel: '.hero .cta .btn-secondary', en: 'Get in touch', vi: 'Liên hệ' },
  { sel: '.hero .cta .cv-link', en: 'Download CV (PDF)', vi: 'Tải CV (PDF)' },
  // CV download points to the language-matched PDF (EN ships as cv.pdf; VI swaps to cv-vi.pdf)
  { sel: '.hero .cta .cv-link', attr: 'href', en: 'cv.pdf', vi: 'cv-vi.pdf' },
  { sel: '.hero-meta .meta-item:nth-child(1)', html: true, en: '📍 <strong>Ho Chi Minh City</strong>', vi: '📍 <strong>TP. Hồ Chí Minh</strong>' },
  { sel: '.hero-meta .meta-item:nth-child(3)', html: true,
    en: '⏱ <strong>10+ years</strong> in quality, operations &amp; performance',
    vi: '⏱ <strong>10+ năm</strong> trong chất lượng, vận hành &amp; hiệu suất' },
  { sel: '.hero-stats .stat:nth-child(1) .stat-label', en: 'Retail stores tracked', vi: 'Cửa hàng đang theo dõi' },
  { sel: '.hero-stats .stat:nth-child(2) .stat-value .was', en: '5 days', vi: '5 ngày' },
  { sel: '.hero-stats .stat:nth-child(2) .stat-value .unit', en: 'daily', vi: 'hằng ngày' },
  { sel: '.hero-stats .stat:nth-child(2) .stat-label', en: 'KPI refresh — monthly Excel batch → daily', vi: 'Cập nhật KPI — Excel đầu tháng → hằng ngày' },
  { sel: '.hero-stats .stat:nth-child(3) .stat-value .was', en: '3 days', vi: '3 ngày' },
  { sel: '.hero-stats .stat:nth-child(3) .stat-value .unit', en: ' min', vi: ' phút' },
  { sel: '.hero-stats .stat:nth-child(3) .stat-label', en: 'Monthly report prep time', vi: 'Thời gian làm báo cáo hằng tháng' },
  { sel: '.hero-stats .stat:nth-child(4) .stat-label', en: 'Internal tools shipped', vi: 'Tool nội bộ đã xây' },
  { sel: '.hero-tech .label', en: 'Daily tech stack', vi: 'Tech stack hằng ngày' },
  // credibility strip
  { sel: '.cred-label', en: 'Operations & performance across', vi: 'Vận hành & hiệu suất qua' },
  // about extras (list content renders via t(); only the two headings live in HTML)
  { sel: '#principles-title', en: 'How I work', vi: 'Cách tôi làm việc' },
  { sel: '#goodfit-title', en: 'A good fit for', vi: 'Phù hợp với' },
  // about
  { sel: '#about .section-kicker', en: 'About', vi: 'Giới thiệu' },
  { sel: '#about h2', en: 'I turn operating data into decisions teams can act on.', vi: 'Tôi biến dữ liệu vận hành thành quyết định có thể hành động.' },
  { sel: '#about .section-lede',
    en: '10+ years in quality, operations, and performance management — turning messy field execution into clear metrics and practical decisions.',
    vi: 'Hơn 10 năm trong chất lượng, vận hành và quản lý hiệu suất — biến thực tế vận hành nhiều biến động thành chỉ số rõ ràng và quyết định có thể triển khai.' },
  { sel: '.loop-card .loop-label', en: 'The loop I own', vi: 'Vòng lặp tôi làm chủ' },
  // loop-card children: label(1) step(2) link(3) step(4) link(5) step(6) return(7) — use nth-child
  { sel: '.loop-card .loop-step:nth-child(2) strong', en: 'Manage the SOPs', vi: 'Quản lý hệ thống SOP' },
  { sel: '.loop-card .loop-step:nth-child(2) small', en: 'the standards stores run on', vi: 'chuẩn vận hành của cửa hàng' },
  { sel: '.loop-card .loop-step:nth-child(4) strong', en: 'Translate into tasks', vi: 'Chuyển thành công việc' },
  { sel: '.loop-card .loop-step:nth-child(4) small', en: 'daily work, assigned & tracked', vi: 'việc hằng ngày, giao & theo dõi' },
  { sel: '.loop-card .loop-step:nth-child(6) strong', en: 'Score the KPI', vi: 'Chấm KPI' },
  { sel: '.loop-card .loop-step:nth-child(6) small', en: 'daily, across 300+ stores', vi: 'cập nhật hằng ngày, trên 300+ cửa hàng' },
  { sel: '.loop-card .loop-return', en: '↻ KPI results improve the next SOP', vi: '↻ Kết quả KPI giúp cải tiến chu kỳ SOP tiếp theo' },
  { sel: '.about-text p:nth-of-type(1)', html: true,
    en: 'I run the performance system for Hasaki Vietnam\'s Cosmetics division, end to end: I <span class="hl">manage the SOP system</span> that defines how stores operate, turn it into daily task workflows, then measure the results with the <span class="hl">KPI framework I designed</span> — the same numbers that drive monthly performance reviews. One owner for the whole loop keeps the standards, the tasks, and the scores aligned.',
    vi: 'Tại khối Cosmetics của Hasaki Việt Nam, tôi vận hành hệ thống đo lường hiệu suất từ đầu đến cuối: tôi <span class="hl">quản lý hệ thống SOP</span> xác định cách cửa hàng vận hành, chuyển thành workflow công việc hằng ngày, rồi đo mức độ thực thi bằng <span class="hl">khung KPI tôi thiết kế</span> — chính dữ liệu phục vụ đánh giá hiệu suất hằng tháng. Khi một người nắm toàn bộ vòng lặp, tiêu chuẩn, công việc và điểm số được giữ nhất quán với nhau.' },
  { sel: '.about-text p:nth-of-type(2)', html: true,
    en: 'That system thinking comes from <span class="hl">six years of QA/QC</span> across manufacturing, retail and education, then project management at a game studio before moving into retail performance. My toolbox: advanced Excel, Python pandas, and <span class="hl">Claude Code</span> for building practical internal tools quickly.',
    vi: 'Tư duy hệ thống đó đến từ <span class="hl">sáu năm QA/QC</span> trong sản xuất, bán lẻ và giáo dục, rồi quản lý dự án ở một studio game trước khi chuyển sang mảng hiệu suất bán lẻ. Bộ công cụ hằng ngày: Excel nâng cao, Python pandas và <span class="hl">Claude Code</span> để xây nhanh các công cụ nội bộ phục vụ công việc.' },
  // section headers
  { sel: '#skills .section-kicker', en: 'Skills', vi: 'Kỹ năng' },
  { sel: '#skills h2', en: 'What I bring', vi: 'Tôi mang lại gì' },
  { sel: '#skills .section-lede', en: 'Tools and techniques I use day-to-day, organized by area.', vi: 'Công cụ và kỹ thuật dùng hằng ngày, sắp xếp theo mảng.' },
  { sel: '#experience .section-kicker', en: 'Experience', vi: 'Kinh nghiệm' },
  { sel: '#experience h2', en: "Where I've worked", vi: 'Nơi tôi đã làm việc' },
  { sel: '#experience .section-lede',
    en: "A decade across quality systems, project management and retail operations — now running the performance system for Hasaki's Cosmetics division.",
    vi: 'Một thập kỷ qua hệ thống chất lượng, quản lý dự án và vận hành bán lẻ — hiện phụ trách hệ thống hiệu suất cho khối Cosmetics của Hasaki.' },
  { sel: '#featured-project .section-kicker', en: 'Featured Project', vi: 'Dự án nổi bật' },
  { sel: '#featured-project h2', en: "The work I'm proudest of right now", vi: 'Sản phẩm tôi tự hào nhất hiện tại' },
  { sel: '#projects .section-kicker', en: 'Projects', vi: 'Dự án' },
  { sel: '#projects h2', en: 'Selected work', vi: 'Dự án chọn lọc' },
  { sel: '#projects .section-lede', en: 'Internal tools, dashboards, and side projects.', vi: 'Tool nội bộ, dashboard và dự án cá nhân.' },
  { sel: '#education .section-kicker', en: 'Education', vi: 'Học vấn' },
  { sel: '#education h2', en: 'Background', vi: 'Nền tảng' },
  // contact
  { sel: '.contact-avail .avail-badge', en: 'Open to new opportunities', vi: 'Sẵn sàng cho cơ hội mới' },
  { sel: '#contact .section-kicker', en: 'Contact', vi: 'Liên hệ' },
  { sel: '#contact h2', en: "Let's talk.", vi: 'Cùng trò chuyện nhé.' },
  { sel: '#contact .contact-body',
    en: 'Reach out about turning operations into metrics, building an internal tool, or a performance/KPI system that has to hold up in real reviews.',
    vi: 'Hãy liên hệ nếu bạn cần biến vận hành thành chỉ số, xây một tool nội bộ, hoặc một hệ thống hiệu suất/KPI phải trụ vững trong đánh giá thật.' },
  { sel: '#contact .contact-buttons .btn-primary', en: 'Discuss a project →', vi: 'Trao đổi về một dự án →' },
  { sel: '#contact .contact-next',
    en: 'I read every message myself and usually reply within a day.',
    vi: 'Tôi tự đọc mọi tin nhắn và thường phản hồi trong vòng một ngày.' },
  { sel: '.email-plain', html: true,
    en: 'Or write to me directly at <a href="mailto:manhduc1703@gmail.com">manhduc1703@gmail.com</a>',
    vi: 'Hoặc trao đổi trực tiếp với tôi qua email: <a href="mailto:manhduc1703@gmail.com">manhduc1703@gmail.com</a>' },
  // footer links (separate from top-nav links above)
  { sel: 'footer.site a[href="#about"]',   en: 'About',   vi: 'Giới thiệu' },
  { sel: 'footer.site a[href="#contact"]', en: 'Contact', vi: 'Liên hệ' },
  // footer CV link mirrors the hero one: same label both languages, href swaps to the VI export
  { sel: 'footer.site .cv-link', attr: 'href', en: 'cv.pdf', vi: 'cv-vi.pdf' }
];

function applyUI() {
  if (LANG === 'en') return; // page ships in English; only rewrite for VI
  UI_I18N.forEach(item => {
    document.querySelectorAll(item.sel).forEach(el => {
      if (item.attr) el.setAttribute(item.attr, item.vi);
      else if (item.html) el.innerHTML = item.vi;
      else el.textContent = item.vi;
    });
  });
}

// Language toggle buttons (header + sidebar): store choice, reload clean
document.querySelectorAll('.lang-toggle button').forEach(btn => {
  btn.classList.toggle('active', btn.dataset.lang === LANG);
  btn.addEventListener('click', () => {
    if (btn.dataset.lang === LANG) return;
    localStorage.setItem('lang', btn.dataset.lang);
    // Drop ?lang= first, otherwise it would override the choice just made.
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
    location.reload();
  });
});

// Dark-mode toggle: <head> already applied the saved/OS theme before paint.
// Two instances now (inline nav + mobile tools cluster) — sync every one.
const themeToggles = document.querySelectorAll('.theme-toggle');
if (themeToggles.length) {
  const syncIcons = () => {
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    themeToggles.forEach(tg => {
      tg.textContent = dark ? '☀️' : '🌙';
      tg.setAttribute('aria-pressed', String(dark));
    });
  };
  syncIcons();
  themeToggles.forEach(tg => tg.addEventListener('click', () => {
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (dark) document.documentElement.removeAttribute('data-theme');
    else document.documentElement.setAttribute('data-theme', 'dark');
    localStorage.setItem('theme', dark ? 'light' : 'dark');
    syncIcons();
  }));
}

// Mobile burger menu (≤820px): toggles the slide-down panel; closing on
// link click lets the native smooth scroll take over (scroll-margin-top
// on sections keeps the sticky header from covering the target).
const burgerBtn = document.querySelector('.nav-burger');
const mobileMenu = document.getElementById('mobile-menu');
if (burgerBtn && mobileMenu) {
  const setOpen = open => {
    mobileMenu.hidden = !open;
    burgerBtn.setAttribute('aria-expanded', String(open));
    burgerBtn.querySelector('.burger').classList.toggle('is-open', open);
  };
  burgerBtn.addEventListener('click', () => setOpen(mobileMenu.hidden));
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
}

// Auto-update footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

applyUI();
renderCredibility();
renderSkills();
renderAboutExtras();
renderTimeline();
renderFeaturedProject();
renderProjects();
setupMore();
renderEducation();
renderContactReasons();
document.documentElement.classList.remove('vi-wait'); // words are in place, show the page
