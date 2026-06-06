export interface AthleteProfile {
  id: string;
  name: string;
  sport: string;
  category: string;
  nationality: string;
  avatarUrl: string;
  bannerUrl: string;
}

export type AppView =
  | 'landing'
  | 'auth'
  | 'profile-setup'
  | 'dashboard'
  | 'athletes'
  | 'coaches'
  | 'federations'
  | 'pricing';

export type UserRole = 'Athlete' | 'Coach' | 'Scout' | 'Federation';

export type AthleteGender = 'Male' | 'Female' | 'Other';

export type SportDiscipline =
  | '100m Sprint'
  | '200m Sprint'
  | '400m Sprint'
  | 'Long Jump'
  | 'High Jump'
  | 'Javelin Throw'
  | 'Wrestling'
  | 'Kabaddi'
  | 'Football'
  | 'Cricket'
  | 'Swimming'
  | 'Archery'
  | 'Shooting'
  | 'Boxing'
  | 'Hockey';

export type AgeCategory =
  | 'Under-15 (U-15)'
  | 'Under-17 (U-17)'
  | 'Under-19 (U-19)'
  | 'Under-23 (U-23)'
  | 'Senior (Open)';

export type Goal = 'Podium' | 'Scholarship' | 'Sponsorship' | 'Pro Contract' | 'National Team' | 'International Team' | 'Academy Selection' | 'College Recruitment';

export interface UserProfile extends AthleteProfile {
  email: string;
  role: UserRole;
  isOnboarded: boolean;
  createdAt: string;

  dob?: string;
  gender?: AthleteGender;
  city?: string;
  state?: string;
  heightCm?: number;
  weightKg?: number;
  bloodGroup?: string;
  dominantHand?: 'Left' | 'Right';
  jerseyNumber?: string;

  primaryDiscipline?: SportDiscipline;
  secondaryDiscipline?: SportDiscipline;
  trainingYears?: number;
  weeklyTrainingHours?: number;
  academy?: string;
  coachName?: string;

  currentPBs?: { event: string; time: string; date?: string }[];
  bestEvent?: string;
  goals?: Goal[];

  instagram?: string;
  twitter?: string;
  strava?: string;
}

export interface AuthCredentials {
  email: string;
  password: string;
  role?: UserRole;
  fullName?: string;
  sport?: string;
}

export interface StatCardData {
  label: string;
  value: string | number;
  change?: string;
  isPositive?: boolean;
  iconName: string;
  colorClass: string;
  tooltipText: string;
}

export interface QuickActionItem {
  id: string;
  label: string;
  description: string;
  iconName: string;
  badge?: string;
  badgeColorClass?: string;
}

export interface ProfileViewer {
  id: string;
  name: string;
  role: string;
  organization: string;
  timeAgo: string;
  avatarSeed: string; // fallback if needed
  initials: string;
  isVerified: boolean;
}

export interface FeedPost {
  id: string;
  authorName: string;
  authorTitle: string;
  authorAvatar: string;
  timeAgo: string;
  text: string;
  imageUrl?: string;
  likes: number;
  commentsClass?: number;
  comments: Comment[];
  views: number;
  isLikedByUser?: boolean;
  isVerified?: boolean;
}

export interface Comment {
  id: string;
  author: string;
  text: string;
  time: string;
}

export interface PerformanceProgress {
  month: string;
  time: number; // in seconds (e.g. 10.85s)
  windStrength: string;
  venue: string;
}

export interface RadarMetric {
  subject: string;
  A: number;
  fullMark: number;
  description: string;
}

export interface Opportunity {
  id: string;
  title: string;
  organizer: string;
  type:
    | 'Camp'
    | 'Championship'
    | 'Scholarship'
    | 'Trial'
    | 'Sponsorship'
    | 'Academy'
    | 'Government'
    | 'National Trials'
    | 'International Trials';
  deadline: string;
  reward?: string;
  status?: string;
}

export interface HeatmapRegion {
  id: string;
  stateName: string;
  athletesCount: number;
  coords: { x: number; y: number }; // Percentage coords on modular India Map
  topSport: string;
}

export interface TrendingAthlete {
  rank: number;
  name: string;
  sport: string;
  score: number;
  avatarSeed: string;
  avatarUrl?: string;
  trend: 'up' | 'down' | 'stable';
}

export interface WearableDevice {
  id: string;
  brand: 'Samsung' | 'Apple' | 'Fitbit' | 'Garmin' | 'Google Fit' | 'Health Connect';
  model: string;
  connected: boolean;
  battery: number; // 0-100
  lastSyncMinutesAgo: number;
  firmware: string;
}

export interface WearableMetrics {
  heartRate: number; // bpm
  restingHeartRate: number;
  hrvMs: number;
  recoveryScore: number; // 0-100
  sleepHours: number; // decimal
  sleepScore: number; // 0-100
  steps: number;
  distanceKm: number;
  calories: number;
  trainingLoad: number; // 0-100
  vo2Max: number;
  spO2: number; // %
  bodyTempC: number;
}

export interface CareerMilestone {
  id: string;
  year: string;
  title: string;
  body: string;
  category: 'School' | 'District' | 'State' | 'National' | 'International' | 'Award';
  venue?: string;
  result?: string;
}

export interface CoachProfile {
  id: string;
  name: string;
  initials: string;
  sport: string;
  experienceYears: number;
  city: string;
  institution: string;
  certifications: string[];
  athletesTrained: number;
  rating: number; // 0-5
  reviews: number;
  feePerSession: string;
  availability: string[];
  bio: string;
  badges: string[];
}

export interface AdminMetrics {
  totalAthletes: number;
  activeUsers: number;
  verifiedCoaches: number;
  academies: number;
  competitions: number;
  sponsorshipDeals: number;
  stateGrowth: { stateName: string; athletes: number; growth: number }[];
  liveTrials: { name: string; date: string; registered: number }[];
}
