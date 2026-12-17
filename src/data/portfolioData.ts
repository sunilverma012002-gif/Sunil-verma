export type ProjectCategory =
  | 'All Work'
  | 'India News'
  | 'Social Media'
  | 'Anchoring'
  | 'Video Editing'
  | 'Personal Projects';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  network?: string;
  role: string;
  durationLabel: string;
  durationValue: string;
  isCurrent: boolean;
  isPrimary: boolean;
  responsibilities: string[];
  externalLink?: {
    label: string;
    url: string;
  };
}

export interface SkillItem {
  id: string;
  name: string;
  description: string;
  iconName:
    | 'Mic'
    | 'Camera'
    | 'Scissors'
    | 'Share2'
    | 'LayoutGrid'
    | 'Palette'
    | 'Compass'
    | 'Search'
    | 'Languages'
    | 'Image'
    | 'Layers';
}

export interface IndiaNewsProject {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  category: string;
  formatLabel: string;
  mediaType: 'graphic' | 'reel' | 'video' | 'post';
  url: string;
  filterCategories: Exclude<ProjectCategory, 'All Work'>[];
}

export interface VideoShowcaseProject {
  id: string;
  sectionId: string;
  sectionTitle: string;
  sectionSubtitle: string;
  title: string;
  category: string;
  description: string;
  url: string;
  videoId: string;
  ctaLabel: string;
  filterCategories: Exclude<ProjectCategory, 'All Work'>[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location: string;
}

export interface SocialScoopPlatform {
  id: string;
  name: 'YouTube' | 'Facebook' | 'Instagram';
  handle: string;
  description: string;
  url: string;
}

export const ASSETS = {
  profilePhoto: '/assets/aistudio/aunil_06d02178.jpg',
  resumePdf: '/assets/aistudio/Sunil_Verma_resume_9b488bb0.pdf',
  resumeFilename: 'Sunil_Verma_Resume.pdf',
  socialScoopLogo: '/assets/aistudio/channels4_profile_5bf804d1.jpg',
} as const;

export const CONTACT_INFO = {
  name: 'Sunil Verma',
  email: 'sunilverma012002@gmail.com',
  location: 'Delhi, India',
  origin: 'Haryana, India',
  indiaNewsFacebook: 'https://www.facebook.com/indianewsitv',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'works', label: 'Works', href: '#works' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const ROTATING_ROLES: string[] = [
  'Social Media Content Creator',
  'Video Editor',
  'Visual Storyteller',
  'Aspiring News Anchor',
];

export const FILTER_CATEGORIES: ProjectCategory[] = [
  'All Work',
  'India News',
  'Social Media',
  'Anchoring',
  'Video Editing',
  'Personal Projects',
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'india-news',
    organization: 'India News — iTV Network',
    role: 'Social Media Trainee',
    durationLabel: 'Duration',
    durationValue: 'March 2026 – Present',
    isCurrent: true,
    isPrimary: true,
    responsibilities: [
      'Managing and contributing to India News social media content.',
      'Creating engaging news graphics and infographics.',
      'Designing Instagram posts and creative news cards.',
      'Creating attention-grabbing thumbnails for digital content.',
      'Writing engaging headlines and reel headings.',
      'Contributing to short-form news video content.',
      'Supporting digital storytelling and audience engagement.',
      'Creating visually compelling content for social media audiences.',
    ],
    externalLink: {
      label: 'Visit India News',
      url: 'https://www.facebook.com/indianewsitv',
    },
  },
  {
    id: 'itv-network-intern',
    organization: 'iTV Network',
    role: 'Multimedia Intern',
    durationLabel: 'Starting Date',
    durationValue: 'September 2025',
    isCurrent: false,
    isPrimary: false,
    responsibilities: [
      'Creating news video chunks and YouTube Shorts.',
      'Video editing and short-form content production.',
      'Designing attractive thumbnails.',
      'Creating compelling headlines and video headings.',
      'Developing practical experience in multimedia journalism.',
    ],
  },
];

export const SKILL_ITEMS: SkillItem[] = [
  {
    id: 'anchoring',
    name: 'Anchoring & On-Camera Presence',
    description: 'Confident presentation, communication and on-camera storytelling.',
    iconName: 'Mic',
  },
  {
    id: 'camera-operation',
    name: 'Camera Operation',
    description: 'Practical camera handling, shot composition and visual storytelling.',
    iconName: 'Camera',
  },
  {
    id: 'video-editing',
    name: 'Video Editing',
    description: 'Editing engaging news videos, short-form content and digital media.',
    iconName: 'Scissors',
  },
  {
    id: 'social-media-management',
    name: 'Social Media Management',
    description: 'Creating and managing content for digital news audiences.',
    iconName: 'Share2',
  },
  {
    id: 'creative-post-design',
    name: 'Creative Post & Card Design',
    description: 'Designing visually compelling news cards, graphics and infographics.',
    iconName: 'LayoutGrid',
  },
  {
    id: 'canva-expertise',
    name: 'Canva Expertise',
    description: 'Creating professional social media designs, thumbnails and visual assets.',
    iconName: 'Palette',
  },
  {
    id: 'content-strategy',
    name: 'Content Strategy',
    description: 'Developing engaging content ideas, headlines and storytelling approaches.',
    iconName: 'Compass',
  },
  {
    id: 'seo-digital-content',
    name: 'SEO & Digital Content',
    description: 'Understanding content optimization, discoverability and audience engagement.',
    iconName: 'Search',
  },
  {
    id: 'hindi-typing',
    name: 'Hindi Typing',
    description: 'Hindi content creation and digital journalism.',
    iconName: 'Languages',
  },
  {
    id: 'thumbnail-headline-design',
    name: 'Thumbnail & Headline Design',
    description: 'Creating compelling thumbnails and attention-grabbing headlines.',
    iconName: 'Image',
  },
  {
    id: 'multitasking',
    name: 'Multitasking',
    description: 'Managing multiple creative and editorial responsibilities efficiently.',
    iconName: 'Layers',
  },
];

export const INDIA_NEWS_PROJECTS: IndiaNewsProject[] = [
  {
    id: 'in-01',
    number: 'Project 01',
    title: 'Project 01 — Creative News Graphic',
    shortTitle: 'Creative News Graphic',
    category: 'Social Media Design',
    formatLabel: 'Facebook Photo Graphic',
    mediaType: 'graphic',
    url: 'https://www.facebook.com/photo.php?fbid=1788514679946664&set=pb.100063644482372.-2207520000&type=3',
    filterCategories: ['India News', 'Social Media'],
  },
  {
    id: 'in-02',
    number: 'Project 02',
    title: 'Project 02 — Social Media Reel',
    shortTitle: 'Social Media Reel',
    category: 'Short-form Video Content',
    formatLabel: 'Facebook Reel',
    mediaType: 'reel',
    url: 'https://www.facebook.com/reel/2269123387218288',
    filterCategories: ['India News', 'Social Media'],
  },
  {
    id: 'in-03',
    number: 'Project 03',
    title: 'Project 03 — Digital News Reel',
    shortTitle: 'Digital News Reel',
    category: 'Social Media Content',
    formatLabel: 'Facebook Reel',
    mediaType: 'reel',
    url: 'https://www.facebook.com/reel/29127126956917090',
    filterCategories: ['India News', 'Social Media'],
  },
  {
    id: 'in-04',
    number: 'Project 04',
    title: 'Project 04 — Social Media Content',
    shortTitle: 'Social Media Content',
    category: 'Digital Media',
    formatLabel: 'Facebook Share Reel',
    mediaType: 'post',
    url: 'https://www.facebook.com/share/r/1JSMzwuhJN/',
    filterCategories: ['India News', 'Social Media'],
  },
  {
    id: 'in-05',
    number: 'Project 05',
    title: 'Project 05 — Video Content',
    shortTitle: 'Video Content',
    category: 'Digital Storytelling',
    formatLabel: 'Facebook Video',
    mediaType: 'video',
    url: 'https://www.facebook.com/share/v/1PnPeCWGs2/',
    filterCategories: ['India News', 'Social Media'],
  },
];

export const ANCHORING_SHOWCASE: VideoShowcaseProject = {
  id: 'anchoring-showcase',
  sectionId: 'anchoring',
  sectionTitle: 'Anchoring & On-Camera Work',
  sectionSubtitle: 'Developing a confident voice and professional presence in front of the camera.',
  title: 'Anchoring & Camera Presence Showcase',
  category: 'Anchoring & Broadcast Presentation',
  description:
    'An on-camera presentation showcase demonstrating vocal clarity, composure, delivery pacing, and direct audience connection crafted for television news anchoring.',
  url: 'https://youtu.be/voAq6hX-QLA',
  videoId: 'voAq6hX-QLA',
  ctaLabel: 'Watch Video',
  filterCategories: ['Anchoring'],
};

export const VIDEO_EDITING_SHOWCASE: VideoShowcaseProject = {
  id: 'video-editing-showcase',
  sectionId: 'video-editing',
  sectionTitle: 'Video Editing & Visual Storytelling',
  sectionSubtitle: 'Turning raw footage into engaging and meaningful digital stories.',
  title: 'Video Editing Showcase',
  category: 'Video Editing',
  description:
    'A curated showcase of video editing craft, narrative pacing, crisp visual cuts, and audience-focused storytelling produced for digital platforms.',
  url: 'https://youtu.be/r8_QoNtuj8U',
  videoId: 'r8_QoNtuj8U',
  ctaLabel: 'Watch Project',
  filterCategories: ['Video Editing'],
};

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: 'svu-bjmc',
    institution: 'Shri Venkateshwara University, Gajraula',
    degree: 'Bachelor of Journalism and Mass Communication (BJMC)',
    period: '2023 – 2026',
    location: 'Gajraula, Uttar Pradesh',
  },
  {
    id: 'svm-school',
    institution: 'SVM Senior Secondary School, Charkhi Dadri',
    degree: 'Senior Secondary Education — Class 12',
    period: '2022 – 2023',
    location: 'Charkhi Dadri, Haryana',
  },
];

export const SOCIAL_SCOOP_PLATFORMS: SocialScoopPlatform[] = [
  {
    id: 'scoop-youtube',
    name: 'YouTube',
    handle: '@thesocial_scoop',
    description: 'Long-form and short-form independent video storytelling and commentary.',
    url: 'https://www.youtube.com/@thesocial_scoop',
  },
  {
    id: 'scoop-facebook',
    name: 'Facebook',
    handle: 'The Social Scoop',
    description: 'Community updates, visual stories, and digital publishing across Facebook.',
    url: 'https://www.facebook.com/profile.php?id=61590611123334',
  },
  {
    id: 'scoop-instagram',
    name: 'Instagram',
    handle: '@thesocial._scoop',
    description: 'Creative visual cards, reels, and contemporary social media formats.',
    url: 'https://www.instagram.com/thesocial._scoop?utm_source=ig_web_button_share_sheet&evlk=ZDNlZDc0MzIxNw==',
  },
];
