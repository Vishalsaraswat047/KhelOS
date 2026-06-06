import {
  AthleteProfile,
  StatCardData,
  QuickActionItem,
  ProfileViewer,
  FeedPost,
  PerformanceProgress,
  RadarMetric,
  Opportunity,
  HeatmapRegion,
  TrendingAthlete,
  WearableDevice,
  WearableMetrics,
  CareerMilestone,
  CoachProfile,
  AdminMetrics
} from './types';

// Main Athlete Profile
export const ATHLETE_PROFILE: AthleteProfile = {
  id: "KOS-2026-0892",
  name: "Vishal Saraswat",
  sport: "100m Sprinter",
  category: "Under-17 (U-17)",
  nationality: "India",
  avatarUrl: "/src/assets/images/kos_athlete_vishal_1780148669435.png",
  bannerUrl: "/src/assets/images/kos_stadium_banner_1780148693613.png"
};

// 6 Stat cards 
export const STATS: StatCardData[] = [
  {
    label: "KhelOS Score",
    value: 85.6,
    change: "+2.4 this month",
    isPositive: true,
    iconName: "Zap",
    colorClass: "from-[#0a0a0a] to-[#2a2a2a]",
    tooltipText: "Global credibility index combining performance, fitness metrics, and verified tournament consistency."
  },
  {
    label: "National Rank",
    value: "#12",
    change: "Up 3 spots",
    isPositive: true,
    iconName: "Award",
    colorClass: "from-[#0a0a0a] to-[#2a2a2a]",
    tooltipText: "Official verified national ranking in the U-17 100m division in India."
  },
  {
    label: "State Rank",
    value: "#2",
    change: "Steady",
    isPositive: true,
    iconName: "MapPin",
    colorClass: "from-[#0a0a0a] to-[#2a2a2a]",
    tooltipText: "Verified state ranking in Uttar Pradesh state athletic trials."
  },
  {
    label: "Competitions",
    value: 8,
    change: "6 Podium finishes",
    isPositive: true,
    iconName: "Trophy",
    colorClass: "from-[#0a0a0a] to-[#2a2a2a]",
    tooltipText: "Total digital-passport-verified official tournaments participated in."
  },
  {
    label: "Training Hours",
    value: "142h",
    change: "92% target met",
    isPositive: true,
    iconName: "Activity",
    colorClass: "from-[#0a0a0a] to-[#2a2a2a]",
    tooltipText: "Aggregated smart-wearable synchronized and coach-verified athletic drills."
  },
  {
    label: "Win Rate",
    value: "75%",
    change: "+5% vs last year",
    isPositive: true,
    iconName: "TrendingUp",
    colorClass: "from-[#0a0a0a] to-[#2a2a2a]",
    tooltipText: "Percentage of races finished in podium positions (Top 3)."
  }
];

// Quick Action Card
export const QUICK_ACTIONS: QuickActionItem[] = [
  {
    id: "upload",
    label: "Upload Performance",
    description: "Sync wearable data, video trials, or certificates",
    iconName: "CloudLightning",
    badge: "Auto-Verify",
    badgeColorClass: "bg-[#f1efe9] text-[#0a0a0a] text-xs font-semibold px-2 py-0.5 rounded-full border border-[#e2e0db]"
  },
  {
    id: "competitions",
    label: "Find Competitions",
    description: "Explore state selection trials & open tournaments",
    iconName: "Compass",
    badge: "3 New",
    badgeColorClass: "bg-[#f1efe9] text-[#0a0a0a] text-xs font-semibold px-2 py-0.5 rounded-full border border-[#e2e0db]"
  },
  {
    id: "coach",
    label: "Connect with Coach",
    description: "Get verified remote reviews and custom coaching drills",
    iconName: "Users",
  },
  {
    id: "ai-check",
    label: "AI Performance Check",
    description: "Deep video biomechanics & stride analysis feedback",
    iconName: "Sparkles",
    badge: "Beta",
    badgeColorClass: "bg-[#f1efe9] text-[#0a0a0a] text-xs font-semibold px-2 py-0.5 rounded-full border border-[#e2e0db]"
  }
];

// Profile Viewers
export const PROFILE_VIEWERS: ProfileViewer[] = [
  {
    id: "v1",
    name: "Coach Rahul Verma",
    role: "Head Sprint Coach",
    organization: "National Athletics Academy of India",
    timeAgo: "2 hours ago",
    avatarSeed: "rahul",
    initials: "RV",
    isVerified: true
  },
  {
    id: "v2",
    name: "Neha Kapoor",
    role: "Chief Talent Recruiter",
    organization: "Elite Sports Foundation India",
    timeAgo: "1 day ago",
    avatarSeed: "neha",
    initials: "NK",
    isVerified: true
  },
  {
    id: "v3",
    name: "Sports Excellence India",
    role: "Sponsorship Committee",
    organization: "CSR Sports Fund",
    timeAgo: "2 days ago",
    avatarSeed: "sei",
    initials: "SE",
    isVerified: true
  },
  {
    id: "v4",
    name: "Ananya Rao",
    role: "High-Performance Analyst",
    organization: "Gosports India Foundation",
    timeAgo: "3 days ago",
    avatarSeed: "ananya",
    initials: "AR",
    isVerified: false
  }
];

// Talent Feed Posts
export const INITIAL_POSTS: FeedPost[] = [
  {
    id: "p1",
    authorName: "Vishal Saraswat",
    authorTitle: "100m Sprinter • U-17 • Athlete Profile Verified",
    authorAvatar: "/src/assets/images/kos_athlete_vishal_1780148669435.png",
    timeAgo: "4 hours ago",
    text: "New Personal Best! 🔥 Set an official timing of 10.45s at the UP State Athletics Junior Championship. Feeling faster and stronger than ever. The continuous stride training and AI posture biomechanical feedback on KhelOS really helped correct my launch posture. Massive shoutout to Coach Rahul for the adjustments!",
    imageUrl: "/src/assets/images/kos_sprinter_action_1780148711352.png",
    likes: 248,
    isVerified: true,
    isLikedByUser: false,
    views: 1420,
    comments: [
      { id: "c1", author: "Coach Rahul Verma", text: "Great block clearance today, Vishal! Your ground contact time was down to 0.08s. Let's work on the top-end speed transition next week.", time: "3 hours ago" },
      { id: "c2", author: "Neha Kapoor", text: "Incredible speed, Vishal! Our team at Elite Sports is reviewing your progress. Good luck for the Nationals selection!", time: "2 hours ago" }
    ]
  },
  {
    id: "p2",
    authorName: "Devansh Patil",
    authorTitle: "Javelin Thrower • U-19 • National Gold Medalist",
    authorAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    timeAgo: "1 day ago",
    text: "Pushing limits everyday at the training center. Cleared 78.4m in practice throws today. Focus is on hip-shoulder separation and the final release angle. Standardized tracking on KhelOS keeping me accountable! 💪",
    likes: 182,
    isVerified: true,
    isLikedByUser: false,
    views: 890,
    comments: [
      { id: "c3", author: "Ananya Rao", text: "Brilliant release curve Devansh. The digital twin prediction is aligning perfectly with your growth.", time: "18 hours ago" }
    ]
  }
];

// Sprint performance improvement - Line Chart
export const PERFORMANCE_PROGRESS_DATA: PerformanceProgress[] = [
  { month: "Jan 25", time: 11.20, windStrength: "-0.2 m/s", venue: "State Trials" },
  { month: "Mar 25", time: 11.08, windStrength: "+0.1 m/s", venue: "Inter-School" },
  { month: "Jun 25", time: 10.95, windStrength: "0.0 m/s", venue: "Zonal Meet" },
  { month: "Sep 25", time: 10.82, windStrength: "+0.4 m/s", venue: "National Camp" },
  { month: "Dec 25", time: 10.70, windStrength: "-0.5 m/s", venue: "Junior Cup" },
  { month: "Mar 26", time: 10.58, windStrength: "+0.2 m/s", venue: "All-India Trials" },
  { month: "May 26", time: 10.45, windStrength: "+0.5 m/s", venue: "State Junior Championship" }
];

// Radar chart dimensions
export const RADAR_METRICS: RadarMetric[] = [
  { subject: "Speed", A: 96, fullMark: 100, description: "Reaction time, block clearance, acceleration, and top speed." },
  { subject: "Strength", A: 82, fullMark: 100, description: "Explosive lower-body force, deadlift ratio, and core stability." },
  { subject: "Endurance", A: 78, fullMark: 100, description: "Lactate threshold, maximum aerobic velocity, recovery rate." },
  { subject: "Skill", A: 84, fullMark: 100, description: "Sprint posture, stride frequency, stride length efficiency." },
  { subject: "Game IQ", A: 88, fullMark: 100, description: "Pacing strategy, block mechanics, competitor awareness." },
  { subject: "Consistency", A: 90, fullMark: 100, description: "Standard deviation of timings under various wind conditions." }
];

// Upcoming opportunities across Scholarships, Sponsorships, Academies, Camps, Government, National/International Trials
export const OPPORTUNITIES: Opportunity[] = [
  {
    id: "opp1",
    title: "Reliance Foundation Youth Sports Scholarship",
    organizer: "Reliance Foundation",
    type: "Scholarship",
    deadline: "August 01, 2026",
    reward: "INR 5,00,000/yr Education & Training Support",
    status: "Matches Your Profile"
  },
  {
    id: "opp2",
    title: "Dr. T. Ao National Sports Scholarship",
    organizer: "Ministry of Youth Affairs & Sports, Govt. of India",
    type: "Scholarship",
    deadline: "September 15, 2026",
    reward: "INR 1,00,000/yr for 8 years + Coaching Stipend",
    status: "Apply Now"
  },
  {
    id: "opp3",
    title: "Adidas India Rising Athlete Sponsorship",
    organizer: "Adidas India",
    type: "Sponsorship",
    deadline: "July 10, 2026",
    reward: "Gear Kit + INR 2,50,000 Cash + National Visibility",
    status: "Pre-qualified"
  },
  {
    id: "opp4",
    title: "Pro Kabaddi Junior Talent Endorsement",
    organizer: "Mashal Sports Pvt. Ltd.",
    type: "Sponsorship",
    deadline: "August 20, 2026",
    reward: "1-year endorsement deal + academy trial",
    status: "Apply Now"
  },
  {
    id: "opp5",
    title: "SAI Center of Excellence Residential Academy",
    organizer: "Sports Authority of India (SAI)",
    type: "Academy",
    deadline: "June 30, 2026",
    reward: "Full residential academy admission, Patiala / Bengaluru",
    status: "Pre-registered"
  },
  {
    id: "opp6",
    title: "NSNIS Patiala High Performance Sprint Academy",
    organizer: "Netaji Subhas National Institute of Sports",
    type: "Academy",
    deadline: "July 05, 2026",
    reward: "10-month diploma in sprint coaching & sports science",
    status: "Matches Your Profile"
  },
  {
    id: "opp7",
    title: "Athletics Federation of India National Camp",
    organizer: "Athletics Federation of India",
    type: "Camp",
    deadline: "June 15, 2026",
    reward: "3-week residential camp at Bengaluru SAI Center",
    status: "Apply Now"
  },
  {
    id: "opp8",
    title: "Khelo India Youth Development Camp",
    organizer: "Khelo India (Govt. of India)",
    type: "Camp",
    deadline: "June 28, 2026",
    reward: "Sponsored selection camp + INR 5 lakh/yr for 3 years",
    status: "Matches Your Profile"
  },
  {
    id: "opp9",
    title: "TOPS (Target Olympic Podium Scheme)",
    organizer: "Ministry of Youth Affairs & Sports",
    type: "Government",
    deadline: "Rolling",
    reward: "INR 25-50 lakh/yr funding, foreign training, physio support",
    status: "Eligible Profile"
  },
  {
    id: "opp10",
    title: "National Sports Talent Search Scheme",
    organizer: "Sports Authority of India (SAI)",
    type: "Government",
    deadline: "July 20, 2026",
    reward: "Free SAI hostel, equipment grant, monthly stipend",
    status: "Apply Now"
  },
  {
    id: "opp11",
    title: "Asian Youth Athletics Championship Trials",
    organizer: "AFI & Asian Athletic Association",
    type: "National Trials",
    deadline: "July 24, 2026",
    reward: "Represent India - Fully funded travel & stay",
    status: "Auto-qualified (Top 12)"
  },
  {
    id: "opp12",
    title: "Commonwealth Youth Games Selection",
    organizer: "Commonwealth Games Federation",
    type: "International Trials",
    deadline: "August 12, 2026",
    reward: "Represent India at CYG Trinidad & Tobago 2026",
    status: "Apply Now"
  }
];

// India Heatmap with real state-wise sport specialties
export const HEATMAP_REGIONS: HeatmapRegion[] = [
  { id: "r1", stateName: "Haryana", athletesCount: 120, coords: { x: 38, y: 30 }, topSport: "Wrestling & Boxing" },
  { id: "r2", stateName: "Delhi NCR", athletesCount: 72, coords: { x: 42, y: 34 }, topSport: "Athletics & Shooting" },
  { id: "r3", stateName: "Punjab", athletesCount: 94, coords: { x: 32, y: 25 }, topSport: "Hockey & Athletics" },
  { id: "r4", stateName: "Kerala", athletesCount: 85, coords: { x: 38, y: 86 }, topSport: "Athletics (100m / 200m)" },
  { id: "r5", stateName: "Manipur", athletesCount: 64, coords: { x: 86, y: 42 }, topSport: "Weightlifting & Boxing" },
  { id: "r6", stateName: "Maharashtra", athletesCount: 105, coords: { x: 36, y: 64 }, topSport: "Cricket, Archery & Swimming" },
  { id: "r7", stateName: "Uttar Pradesh", athletesCount: 112, coords: { x: 50, y: 40 }, topSport: "Javelin & Sprints" },
  { id: "r8", stateName: "Karnataka", athletesCount: 78, coords: { x: 38, y: 78 }, topSport: "Swimming & Athletics" },
  { id: "r9", stateName: "Tamil Nadu", athletesCount: 91, coords: { x: 44, y: 84 }, topSport: "Cricket & Kabaddi" },
  { id: "r10", stateName: "Rajasthan", athletesCount: 67, coords: { x: 30, y: 42 }, topSport: "Shooting & Archery" },
  { id: "r11", stateName: "Jharkhand", athletesCount: 48, coords: { x: 65, y: 50 }, topSport: "Football & Hockey" },
  { id: "r12", stateName: "Assam", athletesCount: 41, coords: { x: 80, y: 38 }, topSport: "Football & Archery" }
];

// Trending athletes in platform rankings
export const TRENDING_ATHLETES: TrendingAthlete[] = [
  {
    rank: 1,
    name: "Devansh Patil",
    sport: "Javelin Throw • U-19",
    score: 91.2,
    avatarSeed: "devansh",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    trend: "up"
  },
  {
    rank: 2,
    name: "Priya Sharma",
    sport: "High Jump • U-17",
    score: 88.4,
    avatarSeed: "priya",
    avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    trend: "up"
  },
  {
    rank: 3,
    name: "Rohan Roy",
    sport: "200m Sprint • U-19",
    score: 86.8,
    avatarSeed: "rohan",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    trend: "stable"
  }
];

// 12 Core Modules breakdown for "Product Vision Breakdown" interactive view
export interface ProductModule {
  number: number;
  title: string;
  description: string;
  badge: string;
}

export const PRODUCT_VISION_MODULES: ProductModule[] = [
  {
    number: 1,
    title: "Universal Sports Identity",
    description: "Verified lifelong profile tracing tournaments, career timeline, certificates, and metrics starting from school-level onwards.",
    badge: "Core Protocol"
  },
  {
    number: 2,
    title: "Digital Sports Passport",
    description: "Secured ledger keeping immutable proof of rankings, achievements, medals, and trials. Completely eliminates forged certificates.",
    badge: "Tamper-Proof"
  },
  {
    number: 3,
    title: "AI Talent Intelligence Engine",
    description: "Algorithmic analysis evaluating growth, talent readiness, professional carrier path, and high success indicators.",
    badge: "AI Native"
  },
  {
    number: 4,
    title: "AI Video Performance Analysis",
    description: "Machine-learning pose estimation reviewing runner technique, stride frequency, launch angle, and clearing kinetics.",
    badge: "Real-time Vision"
  },
  {
    number: 5,
    title: "Transparent Selection Engine",
    description: "Fully explainable mathematical scores making athletic trials as fair and open as humanly possible.",
    badge: "Explainable Math"
  },
  {
    number: 6,
    title: "Global Opportunity Network",
    description: "Instant personalized selector mapping connecting grassroot runners automatically to national funding & sponsors.",
    badge: "Matching Protocol"
  },
  {
    number: 7,
    title: "Sports Social Network",
    description: "The 'LinkedIn + Github + Instagram' for high-performance athletes to demonstrate potential to scouts and elite trainers.",
    badge: "Community Hub"
  },
  {
    number: 8,
    title: "Coach Intelligence System",
    description: "Sophisticated remote cohort tracking, tactical performance planners, and regional query selectors for global scout access.",
    badge: "Coaching Suite"
  },
  {
    number: 9,
    title: "National Talent Discovery Grid",
    description: "Consolidates rural school trials, district meets, and academy rosters to discover future Olympic contenders years ahead.",
    badge: "National Infrastructure"
  },
  {
    number: 10,
    title: "Sports Credit Score",
    description: "Calculated from discipline, improvement, consistency, and verified participation, unlocking direct sponsorship payouts.",
    badge: "Fintech Grid"
  },
  {
    number: 11,
    title: "Athlete Digital Twin",
    description: "Interactive predictive simulations of physical biomechanics, fatigue trends, injury risk thresholds, and optimal recoveries.",
    badge: "Science Lab"
  },
  {
    number: 12,
    title: "Global Sports Intelligence Dashboard",
    description: "Command center for national federations to query geographical sports density and track medal pipelines.",
    badge: "Command Center"
  }
];

// ============================================================================
// WEARABLE INTEGRATION HUB
// ============================================================================

export const WEARABLE_DEVICES: WearableDevice[] = [
  {
    id: "wd-samsung",
    brand: "Samsung",
    model: "Galaxy Watch 8",
    connected: true,
    battery: 84,
    lastSyncMinutesAgo: 6,
    firmware: "Wear OS 6.0 (KOS-Agent 4.2)"
  },
  {
    id: "wd-garmin",
    brand: "Garmin",
    model: "Forerunner 965",
    connected: true,
    battery: 62,
    lastSyncMinutesAgo: 18,
    firmware: "Garmin Connect IQ 12.10"
  },
  {
    id: "wd-apple",
    brand: "Apple",
    model: "Apple Watch Series 10",
    connected: false,
    battery: 0,
    lastSyncMinutesAgo: 0,
    firmware: "watchOS 11.4"
  },
  {
    id: "wd-fitbit",
    brand: "Fitbit",
    model: "Charge 6",
    connected: false,
    battery: 0,
    lastSyncMinutesAgo: 0,
    firmware: "Fitbit OS 76.20001"
  }
];

export const WEARABLE_LIVE_METRICS: WearableMetrics = {
  heartRate: 148,
  restingHeartRate: 52,
  hrvMs: 88,
  recoveryScore: 92,
  sleepHours: 7.8,
  sleepScore: 88,
  steps: 14580,
  distanceKm: 12.4,
  calories: 2450,
  trainingLoad: 78,
  vo2Max: 62.4,
  spO2: 98,
  bodyTempC: 36.7
};

// ============================================================================
// CAREER TIMELINE
// ============================================================================

export const CAREER_TIMELINE: CareerMilestone[] = [
  {
    id: "tm-2018",
    year: "2018",
    title: "School Athletics Champion",
    body: "Won the 100m sprint at the Inter-House Senior Secondary Meet, Meerut. First taste of competitive timing with 12.40s.",
    category: "School",
    venue: "Meerut Senior Secondary Boys School",
    result: "Gold - 12.40s"
  },
  {
    id: "tm-2020",
    year: "2020",
    title: "District Athletic Meet Gold",
    body: "Broke into the 11s bracket at the District Athletic Meet, qualifying for state-level trials in Lucknow.",
    category: "District",
    venue: "Meerut District Sports Stadium",
    result: "Gold - 11.18s"
  },
  {
    id: "tm-2022",
    year: "2022",
    title: "UP State Selection Trialist",
    body: "Selected for the Uttar Pradesh State Junior Athletics Pool after clocking 10.92s at the State Trials.",
    category: "State",
    venue: "Lucknow Athletics Track",
    result: "Top 6 - 10.92s"
  },
  {
    id: "tm-2024",
    year: "2024",
    title: "National Junior Federation Cup",
    body: "Took silver at the National Junior Federation Cup held at Pune Athletics Track.",
    category: "National",
    venue: "Pune Athletics Track",
    result: "Silver - 10.82s"
  },
  {
    id: "tm-2025",
    year: "2025",
    title: "State Champion + National Trials Call-up",
    body: "Set a new personal best of 10.45s at the UP State Junior Championship, earning selection to the AFI National Junior Trials camp.",
    category: "National",
    venue: "Lucknow Selection Trials",
    result: "Gold - 10.45s (PB)"
  },
  {
    id: "tm-2026",
    year: "2026",
    title: "AFI Junior National Selection Trials",
    body: "Currently shortlisted for the AFI National Junior Selection Trials in June 2026 for the Asian Youth Athletics Championship squad.",
    category: "International",
    venue: "New Delhi JN Stadium",
    result: "Shortlisted"
  }
];

// ============================================================================
// COACH NETWORK
// ============================================================================

export const COACH_NETWORK: CoachProfile[] = [
  {
    id: "coach-1",
    name: "Coach Rahul Verma",
    initials: "RV",
    sport: "Sprint (100m / 200m)",
    experienceYears: 18,
    city: "Meerut, Uttar Pradesh",
    institution: "Meerut Athletic Club",
    certifications: ["NIS Diploma (Athletics)", "IAAF Level 3 Sprint Coach", "SAI Certified High Performance"],
    athletesTrained: 64,
    rating: 4.9,
    reviews: 142,
    feePerSession: "INR 1,500 / 60 min",
    availability: ["Mon 6:00 AM", "Tue 6:00 AM", "Wed 6:00 AM", "Thu 6:00 AM", "Fri 6:00 AM", "Sat 7:00 AM"],
    bio: "Trained 8 national-level sprinters; current coach of AFI Junior National Camp athletes. Specializes in block clearance, acceleration mechanics, and stride frequency optimization.",
    badges: ["AFI Verified", "Top Rated Sprint Coach", "KhelOS Pro"]
  },
  {
    id: "coach-2",
    name: "Dr. Neeraj Kumar",
    initials: "NK",
    sport: "Sports Science & Recovery",
    experienceYears: 12,
    city: "New Delhi",
    institution: "SAI High Performance Lab",
    certifications: ["PhD Exercise Physiology", "NSCA-CSCS", "Recovery Specialist (IOC Diploma)"],
    athletesTrained: 210,
    rating: 4.8,
    reviews: 87,
    feePerSession: "INR 2,200 / 45 min",
    availability: ["Tue 4:00 PM", "Wed 4:00 PM", "Thu 4:00 PM", "Sat 11:00 AM"],
    bio: "Designs recovery, biomechanics, and VO2 Max plans for SAI-bound athletes. Operates the KhelOS Digital Twin simulations.",
    badges: ["PhD Verified", "SAI Partner", "KhelOS Pro"]
  },
  {
    id: "coach-3",
    name: "Coach Preeti Joshi",
    initials: "PJ",
    sport: "Strength & Conditioning",
    experienceYears: 9,
    city: "Pune, Maharashtra",
    institution: "Balewadi High Performance Club",
    certifications: ["CSCS (NSCA)", "Functional Range Conditioning", "Powerlifting L2"],
    athletesTrained: 88,
    rating: 4.7,
    reviews: 64,
    feePerSession: "INR 1,800 / 60 min",
    availability: ["Mon 5:00 PM", "Wed 5:00 PM", "Fri 5:00 PM", "Sat 6:00 AM"],
    bio: "Specializes in plyometric and lower-limb force development for sprinters. Trained 4 Junior Federation Cup medalists.",
    badges: ["NSCA Verified", "KhelOS Pro"]
  },
  {
    id: "coach-4",
    name: "Coach Anil Mishra",
    initials: "AM",
    sport: "Sprint Mechanics Specialist",
    experienceYears: 22,
    city: "Lucknow, Uttar Pradesh",
    institution: "UP Athletics Association",
    certifications: ["NIS Patiala Diploma", "IAAF Level 4 Sprint", "AFI Senior Coach"],
    athletesTrained: 132,
    rating: 4.9,
    reviews: 198,
    feePerSession: "INR 2,000 / 60 min",
    availability: ["Mon 7:00 AM", "Wed 7:00 AM", "Fri 7:00 AM"],
    bio: "Coached Sushil Kumar-level athletes. Specializes in mid-stride frequency clearance and finishing speed. Two-time Dronacharya Award nominee.",
    badges: ["Dronacharya Nominee", "AFI Senior Coach", "Top Rated"]
  }
];

// ============================================================================
// ADMIN COMMAND CENTER METRICS
// ============================================================================

export const ADMIN_METRICS: AdminMetrics = {
  totalAthletes: 18420,
  activeUsers: 9132,
  verifiedCoaches: 612,
  academies: 84,
  competitions: 218,
  sponsorshipDeals: 47,
  stateGrowth: [
    { stateName: "Uttar Pradesh", athletes: 3210, growth: 18.4 },
    { stateName: "Maharashtra", athletes: 2840, growth: 14.1 },
    { stateName: "Haryana", athletes: 2120, growth: 22.7 },
    { stateName: "Kerala", athletes: 1680, growth: 9.8 },
    { stateName: "Punjab", athletes: 1540, growth: 12.3 },
    { stateName: "Karnataka", athletes: 1390, growth: 16.2 },
    { stateName: "Tamil Nadu", athletes: 1280, growth: 11.4 },
    { stateName: "Rajasthan", athletes: 940, growth: 7.6 },
    { stateName: "Manipur", athletes: 720, growth: 24.5 },
    { stateName: "Delhi NCR", athletes: 1120, growth: 19.8 }
  ],
  liveTrials: [
    { name: "AFI National Junior Selection Trials", date: "Jun 18, 2026", registered: 142 },
    { name: "Reliance Youth Athletics Championships", date: "Jul 05, 2026", registered: 289 },
    { name: "UP State Athletic Selection Meet", date: "Jun 12, 2026", registered: 94 },
    { name: "Asian Youth Athletics Championship Trials", date: "Jul 24, 2026", registered: 218 }
  ]
};

// ============================================================================
// TOURNAMENT DETAILS (full dossier per tournament)
// ============================================================================

export interface TournamentDetails {
  id: string;
  rules: string[];
  ageLimit: string;
  eligibility: string[];
  registrationFee: string;
  venue: {
    name: string;
    city: string;
    state: string;
    trackType: string;
  };
  schedule: { day: string; event: string }[];
  organizers: string[];
  documentsRequired: string[];
  prizeBreakup: { position: string; amount: string }[];
  contactEmail: string;
}

export const TOURNAMENT_DETAILS: Record<string, TournamentDetails> = {
  tour1: {
    id: "tour1",
    rules: [
      "IAAF technical rules apply",
      "Wind reading up to +2.0 m/s permissible",
      "False start = immediate disqualification",
      "Single lane draw for heats; final 8 advance"
    ],
    ageLimit: "Born on or after 1 Jan 2009 (U-17)",
    eligibility: [
      "Verified KhelOS Sports Passport",
      "Top 50 state rank in respective event",
      "Cleared pre-camp medical examination"
    ],
    registrationFee: "Free (AFI-sponsored)",
    venue: {
      name: "Jawaharlal Nehru Stadium",
      city: "New Delhi",
      state: "Delhi",
      trackType: "8-lane Mondo Super X"
    },
    schedule: [
      { day: "Day 1 - Jun 18", event: "Heats 100m U-17 (Boys)" },
      { day: "Day 1 - Jun 18", event: "Semi-finals 100m U-17" },
      { day: "Day 2 - Jun 19", event: "Final 100m U-17 + Medal Ceremony" }
    ],
    organizers: ["Athletics Federation of India", "Sports Authority of India"],
    documentsRequired: [
      "Aadhaar Card (PDF)",
      "DOB certificate (PDF)",
      "KhelOS Verified Passport (auto-attached)",
      "Parent consent form"
    ],
    prizeBreakup: [
      { position: "1st", amount: "INR 1,00,000 + SAI Hostel Invite" },
      { position: "2nd", amount: "INR 75,000" },
      { position: "3rd", amount: "INR 50,000" }
    ],
    contactEmail: "selections@indianathletics.in"
  },
  tour2: {
    id: "tour2",
    rules: [
      "IAAF rules + Reliance Foundation code of conduct",
      "Anti-doping WADA compliant",
      "Live timing on KhelOS dashboard"
    ],
    ageLimit: "Born on or after 1 Jan 2007 (U-19)",
    eligibility: [
      "Verified KhelOS Sports Passport",
      "National ranking Top 100",
      "School/college NOC"
    ],
    registrationFee: "INR 200 (non-refundable)",
    venue: {
      name: "Balewadi High Performance Stadium",
      city: "Pune",
      state: "Maharashtra",
      trackType: "9-lane Beynon BSS-2000"
    },
    schedule: [
      { day: "Day 1 - Jul 5", event: "Heats + Semi-finals" },
      { day: "Day 2 - Jul 6", event: "Finals + Medal Ceremony" }
    ],
    organizers: ["Reliance Foundation Sports", "Maharashtra Athletics Association"],
    documentsRequired: [
      "Aadhaar Card",
      "DOB certificate",
      "KhelOS Verified Passport",
      "School NOC"
    ],
    prizeBreakup: [
      { position: "1st", amount: "INR 2,00,000 + 1-year sponsorship" },
      { position: "2nd", amount: "INR 1,50,000" },
      { position: "3rd", amount: "INR 1,00,000" }
    ],
    contactEmail: "championships@reliancefoundation.org"
  },
  tour3: {
    id: "tour3",
    rules: [
      "UP State Athletics Association rules",
      "District AFI affiliation required"
    ],
    ageLimit: "U-17",
    eligibility: ["UP State domicile", "Verified KhelOS passport"],
    registrationFee: "Free",
    venue: {
      name: "Lucknow Athletics Track",
      city: "Lucknow",
      state: "Uttar Pradesh",
      trackType: "6-lane polyurethane"
    },
    schedule: [
      { day: "Day 1 - Jun 12", event: "Heats + Finals + Medal Ceremony" }
    ],
    organizers: ["UP Athletics Association"],
    documentsRequired: ["Aadhaar", "DOB", "KhelOS passport", "Domicile proof"],
    prizeBreakup: [
      { position: "1st", amount: "State Medal + Federation selection" },
      { position: "2nd", amount: "INR 10,000" },
      { position: "3rd", amount: "INR 5,000" }
    ],
    contactEmail: "selections@upathletics.in"
  },
  tour4: {
    id: "tour4",
    rules: ["Pro Kabaddi Junior Council rules"],
    ageLimit: "U-19",
    eligibility: ["Verified KhelOS passport"],
    registrationFee: "Free",
    venue: {
      name: "Meerut Athletic Academy Gym",
      city: "Meerut",
      state: "Uttar Pradesh",
      trackType: "Indoor mat court"
    },
    schedule: [{ day: "Day 1 - Jul 15", event: "Tactics trials + Selection" }],
    organizers: ["Pro Kabaddi Junior Council"],
    documentsRequired: ["Aadhaar", "DOB", "KhelOS passport"],
    prizeBreakup: [
      { position: "Selected", amount: "Consolidated Academy Slot" }
    ],
    contactEmail: "juniors@prokabaddi.com"
  },
  tour5: {
    id: "tour5",
    rules: ["Wrestling Guild UP rules", "UWW regulations"],
    ageLimit: "U-17",
    eligibility: ["Verified KhelOS passport", "District AFI affiliation"],
    registrationFee: "INR 150",
    venue: {
      name: "Haryana Sonepat Training Ring",
      city: "Sonepat",
      state: "Haryana",
      trackType: "8-mat freestyle ring"
    },
    schedule: [
      { day: "Day 1 - Jun 30", event: "Weigh-in + Trials" },
      { day: "Day 2 - Jul 1", event: "Bouts + Medal Ceremony" }
    ],
    organizers: ["Wrestling Guild Uttar Pradesh"],
    documentsRequired: ["Aadhaar", "DOB", "KhelOS passport", "Medical fitness certificate"],
    prizeBreakup: [
      { position: "1st", amount: "INR 1,00,000 + Medal" },
      { position: "2nd", amount: "INR 50,000" },
      { position: "3rd", amount: "INR 25,000" }
    ],
    contactEmail: "selections@wgup.in"
  }
};
