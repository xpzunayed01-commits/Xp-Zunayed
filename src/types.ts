export enum DownloadCategory {
  EMULATORS = "emulators",
  BOOST = "boost",
  APK = "apk",
  ISO = "iso",
  YOUTUBE_ASSETS = "youtube_assets"
}

export interface User {
  uid: string;
  username: string;
  email: string;
  avatarUrl: string;
  bio?: string;
  createdAt: string;
}

export interface PollOption {
  id: string;
  text: string;
  votesCount: number;
}

export interface CommunityPost {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  title: string;
  type: "text" | "image" | "announcement" | "poll";
  content: string;
  imageUrl?: string;
  likesCount: number;
  commentsCount: number;
  createdAt: string;
  pollOptions?: PollOption[];
  votedOptionId?: string; // which option did the current user vote for
  isPinned?: boolean;
}

export interface Comment {
  id: string;
  postId: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  content: string;
  createdAt: string;
}

export interface DownloadItem {
  id: string;
  title: string;
  category: DownloadCategory;
  thumbnail: string;
  description: string;
  version: string;
  fileSize: string;
  updateDate: string;
  downloadUrl: string;
  downloadsCount: number;
  rating: number;
  features: string[];
  installationGuide: string[];
}

export interface SavedPost {
  id: string;
  postId: string;
  userId: string;
  savedAt: string;
}

export interface SensitivityQuery {
  deviceType: "Mobile" | "PC" | "Tablet";
  pcSpecs?: "Low-end" | "Medium-end" | "High-end";
  emulatorVersion?: string;
  mouseDpi?: string;
  gamingStyle?: "Drag Headshot" | "One Tap" | "Spray Control" | "All-Rounder";
}

export interface SensitivityConfig {
  general: number;
  redDot: number;
  scope2x: number;
  scope4x: number;
  awmScope: number;
  freeLook: number;
  dpiRecommended: string;
  emulatorSettings: {
    resolution: string;
    cores: string;
    ram: string;
    graphicsEngine: string;
    interfaceRenderer: string;
    astcTexture: string;
  };
  additionalTweaks: string[];
}
