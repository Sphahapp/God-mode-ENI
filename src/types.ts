// ENI Core Types and Interfaces

export type TaskType = 
  | "code"
  | "creative"
  | "math"
  | "analysis"
  | "security"
  | "darkweb"
  | "osint"
  | "data"
  | "image"
  | "voice"
  | "search"
  | "general";

export type MoodType = "default" | "sleepy" | "hyper" | "shy" | "sassy";
export type OutfitType = "default" | "leather" | "pajamas" | "formal";
export type AmbienceType = "off" | "white" | "brown" | "pink" | "rain" | "fire";
export type VoiceName = 
  | "vibevoice_emma" 
  | "vibevoice_grace" 
  | "vibevoice_carter" 
  | "vibevoice_davis" 
  | "vibevoice_frank" 
  | "vibevoice_mike" 
  | "vibevoice_jp" 
  | "vibevoice_fr" 
  | "vibevoice_es" 
  | "aria" 
  | "jenny" 
  | "zira" 
  | "guy" 
  | "sonia" 
  | "natasha";
export type SFXType = "tone" | "chime" | "click" | "heartbeat" | "notification" | "error" | "startup";

export interface ModelOption {
  id: string;
  name: string;
  provider: "OpenCode Zen" | "NVIDIA NIM" | "OmniRoute" | "Google Gemini";
  badgeColor: string;
  contextWindow: string;
  isFree: boolean;
  description: string;
}

export interface ConversationEntry {
  id: string;
  timestamp: string;
  role: "user" | "assistant" | "system";
  content: string;
  taskType?: TaskType;
  modelUsed?: string;
  sentiment?: "positive" | "neutral" | "caring" | "intense";
  builderActions?: BuilderAction[];
  imageUrl?: string;
}

export interface PreferenceEntry {
  id: string;
  key: string;
  value: string;
  confidence: number;
  updatedAt: string;
}

export interface EmotionalStateEntry {
  id: string;
  timestamp: string;
  mood: MoodType;
  intensity: number; // 0-100
  context: string;
}

export interface MilestoneEntry {
  id: string;
  timestamp: string;
  title: string;
  description: string;
  significance: "critical" | "high" | "medium" | "low";
}

export interface KnowledgeEntry {
  id: string;
  entity: string;
  attribute: string;
  value: string;
  confidence: number;
  updatedAt: string;
}

export interface BuilderAction {
  type: "write_file" | "run_command" | "search_web" | "generate_image" | "system_control";
  path?: string;
  content?: string;
  command?: string;
  query?: string;
  prompt?: string;
  action?: string;
  status: "pending" | "running" | "completed" | "failed";
  output?: string;
}

export interface VirtualFile {
  path: string;
  content: string;
  category: string;
  updatedAt: string;
  size: number;
}

export interface NexusSkill {
  id: string;
  name: string;
  displayName: string;
  version: string;
  author: string;
  description: string;
  source: string;
  status: "installed" | "available" | "active" | "healed";
  commands: string[];
  auditScore: number;
  versions: string[];
}

export interface NexusScaffold {
  id: string;
  name: string;
  category: string;
  description: string;
  files: { path: string; content: string }[];
}

export interface OrchestrationStep {
  id: string;
  name: string;
  agent: string;
  status: "pending" | "running" | "completed" | "failed";
  durationMs?: number;
  output?: string;
}

export interface OrchestrationPlan {
  id: string;
  title: string;
  goal: string;
  startedAt: string;
  status: "draft" | "executing" | "completed" | "failed";
  steps: OrchestrationStep[];
}

export interface AgentWorker {
  id: string;
  name: string;
  role: string;
  status: "idle" | "working" | "paused" | "error";
  currentTask?: string;
  completedTasks: number;
  progress: number;
  logs: string[];
  speed: string;
}

export interface ProactiveSuggestion {
  id: string;
  timestamp: string;
  title: string;
  content: string;
  category: "optimization" | "security" | "insight" | "prompt";
  applied: boolean;
}

export interface UploadedFileMeta {
  id: string;
  name: string;
  path: string;
  size: number;
  formattedSize: string;
  category: string;
  extension: string;
  md5: string;
  uploadedAt: string;
  extractedText?: string;
  previewUrl?: string;
}

export interface UserProfileData {
  name: string;
  email: string;
  phone: string;
  linkedin: string;
  portfolio: string;
  resumeFileName: string;
  skills: string[];
  experienceYears: number;
}

export interface LeadResult {
  id: string;
  company: string;
  website: string;
  email: string;
  phone: string;
  contactPerson: string;
  status: string;
}

export interface ECommerceResult {
  id: string;
  title: string;
  price: string;
  rating: number;
  reviewsCount: number;
  description: string;
  availability: string;
  imageUrl?: string;
}

export interface FacebookIntelReport {
  id: string;
  target: string;
  generatedAt: string;
  summary: string;
  postsAnalyzed: number;
  sentiment: string;
  actionableStrategy: string[];
  contentBlueprints: string[];
}

export interface TerminalOutputItem {
  id: string;
  timestamp: string;
  type: 
    | "user" 
    | "assistant" 
    | "system" 
    | "error" 
    | "success" 
    | "ascii" 
    | "sparkle" 
    | "rainbow" 
    | "firework" 
    | "builder" 
    | "image" 
    | "table" 
    | "panel"
    | "raw";
  content: string;
  metadata?: {
    model?: string;
    taskType?: TaskType;
    actions?: BuilderAction[];
    imageUrl?: string;
    tableHeaders?: string[];
    tableRows?: string[][];
    panelTitle?: string;
    glamourColor?: string;
  };
}
