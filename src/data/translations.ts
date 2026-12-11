import type { Language } from '@/types/portfolio';

export const TRANSLATIONS = {
  portal: {
    eyebrow: {
      en: 'SOFTWARE ENGINEER · HCMC · 2026',
      vi: 'KỸ SƯ PHẦN MỀM · TP.HCM · 2026',
    },
    monolithName: {
      en: 'DUC ANH',
      vi: 'ĐỨC ANH',
    },
    subtitle: {
      en: 'Full-Stack Systems · Cloud Architecture · Interface Engineering',
      vi: 'Hệ thống Full-Stack · Kiến trúc Cloud · Kỹ nghệ Giao diện',
    },
    scrollToEnter: {
      en: 'Scroll to Enter',
      vi: 'Cuộn để Bước vào',
    },
    scrollToEnterAria: {
      en: 'Scroll down to enter portfolio hero section',
      vi: 'Cuộn xuống để vào phần giới thiệu chính',
    },
    audioPlay: {
      en: 'Play Soundtrack · Earrings',
      vi: 'Phát Nhạc Nền · Earrings',
    },
    audioPause: {
      en: 'Pause · Earrings',
      vi: 'Tạm Dừng · Earrings',
    },
    stageAria: {
      en: '3D Orbital Entrance Portal',
      vi: 'Cổng Không Gian 3D Mở Đầu',
    },
  },
  nav: {
    work: { en: 'Work', vi: 'Dự án' },
    services: { en: 'Services', vi: 'Dịch vụ' },
    lab: { en: 'Lab', vi: 'Thử nghiệm' },
    about: { en: 'About', vi: 'Giới thiệu' },
    entertainment: { en: 'Entertainment', vi: 'Giải trí' },
    contact: { en: 'Contact', vi: 'Liên hệ' },
    playing: { en: 'Playing', vi: 'Đang phát' },
    toggleLanguageAria: {
      en: 'Switch language to Vietnamese',
      vi: 'Chuyển ngôn ngữ sang Tiếng Anh',
    },
  },
  intro: {
    building: {
      en: 'Initializing software workspace...',
      vi: 'Đang khởi tạo không gian kỹ thuật...',
    },
    curtainTag: {
      en: '[SOFTWARE ENGINEERING PORTFOLIO · 2026]',
      vi: '[PORTFOLIO CÔNG NGHỆ THÔNG TIN · 2026]',
    },
    skip: { en: 'Skip', vi: 'Bỏ qua' },
    skipAria: { en: 'Skip intro', vi: 'Bỏ qua phần mở đầu' },
  },
  hero: {
    exploreWork: { en: 'Explore Work', vi: 'Xem dự án IT' },
    listenWithMe: { en: 'Listen With Me', vi: 'Nghe nhạc cùng tôi' },
    printReceipt: { en: 'Print Dev Receipt', vi: 'In Hóa Đơn CV' },
    receiptTitle: { en: 'DUC ANH // DEV PROFILE', vi: 'ĐỨC ANH // HỒ SƠ DEV' },
    receiptClose: { en: 'Close receipt', vi: 'Đóng hồ sơ' },
    receiptContactCta: { en: 'Jump to Contact', vi: 'Đi tới Liên hệ' },
    scrollHint: { en: 'Scroll to explore', vi: 'Cuộn để khám phá' },
    statusLabel: { en: 'Active Status', vi: 'Trạng thái' },
    focusLabel: { en: 'Engineering Focus', vi: 'Hướng phát triển' },
    focusValue: {
      en: 'Full-Stack Web & Cloud Systems',
      vi: 'Web Full-Stack & Hệ thống Cloud',
    },
    basedInLabel: { en: 'Based in', vi: 'Địa điểm' },
    stackLabel: { en: 'Core Stack', vi: 'Công nghệ chính' },
    proofItems: [
      {
        index: '01',
        title: { en: 'Full-Stack Apps', vi: 'Ứng dụng Web' },
        detail: { en: 'Next.js · TypeScript', vi: 'Next.js · TypeScript' },
      },
      {
        index: '02',
        title: { en: 'Cloud & APIs', vi: 'Cloud & API' },
        detail: { en: 'Node · Postgres · Docker', vi: 'Node · Postgres · Docker' },
      },
      {
        index: '03',
        title: { en: 'AI & Performance', vi: 'AI & Hiệu năng' },
        detail: { en: 'RAG · 99/100 Vitals', vi: 'RAG · 99/100 Vitals' },
      },
    ],
  },
  work: {
    eyebrow: { en: '01 / Selected Work', vi: '01 / Dự án Chọn lọc' },
    bracketTag: { en: '[Software Case Studies]', vi: '[Hồ sơ Dự án Phần mềm]' },
    heading: {
      en: 'Engineered products & cloud platforms.',
      vi: 'Sản phẩm phần mềm & nền tảng hệ thống.',
    },
    subtitle: {
      en: 'Browse representative IT engineering builds — hover or select any project to inspect architecture, stack, and outcomes.',
      vi: 'Khám phá các dự án mẫu ngành CNTT — chạm vào từng thẻ để xem kiến trúc hệ thống, công nghệ và chỉ số thực tế.',
    },
    filters: {
      all: { en: 'All', vi: 'Tất cả' },
      web: { en: 'Web App', vi: 'Ứng dụng Web' },
      systems: { en: 'Backend & Cloud', vi: 'Hệ thống & Cloud' },
      ai: { en: 'AI & Data', vi: 'AI & Dữ liệu' },
    },
    viewCaseStudy: { en: 'View Case Study', vi: 'Xem Chi Tiết' },
    modalChallenge: { en: 'Engineering Challenge', vi: 'Bài toán Kỹ thuật' },
    modalSolution: { en: 'System Solution', vi: 'Giải pháp Kiến trúc' },
    modalMetrics: { en: 'Benchmarks & Impact', vi: 'Thông số & Hiệu quả' },
    modalTech: { en: 'Tech Stack', vi: 'Công nghệ sử dụng' },
    livePreview: { en: 'Demo / Spec', vi: 'Xem Demo' },
    sourceCode: { en: 'Source Code', vi: 'Mã Nguồn' },
    closeModal: { en: 'Close modal', vi: 'Đóng hộp thoại' },
    flip3d: { en: 'Flip 3D', vi: 'Lật 3D' },
    flipFront: { en: 'Front View', vi: 'Mặt Trước' },
    prevSlide: { en: 'Previous project', vi: 'Dự án trước' },
    nextSlide: { en: 'Next project', vi: 'Dự án tiếp theo' },
    autoPlay: { en: 'Auto-Play', vi: 'Tự động phát' },
    paused: { en: 'Paused', vi: 'Đang tạm dừng' },
    focusDialAria: { en: 'Project focus dial', vi: 'Vòng xoay chọn dự án' },
    coverflowAria: {
      en: 'Selected IT projects 3D coverflow',
      vi: 'Trình diễn 3D các dự án CNTT',
    },
    dragHint: {
      en: 'Drag, click side cards, or use arrow keys',
      vi: 'Kéo, chạm thẻ bên cạnh hoặc dùng phím mũi tên',
    },
  },
  services: {
    eyebrow: { en: '02 / Services & Capabilities', vi: '02 / Năng lực & Dịch vụ IT' },
    bracketTag: { en: '[Engineering Scope]', vi: '[Phạm vi Kỹ thuật]' },
    heading: {
      en: 'Precision craft across every layer.',
      vi: 'Kỹ nghệ chuẩn xác trên từng tầng hệ thống.',
    },
    subtitle: {
      en: 'Select or hover any capability row to inspect its architecture pattern and core technical deliverables.',
      vi: 'Chọn hoặc rê chuột vào từng dòng năng lực để xem mô hình kiến trúc và hạng mục bàn giao.',
    },
    deliverablesLabel: { en: 'Core Deliverables', vi: 'Hạng mục Bàn giao' },
    autoPlay: { en: 'Auto-Orbit', vi: 'Tự động xoay' },
    paused: { en: 'Paused', vi: 'Đang tạm dừng' },
    prevSlide: { en: 'Previous capability', vi: 'Năng lực trước' },
    nextSlide: { en: 'Next capability', vi: 'Năng lực tiếp theo' },
    stageAria: {
      en: 'Interactive Capability Particle Preview Stage',
      vi: 'Sân khấu Mô phỏng Kiến trúc Tương tác',
    },
  },
  lab: {
    eyebrow: { en: '03 / Engineering & System Lab', vi: '03 / Phòng Lab Kiến trúc Hệ thống' },
    bracketTag: { en: '[R&D Benchmarks]', vi: '[Thử nghiệm Hiệu năng]' },
    heading: {
      en: 'From database thesis to production scale.',
      vi: 'Từ giả thuyết kiến trúc đến vận hành thực tế.',
    },
    subtitle: {
      en: 'Explore 5 core software engineering benchmarks, tune the visual optics mode, and inspect each system thesis below.',
      vi: 'Khám phá 5 bài thử nghiệm kỹ thuật CNTT, điều chỉnh hiệu ứng thị giác và xem thông số đo lường từng mô-đun.',
    },
    playgroundLabel: { en: 'Optics Mode', vi: 'Chế độ Hiệu ứng' },
    intensityLabel: { en: 'Intensity', vi: 'Mức độ' },
    modes: {
      off: { en: 'Off', vi: 'Tắt' },
      bloom: { en: 'Bloom', vi: 'Loé' },
      prism: { en: 'Prism', vi: 'Lăng kính' },
      warp: { en: 'Warp', vi: 'Uốn' },
    },
    hypothesisLabel: { en: 'Engineering Thesis', vi: 'Giả thuyết Kỹ thuật' },
    benchmarkLabel: { en: 'Measured Benchmark', vi: 'Kết quả Đo lường' },
    autoPlay: { en: 'Auto-Spotlight', vi: 'Tự động chiếu điểm' },
    paused: { en: 'Paused', vi: 'Đang tạm dừng' },
    prevSlide: { en: 'Previous experiment', vi: 'Thử nghiệm trước' },
    nextSlide: { en: 'Next experiment', vi: 'Thử nghiệm tiếp theo' },
    deckAria: {
      en: 'Interactive Shader Lab Experiment Deck',
      vi: 'Bộ thẻ Thử nghiệm Lab Kiến trúc',
    },
  },
  about: {
    eyebrow: { en: '04 / About & Craft', vi: '04 / Giới thiệu & Tay nghề' },
    bracketTag: { en: '[IT Profile & Stack]', vi: '[Hồ sơ & Công nghệ]' },
    heading: {
      en: 'Engineering software that scales cleanly.',
      vi: 'Xây dựng phần mềm sạch, chuẩn và bền vững.',
    },
    commitmentEyebrow: { en: '[Engineering Commitments]', vi: '[Cam kết Kỹ thuật]' },
    commitmentHeading: { en: 'Principles, written down.', vi: 'Nguyên tắc làm việc, viết rõ.' },
    nextCommitmentAria: { en: 'Cycle commitment pillar', vi: 'Chuyển sang cam kết tiếp theo' },
    timelineTitle: { en: 'Journey', vi: 'Hành trình IT' },
    skillsTitle: { en: 'Core Tech Stack', vi: 'Ngăn xếp Công nghệ' },
    keyboardHint: {
      en: 'Click or press a key (N, T, R, J, P, D, W, G)',
      vi: 'Nhấn chuột hoặc gõ phím (N, T, R, J, P, D, W, G)',
    },
    keyboardSoundOn: { en: 'Sound On', vi: 'Bật tiếng' },
    keyboardSoundOff: { en: 'Muted', vi: 'Tắt tiếng' },
  },
  testimonials: {
    eyebrow: {
      en: '05 / Testimonials & Recognition',
      vi: '05 / Đánh giá & Ghi nhận',
    },
    bracketTag: { en: '[Team & Peer Feedback]', vi: '[Phản hồi Đồng đội & Dự án]' },
    heading: {
      en: 'Trusted by engineering & product teams.',
      vi: 'Được tin tưởng bởi đội ngũ kỹ thuật & sản phẩm.',
    },
    subtitle: {
      en: 'Collaborations measured by system reliability, code clarity, and delivery speed.',
      vi: 'Những dự án hợp tác được đo bằng độ ổn định hệ thống, chất lượng mã nguồn và tốc độ bàn giao.',
    },
    recognitionTitle: {
      en: 'Recognition & Honors',
      vi: 'Ghi nhận & Thành tích IT',
    },
    tableCols: {
      year: { en: 'Year', vi: 'Năm' },
      honor: { en: 'Recognition', vi: 'Ghi nhận' },
      org: { en: 'Organization · Scope', vi: 'Tổ chức · Lĩnh vực' },
      badge: { en: 'Tag', vi: 'Mã' },
    },
    autoPlay: { en: 'Auto-Cycle', vi: 'Tự động chuyển' },
    paused: { en: 'Paused', vi: 'Đang tạm dừng' },
    prevSlide: { en: 'Previous testimonial', vi: 'Đánh giá trước' },
    nextSlide: { en: 'Next testimonial', vi: 'Đánh giá tiếp theo' },
    deckAria: {
      en: '3D Stacked Testimonials Deck',
      vi: 'Chồng thẻ Đánh giá 3D',
    },
  },
  entertainment: {
    eyebrow: { en: '06 / Entertainment', vi: '06 / Góc Giải trí' },
    bracketTag: { en: '[After-Hours Soundstage]', vi: '[Không gian Thư giãn]' },
    heading: {
      en: 'Music stage & late-night sanctuary.',
      vi: 'Sân khấu âm nhạc & không gian thư giãn.',
    },
    subtitle: {
      en: 'Press play and let the late-night soundtrack flow seamlessly with live synced lyrics.',
      vi: 'Nhấn phát và để giai điệu đêm khuya trôi mượt mà cùng từng câu hát đồng bộ theo nhịp.',
    },
    nowPlaying: { en: 'Now Playing', vi: 'Đang phát' },
    playlist: { en: 'Playlist', vi: 'Danh sách phát' },
    synthBadge: { en: 'Web Audio Synth', vi: 'Web Audio Synth' },
    hqBadge: { en: 'Audio', vi: 'Âm thanh' },
    syncedLyrics: { en: 'Synced Lyrics', vi: 'Lời bài hát đồng bộ' },
    clickToSeek: { en: 'Click any line to seek', vi: 'Chạm vào câu hát để tua' },
    pressPlayLyrics: {
      en: 'Press play to drift with the lyrics',
      vi: 'Nhấn phát để thả trôi cùng lời bài hát',
    },
    play: { en: 'Play', vi: 'Phát' },
    pause: { en: 'Pause', vi: 'Tạm dừng' },
    previous: { en: 'Previous track', vi: 'Bài trước' },
    next: { en: 'Next track', vi: 'Bài tiếp theo' },
    mute: { en: 'Mute', vi: 'Tắt tiếng' },
    unmute: { en: 'Unmute', vi: 'Bật tiếng' },
    jumpToStage: { en: 'Jump to music stage', vi: 'Đi tới trình phát nhạc' },
    lyricsTab: { en: 'Lyrics', vi: 'Lời hát' },
    spectrumTab: { en: 'Spectrum', vi: 'Phổ nhạc' },
    liveSpectrum: { en: 'Live Audio Spectrum', vi: 'Phổ nhạc trực tiếp' },
    paused: { en: 'Paused', vi: 'Tạm dừng' },
    chillMode: { en: 'Chill', vi: 'Nhạc Chill' },
    remixMode: { en: 'Remix', vi: 'Nhạc Remix' },
    remixBeatEngine: {
      en: 'Real-Time Beat Reactive LED',
      vi: 'Đồ thị LED nhảy theo Beat thực',
    },
    beatLedTab: { en: 'Beat LED', vi: 'Beat LED' },
    upNextTab: { en: 'Up Next', vi: 'Danh sách' },
    remixPlaylistLabel: { en: 'Remix Queue', vi: 'Danh sách Remix' },
    bentoTitle: {
      en: 'Beyond the codebase',
      vi: 'Ngoài những dòng code',
    },
  },
  contact: {
    eyebrow: { en: '07 / Contact', vi: '07 / Liên hệ' },
    bracketTag: { en: '[Connect & Collaborate]', vi: '[Kết nối & Hợp tác]' },
    heading: {
      en: 'Let’s build reliable software together.',
      vi: 'Cùng nhau xây dựng sản phẩm công nghệ chất lượng.',
    },
    subtitle: {
      en: 'Open for software engineering opportunities, full-stack collaborations, and technical discussions.',
      vi: 'Sẵn sàng trao đổi về cơ hội việc làm IT, dự án web full-stack và các ý tưởng sản phẩm công nghệ.',
    },
    copyEmail: { en: 'Copy Email', vi: 'Sao chép Email' },
    copied: { en: 'Copied!', vi: 'Đã sao chép!' },
    socialsLabel: { en: 'Social Channels', vi: 'Kênh kết nối cá nhân' },
    formNameLabel: { en: 'Your Name', vi: 'Tên của bạn' },
    formNamePlaceholder: { en: 'Nguyen Van A', vi: 'Nguyễn Văn A' },
    formEmailLabel: { en: 'Email Address', vi: 'Địa chỉ Email' },
    formEmailPlaceholder: { en: 'you@domain.com', vi: 'ban@domain.com' },
    formMessageLabel: { en: 'Project or Message', vi: 'Nội dung trao đổi' },
    formMessagePlaceholder: {
      en: 'Share your project scope, tech stack, or role...',
      vi: 'Chia sẻ mục tiêu dự án, công nghệ hoặc nội dung bạn muốn trao đổi...',
    },
    sendMessage: { en: 'Send Message', vi: 'Gửi Tin Nhắn' },
    sending: { en: 'Sending...', vi: 'Đang gửi...' },
    sendError: {
      en: 'Could not send message. Please try again or email directly.',
      vi: 'Không thể gửi tin nhắn lúc này. Vui lòng thử lại hoặc gửi email trực tiếp.',
    },
    validationRequired: {
      en: 'Please fill in your name, email, and message.',
      vi: 'Vui lòng điền đầy đủ tên, email và nội dung tin nhắn.',
    },
    validationEmail: {
      en: 'Please enter a valid email address.',
      vi: 'Vui lòng nhập địa chỉ email hợp lệ.',
    },
    submittedTitle: {
      en: 'Message received!',
      vi: 'Đã nhận được tin nhắn!',
    },
    submittedBody: {
      en: 'Thanks for reaching out — Duc Anh will reply shortly.',
      vi: 'Cảm ơn bạn đã liên hệ — Đức Anh sẽ phản hồi trong thời gian sớm nhất.',
    },
    sendAnother: { en: 'Send another message', vi: 'Gửi tin nhắn khác' },
    copyright: {
      en: '© 2026 Duc Anh. Crafted with Next.js & TypeScript.',
      vi: '© 2026 Đức Anh. Xây dựng bằng Next.js & TypeScript.',
    },
    replayIntro: { en: 'Replay Intro', vi: 'Xem lại Intro' },
  },
} as const;

export type TranslationsDictionary = typeof TRANSLATIONS;

export function getTranslation(
  entry: { en: string; vi: string },
  language: Language
): string {
  return entry[language];
}
