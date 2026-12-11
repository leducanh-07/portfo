import type {
  CommitmentPillarItem,
  ImpactMetricItem,
  LabExperimentItem,
  RecognitionItem,
  ServicePillarItem,
  TestimonialItem,
} from '@/types/portfolio';

export const IMPACT_METRICS: ImpactMetricItem[] = [
  {
    id: 'shipped-products',
    value: 18,
    suffix: '+',
    label: {
      en: 'Shipped Projects',
      vi: 'Dự án Triển khai',
    },
    detail: {
      en: 'Full-stack web & cloud APIs',
      vi: 'Web full-stack & API đám mây',
    },
  },
  {
    id: 'years-craft',
    value: 4,
    suffix: '+',
    label: {
      en: 'Years Coding',
      vi: 'Năm Kinh nghiệm',
    },
    detail: {
      en: 'TypeScript, React & Node.js',
      vi: 'TypeScript, React & Node.js',
    },
  },
  {
    id: 'core-web-vitals',
    value: 99,
    suffix: '/100',
    label: {
      en: 'Core Web Vitals',
      vi: 'Chỉ số Core Web Vitals',
    },
    detail: {
      en: 'Lighthouse performance target',
      vi: 'Chuẩn hiệu năng Lighthouse',
    },
  },
  {
    id: 'api-reliability',
    value: 99.9,
    suffix: '%',
    label: {
      en: 'API Reliability',
      vi: 'Độ ổn định API',
    },
    detail: {
      en: 'Tested endpoints & CI gates',
      vi: 'Kiểm thử tự động & CI/CD',
    },
  },
];

export const SERVICE_PILLARS: ServicePillarItem[] = [
  {
    id: 'fullstack-web-engineering',
    indexLabel: '01',
    title: {
      en: 'Full-Stack Web Engineering',
      vi: 'Phát triển Web Full-Stack',
    },
    subtitle: {
      en: 'Next.js App Router, TypeScript & sub-second storefront speed',
      vi: 'Next.js App Router, TypeScript & tốc độ tải trang dưới 1 giây',
    },
    description: {
      en: 'End-to-end React 19 & Next.js web applications built around strict TypeScript contracts, clean Server Component boundaries, SEO metadata, and responsive mobile-first layouts.',
      vi: 'Xây dựng ứng dụng React 19 & Next.js hoàn chỉnh với hợp đồng TypeScript chặt chẽ, phân tách Server Component gọn gàng, chuẩn SEO và tối ưu mượt mà trên di động.',
    },
    deliverables: [
      { en: 'Next.js App Router', vi: 'Next.js App Router' },
      { en: 'Strict TypeScript API', vi: 'API TypeScript Chặt chẽ' },
      { en: 'Sub-second LCP', vi: 'Tối ưu LCP < 1s' },
      { en: 'Structured SEO & i18n', vi: 'SEO & Đa ngôn ngữ' },
    ],
    slaTag: {
      en: '99/100 Core Web Vitals',
      vi: '99/100 Core Web Vitals',
    },
    wireframeVariant: 'architecture',
    accentFrom: '#a855f7',
    accentTo: '#ec4899',
  },
  {
    id: 'cloud-backend-systems',
    indexLabel: '02',
    title: {
      en: 'Cloud & Backend Systems',
      vi: 'Hệ thống Backend & Cloud',
    },
    subtitle: {
      en: 'Node.js microservices, PostgreSQL indexing & Docker CI/CD',
      vi: 'Dịch vụ Node.js, tối ưu PostgreSQL & quy trình Docker CI/CD',
    },
    description: {
      en: 'Resilient REST and WebSocket services backed by relational PostgreSQL schemas, Redis caching strategies, rate limiting, and containerized automated deployments.',
      vi: 'Thiết kế dịch vụ REST và WebSocket bền bỉ kết hợp cơ sở dữ liệu PostgreSQL, tầng đệm Redis, chống quá tải request và triển khai container tự động.',
    },
    deliverables: [
      { en: 'PostgreSQL Tuning', vi: 'Tối ưu PostgreSQL' },
      { en: 'Redis Cache & Queue', vi: 'Bộ đệm & Hàng đợi Redis' },
      { en: 'Docker & GitHub CI', vi: 'Docker & GitHub Actions' },
      { en: 'Auth & Role Guard', vi: 'Phân quyền & Bảo mật' },
    ],
    slaTag: {
      en: '< 45ms API P95',
      vi: 'API P95 < 45ms',
    },
    wireframeVariant: 'motion',
    accentFrom: '#9333ea',
    accentTo: '#f472b6',
  },
  {
    id: 'ai-data-pipelines',
    indexLabel: '03',
    title: {
      en: 'AI Integration & Data Pipelines',
      vi: 'Tích hợp AI & Luồng Dữ liệu',
    },
    subtitle: {
      en: 'RAG search engines, streaming LLM tools & live telemetry',
      vi: 'Hệ thống tìm kiếm RAG, công cụ AI streaming & dữ liệu thời gian thực',
    },
    description: {
      en: 'Practical AI features engineered on hybrid vector + full-text retrieval (pgvector + BM25), deterministic function calling, and real-time analytics dashboards.',
      vi: 'Tích hợp AI thực tiễn dựa trên truy xuất lai vector + toàn văn (pgvector + BM25), gọi hàm ổn định và bảng điều khiển phân tích thời gian thực.',
    },
    deliverables: [
      { en: 'Hybrid RAG Search', vi: 'Tìm kiếm RAG Lai' },
      { en: 'pgvector Embeddings', vi: 'Chỉ mục pgvector' },
      { en: 'Streaming AI UX', vi: 'Phản hồi Streaming' },
      { en: 'Eval & Guardrails', vi: 'Kiểm định Đầu ra' },
    ],
    slaTag: {
      en: '94% Retrieval Recall',
      vi: 'Độ phủ 94%',
    },
    wireframeVariant: 'audio',
    accentFrom: '#c084fc',
    accentTo: '#db2777',
  },
  {
    id: 'design-systems-perf',
    indexLabel: '04',
    title: {
      en: 'Design Systems & UI Architecture',
      vi: 'Hệ thống Giao diện & Design Token',
    },
    subtitle: {
      en: 'Three-layer CSS tokens, WCAG accessibility & automated testing',
      vi: 'Design token 3 tầng, chuẩn truy cập WCAG & kiểm thử tự động',
    },
    description: {
      en: 'Scalable primitive-to-component token systems, keyboard-first accessible React primitives, and comprehensive unit/integration test suites built for team velocity.',
      vi: 'Kiến trúc token 3 tầng từ nền tảng đến component, bộ giao diện React ưu tiên bàn phím chuẩn WCAG cùng bộ kiểm thử tự động đảm bảo chất lượng.',
    },
    deliverables: [
      { en: '3-Layer CSS Tokens', vi: 'Design Token 3 Tầng' },
      { en: 'WCAG AA Primitives', vi: 'Component chuẩn WCAG' },
      { en: 'Vitest + RTL Suite', vi: 'Kiểm thử Vitest / RTL' },
      { en: 'Desktop & Mobile Budget', vi: 'Tối ưu Desktop & Mobile' },
    ],
    slaTag: {
      en: 'Zero Runtime Drift',
      vi: 'Đồng bộ Thiết kế - Code',
    },
    wireframeVariant: 'system',
    accentFrom: '#7e22ce',
    accentTo: '#f43f5e',
  },
];

export const LAB_EXPERIMENTS: LabExperimentItem[] = [
  {
    id: 'postgres-zero-downtime',
    indexLabel: '01',
    stepLabel: {
      en: 'Module 01 · Database',
      vi: 'Mô-đun 01 · Cơ sở dữ liệu',
    },
    title: {
      en: 'Zero-Downtime DB Indexing',
      vi: 'Đánh Index Không Gián đoạn',
    },
    hypothesis: {
      en: 'Composite partial indexes paired with connection pooling eliminate read locks on million-row tables.',
      vi: 'Sử dụng partial index kết hợp connection pooling giúp loại bỏ khóa đọc trên các bảng dữ liệu hàng triệu dòng.',
    },
    description: {
      en: 'Benchmarked B-Tree and GIN indexing patterns on time-partitioned logs with online CONCURRENTLY migrations so user writes never stall during schema updates.',
      vi: 'Đo kiểm các mẫu đánh index B-Tree và GIN trên bảng log phân vùng thời gian kết hợp migration CONCURRENTLY để không chặn luồng ghi thực tế.',
    },
    techChips: ['PostgreSQL', 'Partial Index', 'PgBouncer'],
    metricLabel: {
      en: 'Measured P95 Query',
      vi: 'Độ trễ Truy vấn P95',
    },
    metricValue: 'Query < 18ms',
    accentFrom: '#a855f7',
    accentTo: '#ec4899',
  },
  {
    id: 'redis-event-pipeline',
    indexLabel: '02',
    stepLabel: {
      en: 'Module 02 · Concurrency',
      vi: 'Mô-đun 02 · Xử lý Song song',
    },
    title: {
      en: 'Event-Driven Queue Pipeline',
      vi: 'Hàng đợi Sự kiện Phân tán',
    },
    hypothesis: {
      en: 'Decoupling heavy compute jobs through Redis Streams protects API latency during burst traffic.',
      vi: 'Tách các tác vụ nặng sang hàng đợi Redis Streams giúp API giữ phản hồi tức thì ngay cả khi lượng truy cập tăng đột biến.',
    },
    description: {
      en: 'Idempotent worker consumers process webhooks, notifications, and sandbox builds asynchronously with exponential retry backoff and dead-letter recovery.',
      vi: 'Các worker xử lý webhook và tác vụ nền bất đồng bộ theo cơ chế idempotent, tự động thử lại theo cấp số nhân và lưu vết lỗi an toàn.',
    },
    techChips: ['Redis Streams', 'BullMQ', 'Lua Atomic'],
    metricLabel: {
      en: 'Sustained Throughput',
      vi: 'Lưu lượng Bền vững',
    },
    metricValue: '12k msg/sec',
    accentFrom: '#9333ea',
    accentTo: '#f472b6',
  },
  {
    id: 'hybrid-rag-retrieval',
    indexLabel: '03',
    stepLabel: {
      en: 'Module 03 · AI Search',
      vi: 'Mô-đun 03 · Tìm kiếm AI',
    },
    title: {
      en: 'Hybrid Vector & BM25 RAG',
      vi: 'Truy xuất Lai Vector & BM25',
    },
    hypothesis: {
      en: 'Reciprocal Rank Fusion over semantic embeddings and BM25 lexical scores solves exact symbol lookup in AI search.',
      vi: 'Kết hợp điểm ngữ nghĩa vector với tìm kiếm từ khóa BM25 giúp trợ lý AI tìm đúng tên hàm và mã lỗi chuyên ngành.',
    },
    description: {
      en: 'Splits source documentation into AST-aware chunks, stores vectors in pgvector, and fuses lexical + semantic top-k candidates before streaming cited responses.',
      vi: 'Chia nhỏ tài liệu kỹ thuật theo cấu trúc ngữ cảnh, lưu vector trong pgvector và hợp nhất xếp hạng trước khi trả câu trả lời kèm nguồn.',
    },
    techChips: ['pgvector', 'BM25 Fusion', 'Streaming SSE'],
    metricLabel: {
      en: 'Evaluated Recall@5',
      vi: 'Độ phủ Recall@5',
    },
    metricValue: '94% Recall',
    accentFrom: '#c084fc',
    accentTo: '#db2777',
  },
  {
    id: 'edge-ssr-streaming',
    indexLabel: '04',
    stepLabel: {
      en: 'Module 04 · Web Perf',
      vi: 'Mô-đun 04 · Hiệu năng Web',
    },
    title: {
      en: 'Edge Caching & SSR Streaming',
      vi: 'Cache Biên & SSR Streaming',
    },
    hypothesis: {
      en: 'Suspending slow data islands while flushing critical HTML shells cuts perceived load time below 700ms.',
      vi: 'Trả khung HTML trọng yếu ngay lập tức kết hợp Suspense cho khối dữ liệu chậm giúp rút ngắn thời gian cảm nhận dưới 700ms.',
    },
    description: {
      en: 'Explores React Server Component boundaries, stale-while-revalidate tag invalidation, and zero-CLS layout skeletons across desktop and 4G mobile throttling.',
      vi: 'Thử nghiệm phân ranh Server Component, làm mới cache theo tag và khung xương giữ kích thước chuẩn trên cả desktop lẫn mạng 4G di động.',
    },
    techChips: ['React RSC', 'Suspense', 'Edge Cache'],
    metricLabel: {
      en: 'Largest Contentful Paint',
      vi: 'Chỉ số LCP Thực tế',
    },
    metricValue: 'LCP < 0.7s',
    accentFrom: '#a855f7',
    accentTo: '#f43f5e',
  },
  {
    id: 'ci-cd-e2e-guardrails',
    indexLabel: '05',
    stepLabel: {
      en: 'Module 05 · Quality',
      vi: 'Mô-đun 05 · Kiểm định CI/CD',
    },
    title: {
      en: 'Automated CI/CD & E2E Guardrails',
      vi: 'Kiểm định Tự động CI/CD',
    },
    hypothesis: {
      en: 'Enforcing strict typecheck, unit tests, lint, and production build gates eliminates silent regressions before deploy.',
      vi: 'Bắt buộc kiểm tra kiểu, unit test, lint và build thử ngay trên pipeline giúp chặn triệt để lỗi hồi quy trước khi lên production.',
    },
    description: {
      en: 'GitHub Actions workflow running parallel Vitest coverage, ESLint strict hooks checks, Docker container scanning, and preview deployments per pull request.',
      vi: 'Quy trình GitHub Actions chạy song song Vitest, ESLint, quét bảo mật container Docker và tạo bản preview tự động cho từng pull request.',
    },
    techChips: ['Vitest', 'TypeScript Strict', 'Docker CI'],
    metricLabel: {
      en: 'Release Stability',
      vi: 'Tỷ lệ Phát hành Sạch',
    },
    metricValue: '99.9% Uptime',
    accentFrom: '#7e22ce',
    accentTo: '#ec4899',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'testi-cloudpulse',
    indexLabel: '01',
    quote: {
      en: 'Duc Anh turned our noisy microservice logs into a sub-40ms observability dashboard that engineers actually enjoy keeping open all day.',
      vi: 'Đức Anh đã biến luồng log microservices phức tạp thành bảng giám sát phản hồi dưới 40ms mà cả team kỹ thuật dùng xuyên suốt mỗi ngày.',
    },
    author: 'Minh Khanh Nguyen',
    role: {
      en: 'Engineering Manager',
      vi: 'Quản lý Kỹ thuật',
    },
    organization: 'CloudOps Vietnam',
    projectTag: {
      en: 'CloudPulse · Observability Platform',
      vi: 'CloudPulse · Giám sát Hệ thống',
    },
    highlightMetric: '38ms P95',
    accentFrom: '#a855f7',
    accentTo: '#ec4899',
  },
  {
    id: 'testi-eduflow',
    indexLabel: '02',
    quote: {
      en: 'From isolated Docker grading queues to the clean React 19 UI, the LMS handled over 3,000 concurrent student submissions with zero downtime.',
      vi: 'Từ hàng đợi Docker chấm bài cô lập đến giao diện React 19 gọn gàng, hệ thống LMS chịu tải hơn 3.000 bài nộp giờ cao điểm mà không gián đoạn.',
    },
    author: 'Elena Tran',
    role: {
      en: 'Technical Product Lead',
      vi: 'Trưởng nhóm Sản phẩm Kỹ thuật',
    },
    organization: 'EdTech Lab',
    projectTag: {
      en: 'EduFlow LMS · Docker Sandbox',
      vi: 'EduFlow LMS · Sandbox Chấm code',
    },
    highlightMetric: '3,200+ Users',
    accentFrom: '#9333ea',
    accentTo: '#f472b6',
  },
  {
    id: 'testi-nexusai',
    indexLabel: '03',
    quote: {
      en: 'Combining pgvector with BM25 lexical reranking solved our internal docs search overnight. Answers arrive cited cleanly in under half a second.',
      vi: 'Kết hợp pgvector và BM25 giúp tra cứu tài liệu kỹ thuật nội bộ chính xác vượt bậc, trả kết quả kèm nguồn trích dẫn trong chưa đầy nửa giây.',
    },
    author: 'Marcus Vance',
    role: {
      en: 'Principal System Architect',
      vi: 'Kiến trúc sư Hệ thống Chính',
    },
    organization: 'Nexus Data Collective',
    projectTag: {
      en: 'NexusAI · Hybrid RAG Search',
      vi: 'NexusAI · Trợ lý RAG Nội bộ',
    },
    highlightMetric: '94% Recall',
    accentFrom: '#c084fc',
    accentTo: '#db2777',
  },
  {
    id: 'testi-shopcore',
    indexLabel: '04',
    quote: {
      en: 'Atomic Redis stock reservations and strict TypeScript contracts wiped out overselling bugs completely during our peak campaign launch.',
      vi: 'Cơ chế khóa tồn kho Redis nguyên tử và hợp đồng TypeScript chặt chẽ đã xóa sổ hoàn toàn lỗi âm kho trong chiến dịch flash sale lớn nhất năm.',
    },
    author: 'Bao Chau Le',
    role: {
      en: 'Co-Founder & CTO',
      vi: 'Đồng sáng lập & CTO',
    },
    organization: 'Commerce Core Studio',
    projectTag: {
      en: 'ShopCore · Distributed Checkout',
      vi: 'ShopCore · Lõi Thanh toán',
    },
    highlightMetric: '0% Stock Drift',
    accentFrom: '#7e22ce',
    accentTo: '#f43f5e',
  },
];

export const RECOGNITIONS: RecognitionItem[] = [
  {
    id: 'rec-cloud-hackathon',
    year: '2026',
    title: {
      en: 'Cloud Architecture Hackathon · Finalist',
      vi: 'Chung kết Hackathon Kiến trúc Cloud',
    },
    issuer: 'Vietnam Cloud Summit',
    category: {
      en: 'Distributed Tracing & Telemetry',
      vi: 'Giám sát & Tracing Phân tán',
    },
    badge: 'CLOUD · TOP 5',
  },
  {
    id: 'rec-web-vitals',
    year: '2025',
    title: {
      en: 'High-Performance Next.js Case Study',
      vi: 'Dự án Tiêu biểu Hiệu năng Web Next.js',
    },
    issuer: 'Vietnam Frontend Guild',
    category: {
      en: 'SSR Streaming & Design Tokens',
      vi: 'SSR Streaming & Design Token',
    },
    badge: 'VFG · 99/100',
  },
  {
    id: 'rec-ai-search',
    year: '2025',
    title: {
      en: 'Applied AI Engineering Showcase',
      vi: 'Giải pháp Kỹ thuật AI Ứng dụng',
    },
    issuer: 'Open Source DevFest HCMC',
    category: {
      en: 'Hybrid RAG & pgvector Pipelines',
      vi: 'Tìm kiếm Lai RAG & pgvector',
    },
    badge: 'AI · PICK',
  },
  {
    id: 'rec-cs-honor',
    year: '2024',
    title: {
      en: 'Software Engineering Capstone Distinction',
      vi: 'Đồ án Công nghệ Phần mềm Xuất sắc',
    },
    issuer: 'Faculty of Information Technology',
    category: {
      en: 'System Design & Automated Testing',
      vi: 'Thiết kế Hệ thống & Kiểm thử Tự động',
    },
    badge: 'IT · HONOR',
  },
];

export const COMMITMENT_PILLARS: CommitmentPillarItem[] = [
  {
    id: 'clean-architecture',
    indexLabel: '01',
    tag: {
      en: 'System Design',
      vi: 'Thiết kế Hệ thống',
    },
    title: {
      en: 'Clean boundaries, strict TypeScript contracts',
      vi: 'Kiến trúc tách lớp rõ ràng, kiểu dữ liệu TypeScript chặt chẽ',
    },
    summary: {
      en: 'Every module separates UI state, business logic, and data schemas so bugs fail at compile time rather than in production.',
      vi: 'Mỗi module phân tách rành mạch giao diện, nghiệp vụ và dữ liệu để lỗi bị phát hiện ngay từ lúc biên dịch.',
    },
    guarantee: {
      en: 'Strict TS · Modular API',
      vi: 'TypeScript Strict · API Chuẩn',
    },
  },
  {
    id: 'performance-security',
    indexLabel: '02',
    tag: {
      en: 'Speed & Reliability',
      vi: 'Tốc độ & An toàn',
    },
    title: {
      en: 'Optimized queries, lean bundles & mobile speed',
      vi: 'Tối ưu truy vấn CSDL, gói tải gọn nhẹ & mượt trên di động',
    },
    summary: {
      en: 'Indexed database lookups, server-side streaming, and separate lightweight mobile rendering keep latency consistently low.',
      vi: 'Đánh index CSDL hợp lý, stream từ máy chủ và tối giản hiệu ứng cho di động giúp phản hồi nhanh ở mọi thiết bị.',
    },
    guarantee: {
      en: '99/100 Core Web Vitals',
      vi: '99/100 Core Web Vitals',
    },
  },
  {
    id: 'tested-maintainable',
    indexLabel: '03',
    tag: {
      en: 'CI/CD & Testing',
      vi: 'Kiểm thử & Bàn giao',
    },
    title: {
      en: 'Automated tests & Dockerized deployments',
      vi: 'Kiểm thử tự động & quy trình đóng gói triển khai bài bản',
    },
    summary: {
      en: 'Unit/integration test coverage, ESLint checks, and documented environment setups make future iterations fast and safe.',
      vi: 'Bao phủ unit test, quy tắc lint nghiêm ngặt và tài liệu biến môi trường rõ ràng giúp bảo trì dễ dàng lâu dài.',
    },
    guarantee: {
      en: 'Tested & Documented',
      vi: 'Đủ Test & Tài liệu',
    },
  },
];
