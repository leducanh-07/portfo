import type { ProjectItem } from '@/types/portfolio';

export const PROJECTS: ProjectItem[] = [
  {
    id: 'cloudpulse-monitor',
    indexLabel: '01',
    title: 'CloudPulse Monitor',
    category: 'systems',
    categoryLabel: {
      en: 'Cloud / Observability',
      vi: 'Cloud / Giám sát Hệ thống',
    },
    year: '2026',
    tagline: {
      en: 'Distributed microservices tracing, latency heatmaps & real-time alerting.',
      vi: 'Theo dõi microservices phân tán, biểu đồ độ trễ và cảnh báo sự cố thời gian thực.',
    },
    description: {
      en: 'An operations cockpit built to aggregate OpenTelemetry traces, service health SLOs, and real-time WebSocket incident streams with zero UI thread blocking.',
      vi: 'Bảng điều khiển vận hành tổng hợp dấu vết OpenTelemetry, chỉ số SLO từng dịch vụ và luồng cảnh báo WebSocket tức thì mà không gây nghẽn giao diện.',
    },
    challenge: {
      en: 'Render 40,000+ trace events per minute across multiple microservice topologies while keeping drill-down filtering under 50ms.',
      vi: 'Hiển thị hơn 40.000 sự kiện trace mỗi phút qua nhiều cụm dịch vụ nhưng vẫn giữ thao tác lọc và truy vấn dưới 50ms.',
    },
    solution: {
      en: 'Implemented Go ingestion workers batching into PostgreSQL time-partitioned tables with ring-buffered React dashboard views.',
      vi: 'Thiết kế worker thu thập viết bằng Go đẩy theo lô vào bảng phân vùng PostgreSQL kết hợp bộ đệm dữ liệu gọn nhẹ ở tầng React.',
    },
    techStack: ['Next.js', 'TypeScript', 'Go', 'PostgreSQL', 'WebSockets'],
    accentFrom: '#a855f7',
    accentTo: '#ec4899',
    metrics: [
      { label: { en: 'Ingest Rate', vi: 'Lưu lượng Trace' }, value: '45k/min' },
      { label: { en: 'Query P95', vi: 'Truy vấn P95' }, value: '38 ms' },
      { label: { en: 'Service SLA', vi: 'Độ ổn định' }, value: '99.98%' },
    ],
    liveUrl: 'https://github.com/leducanh-07',
    repoUrl: 'https://github.com/leducanh-07',
  },
  {
    id: 'eduflow-lms',
    indexLabel: '02',
    title: 'EduFlow LMS',
    category: 'web',
    categoryLabel: {
      en: 'Web Application',
      vi: 'Ứng dụng Web',
    },
    year: '2025',
    tagline: {
      en: 'University course platform with automated code-grading sandbox.',
      vi: 'Nền tảng học tập trực tuyến tích hợp sandbox chấm bài lập trình tự động.',
    },
    description: {
      en: 'A full-stack learning management platform supporting structured IT tracks, role-based lecturer dashboards, and isolated Docker runners for student lab submissions.',
      vi: 'Hệ thống quản lý học tập toàn diện cho sinh viên CNTT với lộ trình môn học, trang quản lý giảng viên và container Docker cô lập để chấm code tự động.',
    },
    challenge: {
      en: 'Safely execute untrusted student source submissions concurrently during exam peaks without exhausting server CPU or memory.',
      vi: 'Chạy đồng thời hàng trăm bài nộp mã nguồn trong giờ thi mà không làm quá tải CPU, RAM hay ảnh hưởng bảo mật máy chủ.',
    },
    solution: {
      en: 'Paired Redis job queues with rootless Docker containers, strict cgroup memory limits, and Server-Sent Events for live grade streaming.',
      vi: 'Kết hợp hàng đợi Redis với Docker cô lập giới hạn tài nguyên cgroup và cập nhật kết quả chấm trực tiếp qua Server-Sent Events.',
    },
    techStack: ['Next.js', 'React 19', 'Prisma', 'Redis', 'Docker'],
    accentFrom: '#9333ea',
    accentTo: '#f472b6',
    metrics: [
      { label: { en: 'Active Learners', vi: 'Sinh viên sử dụng' }, value: '3,200+' },
      { label: { en: 'Grade Latency', vi: 'Thời gian chấm' }, value: '< 1.8s' },
      { label: { en: 'Lighthouse Perf', vi: 'Điểm Lighthouse' }, value: '99 / 100' },
    ],
    liveUrl: 'https://github.com/leducanh-07',
    repoUrl: 'https://github.com/leducanh-07',
  },
  {
    id: 'nexusai-copilot',
    indexLabel: '03',
    title: 'NexusAI Docs Copilot',
    category: 'ai',
    categoryLabel: {
      en: 'AI & Data Systems',
      vi: 'AI & Dữ liệu',
    },
    year: '2025',
    tagline: {
      en: 'Enterprise RAG knowledge assistant with hybrid vector + BM25 search.',
      vi: 'Trợ lý tra cứu tài liệu nội bộ RAG kết hợp tìm kiếm vector & từ khóa.',
    },
    description: {
      en: 'An engineering knowledge base indexing Markdown specs, API schemas, and runbooks into pgvector for cited, streaming Q&A answers inside developer workflows.',
      vi: 'Hệ thống tri thức kỹ thuật đánh chỉ mục tài liệu API, đặc tả hệ thống vào pgvector, trả lời kèm trích dẫn nguồn chính xác theo luồng streaming.',
    },
    challenge: {
      en: 'Eliminate hallucinated API flags and preserve exact symbol matching across technical acronyms and mixed English-Vietnamese queries.',
      vi: 'Giảm thiểu suy diễn sai tên hàm/cờ lệnh kỹ thuật và đảm bảo tìm kiếm chuẩn xác cả truy vấn song ngữ Anh - Việt.',
    },
    solution: {
      en: 'Combined pgvector cosine similarity with PostgreSQL full-text BM25 reranking, strict citation grounding, and token-level streaming.',
      vi: 'Phối hợp truy vấn tương đồng vector pgvector cùng bộ xếp hạng lại BM25 của PostgreSQL, bắt buộc trích dẫn nguồn theo từng đoạn.',
    },
    techStack: ['TypeScript', 'Node.js', 'pgvector', 'OpenAI API', 'Next.js'],
    accentFrom: '#c084fc',
    accentTo: '#db2777',
    metrics: [
      { label: { en: 'Retrieval Recall', vi: 'Độ phủ Tìm kiếm' }, value: '94%' },
      { label: { en: 'First Token', vi: 'Phản hồi đầu tiên' }, value: '420 ms' },
      { label: { en: 'Indexed Docs', vi: 'Tài liệu đã lập' }, value: '18k+' },
    ],
    liveUrl: 'https://github.com/leducanh-07',
    repoUrl: 'https://github.com/leducanh-07',
  },
  {
    id: 'shopcore-commerce',
    indexLabel: '04',
    title: 'ShopCore Commerce',
    category: 'web',
    categoryLabel: {
      en: 'E-Commerce Architecture',
      vi: 'Kiến trúc Thương mại',
    },
    year: '2024',
    tagline: {
      en: 'Headless storefront & idempotent checkout API with Redis inventory locks.',
      vi: 'Nền tảng bán hàng headless & API thanh toán an toàn khóa tồn kho Redis.',
    },
    description: {
      en: 'A modular e-commerce architecture separating a sub-second Next.js storefront from a strongly-typed NestJS + PostgreSQL order engine built for flash-sale traffic.',
      vi: 'Kiến trúc thương mại tách rời giao diện Next.js tải dưới 1 giây khỏi lõi xử lý đơn hàng NestJS + PostgreSQL chịu tải cao trong giờ cao điểm.',
    },
    challenge: {
      en: 'Prevent overselling limited-stock SKUs during concurrent flash-sale checkouts and eliminate duplicate payment webhook charges.',
      vi: 'Ngăn chặn tình trạng bán vượt tồn kho khi hàng nghìn người đặt cùng lúc và xử lý trùng lặp webhook từ cổng thanh toán.',
    },
    solution: {
      en: 'Used Redis Lua atomic stock reservation combined with PostgreSQL idempotency keys and SSR edge caching for product catalogs.',
      vi: 'Áp dụng khóa giữ hàng nguyên tử bằng Redis Lua, khóa chống trùng giao dịch idempotency trên PostgreSQL và cache biên cho danh mục.',
    },
    techStack: ['Next.js', 'NestJS', 'PostgreSQL', 'Redis', 'Tailwind CSS'],
    accentFrom: '#7e22ce',
    accentTo: '#f43f5e',
    metrics: [
      { label: { en: 'Flash Concurrency', vi: 'Tải đồng thời' }, value: '2.4k req/s' },
      { label: { en: 'Stock Drift', vi: 'Sai lệch kho' }, value: '0%' },
      { label: { en: 'Mobile LCP', vi: 'Tốc độ Mobile' }, value: '0.7s' },
    ],
    liveUrl: 'https://github.com/leducanh-07',
    repoUrl: 'https://github.com/leducanh-07',
  },
];
