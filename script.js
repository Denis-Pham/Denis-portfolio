// ===========================================
// PERSONAL PORTFOLIO: data + render
// All content lives in the arrays below (experience, projects, skills,
// education). index.html and cv.html both read from here, so one edit
// updates the page and the CV. How-to: EDIT-CONTENT.md
// ===========================================

// ---------- i18n (EN/VI) ----------
// Translatable strings are { en: '...', vi: '...' } objects; t() picks the
// current language. Plain strings (tool names, dates, titles) pass through.
// ?lang=vi|en wins (used by the headless-Chrome CV export to print each language);
// otherwise fall back to the saved choice, default English.
const urlLang = new URLSearchParams(location.search).get('lang');
const LANG = (urlLang === 'en' || urlLang === 'vi')
  ? urlLang
  : (localStorage.getItem('lang') === 'vi' ? 'vi' : 'en');
// Remember a ?lang= link like a button click, so demo / case-study round trips keep it.
if (urlLang === LANG) localStorage.setItem('lang', LANG);
document.documentElement.lang = LANG;
const t = v => (v && typeof v === 'object' && !Array.isArray(v)) ? v[LANG] : v;

// ---------- 1) EXPERIENCE (newest first) ----------
const experience = [
  {
    period: { en: 'Aug 2023 – Present', vi: '8/2023 – nay' },
    role: 'Operations Performance Specialist',
    company: 'Hasaki.vn · Ho Chi Minh City',
    bullets: [
      // Wrap numbers/key metrics in **double asterisks** — they render in bold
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
    period: { en: 'Nov 2021 – Jan 2023', vi: '11/2021 – 1/2023' },
    role: 'Project Manager',
    company: 'SIPHER · Ho Chi Minh City',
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
    period: { en: 'Nov 2019 – Nov 2021', vi: '11/2019 – 11/2021' },
    role: 'Quality Assurance Engineer',
    company: 'Allied Technologies · Ho Chi Minh City',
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
    period: { en: 'Apr 2019 – Oct 2019', vi: '4/2019 – 10/2019' },
    role: 'Quality Assurance Inspector',
    company: 'VinMart+ (VinCommerce) · Vietnam',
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
    period: { en: 'Mar 2017 – Apr 2019', vi: '3/2017 – 4/2019' },
    role: 'Quality Assurance Leader',
    company: 'FPT Academic International · Ho Chi Minh City',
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
    period: { en: 'Nov 2015 – Nov 2016', vi: '11/2015 – 11/2016' },
    role: 'Quality Control Inspector',
    company: 'KIMDUC Co., Ltd · Ho Chi Minh City',
    bullets: [
      { en: 'Inspected raw materials (PP fabrics, films, threads, straps) and semi-finished goods across spinning, weaving, cutting and coating stages',
        vi: 'Kiểm tra nguyên liệu (vải PP, màng, chỉ, dây đai) và bán thành phẩm qua các công đoạn kéo sợi, dệt, cắt, tráng phủ' },
      { en: 'Reported material and work-in-progress quality to management; partnered with purchasing and production to resolve quality issues',
        vi: 'Báo cáo chất lượng nguyên liệu & bán thành phẩm cho quản lý; phối hợp thu mua và sản xuất xử lý vấn đề chất lượng' }
    ]
  }
];
// ---------- 2) PROJECTS ----------
// size decides where a project shows on the page:
//   lead = big KPI panel · mid = half-width panel · tool = one line that opens
//   demo = try-it panel · line = one sentence under the demos
// `line` is the one sentence everybody sees (the CV prints it too).
const projects = [
  {
    size: 'lead', art: 'kpi',
    title: { en: 'Hasaki KPI System', vi: 'Hệ thống KPI Hasaki' },
    line: { en: '300+ stores scored on one framework, refreshed daily, with odd numbers flagged for checking.',
            vi: '300+ cửa hàng chấm trên cùng một khung, cập nhật hằng ngày, số bất thường được đánh dấu để kiểm tra.' },
    scale: { en: '**50+ KPIs** across **100+ data fields**', vi: '**50+ KPI** trên **100+ trường dữ liệu**' },
    mine: { en: 'Designed the KPI framework and built the dashboard.',
            vi: 'Thiết kế khung KPI, tự xây dashboard.' },
    shared: { en: 'Formulas reviewed with BOM/BOD; calculation automated with the tech team\'s BA.',
              vi: 'Công thức rà soát cùng BOM/BOD; phần tính toán tự động hoá cùng BA team tech.' },
    link: 'case-study.html?id=hasaki-kpi'
  },
  {
    size: 'mid', art: 'tasks', tone: 'day',
    title: { en: 'Company-wide Task Workflow', vi: 'Task Workflow toàn công ty' },
    line: { en: 'Turns each SOP into daily store tasks, tracked across 300+ stores. I draw the flowcharts and configure the flows; the platform is the tech team\'s.',
            vi: 'Biến SOP thành việc hằng ngày, theo dõi trên 300+ cửa hàng. Tôi vẽ flowchart và cấu hình luồng; nền tảng do team tech xây.' },
    link: 'case-study.html?id=task-workflow'
  },
  {
    size: 'mid', art: 'monitor', tone: 'plain',
    title: 'Monitor Retail',
    line: { en: 'Three linked pages show where Retail looks wrong and what to do about it. Built with a tested Python pipeline, opens offline.',
            vi: 'Ba trang nối nhau chỉ chỗ Khối Retail đang bất thường và việc cần làm. Dựng bằng pipeline Python có test, mở được khi không có mạng.' }
  },
  {
    size: 'tool',
    title: 'Combined Sales × KPI Dashboard',
    line: { en: 'Finds stores with low sales but a high KPI score', vi: 'Tìm cửa hàng doanh số thấp mà KPI cao' },
    summary: {
      en: 'One of the control boards I built around the KPI system: it joins two separate dashboards (Sales + KPI) to surface a key insight: which stores have low sales but suspiciously high KPI, a flag for performance reviews.',
      vi: 'Một trong các board kiểm soát tôi xây quanh hệ thống KPI: ghép hai dashboard riêng (Doanh số + KPI) để thấy cửa hàng nào doanh số thấp nhưng KPI cao bất thường, cần xem lại ở kỳ đánh giá hiệu suất.'
    }
  },
  {
    size: 'tool',
    title: 'Bills Dashboard',
    line: { en: 'Shows the busy hours for each day of the week', vi: 'Cho thấy giờ đông khách của từng thứ trong tuần' },
    summary: {
      en: 'Turns raw payment-receipt files into a heatmap of bills × hour × day of the week, plus a cash-deposit calculator. FastAPI backend + static frontend.',
      vi: 'Biến file phiếu thu thô thành heatmap hóa đơn × giờ × thứ trong tuần, kèm công cụ tính tiền nộp. Backend FastAPI + frontend tĩnh.'
    }
  },
  {
    size: 'tool',
    title: { en: 'Skill Review Dashboard', vi: 'Dashboard Kế hoạch Xử lý Skill' },
    line: { en: 'Decides which training skills to keep, merge or cut', vi: 'Chốt skill đào tạo nào giữ, gộp hay cắt' },
    summary: {
      en: 'One board for cleaning up the Retail training-skill catalogue. It flags duplicates and conflicts between documents and skills, and tracks the training plan and its results. It updates from Google Sheets and exports to Excel.',
      vi: 'Một bảng duy nhất để dọn lại bộ skill đào tạo của Khối Retail. Bảng chỉ ra chỗ trùng, chỗ tài liệu và skill mâu thuẫn, rồi theo dõi kế hoạch training và kết quả. Cập nhật từ Google Sheets, xuất được Excel.'
    }
  },
  {
    size: 'demo',
    title: 'Family Hub',
    line: { en: 'The app my family uses every day for money, meals, shopping and chores.',
            vi: 'App cả nhà tôi dùng hằng ngày để lo tiền, bữa ăn, đi chợ và việc nhà.' },
    note: { en: 'Sample data; AI replies are scripted.', vi: 'Dữ liệu mẫu; câu trả lời AI theo kịch bản soạn sẵn.' },
    image: 'projects/family-hub.webp', link: 'demo/family-hub/'
  },
  {
    size: 'demo',
    title: { en: 'Teaching Planner', vi: 'Sổ tay Giảng dạy' },
    line: { en: 'A lecturer\'s classes, tasks and teaching hours, read straight from the faculty Excel timetable.',
            vi: 'Buổi dạy, việc theo lớp và số giờ dạy của một giảng viên, đọc thẳng từ file Excel của khối.' },
    note: { en: 'Sample data; any file you add returns the same result.', vi: 'Dữ liệu mẫu; thả tệp nào cũng ra cùng một kết quả.' },
    image: 'projects/hub-giang-vien.webp', link: 'demo/hub-giang-vien/'
  },
  {
    size: 'line',
    title: 'Neo',
    line: { en: 'My personal AI assistant, running on a Mac mini at home. The agent is the open-source Hermes Agent; I built the phone app around it.',
            vi: 'Trợ lý AI cá nhân chạy trên máy Mac mini ở nhà. Phần agent là Hermes Agent mã nguồn mở; tôi xây app điện thoại bao quanh nó.' }
  }
];

// Four standard workflows, shown inside the Hasaki job
const workflows = {
  title: { en: 'Workflows I built from zero and keep improving', vi: 'Bốn quy trình tôi xây từ con số 0 và liên tục cải tiến' },
  items: [
    { en: '**New store opening:** site readiness, fit-out, pre-opening checklist, grand-opening sign-off',
      vi: '**Khai trương chi nhánh:** chuẩn bị mặt bằng, set-up, checklist trước khai trương, xác nhận mở cửa' },
    { en: '**Store closure & liquidation:** inventory count, asset liquidation, handover, close-out',
      vi: '**Thanh lý mặt bằng:** kiểm kê tồn kho, thanh lý tài sản, bàn giao, chốt đóng cửa' },
    { en: '**Admin procurement:** request → approval → purchase → goods-receipt logging',
      vi: '**Mua hàng hành chính:** đề xuất → phê duyệt → mua → ghi nhận nhập hàng' },
    { en: '**Vendor evaluation:** weighted scoring of suppliers from multiple quotes (template + AI skill)',
      vi: '**Đánh giá nhà cung cấp:** chấm điểm NCC có trọng số từ nhiều báo giá (template + skill AI)' }
  ]
};

// ---------- 3) SKILLS ----------
const skills = [
  { name: { en: 'Operations', vi: 'Vận hành' },
    line: { en: 'SOP systems, task workflows, KPI frameworks', vi: 'Hệ thống SOP, task workflow, khung KPI' } },
  { name: { en: 'Data', vi: 'Dữ liệu' },
    line: { en: 'Advanced Excel (pivots, Power Query), SQL, Python, Chart.js dashboards', vi: 'Excel nâng cao (pivot, Power Query), SQL, Python, dashboard Chart.js' } },
  { name: { en: 'Building tools', vi: 'Xây công cụ' },
    line: { en: 'Claude Code every day, JavaScript, FastAPI, Git/GitHub', vi: 'Claude Code hằng ngày, JavaScript, FastAPI, Git/GitHub' } },
  { name: { en: 'Quality', vi: 'Chất lượng' },
    line: { en: '7 QC tools, Lean, 5 Whys, 8D, internal audits', vi: '7 công cụ QC, Lean, 5 Whys, 8D, audit nội bộ' } }
];

// ---------- 4) EDUCATION ----------
const education = [
  {
    school: { en: 'University of Social Sciences and Humanities (USSH — VNU-HCM)',
              vi: 'ĐH Khoa học Xã hội & Nhân văn (USSH — ĐHQG TP.HCM)' },
    degree: { en: 'Bachelor of Arts — English Language', vi: 'Cử nhân — Ngôn ngữ Anh' },
    year: '2020 – 2023'
  },
  {
    school: { en: 'Ho Chi Minh City University of Technology (HCMUT — Bách Khoa)',
              vi: 'ĐH Bách Khoa TP.HCM (HCMUT)' },
    degree: { en: 'Bachelor\'s degree — Industrial Management · Quality management focus (7 QC tools, JIT, Lean)',
              vi: 'Cử nhân — Quản lý Công nghiệp · Chuyên sâu quản lý chất lượng (7 công cụ QC, JIT, Lean)' },
    year: '2008 – 2013'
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
// ---------- 5) HERO DIAGRAM: SOP → daily tasks → KPI score ----------
// Four made-up stores with six tasks each (1 = done). The score is simply the
// share of tasks done, so the three steps always agree with each other.
const loop = {
  note: { en: 'Illustration with sample data. Press a step.', vi: 'Hình minh hoạ, dữ liệu mẫu. Bấm từng bước.' },
  steps: [
    { key: 'sop', name: 'SOP',
      caption: { en: 'Every store works to the same six standards.', vi: 'Cửa hàng nào cũng theo cùng sáu chuẩn.' } },
    { key: 'day', name: { en: 'Daily tasks', vi: 'Việc hằng ngày' },
      caption: { en: 'Standards become today\'s tasks. A miss shows the same day.', vi: 'Chuẩn thành việc trong ngày. Sót việc nào thấy ngay hôm đó.' } },
    { key: 'kpi', name: { en: 'KPI score', vi: 'Điểm KPI' },
      caption: { en: 'Work done becomes a score. A low one shows which SOP to fix.', vi: 'Việc đã làm thành điểm. Điểm thấp chỉ ra SOP cần sửa.' } }
  ],
  stores: [['A', '111111'], ['B', '111110'], ['C', '110100'], ['D', '111111']]
};

// ---------- 6) PAGE TEXT (English sits in index.html, Vietnamese here) ----------
const UI_I18N = [
  { sel: '.topbar .logo, .hero h1, .footer-name', vi: 'Phạm Mạnh Đức' },
  { sel: '.links a[href="#featured-project"]', vi: 'Hệ thống' },
  { sel: '.links a[href="#experience"]', vi: 'Kinh nghiệm' },
  { sel: '.links a[href="#projects"]', vi: 'Bấm thử' },
  { sel: '.links a[href="#skills"]', vi: 'Kỹ năng' },
  { sel: 'a.btn[href="#contact"]', vi: 'Liên hệ' },
  { sel: '.hero .tagline', vi: 'Tôi phụ trách SOP, luồng công việc hằng ngày của cửa hàng và khung chấm điểm KPI cho 300+ cửa hàng khối Cosmetics tại Hasaki.' },
  { sel: '.hero .facts', vi: 'TP. Hồ Chí Minh. 10+ năm trong chất lượng, vận hành và quản lý hiệu suất.' },
  { sel: '.results div:nth-child(1) dt', vi: '~30 phút' },
  { sel: '.results div:nth-child(1) dd', vi: 'để làm báo cáo tháng, trước đây mất 3 ngày' },
  { sel: '.results div:nth-child(2) dt', vi: 'Hằng ngày' },
  { sel: '.results div:nth-child(2) dd', vi: 'KPI tự cập nhật, thay cho đợt chạy Excel 5 ngày đầu tháng' },
  { sel: '.cv-link', vi: 'Tải CV' },
  { sel: '.cv-link', attr: 'href', vi: 'cv-vi.pdf' },
  { sel: '#featured-project h2', vi: 'Hệ thống ở Hasaki' },
  { sel: '#featured-project .lede', vi: '5+ tool nội bộ. Hình bên dưới vẽ lại bằng dữ liệu mẫu, không phải số liệu công ty.' },
  { sel: '#experience h2', vi: 'Kinh nghiệm' },
  { sel: '#projects h2', vi: 'Bấm thử được' },
  { sel: '#projects .lede', vi: 'Hai app tôi làm ngoài giờ, mở ngay trên trình duyệt.' },
  { sel: '#skills h2', vi: 'Kỹ năng' },
  { sel: '#education h2', vi: 'Học vấn' },
  { sel: '#contact h2', vi: 'Sẵn sàng cho cơ hội mới' },
  { sel: '#contact .contact-body', vi: 'Bạn đang tìm người phụ trách vận hành hoặc quản lý hiệu suất? Viết cho tôi, tôi thường trả lời trong vòng một ngày.' },
  { sel: '#contact .email', attr: 'href', vi: 'mailto:manhduc1703@gmail.com?subject=' + encodeURIComponent('Cơ hội việc làm, từ portfolio của bạn') }
];

// ===========================================
// RENDER: no need to edit below
// ===========================================

// **text** → <strong>text</strong>
const bold = s => s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
const fill = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };
const listHTML = items => `<ul>${items.map(b => `<li>${bold(t(b))}</li>`).join('')}</ul>`;
const bySize = size => projects.filter(p => p.size === size);
const caseLink = (p, cls) => p.link
  ? `<a class="${cls}" href="${p.link}">${t({ en: 'Read the case study', vi: 'Xem case study' })}</a>` : '';

if (LANG === 'vi') UI_I18N.forEach(({ sel, attr, vi }) => document.querySelectorAll(sel).forEach(el => {
  if (attr) el.setAttribute(attr, vi); else el.textContent = vi;
}));

fill('loop', `
  <p class="loop-note">${t(loop.note)}</p>
  <div class="loop-steps" role="group" aria-label="SOP, ${t(loop.steps[1].name)}, ${t(loop.steps[2].name)}">
    ${loop.steps.map(s => `<button type="button" data-step="${s.key}" aria-pressed="${s.key === 'kpi'}"><span>${t(s.name)}</span></button>`).join('')}
  </div>
  <div class="loop-captions">${loop.steps.map(s => `<p data-for="${s.key}">${t(s.caption)}</p>`).join('')}</div>
  <ul class="loop-stores">${loop.stores.map(([name, tasks]) => {
    const done = tasks.split('1').length - 1, score = Math.round(done / 6 * 100), low = score < 60;
    return `<li class="${low ? 'low' : ''}">
      <b>${t({ en: 'Store', vi: 'Cửa hàng' })} ${name}</b>
      <span class="cells" aria-hidden="true">${[...tasks].map(x => `<i class="${x === '1' ? 'done' : ''}"></i>`).join('')}<em style="--score:${score / 100}"></em></span>
      <span class="val" data-for="sop">${t({ en: '6 standards', vi: '6 chuẩn' })}</span>
      <span class="val" data-for="day">${done}/6 ${t({ en: 'done', vi: 'xong' })}</span>
      <span class="val" data-for="kpi">${score}${low ? ` <mark>${t({ en: 'Needs action', vi: 'Cần xử lý' })}</mark>` : ''}</span>
    </li>`;
  }).join('')}</ul>`);

fill('systems', bySize('lead').map(p => `
  <article class="panel panel-lead kpi">
    <div class="panel-text">
      <h3>${t(p.title)}</h3>
      <p class="big">${t(p.line)}</p>
      <p>${bold(t(p.scale))}</p>
      <dl class="who">
        <div><dt>${t({ en: 'My part', vi: 'Phần tôi làm' })}</dt><dd>${t(p.mine)}</dd></div>
        <div><dt>${t({ en: 'Together', vi: 'Phần phối hợp' })}</dt><dd>${t(p.shared)}</dd></div>
      </dl>
      ${caseLink(p, 'btn btn-primary')}
    </div>
    ${figureArt(p.art, LANG)}
  </article>`).join('') + bySize('mid').map(p => `
  <article class="panel ${p.tone}">
    ${figureArt(p.art, LANG)}
    <div class="panel-text">
      <h3>${t(p.title)}</h3>
      <p>${t(p.line)}</p>
      ${caseLink(p, 'more')}
    </div>
  </article>`).join(''));

fill('tools', bySize('tool').map(p => `
  <details><summary><b>${t(p.title)}</b><span>${t(p.line)}</span></summary><p>${t(p.summary)}</p></details>`).join(''));

const jobHead = j => `<span class="when">${t(j.period)}</span><b>${j.role}</b><span class="where">${j.company}</span>`;
fill('timeline', experience.map((j, i) => i === 0 ? `
  <article class="job-now">
    <h3>${jobHead(j)}</h3>
    ${listHTML(j.bullets.slice(0, 3))}
    <details><summary>${t({ en: 'Show the rest of this role', vi: 'Xem hết công việc ở Hasaki' })}</summary>
      ${listHTML(j.bullets.slice(3))}<h4>${t(workflows.title)}</h4>${listHTML(workflows.items)}
    </details>
  </article><div class="rows jobs">` : `
  <details><summary>${jobHead(j)}</summary>${listHTML(j.bullets)}</details>`).join('') + '</div>');

fill('demos', bySize('demo').map(p => `
  <article class="demo">
    <a class="shot" href="${p.link}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"><img src="${p.image}" width="1280" height="800" alt="" loading="lazy"></a>
    <h3>${t(p.title)}</h3>
    <p>${t(p.line)}</p>
    <div class="try">
      <a class="btn btn-primary" href="${p.link}" target="_blank" rel="noopener">${t({ en: 'Open the demo', vi: 'Mở bản demo' })}<span class="sr"> ${t(p.title)}</span></a>
      <small>${t(p.note)}</small>
    </div>
  </article>`).join(''));
fill('neo', bySize('line').map(p => `<strong>${t(p.title)}.</strong> ${t(p.line)}`).join(''));

fill('skills-list', skills.map(s => `<div><dt>${t(s.name)}</dt><dd>${t(s.line)}</dd></div>`).join(''));
fill('education-list', education.map(e => `<div><dt>${e.year}</dt><dd><b>${t(e.degree)}</b>${t(e.school)}</dd></div>`).join(''));
fill('year', String(new Date().getFullYear()));

// Hero diagram: buttons switch the step. The first time it is on screen it plays
// SOP → tasks → score once, then rests on the score. Any press stops the replay.
const loopEl = document.getElementById('loop');
if (loopEl) {
  let timers = [], seen = null;
  const show = key => {
    loopEl.dataset.step = key;
    loopEl.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.step === key)));
  };
  loopEl.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    timers.forEach(clearTimeout);
    seen?.disconnect();
    show(b.dataset.step);
  });
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!still) seen = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    seen.disconnect();
    timers = ['sop', 'day', 'kpi'].map((k, i) => setTimeout(show, i * 1500, k));
  }, { threshold: 0.6 });
  seen?.observe(loopEl);
}

// Language buttons: store the choice, reload clean
document.querySelectorAll('.lang-toggle button').forEach(btn => {
  btn.setAttribute('aria-pressed', String(btn.dataset.lang === LANG));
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
