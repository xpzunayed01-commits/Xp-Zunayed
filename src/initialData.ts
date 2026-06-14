import { DownloadItem, DownloadCategory } from "./types";

export const INITIAL_DOWNLOADS: DownloadItem[] = [
  {
    id: "bluestacks-5-ff",
    title: "BlueStacks 5.12 (Ultra High FPS Edition)",
    category: DownloadCategory.EMULATORS,
    thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=600&auto=format&fit=crop",
    description: "The most stable version of BlueStacks 5 optimized specifically for Free Fire. Emulates high-frequency touch inputs seamlessly. Engineered for 120 FPS gameplay with corrected mouse acceleration issues on low-to-mid end PCs.",
    version: "v5.12.110.1002",
    fileSize: "612 MB",
    updateDate: "2026-05-15",
    downloadUrl: "https://fastdl.bluestacks.com/blue/v5.12.110.1002/bs5_installer.exe",
    downloadsCount: 18450,
    rating: 4.8,
    features: [
      "Custom RAM and CPU core allocation controls",
      "Corrected input polling rate suitable for Free Fire",
      "Pre-loaded smart mapping configurations",
      "Reduced CPU cycle consumption by 30%"
    ],
    installationGuide: [
      "Download the installer file.",
      "Right-click and select 'Run as Administrator'.",
      "Choose extraction path and double-click to install.",
      "Open settings, set CPU=4 cores, RAM=4GB, Engine=Compatibility, Renderer=OpenGL.",
      "Enable High Frame Rates and drag the scale to 240 FPS."
    ]
  },
  {
    id: "ldplayer-9-lite",
    title: "LDPlayer 9 Android Emulator (Low-Lag Build)",
    category: DownloadCategory.EMULATORS,
    thumbnail: "https://images.unsplash.com/photo-1553481187-be93c21490a9?q=80&w=600&auto=format&fit=crop",
    description: "LDPlayer 9 runs on an upgraded kernel with super low-latency graphics. This build features pre-optimized keyboard mappings for Free Fire, perfect for one-tap headshot styles. Highly recommended for PCs with 4GB/8GB RAM.",
    version: "v9.0.45",
    fileSize: "640 MB",
    updateDate: "2026-05-28",
    downloadUrl: "https://encdn.ldmnq.com/download/package/LDPlayer9.exe",
    downloadsCount: 15120,
    rating: 4.7,
    features: [
      "Optimized for 90+ FPS on mid-range graphics cards",
      "Skins and rendering patches loaded",
      "Fixed mouse cursor lock glitch inside Free Fire",
      "High touch-response simulation"
    ],
    installationGuide: [
      "Download the custom executable from the link above.",
      "Launch installer and click 'One-Click Setup'.",
      "Open LDPlayer, enter general settings, set resolution to 1600x900 (DPI 240).",
      "Go to game settings, select 120 FPS high frame rate model."
    ]
  },
  {
    id: "msi-appplayer-4",
    title: "MSI App Player 4.240 (Best Drag & Headshot)",
    category: DownloadCategory.EMULATORS,
    thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=600&auto=format&fit=crop",
    description: "MSI App Player 4.240 is celebrated by professional Bengali competitive players. It contains a uniquely linear Mouse Sensitivity Engine (X & Y axis calibration) which handles mouse drags without micro-stutters or random accelerations.",
    version: "v4.240.15.6200",
    fileSize: "510 MB",
    updateDate: "2026-04-10",
    downloadUrl: "https://download.msi.com/util/MSI_App_Player_4.exe",
    downloadsCount: 22450,
    rating: 4.9,
    features: [
      "Perfect weapon recoil tracking cursor engine",
      "Smooth frame rate delivery on older generations of Intel Core CPUs",
      "No background advertising overlay blocks",
      "High custom root terminal emulator supported"
    ],
    installationGuide: [
      "Install MSI App Player 4.240.",
      "Import the pre-loaded custom sensitivity file (available under booster page).",
      "Keep Windows mouse speed at 6/11 and disable Enhance pointer precision."
    ]
  },
  {
    id: "fps-registry-tweak",
    title: "Windows FPS + Mouse Acceleration Regedit Pack",
    category: DownloadCategory.BOOST,
    thumbnail: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop",
    description: "Our custom Windows registry optimizations (.reg files) that remove Windows mouse acceleration, clear desktop display stutters, and allocate maximal CPU priority to Active Gaming Emulators.",
    version: "v3.1 Stable",
    fileSize: "14 KB",
    updateDate: "2026-06-02",
    downloadUrl: "https://raw.githubusercontent.com/example/files/main/XP_ZUNAYED_FPS_BOOST_V3.zip",
    downloadsCount: 38400,
    rating: 4.9,
    features: [
      "Registry blocks that remove mouse speed deadzones",
      "Disables Windows game bar bloatware telemetry services",
      "Enables GPU Hardware Accelerated Scheduling keys",
      "Optimizes ethernet TCP packet delays for lower ping"
    ],
    installationGuide: [
      "Download and extract the zip file.",
      "Double click 'XP_ZUNAYED_Mouse_Fix.reg' and click Yes to apply.",
      "Double click 'CPU_Priority_Boost.reg' to force maximum priority on emulators.",
      "Restart your computer to apply the modifications."
    ]
  },
  {
    id: "ram-optimizer-script",
    title: "Emulator Heavy RAM Cleaner & Cache Purger",
    category: DownloadCategory.BOOST,
    thumbnail: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=600&auto=format&fit=crop",
    description: "An automated batch script that cleans Windows standby memory lists, purges emulator log directories, releases system file caches, and optimizes virtual page swap files to prevent mid-game FPS drops.",
    version: "v1.4",
    fileSize: "8 KB",
    updateDate: "2026-05-30",
    downloadsCount: 19500,
    rating: 4.6,
    downloadUrl: "https://raw.githubusercontent.com/example/files/main/XP_Zunayed_Cache_Purger.bat",
    features: [
      "Releases cached RAM before launching game",
      "Closes unused Google Chrome/Windows background update processes",
      "Purges active AppData temp logs",
      "Runs instantly in a secure PowerShell prompt"
    ],
    installationGuide: [
      "Save the .bat file to your desktop.",
      "Right-click on 'XP_Zunayed_Cache_Purger.bat' and choose 'Run as Administrator'.",
      "Wait for the terminal command prompt to finish deleting temporary cache logs.",
      "A success message will show. Launch Free Fire and feel the smoothness!"
    ]
  },
  {
    id: "ff-amazon-apk",
    title: "Free Fire Amazon AppStore Version (Smooth FPS)",
    category: DownloadCategory.APK,
    thumbnail: "https://images.unsplash.com/photo-1551103782-8ab07afd45c1?q=80&w=600&auto=format&fit=crop",
    description: "The highly demanded Amazon Appstore build of Free Fire. This build does not check licensing overheads as heavily as the Google Play Store build, producing high-glowing FPS transitions, fewer drops to 30 FPS, and minimal emulator crashes.",
    version: "v1.104.2 (Amazon Build)",
    fileSize: "389 MB",
    updateDate: "2026-06-01",
    downloadUrl: "https://amazon-appstore-apk-dl.example.com/games/freefire-amazon.apk",
    downloadsCount: 42100,
    rating: 4.9,
    features: [
      "Special lightweight optimization for x86/x64 systems",
      "No Google Play Services background resource exhaustion",
      "High headshot response tracking behavior",
      "100% anti-ban safe (official Amazon server file)"
    ],
    installationGuide: [
      "Open your emulator (BlueStacks or LDPlayer).",
      "Click on the 'APK' upload tool button on the side toolbar.",
      "Select 'freefire-amazon.apk' downloaded file.",
      "Allow the installation to complete, open the game, download resources and login."
    ]
  },
  {
    id: "ff-x86-optimized",
    title: "Garena Free Fire x86 Architecture Client",
    category: DownloadCategory.APK,
    thumbnail: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=600&auto=format&fit=crop",
    description: "A specially optimized x86 build of Garena Free Fire compiled specifically to prevent game freezes and audio crackling on PC emulators using Intel/AMD processor chipsets.",
    version: "v1.104.1 (x86 Client)",
    fileSize: "410 MB",
    updateDate: "2026-05-10",
    downloadUrl: "https://garena-ff-x86.example.com/freefire_x86_optimized.apk",
    downloadsCount: 29800,
    rating: 4.8,
    features: [
      "Prevents random game crashes back to emulator desktop",
      "Implements fast rendering loading speeds",
      "Supports native high resolution mappings up to 2K Ultra HD",
      "Optimized custom high ping safety logic"
    ],
    installationGuide: [
      "Uninstall any current Free fire apps in the emulator.",
      "Drag and drop this downloaded x86 APK into LDplayer or SmartGaga.",
      "Wait 2 minutes for the application compilation to finish and start."
    ]
  },
  {
    id: "revi-os-win10",
    title: "ReviOS Windows 10 Gaming ISO Build",
    category: DownloadCategory.ISO,
    thumbnail: "https://images.unsplash.com/photo-1629654297299-c8506221ca97?q=80&w=600&auto=format&fit=crop",
    description: "ReviOS is a custom-tweak Windows 10 operating system designed specifically for competitive gaming. It completely strips down CPU cycles, disables heavy active tracking logs, and removes bloating features to ensure absolute performance output from memory blocks.",
    version: "Windows 10 22H2 (ReviOS June 2026 Edition)",
    fileSize: "3.2 GB",
    updateDate: "2026-06-03",
    downloadUrl: "https://revi.os/windows-10-iso-download-redirect",
    downloadsCount: 16900,
    rating: 4.9,
    features: [
      "Zero background bloatware elements (No Cortana, No Edge Ads)",
      "Reduced CPU process count from 180 to just 48!",
      "Superb gaming engine responsiveness and thread scheduling",
      "Includes ReviOS Playbook for customized setup switches"
    ],
    installationGuide: [
      "Download the ISO file.",
      "Flash the ISO into a USB drive using Rufus utility tool.",
      "Boot into computer bios and install a fresh clean version of ReviOS.",
      "Run the Revision Tool post-installer to configure memory optimization scales."
    ]
  },
  {
    id: "atlas-os-iso",
    title: "AtlasOS Windows 10 Extreme Lite ISO",
    category: DownloadCategory.ISO,
    thumbnail: "https://images.unsplash.com/photo-1596495578065-6e0763fa1141?q=80&w=600&auto=format&fit=crop",
    description: "AtlasOS is a highly trusted, open-source project optimizing Windows. Strips out telemetry, tracking services, and mitigates CPU latency issues on older motherboards. Emulators achieve dramatic increases in multi-core performance tests.",
    version: "Atlas 10 (22H2 Base)",
    fileSize: "2.9 GB",
    updateDate: "2026-05-24",
    downloadUrl: "https://atlasos.net/download-redirect-win10",
    downloadsCount: 14100,
    rating: 4.8,
    features: [
      "Open-source transparency, non-destructive tweaks",
      "Low RAM usage: boots at only 1.1GB RAM consumption",
      "Full Specter and Meltdown mitigation switches to boost older PCs",
      "Unbound network TCP parameters for standard high speeds"
    ],
    installationGuide: [
      "Download standard Windows 10 ISO and burn to USB using Rufus.",
      "Install Windows, run the official AtlasOS playbook script.",
      "The utility script will optimize scheduling queues and strip system processes."
    ]
  },
  {
    id: "gaming-thumbnail-pack",
    title: "Gaming Thumbnail Pack PSD (XP Special Volume)",
    category: DownloadCategory.YOUTUBE_ASSETS,
    thumbnail: "https://images.unsplash.com/photo-1560253023-3ec5d502959f?q=80&w=600&auto=format&fit=crop",
    description: "A premium, fully editable Photoshop PSD file containing premium templates for Free Fire highlight thumbnails. Includes custom 3D gaming fonts, high-contrast glow gradients, weapon PNG assets, and dramatic lighting layers.",
    version: "v2.0 Premium",
    fileSize: "145 MB",
    updateDate: "2026-06-05",
    downloadUrl: "https://drive.google.com/uc?export=download&id=XP_Zunayed_Thumbnail_Pack",
    downloadsCount: 48900,
    rating: 5.0,
    features: [
      "Contains 10 editable layer templates",
      "Glow brush textures and lighting effects included",
      "Beautiful high-contrast thumbnail banners",
      "Fully structured layer names (easy for beginners)"
    ],
    installationGuide: [
      "Download the ZIP and extract it using WinRAR.",
      "Install the custom fonts included in the 'Fonts' folder of the zip first.",
      "Open 'XP_Zunayed_Thumbnail_V2.psd' file inside Adobe Photoshop.",
      "Enable/disable character and color grade folders to custom design your style."
    ]
  },
  {
    id: "neon-streaming-overlay",
    title: "Neon Gaming Overlay Pack for Streamers",
    category: DownloadCategory.YOUTUBE_ASSETS,
    thumbnail: "https://images.unsplash.com/photo-1548685913-fe6574abf144?q=80&w=600&auto=format&fit=crop",
    description: "A collection of beautifully animated OBS scene stream overlays (Starting Soon, Intermission, Live Screen, Ending) rendered in high contrast neon purple and glowing cyan. Custom made to match the XP ZUNAYED brand atmosphere.",
    version: "v1.2",
    fileSize: "85 MB",
    updateDate: "2026-05-18",
    downloadUrl: "https://drive.google.com/uc?export=download&id=XP_Zunayed_Streaming_Overlays",
    downloadsCount: 21300,
    rating: 4.8,
    features: [
      "Includes transparent WebM animated files",
      "Preloaded static PNG frames for low-end stream settings",
      "Editable PSD labels for banner text customization",
      "Social media panel PNG decals included"
    ],
    installationGuide: [
      "Unpack the download using WinRAR.",
      "Open your streaming client (OBS Studio / Streamlabs OBS).",
      "Add a 'Media Source' layer, locate and select the animated WebM files.",
      "Check the 'Loop' checkbox to make animations run continuously."
    ]
  }
];

export const INITIAL_POSTS = [
  {
    id: "post-welcome",
    authorId: "admin-zunayeed",
    authorName: "XP ZUNAYED",
    authorAvatar: "https://api.dicebear.com/7.x/bottts/svg?seed=Zunayed",
    title: "Welcome to XP ZUNAYED Resource Hub! 🎯🚀",
    type: "announcement" as const,
    content: "হ্যালো গেমার্স ভাই বোনেরা! সবাইকে স্বাগত জানাই বাংলাদেশের সবচেয়ে প্রিমিয়াম এবং আধুনিক গেমিং রিসোর্স হাব - XP ZUNAYED-এ। এই প্ল্যাটফর্মে আপনারা পাবেন Free Fire-এর বেস্ট এমুলেটর বুস্ট ফাইলস, ল্যাগ ফিক্স মেথডস, বেস্ট এমুলেটর বিল্ডস এবং এক্সক্লুসিভ ইউটিউব এডিটিং ওভারলে প্যাকস সরাসরি ওয়ান ক্লিকে সেভ করার সুবিধা। আমরা নিয়মিত এখানে হাই-কোয়ালিটি গাইডস এবং ফাইলস শেয়ার করবো। যুক্ত থাকুন এবং চ্যানেল সাবস্ক্রাইব করতে ভুলবেন না! ❤️✌️",
    likesCount: 1540,
    commentsCount: 231,
    createdAt: "2026-06-10T12:00:00Z",
    isPinned: true
  },
  {
    id: "post-poll-emulator",
    authorId: "admin-zunayeed",
    authorName: "XP ZUNAYED",
    authorAvatar: "https://api.dicebear.com/7.x/bottts/svg?seed=Zunayed",
    title: "কোন এমুলেটর-এ আপনারা কারেন্টলি Free Fire খেলছেন? 🎮⌨️",
    type: "poll" as const,
    content: "আমরা আমাদের নেক্সট স্পেশাল অপ্টিমাইজেশন রেজিডি ফাইল তৈরি করার প্রস্তুতি নিচ্ছি! তাই আপনারা সবাই আপনাদের ব্যবহৃত প্রধান এমুলেটর সিলেক্ট করুন যাতে আমরা টিম নিয়ে সেই এমুলেটর-এর রিফাইন্ড বুস্টার রেডি করতে পারি। মূল্যবান ভোটটি দিন!",
    likesCount: 940,
    commentsCount: 420,
    createdAt: "2026-06-09T15:30:00Z",
    pollOptions: [
      { id: "opt-1", text: "BlueStacks 5 (High FPS Build)", votesCount: 540 },
      { id: "opt-2", text: "LDPlayer 9 (Low Lag Build)", votesCount: 310 },
      { id: "opt-3", text: "MSI App Player 4.240", votesCount: 680 },
      { id: "opt-4", text: "SmartGaga / Others", votesCount: 120 }
    ],
    isPinned: false
  },
  {
    id: "post-tips-headshot",
    authorId: "ff_expert_joy",
    authorName: "Joy FF Gamer",
    authorAvatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Joy",
    title: "One-Tap Headshot Secret Trick for 2026 Emulators!",
    type: "text" as const,
    content: "If you feel your crosshair gets stuck in the target's chest, here is the secret: Inside Windows Mouse Settings: Keep Windows Pointer Speed to 6/11. Uncheck 'Enhance Pointer Precision'. Then inside Emulator, make sure your horizontal mouse sensitivity is 1.4, and vertical drag sensitivity is 1.95. Practice pulling down-to-up rapidly in Garena Free Fire Training Ground. Let me know if your performance improves!",
    likesCount: 812,
    commentsCount: 98,
    createdAt: "2026-06-08T09:12:00Z"
  }
];
