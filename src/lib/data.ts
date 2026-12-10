export const chapter = {
  code: "CHN",
  name: "College of Engineering Chengannur",
  shortName: "µLearn CHN",
  fullName: "µLearn College of Engineering Chengannur",
  tagline: "Learn. Build. Rise together.",
  description:
    "A student-led peer learning community powered by GTech µLearn, where curious minds turn ambition into real skills, projects, and impact.",
  about:
    "µLearn CHN is a dynamic community powered by GTech, dedicated to fostering growth through mutual learning. We bring together curious minds to explore new ideas, develop skills, and collaborate on innovative projects. Our community thrives on peer learning, mentorship, and hands-on experiences, empowering individuals to grow both personally and professionally. Join us and be part of a movement that transforms learning into action!",
  joinUrl: "https://app.mulearn.org/register",
  discordUrl: "https://discord.gg/DfnDfBhGha",
  whatsappUrl: "https://whatsapp.com/channel/0029VbDMEP8L7UVdXVisQO31",
  instagramUrl: "https://www.instagram.com/mulearn.chn?igsh=bGdwODd2cTViajBm",
  linkedinUrl: "https://www.linkedin.com/company/gtech-mulearn-cec/",
  email: "gtechmulearncec@gmail.com",
  stats: {
    students: "1090",
    learningCircles: "0",
    interestGroups: "5",
    karma: "643K",
    rank: "7",
  },
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Achievements", href: "#achievements" },
  { label: "Events", href: "#events" },
  { label: "Interest Groups", href: "#interest-groups" },
  { label: "Gallery", href: "#gallery" },
  { label: "Team", href: "#team" },
  { label: "Connect", href: "#connect" },
];

export const highlights = [
  {
    title: "Peer learning",
    text: "Learning circles and small groups where students learn with each other, not alone.",
  },
  {
    title: "Real projects",
    text: "Workshops, hackathons, and build sprints that turn skills into proof of work.",
  },
  {
    title: "Growth mindset",
    text: "A culture that rewards curiosity, consistency, and showing up for the community.",
  },
];

export const events = [
  {
    month: "Apr",
    date: "06-07",
    title: "Build with AI",
    description:
      "A 16-hour AI-powered hackathon where students collaborate, innovate, and transform ideas into real-world solutions.",
    image:
      "https://res.cloudinary.com/dsyus516r/image/upload/v1781766717/aihackathon-1_hi4a32.png",
    tag: "Hackathon",
  },
  {
    month: "Feb",
    date: "26",
    title: "Behind the Hack",
    description:
      "A hands-on learning experience introducing students to cybersecurity fundamentals, ethical hacking, and modern security practices.",
    image:
      "https://res.cloudinary.com/dsyus516r/image/upload/v1781766749/bthwhatsappp_ajgwbu.png",
    tag: "Workshop",
  },
  {
    month: "Feb",
    date: "01-28",
    title: "µment 2.0",
    description:
      "A month-long learning journey where students develop practical skills, work on meaningful projects, and receive mentor guidance.",
    image:
      "https://res.cloudinary.com/dsyus516r/image/upload/v1781767092/mument_insta_1_zrzods.png",
    tag: "Mentorship",
  },
  {
    month: "Aug",
    date: "04-13",
    title: "Build-a-Struct",
    description:
      "A week-long bootcamp where students learn core Data Structures and Algorithms in C through guided sessions and problem-solving.",
    image:
      "https://res.cloudinary.com/dsyus516r/image/upload/v1781766719/Build_a_Struct_img_hdwyy3.jpg",
    tag: "Bootcamp",
  },
];

export type ArchiveEvent = {
  month: string;
  date: string;
  title: string;
  description: string;
  image: string;
};

export const eventArchive: Record<string, ArchiveEvent[]> = {
  "2025-26": [
    {
      month: "Apr",
      date: "6-7",
      title: "Build with AI",
      description:
        "A 16-hour intercollege sprint from Apr 06–Apr 07, 2026, focused on building innovative AI solutions using Google Cloud and Gemini API.",
      image:
        "https://res.cloudinary.com/dsyus516r/image/upload/v1781766717/aihackathon-1_hi4a32.png",
    },
    {
      month: "Mar",
      date: "31",
      title: "Build with AI: Gemini-powered YouTube Summarizer",
      description:
        "A technical workshop on Mar 31, 2026, where students used the Google Gemini API to build and deploy a video summarization tool.",
      image:
        "https://res.cloudinary.com/dsyus516r/image/upload/v1782328439/WhatsApp_Image_2026-06-25_at_00.15.40_zhmzvb.jpg",
    },
    {
      month: "Feb",
      date: "26",
      title: "Behind the Hack",
      description:
        "A hands-on learning experience introducing students to cybersecurity fundamentals, ethical hacking, and modern security practices.",
      image:
        "https://res.cloudinary.com/dsyus516r/image/upload/v1781766749/bthwhatsappp_ajgwbu.png",
    },
    {
      month: "Feb",
      date: "7-8",
      title: "Exodia 3.0",
      description:
        "An all-Kerala technical gala on Feb 07–08, 2026, featuring intensive tracks in Robotics, Computer Vision, and Data Science with Machine Learning.",
      image:
        "https://res.cloudinary.com/dsyus516r/image/upload/v1782328438/WhatsApp_Image_2026-06-25_at_00.14.58_qjgekr.jpg",
    },
    {
      month: "Feb",
      date: "01-28",
      title: "µment 2.0",
      description:
        "A month-long learning journey where students develop practical skills, work on meaningful projects, and receive mentor guidance.",
      image:
        "https://res.cloudinary.com/dsyus516r/image/upload/v1781767092/mument_insta_1_zrzods.png",
    },
    {
      month: "Jan",
      date: "31",
      title: "From Campus to Career",
      description:
        "An online career guidance session held on Jan 31, 2026, featuring Career Coach Remya Girija to discuss professional development and industry expectations.",
      image:
        "https://res.cloudinary.com/dsyus516r/image/upload/v1782328439/From_Campus_to_Career_g3nh1x.jpg",
    },
    {
      month: "Jan",
      date: "15",
      title: "Notion Flow",
      description:
        "A productivity workshop conducted on Jan 15, 2026, to introduce students to workspace organization, task management, and academic workflows.",
      image:
        "https://res.cloudinary.com/dsyus516r/image/upload/v1782328439/Notion_Flow_sduhbn.jpg",
    },
    {
      month: "Jan",
      date: "8",
      title: "Blind Coding",
      description:
        "A pre-event for Exodia 3.0 on Jan 08, 2026, where students tested their logical thinking by coding without screens.",
      image:
        "https://res.cloudinary.com/dsyus516r/image/upload/v1782328438/WhatsApp_Image_2026-06-25_at_00.17.41_n9v1bk.jpg",
    },
    {
      month: "Dec",
      date: "10-20",
      title: "Keyboard Mastery 3.0",
      description:
        "A 10-day online typing challenge from Dec 10–Dec 20, 2025, aimed at improving typing speed, accuracy, and professional discipline.",
      image:
        "https://res.cloudinary.com/dsyus516r/image/upload/v1782328438/WhatsApp_Image_2026-06-25_at_00.16.26_ze0ajs.jpg",
    },
    {
      month: "Aug",
      date: "4-13",
      title: "Build a Struct",
      description:
        "A 7-day intensive workshop on Data Structures held from Aug 04–Aug 13, 2025, for students to strengthen CS foundations through hands-on tasks.",
      image:
        "https://res.cloudinary.com/dsyus516r/image/upload/v1781766719/Build_a_Struct_img_hdwyy3.jpg",
    },
    {
      month: "Jul",
      date: "30",
      title: "Intro to IOT Essentials",
      description:
        "A beginner-friendly session on Jul 30, 2025, covering smart device communication, hardware interaction, and real-world IoT applications.",
      image:
        "https://res.cloudinary.com/dsyus516r/image/upload/v1782328440/Intro_to_IOT_Essentials_zbk6r7.jpg",
    },
    {
      month: "Jul",
      date: "30",
      title: "Basics of Wireframing",
      description:
        "A UI/UX session on Jul 30, 2025, that introduced participants to the fundamentals of interface design and digital layout structuring.",
      image:
        "https://res.cloudinary.com/dsyus516r/image/upload/v1782328439/WhatsApp_Image_2026-06-25_at_00.18.50_1_pebjvz.jpg",
    },
    {
      month: "Jul",
      date: "14",
      title: "Website Redesign",
      description:
        "A web development workshop on Jul 14, 2025, introducing core front-end concepts and redesign methodologies through practical tasks.",
      image:
        "https://res.cloudinary.com/dsyus516r/image/upload/v1782328439/WhatsApp_Image_2026-06-25_at_00.18.50_jghinj.jpg",
    },
  ],
  "2024-25": [
    {
      month: "Mar",
      date: "19",
      title: "Salt Mango Tree",
      description:
        "A casual Discord talk session exploring the theme of failure vs. regret to promote open communication and community connection.",
      image:
        "https://res.cloudinary.com/dsyus516r/image/upload/v1781809616/Salt_Mango_Tree_2_em543t.jpg",
    },
    {
      month: "Mar",
      date: "16",
      title: "Make(Me)2",
      description:
        "An online meme-making competition themed around Women's Day to foster collaborative creativity and social narrative exploration.",
      image:
        "https://res.cloudinary.com/dsyus516r/image/upload/v1781809618/Make_Me_2_ogvrzj.jpg",
    },
    {
      month: "Mar",
      date: "15",
      title: "Change the Look",
      description:
        "A creative poster design challenge that encouraged students to transform existing designs into impactful visual narratives.",
      image:
        "https://res.cloudinary.com/dsyus516r/image/upload/v1781809617/Change_the_Look_vgf0t5.jpg",
    },
    {
      month: "Mar",
      date: "5-6",
      title: "Introduction to Figma",
      description:
        "A two-day offline workshop where participants gained practical design skills through hands-on Figma exercises.",
      image:
        "https://res.cloudinary.com/dsyus516r/image/upload/v1781809621/Introduction_to_Figma_gpxmsf.jpg",
    },
    {
      month: "Feb",
      date: "15-16",
      title: "Exodia'25",
      description:
        "An all-Kerala technical gala featuring specialized stacks in Cyber Security, Chatbot Mastery, and Robotics with IoT.",
      image:
        "https://res.cloudinary.com/dsyus516r/image/upload/v1781809616/Exodia_25_a4cgdd.jpg",
    },
    {
      month: "Feb",
      date: "6",
      title: "Verbattle",
      description:
        "An intellectual debate competition centered on women's empowerment and inclusive dialogue as a precursor to Exodia'25.",
      image:
        "https://res.cloudinary.com/dsyus516r/image/upload/v1781856748/Verbattle_sr0eoa.jpg",
    },
    {
      month: "Jan",
      date: "29-30",
      title: "Karma Fest",
      description:
        "A two-day event introducing students to the µLearn Discord community and the importance of earning Karma Points.",
      image:
        "https://res.cloudinary.com/dsyus516r/image/upload/v1781809616/Karma_Fest_wzsgaf.jpg",
    },
    {
      month: "Jan",
      date: "28",
      title: "Sherlock'D",
      description:
        "An online analytical competition where participants solved complex encryption, audio, and cryptographic challenges.",
      image:
        "https://res.cloudinary.com/dsyus516r/image/upload/v1781856739/Sherlock_D_bsqpjk.jpg",
    },
    {
      month: "Jan",
      date: "9",
      title: "Notion 101",
      description:
        "A hands-on session that introduced students to productivity and workspace management using Notion's diverse features.",
      image:
        "https://res.cloudinary.com/dsyus516r/image/upload/v1781809615/Notion_101_iiae8y.jpg",
    },
  ],
  "2023-24": [
    {
      month: "Dec",
      date: "17",
      title: "Exclusive Weekly Twitch (Dec)",
      description:
        "A motivational year-end session held on December 17, 2024, where Abhaynath T G shared lessons on resilience and self-belief to foster a growth-oriented mindset.",
      image:
        "https://res.cloudinary.com/dsyus516r/image/upload/v1781794002/Exclusive_Weekly_Twitch_lnzeh3.jpg",
    },
    {
      month: "Oct",
      date: "16",
      title: "Salt Mango Tree",
      description:
        "A language enhancement workshop conducted on October 16, 2024, focused on strengthening students' professional communication, expressive writing, and vocabulary.",
      image:
        "https://res.cloudinary.com/dsyus516r/image/upload/v1781794876/Salt_Mango_Tree_duuxa5.jpg",
    },
    {
      month: "Sept",
      date: "10-12",
      title: "TechForge 2.0",
      description:
        "A collaborative three-day initiative from September 10 to 12, 2024, launching a year-long peer-learning ecosystem focused on UI/UX, Arduino, and Flutter.",
      image:
        "https://res.cloudinary.com/dsyus516r/image/upload/v1781794985/TechForge_2.0_ftt9mx.jpg",
    },
    {
      month: "Aug",
      date: "29",
      title: "Keyboard Mastery Level 2",
      description:
        "An advanced, offline typing competition conducted on August 29, 2024, that challenged students to enhance their speed and accuracy through progressively difficult rounds.",
      image:
        "https://res.cloudinary.com/dsyus516r/image/upload/v1781794761/Keyboard_Mastery_Level_2_pcysox.jpg",
    },
    {
      month: "Jun",
      date: "18",
      title: "Exclusive Weekly Twitch",
      description:
        "An interactive online talk session led by P Sathya Narayan on June 18, 2024, designed to inspire students through real-world professional insights and motivational storytelling.",
      image:
        "https://res.cloudinary.com/dsyus516r/image/upload/v1781796937/Exclusive_Weekly_Twitch_2_icomgi.jpg",
    },
    {
      month: "Apr",
      date: "10-30",
      title: "Keyboard Mastery 2.0",
      description:
        "A structured 20-day online program held in April 2024, dedicated to bridging the gap between basic typing familiarity and professional-level proficiency.",
      image:
        "https://res.cloudinary.com/dsyus516r/image/upload/v1781794632/Keyboard_Mastery_2.0_tjqt8n.jpg",
    },
    {
      month: "Feb",
      date: "17-18",
      title: "Exodia'24",
      description:
        "A comprehensive All-Kerala technical event held on February 17 and 18, 2024, featuring expert-led workshops on cutting-edge domains like AI, Cybersecurity, and IoT.",
      image:
        "https://res.cloudinary.com/dsyus516r/image/upload/v1781799196/Exodia_r3sldl.jpg",
    },
  ],
  "2022-23": [
    {
      month: "Sept",
      date: "13-15",
      title: "Postman Student Expert",
      description:
        "A guided training program where students learn API testing, documentation, scripting, and collection management while preparing for the Postman Student Expert certification.",
      image:
        "https://res.cloudinary.com/dsyus516r/image/upload/v1781791520/Postman_Student_Expert_wpxkma.jpg",
    },
  ],
};

export const gallery = [
  "https://res.cloudinary.com/dsyus516r/image/upload/v1793550439/IMG_5086_tm6kwh.jpg",
  "https://res.cloudinary.com/dsyus516r/image/upload/v1793550439/IMG_7789_qyh10e.jpg",
  "https://res.cloudinary.com/dsyus516r/image/upload/v1793550438/IMG_7834_xrr7b7.jpg",
  "https://res.cloudinary.com/dsyus516r/image/upload/v1793550438/IMG_9798_mvknx7.jpg",
  "https://res.cloudinary.com/dsyus516r/image/upload/v1793550438/IMG_7844_lclzmf.jpg",
  "https://res.cloudinary.com/dsyus516r/image/upload/v1793550438/IMG_9803_ixchge.jpg",
];

export const team = [
  {
    name: "Geetha S",
    role: "Staff Advisor",
    image: "https://res.cloudinary.com/dsyus516r/image/upload/v1793550435/geetha_hebv4k.jpg",
  },
  {
    name: "Nithin Jayakumar",
    role: "Campus Lead",
    image: "https://res.cloudinary.com/dsyus516r/image/upload/v1781766715/Nithin_img_b8crqm.jpg",
  },
  {
    name: "Divyalakshmi",
    role: "Campus Co-Lead",
    image: "https://res.cloudinary.com/dctmapb3t/image/upload/v1780429835/actjsiebxpl15u8comlk.jpg",
  },
  {
    name: "Hanin C K",
    role: "Operation Lead",
    image: "https://res.cloudinary.com/dctmapb3t/image/upload/v1780430510/ltdhr7by7zuyz8taisas.jpg",
  },
  {
    name: "Amanul Farhan",
    role: "Technical Lead",
    image: "https://res.cloudinary.com/dsyus516r/image/upload/v1793550435/amanul_ufuaq7.jpg",
  },
  {
    name: "Govind J S",
    role: "Creative Lead",
    image: "https://cdn.jsdelivr.net/gh/AmanulFarhan/mulearn_images@main/webp/govind.webp",
  },
];

export type ExecomMember = {
  name: string;
  role: string;
  image: string;
  bio?: string;
  roleFocus?: string;
  availability?: string;
  muid?: string;
  portfolio?: string;
  linkedin?: string;
  github?: string;
  instagram?: string;
};

export const execomGroups: {
  leadership: ExecomMember[];
  leads: ExecomMember[];
  core: ExecomMember[];
  igLeads: ExecomMember[];
} = {
  leadership: [
    {
      name: "Geetha S",
      role: "Staff Advisor",
      image: "https://res.cloudinary.com/dsyus516r/image/upload/v1793550435/geetha_hebv4k.jpg",
      bio: "",
      portfolio: "",
      linkedin: "",
      github: "",
      instagram: "",
    },
    {
      name: "Nithin Jayakumar",
      role: "Campus Lead",
      image: "https://res.cloudinary.com/dsyus516r/image/upload/v1781766715/Nithin_img_b8crqm.jpg",
      bio: "",
      portfolio: "",
      linkedin: "",
      github: "",
      instagram: "",
    },
    {
      name: "Divyalakshmi",
      role: "Campus Co-Lead",
      image: "https://res.cloudinary.com/dctmapb3t/image/upload/v1780429835/actjsiebxpl15u8comlk.jpg",
      bio: "",
      portfolio: "",
      linkedin: "",
      github: "",
      instagram: "",
    },
  ],
  leads: [
    {
      name: "Hanin C K",
      role: "Operation Lead",
      image: "https://res.cloudinary.com/dctmapb3t/image/upload/v1780430510/ltdhr7by7zuyz8taisas.jpg",
      bio: "",
      portfolio: "",
      linkedin: "",
      github: "",
      instagram: "",
    },
    {
      name: "Govind J S",
      role: "Creative Lead",
      image: "https://cdn.jsdelivr.net/gh/AmanulFarhan/mulearn_images@main/webp/govind.webp",
      bio: "",
      portfolio: "",
      linkedin: "",
      github: "",
      instagram: "",
    },
    {
      name: "Amanul Farhan",
      role: "Technical Lead",
      image: "https://res.cloudinary.com/dsyus516r/image/upload/v1793550435/amanul_ufuaq7.jpg",
      bio: "",
      portfolio: "",
      linkedin: "",
      github: "",
      instagram: "",
    },
    {
      name: "Pavithra A",
      role: "Media Lead",
      image: "https://res.cloudinary.com/dctmapb3t/image/upload/v1780432964/vwzgqokh1xwovxug33yi.jpg",
      bio: "",
      portfolio: "",
      linkedin: "",
      github: "",
      instagram: "",
    },
    {
      name: "Albin Thomas",
      role: "Content Lead",
      image: "https://res.cloudinary.com/dctmapb3t/image/upload/v1780435906/mgj3ua8d0nl84tckwetz.jpg",
      bio: "",
      portfolio: "",
      linkedin: "",
      github: "",
      instagram: "",
    },
  ],
  core: [
    {
      name: "Melwin Shibu Mathew",
      role: "Operation Team",
      image: "https://res.cloudinary.com/dctmapb3t/image/upload/v1780433167/go6lezj2tthikngc5dtc.jpg",
      bio: "",
      portfolio: "",
      linkedin: "",
      github: "",
      instagram: "",
    },
    {
      name: "Sara Shaji",
      role: "Operation Team",
      image: "https://res.cloudinary.com/dctmapb3t/image/upload/v1780433240/zraolggh2kl8ttmvh8ux.jpg",
      bio: "",
      portfolio: "",
      linkedin: "",
      github: "",
      instagram: "",
    },
    {
      name: "Afsal S",
      role: "Design Team",
      image: "https://res.cloudinary.com/dctmapb3t/image/upload/v1780434705/fsruobasrered4p7is3y.png",
      bio: "",
      portfolio: "",
      linkedin: "",
      github: "",
      instagram: "",
    },
    {
      name: "Vismaya Gawri Krishnan",
      role: "Design Team",
      image: "https://res.cloudinary.com/dsyus516r/image/upload/v1781766717/Vismaya_img_e9nuzo.jpg",
      bio: "",
      portfolio: "",
      linkedin: "",
      github: "",
      instagram: "",
    },
    {
      name: "Karthika S",
      role: "Content Team",
      image: "https://res.cloudinary.com/dsyus516r/image/upload/v1781770029/Karthika_img_gpvjgu.jpg",
      bio: "",
      portfolio: "",
      linkedin: "",
      github: "",
      instagram: "",
    },
    {
      name: "Sreelakshmi M",
      role: "Content Team",
      image: "https://res.cloudinary.com/dsyus516r/image/upload/v1783771656/Sreelakshmi_M..jpg_vxr1ex.jpg",
      bio: "",
      portfolio: "",
      linkedin: "",
      github: "",
      instagram: "",
    },
    {
      name: "Parvathy Vinayan",
      role: "Media Team",
      image: "https://res.cloudinary.com/dctmapb3t/image/upload/v1780434014/xptbanvr2czx5c8sdrjp.jpg",
      bio: "",
      portfolio: "",
      linkedin: "",
      github: "",
      instagram: "",
    },
    {
      name: "Brijith K Reji",
      role: "Media Team",
      image: "https://res.cloudinary.com/dctmapb3t/image/upload/v1780434113/usruz9vlrtmgihvjya3r.jpg",
      bio: "",
      portfolio: "",
      linkedin: "",
      github: "",
      instagram: "",
    },
  ],
  igLeads: [
    {
      name: "Adhi Narayan",
      role: "AI Interest Group Lead",
      image: "https://res.cloudinary.com/dctmapb3t/image/upload/v1780434320/naxj9c3neuzsgwojdomq.jpg",
      bio: "",
      portfolio: "",
      linkedin: "",
      github: "",
      instagram: "",
    },
    {
      name: "Al Ameen",
      role: "Design Interest Group Lead",
      image: "https://res.cloudinary.com/dctmapb3t/image/upload/v1780434391/zcfztnktvprpwxeansph.jpg",
      bio: "",
      portfolio: "",
      linkedin: "",
      github: "",
      instagram: "",
    },
    {
      name: "Amal S",
      role: "Cyber Security IG Lead",
      image: "https://res.cloudinary.com/dctmapb3t/image/upload/v1780434577/j4kv1hxwremkcpqqp6ok.jpg",
      bio: "",
      portfolio: "",
      linkedin: "",
      github: "",
      instagram: "",
    },
    {
      name: "Abhiram J",
      role: "Web Interest Group Lead",
      image: "https://res.cloudinary.com/dsyus516r/image/upload/v1781770581/Abhiram_img_nmhnad.jpg",
      bio: "",
      portfolio: "",
      linkedin: "",
      github: "",
      instagram: "",
    },
    {
      name: "Swathy J",
      role: "Entrepreneurship IG Lead",
      image: "https://res.cloudinary.com/dsyus516r/image/upload/v1781777411/Swathy_J_bhxuww.jpg",
      bio: "",
      portfolio: "",
      linkedin: "",
      github: "",
      instagram: "",
    },
  ],
};

export type Achievement = {
  title: string;
  event: string;
  year: string;
  rank: string;
  subtitle: string;
  summary: string;
  note: string;
  image: string;
  alt: string;
};

export const achievements: Achievement[] = [
  {
    title: "Emerging Campus Award 2024",
    event: "µLearn Foundation's Permute",
    year: "2024",
    rank: "10th",
    subtitle: "Securing 10th position in the yearly campus rankings",
    summary:
      "A proud milestone for µLearn CHN — honoured with the Emerging Campus 2024 award at µLearn Foundation's Permute after securing the 10th position in the yearly rankings.",
    note: "This achievement reflects the dedication and collaborative efforts of our entire campus community. Here's to more milestones ahead.",
    image: "/emerging-campus-2024.jpg",
    alt: "µLearn CHN team receiving the Emerging Campus Award 2024 at µLearn Foundation's Permute",
  },
];

export type UpcomingEvent = {
  id: string;
  title: string;
  dateLabel: string;
  tag: string;
  description: string;
  posterUrl?: string;
  rsvpUrl?: string;
  status: "running" | "coming-soon";
};

export const upcomingEvents: UpcomingEvent[] = [];

export type InterestGroupItem = {
  code: string;
  title: string;
  description: string;
  lead: string;
  icon: "ai" | "design" | "cyber" | "web" | "startup";
};

export const interestGroups: InterestGroupItem[] = [
  {
    code: "AI",
    title: "Artificial Intelligence",
    description:
      "Build with models, explore prompt engineering, and learn how to evaluate what you ship.",
    lead: "Adhi Narayan",
    icon: "ai",
  },
  {
    code: "DESIGN",
    title: "UI / UX Design",
    description:
      "Practise wireframing, prototyping in Figma, and giving thoughtful product design feedback.",
    lead: "Al Ameen",
    icon: "design",
  },
  {
    code: "SECURITY",
    title: "Cybersecurity",
    description:
      "Explore security fundamentals, CTFs, ethical hacking, and safe hands-on defence practice.",
    lead: "Amal S",
    icon: "cyber",
  },
  {
    code: "WEB",
    title: "Web Development",
    description:
      "Build modern applications for the web and get peer code feedback on real projects.",
    lead: "Abhiram J",
    icon: "web",
  },
  {
    code: "STARTUPS",
    title: "Entrepreneurship",
    description:
      "Develop ideas, validate campus problems, and practise pitching solutions with peers.",
    lead: "Swathy J",
    icon: "startup",
  },
];

export type InstagramPost = {
  id: string;
  image: string;
  caption: string;
  tag: string;
  kind: "reel" | "carousel" | "post";
  category?: "campus" | "feed";
  likes?: string;
  comments?: string;
  date: string;
  featured?: boolean;
};

export const instagramPosts: InstagramPost[] = [
  {
    id: "community-room",
    image:
      "https://res.cloudinary.com/dsyus516r/image/upload/v1793550439/IMG_5086_tm6kwh.jpg",
    caption:
      "This is what a chapter looks like in motion — whiteboards full, laptops open, and everyone building something they actually care about. No spectators in this room.",
    tag: "Campus life",
    kind: "post",
    category: "campus",
    likes: "458",
    comments: "19",
    date: "2026",
    featured: true,
  },
  {
    id: "build-with-ai",
    image:
      "https://res.cloudinary.com/dsyus516r/image/upload/v1781766717/aihackathon-1_hi4a32.png",
    caption:
      "48 hours. One campus. Teams shipped AI products that actually solve problems — from study companions to campus utilities. Build with AI was a blur of code, coffee, and last-minute demos.",
    tag: "Hackathon",
    kind: "reel",
    category: "feed",
    likes: "1.4K",
    comments: "62",
    date: "Apr 2026",
  },
  {
    id: "behind-the-hack",
    image:
      "https://res.cloudinary.com/dsyus516r/image/upload/v1781766749/bthwhatsappp_ajgwbu.png",
    caption:
      "Behind the Hack — where curiosity meets ethical hacking. Students explored real attack surfaces, learned defence basics, and asked the questions that matter.",
    tag: "Workshop",
    kind: "carousel",
    category: "feed",
    likes: "986",
    comments: "41",
    date: "Feb 2026",
  },
  {
    id: "mument-2",
    image:
      "https://res.cloudinary.com/dsyus516r/image/upload/v1781767092/mument_insta_1_zrzods.png",
    caption:
      "µment 2.0 — a month of mentor-guided building. Small groups, honest feedback, and projects that grew from rough ideas into real proof of work.",
    tag: "Mentorship",
    kind: "carousel",
    category: "feed",
    likes: "742",
    comments: "33",
    date: "Feb 2026",
  },
  {
    id: "build-a-struct",
    image:
      "https://res.cloudinary.com/dsyus516r/image/upload/v1781766719/Build_a_Struct_img_hdwyy3.jpg",
    caption:
      "Build-a-Struct: a week of DSA in C, guided problem-solving, and that moment when pointers finally click.",
    tag: "Bootcamp",
    kind: "post",
    category: "feed",
    likes: "612",
    comments: "24",
    date: "Aug 2025",
  },
  {
    id: "postman-expert",
    image:
      "https://res.cloudinary.com/dsyus516r/image/upload/v1781791520/Postman_Student_Expert_wpxkma.jpg",
    caption:
      "API testing, collections, and scripting — the Postman Student Expert program brought real tooling into the classroom.",
    tag: "Certification",
    kind: "post",
    category: "feed",
    likes: "389",
    comments: "12",
    date: "Sept 2025",
  },
  {
    id: "new-faces",
    image:
      "https://res.cloudinary.com/dsyus516r/image/upload/v1793550439/IMG_7789_qyh10e.jpg",
    caption:
      "New faces, same energy. Welcoming the next wave of curious minds into the chapter.",
    tag: "Campus",
    kind: "post",
    category: "campus",
    likes: "521",
    comments: "17",
    date: "2026",
  },
  {
    id: "peer-learning",
    image:
      "https://res.cloudinary.com/dsyus516r/image/upload/v1793550438/IMG_7834_xrr7b7.jpg",
    caption:
      "Peer learning in motion — study circles, shared notes, and the good kind of peer pressure.",
    tag: "Learning circle",
    kind: "post",
    category: "campus",
    likes: "402",
    comments: "15",
    date: "2026",
  },
  {
    id: "campus-moment-4",
    image:
      "https://res.cloudinary.com/dsyus516r/image/upload/v1793550438/IMG_9798_mvknx7.jpg",
    caption:
      "Snapshots from campus gatherings and student sessions at College of Engineering Chengannur.",
    tag: "Campus Gallery",
    kind: "post",
    category: "campus",
    date: "2026",
  },
  {
    id: "campus-moment-5",
    image:
      "https://res.cloudinary.com/dsyus516r/image/upload/v1793550438/IMG_7844_lclzmf.jpg",
    caption:
      "Collaboration across departments — builders sharing ideas, feedback, and hands-on sessions at CEC.",
    tag: "Campus Gallery",
    kind: "post",
    category: "campus",
    date: "2026",
  },
  {
    id: "campus-moment-6",
    image:
      "https://res.cloudinary.com/dsyus516r/image/upload/v1793550438/IMG_9803_ixchge.jpg",
    caption:
      "Moments from the CHN community — learning in public and growing together on campus.",
    tag: "Campus Gallery",
    kind: "post",
    category: "campus",
    date: "2026",
  },
];
