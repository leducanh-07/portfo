import type { ProfileData } from '@/types/portfolio';

export const PROFILE: ProfileData = {
  name: 'Duc Anh',
  monogram: 'DA',
  role: {
    en: 'Software Engineer · Full-Stack & Cloud',
    vi: 'Kỹ sư Phần mềm · Full-Stack & Cloud',
  },
  location: {
    en: 'Ho Chi Minh City, Vietnam',
    vi: 'TP. Hồ Chí Minh, Việt Nam',
  },
  availability: {
    en: 'Available for Software Roles & Projects · 2026',
    vi: 'Sẵn sàng cho Dự án & Cơ hội Nghề nghiệp · 2026',
  },
  email: 'lducanh2707@gmail.com',
  heroHeadlinePrefix: {
    en: 'Engineering resilient software with',
    vi: 'Xây dựng phần mềm bền bỉ với',
  },
  heroHeadlineHighlight: {
    en: 'architectural clarity.',
    vi: 'tư duy kiến trúc chuẩn xác.',
  },
  heroSubtitle: {
    en: 'I design scalable web applications, type-safe backend APIs, and responsive user interfaces crafted for real-world reliability.',
    vi: 'Tôi phát triển ứng dụng web có khả năng mở rộng, hệ thống backend an toàn kiểu dữ liệu và giao diện trực quan tối ưu hiệu năng thực tế.',
  },
  aboutLead: {
    en: 'Turning complex system requirements into clean, maintainable software.',
    vi: 'Chuyển hóa bài toán kỹ thuật phức tạp thành phần mềm sạch, nhanh và dễ mở rộng.',
  },
  aboutBio: [
    {
      en: "I'm an Information Technology engineer focused on full-stack web development, cloud deployment, and practical system architecture. I care deeply about clear API contracts, fast query paths, and interfaces that stay effortless under load.",
      vi: 'Mình là kỹ sư ngành Công nghệ Thông tin tập trung vào phát triển web full-stack, triển khai cloud và kiến trúc hệ thống thực tiễn. Mình luôn ưu tiên hợp đồng API rõ ràng, truy vấn cơ sở dữ liệu tối ưu và trải nghiệm người dùng mượt mà.',
    },
    {
      en: 'From relational schema modeling and containerized microservices to accessible Next.js frontends, I build end-to-end products backed by automated testing and clean CI/CD pipelines.',
      vi: 'Từ thiết kế cơ sở dữ liệu quan hệ, đóng gói container dịch vụ đến xây dựng frontend Next.js chuẩn truy cập, mình chú trọng quy trình phát triển bài bản với kiểm thử tự động và luồng CI/CD ổn định.',
    },
  ],
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      href: 'https://github.com/leducanh-07',
      handle: '@leducanh-07',
    },
    {
      id: 'facebook',
      label: 'Facebook',
      href: 'https://facebook.com/your-profile',
      handle: '@your.facebook',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      href: 'https://instagram.com/your-profile',
      handle: '@your.instagram',
    },
    {
      id: 'zalo',
      label: 'Zalo',
      href: 'https://zalo.me/0000000000',
      handle: 'Zalo · Update Link',
    },
  ],
  timeline: [
    {
      id: 'tl-2026',
      period: '2025 — 2026',
      title: {
        en: 'Full-Stack Software Engineer',
        vi: 'Kỹ sư Phần mềm Full-Stack',
      },
      organization: 'Cloud & Web Engineering Team',
      description: {
        en: 'Building distributed web dashboards, REST/GraphQL APIs, and observability tooling with Next.js, TypeScript, and PostgreSQL.',
        vi: 'Phát triển nền tảng web phân tán, API REST/GraphQL và hệ thống giám sát dịch vụ bằng Next.js, TypeScript và PostgreSQL.',
      },
    },
    {
      id: 'tl-2024',
      period: '2023 — 2025',
      title: {
        en: 'Backend & Frontend Systems Developer',
        vi: 'Lập trình viên Hệ thống Backend & Frontend',
      },
      organization: 'Digital Product Studio',
      description: {
        en: 'Engineered modular component libraries, Redis caching layers, and Dockerized CI/CD pipelines for production web platforms.',
        vi: 'Xây dựng thư viện giao diện chuẩn token, tầng bộ nhớ đệm Redis và quy trình Docker CI/CD cho các hệ thống web vận hành thực tế.',
      },
    },
    {
      id: 'tl-2022',
      period: '2022 — 2023',
      title: {
        en: 'Software Engineering Foundations',
        vi: 'Nền tảng Công nghệ Thông tin',
      },
      organization: 'IT University & Open Source',
      description: {
        en: 'Deepened fundamentals in data structures, operating systems, computer networks, SQL modeling, and TypeScript tooling.',
        vi: 'Trau dồi nền tảng cấu trúc dữ liệu, giải thuật, mạng máy tính, thiết kế CSDL quan hệ và phát triển phần mềm mã nguồn mở.',
      },
    },
  ],
  skills: [
    { name: 'Next.js', category: 'frontend', level: 'Core' },
    { name: 'TypeScript', category: 'frontend', level: 'Strict' },
    { name: 'React', category: 'frontend', level: '19.x' },
    { name: 'Node.js', category: 'backend', level: 'Runtime' },
    { name: 'PostgreSQL', category: 'backend', level: 'SQL / Index' },
    { name: 'Docker', category: 'backend', level: 'Containers' },
    { name: 'Tailwind CSS', category: 'design', level: 'v4' },
    { name: 'Git & CI/CD', category: 'motion', level: 'DevOps' },
  ],
};
