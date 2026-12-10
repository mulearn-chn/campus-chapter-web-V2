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
  instagramUrl: "https://www.instagram.com/mulearn.chn?igsh=bGdwODd2cTViajBm",
  linkedinUrl: "https://www.linkedin.com/company/gtech-mulearn-cec/",
  email: "gtechmulearncec@gmail.com",
  stats: {
    students: "1090",
    learningCircles: "0",
    interestGroups: "4",
    karma: "643K",
    rank: "7",
  },
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Events", href: "#events" },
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
      date: "7-8",
      title: "Exodia 3.0",
      description:
        "An all-Kerala technical gala on Feb 07–08, 2026, featuring intensive tracks in Robotics, Computer Vision, and Data Science with Machine Learning.",
      image:
        "https://res.cloudinary.com/dsyus516r/image/upload/v1782328438/WhatsApp_Image_2026-06-25_at_00.14.58_qjgekr.jpg",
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
