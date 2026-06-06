import { useState, useEffect, useMemo, ComponentType } from 'react';
import {
  ATHLETE_PROFILE,
  INITIAL_POSTS,
  PERFORMANCE_PROGRESS_DATA,
  RADAR_METRICS,
  OPPORTUNITIES,
  CAREER_TIMELINE,
  PROFILE_VIEWERS
} from './data';
import { AthleteProfile, FeedPost, PerformanceProgress, RadarMetric, UserProfile, AppView, AuthCredentials } from './types';
import { useKhelOSUser } from './hooks/useKhelOSUser';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import ProfileSetup from './pages/ProfileSetup';
import ForAthletes from './pages/ForAthletes';
import ForCoaches from './pages/ForCoaches';
import ForFederations from './pages/ForFederations';
import Pricing from './pages/Pricing';
import HeroBanner from './components/HeroBanner';
import TalentFeed from './components/TalentFeed';
import PerformanceTrend from './components/PerformanceTrend';
import ScoreAnalytics from './components/ScoreAnalytics';
import Opportunities from './components/Opportunities';
import ProductVisionModal from './components/ProductVisionModal';
import ProfileVault from './components/ProfileVault';

import SmartwatchIntegration from './components/SmartwatchIntegration';
import AIVideoAnalysis from './components/AIVideoAnalysis';
import TournamentMarketplace from './components/TournamentMarketplace';
import CircleSocialNetwork from './components/CircleSocialNetwork';
import RewardsStore from './components/RewardsStore';
import ShowcaseStudio from './components/ShowcaseStudio';
import TalentDiscoveryMap from './components/TalentDiscoveryMap';
import TalentHeatmap from './components/TalentHeatmap';
import MessagesDiscord from './components/MessagesDiscord';
import ProductionSettings from './components/ProductionSettings';
import CoachesNetwork from './components/CoachesNetwork';
import CareerTimeline from './components/CareerTimeline';
import AdminCommandCenter from './components/AdminCommandCenter';

import { motion, AnimatePresence } from 'motion/react';
import {
  Home,
  User,
  Award,
  Trophy,
  Users,
  Globe,
  Star,
  MessageCircle,
  Search,
  Bell,
  Plus,
  ChevronRight,
  TrendingUp,
  Menu,
  X,
  Sparkles,
  BarChart3,
  Settings,
  Smartphone,
  PenSquare,
  BookOpen,
  Terminal,
  Check,
  Heart,
  ShieldCheck,
  Zap,
  Compass,
  Flame,
  Lock,
  GraduationCap,
  History,
  LogOut,
  Sparkle
} from 'lucide-react';

type TabId =
  | 'Dashboard'
  | 'My Profile'
  | 'Performance'
  | 'Real-time'
  | 'Achievements'
  | 'Career'
  | 'Competitions'
  | 'Opportunities'
  | 'Coaches'
  | 'Circles'
  | 'Rewards'
  | 'Talent Feed'
  | 'Showcase Studio'
  | 'Talent Discovery'
  | 'Analytics'
  | 'Admin'
  | 'Messages'
  | 'Settings';

interface Medal {
  id: string;
  type: string;
  title: string;
  venue: string;
  performance: string;
  year: string;
}

interface Certificate {
  id: string;
  name: string;
  authority: string;
  date: string;
  hash: string;
  verified: boolean;
  type: string;
}

const SEED_LOGS = [
  'KhelOS Universal Identity Node initiated',
  'Sports Passport cryptographically verified for UID KOS-2026-0892',
  'Synchronized wearables data: Garmin Select Active (142 Hrs total)'
];

const COACH_TIPS_BY_SPORT: Record<string, { focus: string; body: string; benefit: string }[]> = {
  sprint: [
    {
      focus: 'Block Drive Angle',
      body: 'Position front starting block to 45 degrees strictly. Enhances starting horizontal drive force vectors by up to 6.2%.',
      benefit: '+6.2% Accel'
    },
    {
      focus: '90° Rigid Elbow Swing',
      body: 'Drive elbows at 90° straight back. Loose wrist structure minimizes shoulder tension during maximal thrust.',
      benefit: 'Saves energy fatigue'
    },
    {
      focus: 'Horizontal Acceleration Zone',
      body: 'Do not stand upright prematurely at the 75m threshold. Keep chin aligned for streamlined aerodynamic slicing.',
      benefit: '-8% Air friction drag'
    },
    {
      focus: 'Stiff Flight Contact Ratio',
      body: 'Focus on striking cleanly against track on full sprint. Restressing balls of feet cuts latency below 90ms.',
      benefit: '+0.14s faster foot tap'
    },
    {
      focus: 'Active Acid Cleansing',
      body: 'Maintain 15-min steady post-meet speed walks. Activates general circulation, scrubbing lactate 2x quicker.',
      benefit: 'Double recovery rate'
    }
  ],
  wrestling: [
    {
      focus: 'Hip Heist Timing',
      body: 'Initiate hip heist on the second whistle. Late initiation forfeits 30% of the gut-wrench exposure window.',
      benefit: '+2 exposure chances'
    },
    {
      focus: 'Grip Tie-up Control',
      body: 'Establish underhook on the tie-up. 87% of high-scoring throws at U-17 level start from underhook control.',
      benefit: '+18% throw rate'
    },
    {
      focus: 'Stance Width 1.5x Shoulder',
      body: 'Maintain stance 1.5x shoulder width. Lowered COM by 4cm reduces single-leg finish by 26%.',
      benefit: 'Cleaner defense'
    }
  ],
  kabaddi: [
    {
      focus: 'Toe Touch Cadence',
      body: 'Hit 3 toe touches in 18 seconds. Cadence is judged by the stopwatch - not the raider’s own perception.',
      benefit: 'Bonus point unlocked'
    },
    {
      focus: 'Cantilever Escape',
      body: 'Practice cantilever escape on the anti. Reaching the midline in 0.8s = super tackle probability +42%.',
      benefit: 'Higher tackle rate'
    }
  ],
  javelin: [
    {
      focus: 'Run-up Consistency',
      body: 'Mark 6 stride checkpoints. Verified run-up timings vary <0.15s when checkpoints are constant.',
      benefit: '+4m release speed'
    },
    {
      focus: 'Block Position 110°',
      body: 'Plant blocking leg at 110° forward lean. Above this, throw distance drops sharply due to premature extension.',
      benefit: '+5% release velocity'
    }
  ],
  long_jump: [
    {
      focus: 'Penultimate Stride Low',
      body: 'Drop the penultimate stride by 12cm. Lowering COM at takeoff extends hang time by 8cm of horizontal travel.',
      benefit: '+8cm distance'
    },
    {
      focus: 'Board Contact Time',
      body: 'Board contact under 110ms. Reactive plyo training reduces impulse decay before flight phase.',
      benefit: 'Cleaner projection'
    }
  ],
  football: [
    {
      focus: 'First Touch Cushion',
      body: 'Cushion the ball 1.5x stride length away from pressure. Reduces dispossession rate by 32% under press.',
      benefit: '+32% retention'
    }
  ],
  cricket: [
    {
      focus: 'Head Stillness',
      body: 'Lock the head position at impact. Head movement >4mm shifts bat path by 6° and drops timing accuracy 24%.',
      benefit: '+24% timing'
    }
  ]
};

function tipsForDiscipline(d?: string) {
  if (!d) return COACH_TIPS_BY_SPORT.sprint;
  if (d.includes('Sprint')) return COACH_TIPS_BY_SPORT.sprint;
  if (d.includes('Wrestling')) return COACH_TIPS_BY_SPORT.wrestling;
  if (d.includes('Kabaddi')) return COACH_TIPS_BY_SPORT.kabaddi;
  if (d.includes('Javelin')) return COACH_TIPS_BY_SPORT.javelin;
  if (d.includes('Long Jump')) return COACH_TIPS_BY_SPORT.long_jump;
  if (d.includes('Football')) return COACH_TIPS_BY_SPORT.football;
  if (d.includes('Cricket')) return COACH_TIPS_BY_SPORT.cricket;
  return COACH_TIPS_BY_SPORT.sprint;
}

const COACH_TIPS = COACH_TIPS_BY_SPORT.sprint;

export default function App() {
  const {
    user,
    view,
    setView,
    createBlankUser,
    loginExistingUser,
    updateUser,
    completeOnboarding,
    exploreAsDemo
  } = useKhelOSUser();

  const [posts, setPosts] = useState<FeedPost[]>(INITIAL_POSTS);
  const [isVisionOpen, setIsVisionOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [activeTab, setActiveTab] = useState<TabId>('Dashboard');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [highlightedCard, setHighlightedCard] = useState<string | null>(null);

  const [systemLogs, setSystemLogs] = useState<string[]>(SEED_LOGS);
  const [showLogs, setShowLogs] = useState(false);

  const [radarMetrics, setRadarMetrics] = useState<RadarMetric[]>(RADAR_METRICS);
  const [performanceData, setPerformanceData] = useState<PerformanceProgress[]>(PERFORMANCE_PROGRESS_DATA);
  const [appliedIds, setAppliedIds] = useState<Record<string, boolean>>({});

  const [perfFormTime, setPerfFormTime] = useState('10.38');
  const [perfFormVenue, setPerfFormVenue] = useState('');
  const [perfFormMonth, setPerfFormMonth] = useState('Jun 26');

  const [claimedRewards, setClaimedRewards] = useState<string[]>([]);
  const [registeredCompetitions, setRegisteredCompetitions] = useState<Record<string, boolean>>({});

  const [medals, setMedals] = useState<Medal[]>([
    { id: 'm1', type: 'Gold Medal', title: 'UP State Athletics Junior Championship (100m)', venue: 'Lucknow Selection Trials', performance: '10.45s', year: '2025' },
    { id: 'm2', type: 'Gold Medal', title: 'All-India Inter-School Sports Meet (100m)', venue: 'New Delhi Athletics Stadium', performance: '10.70s', year: '2025' },
    { id: 'm3', type: 'Silver Medal', title: 'National Junior Federation Cup (100m)', venue: 'Pune Athletics Track', performance: '10.82s', year: '2024' },
    { id: 'm4', type: 'Merit Badge', title: 'AFI High-Potential Selection Trophy', venue: 'Under-17 Grassroot Pool', performance: 'Active Token', year: '2026' }
  ]);

  const [certificates, setCertificates] = useState<Certificate[]>([
    { id: 'c1', name: '100m State Champion Certificate', authority: 'UP Athletic Association', date: '2025-10-12', hash: 'kos:cert:0x93b2a..e198f', verified: true, type: 'Award' },
    { id: 'c2', name: 'AFI National Junior Participation Proof', authority: 'Athletic Federation of India', date: '2025-06-18', hash: 'kos:cert:0xbc22a..5aef2', verified: true, type: 'Participation' },
    { id: 'c3', name: 'Garmin Wearable Telemetry Integrity Audit', authority: 'KhelOS Verification Node', date: '2026-02-14', hash: 'garmin:wearable:uid-142h-ok', verified: true, type: 'Technical' }
  ]);

  const [circleInvites, setCircleInvites] = useState<Record<string, boolean>>({});
  const [customInviteName, setCustomInviteName] = useState('');
  const [customInviteRole, setCustomInviteRole] = useState('Coach');

  const [chatInputText, setChatInputText] = useState('');
  const [activeContactId, setActiveContactId] = useState('v1');
  const [chatHistories, setChatHistories] = useState<Record<string, { sender: string; text: string; time: string }[]>>({
    v1: [
      { sender: 'Coach Rahul Verma', text: 'Excellent start in yesterday\'s trials! Your top-speed phase was outstanding.', time: '10:30 AM' },
      { sender: 'Vishal Saraswat', text: 'Thanks Coach! The block adjustments helped decrease my ground contact delay.', time: '10:35 AM' },
      { sender: 'Coach Rahul Verma', text: 'Agreed. Let\'s practice tomorrow at 6:00 AM. We will review stance compression and stride length ratios.', time: '10:40 AM' }
    ],
    v2: [
      { sender: 'Neha Kapoor', text: 'Hello Vishal, we are impressed by your U-17 100m selection numbers. Do you have training logs verified on KhelOS?', time: 'Yesterday' },
      { sender: 'Vishal Saraswat', text: 'Hi Neha! Yes, all my official trial times are logged securely and Garmin wearables data is synced.', time: 'Yesterday' }
    ],
    v3: [
      { sender: 'Sponsorship Committee', text: 'Your credentials matching request has been submitted. Please upload current performance video links.', time: '2 days ago' }
    ]
  });
  const [invitedViewers, setInvitedViewers] = useState<Record<string, boolean>>({});
  const [trainingHoursAddition, setTrainingHoursAddition] = useState(0);
  const [isWatchConnected, setIsWatchConnected] = useState(true);
  const [dashboardChecklist, setDashboardChecklist] = useState(() => {
    const d = user?.primaryDiscipline ?? '100m Sprint';
    if (d.includes('Sprint'))
      return [
        { id: 'c1', label: '100m acceleration block reps (10x)', checked: true },
        { id: 'c2', label: 'Sync Smartwatch biometrics stream', checked: true },
        { id: 'c3', label: 'Post-workout active lactic clearance', checked: false },
        { id: 'c4', label: 'Diet & protein/fluid macros check', checked: false }
      ];
    if (d.includes('Wrestling'))
      return [
        { id: 'c1', label: 'Hip heist + gut wrench reps (20x)', checked: true },
        { id: 'c2', label: 'Sync Smartwatch biometrics stream', checked: true },
        { id: 'c3', label: 'Cool-down mat work + breath drills', checked: false },
        { id: 'c4', label: 'Weight cut + hydration log', checked: false }
      ];
    if (d.includes('Kabaddi'))
      return [
        { id: 'c1', label: 'Toe touch + raid cadence drill (15 reps)', checked: true },
        { id: 'c2', label: 'Sync Smartwatch biometrics stream', checked: true },
        { id: 'c3', label: 'Anti tackle positioning + recovery', checked: false },
        { id: 'c4', label: 'Lung capacity / breath-hold training', checked: false }
      ];
    return [
      { id: 'c1', label: `${d} technique reps (10x)`, checked: true },
      { id: 'c2', label: 'Sync Smartwatch biometrics stream', checked: true },
      { id: 'c3', label: 'Post-workout cool-down', checked: false },
      { id: 'c4', label: 'Diet & protein/fluid macros check', checked: false }
    ];
  });
  const [activeTipIndex, setActiveTipIndex] = useState(0);

  const profile: AthleteProfile = useMemo(
    () =>
      user ?? {
        ...ATHLETE_PROFILE
      },
    [user]
  );

  const setProfile = (updater: AthleteProfile | ((prev: AthleteProfile) => AthleteProfile)) => {
    const current: AthleteProfile = profile;
    const next = typeof updater === 'function' ? (updater as (p: AthleteProfile) => AthleteProfile)(current) : updater;
    const patch: Partial<UserProfile> = {};
    if (next.name !== current.name) patch.name = next.name;
    if (next.sport !== current.sport) patch.sport = next.sport;
    if (next.category !== current.category) patch.category = next.category;
    if (next.nationality !== current.nationality) patch.nationality = next.nationality;
    if (next.avatarUrl !== current.avatarUrl) patch.avatarUrl = next.avatarUrl;
    if (next.bannerUrl !== current.bannerUrl) patch.bannerUrl = next.bannerUrl;
    updateUser(patch);
  };

  const extendedProfile = useMemo(
    () => ({
      bio:
        user?.role === 'Athlete'
          ? `${user.category} ${user.primaryDiscipline ?? user.sport} from ${user.city ?? 'India'}. Training at ${user.academy ?? 'a KhelOS partner academy'} for ${user.goals?.[0] ?? 'podium'} goals.`
          : `${user?.role ?? 'Sports professional'} · KhelOS verified identity`,
      height: user?.heightCm ? `${user.heightCm} cm` : '—',
      weight: user?.weightKg ? `${user.weightKg} kg` : '—',
      bloodGroup: user?.bloodGroup ?? '—',
      instagram: user?.instagram ?? '',
      twitter: user?.twitter ?? '',
      strava: user?.strava ?? '',
      trainer: user?.coachName ?? 'Not set',
      academy: user?.academy ?? 'Not set'
    }),
    [user]
  );

  const setExtendedProfile = (next: typeof extendedProfile) => {
    if (!user) return;
    const heightMatch = next.height.match(/(\d+)/);
    const weightMatch = next.weight.match(/(\d+)/);
    updateUser({
      heightCm: heightMatch ? parseInt(heightMatch[1], 10) : user.heightCm,
      weightKg: weightMatch ? parseInt(weightMatch[1], 10) : user.weightKg,
      bloodGroup: next.bloodGroup,
      instagram: next.instagram,
      twitter: next.twitter,
      strava: next.strava,
      coachName: next.trainer,
      academy: next.academy
    });
  };

  const overallScore = useMemo(
    () =>
      parseFloat(
        (radarMetrics.reduce((sum, item) => sum + item.A, 0) / radarMetrics.length).toFixed(1)
      ),
    [radarMetrics]
  );

  const addSystemLog = (logText: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setSystemLogs((prev) => [`[${timestamp}] ${logText}`, ...prev].slice(0, 200));
  };

  useEffect(() => {
    if (mobileSidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileSidebarOpen]);

  const handleNavClick = (label: TabId) => {
    setActiveTab(label);
    setMobileSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    addSystemLog(`Rendered page section view: "${label}"`);
  };

  const dynamicStats = useMemo(
    () => {
      const applied = Object.keys(appliedIds).length;
      const competitionsCount = CAREER_TIMELINE.length + applied;
      const podiums = CAREER_TIMELINE.filter((m) =>
        ['Gold', 'Silver', 'Bronze'].some((p) => (m.result ?? '').toLowerCase().includes(p.toLowerCase()))
      ).length + Math.min(applied, 2);
      const podiumRate = competitionsCount > 0 ? Math.round((podiums / competitionsCount) * 100) : 0;

      const years = user?.trainingYears ?? 5;
      const weeklyHrs = user?.weeklyTrainingHours ?? 18;
      const totalHours = years * 52 * weeklyHrs + trainingHoursAddition;
      const targetHours = years * 52 * 24;
      const targetPct = Math.min(Math.round((totalHours / targetHours) * 100), 100);

      const bestPb =
        user?.currentPBs && user.currentPBs.length > 0
          ? user.currentPBs.find((p) => p.event === user.bestEvent) ?? user.currentPBs[0]
          : PERFORMANCE_PROGRESS_DATA[PERFORMANCE_PROGRESS_DATA.length - 1];
      const bestTimeStr = bestPb ? bestPb.time : '—';

      const nationalRank = overallScore > 91 ? '#5' : overallScore > 88 ? '#8' : '#12';
      const stateRank = overallScore > 90 ? '#1' : overallScore > 85 ? '#2' : '#3';
      const nationalChange = overallScore > 88 ? 'Up 3 spots this week' : 'Stable selection pool';
      const stateChange = overallScore > 90 ? `${user?.state ?? 'UP'} Champion status` : `${user?.state ?? 'UP'} selection pool`;

      return [
        {
          label: 'KhelOS Score',
          value: overallScore,
          change: overallScore > 85.6 ? `+${(overallScore - 85.6).toFixed(1)} index gain` : 'Steady index',
          isPositive: true,
          iconName: 'Zap',
          colorClass: 'from-[#0a0a0a] to-[#2a2a2a]',
          tooltipText: 'Global credibility index combining performance, fitness metrics, and verified tournament consistency.'
        },
        {
          label: 'National Rank',
          value: nationalRank,
          change: nationalChange,
          isPositive: true,
          iconName: 'Award',
          colorClass: 'from-[#0a0a0a] to-[#2a2a2a]',
          tooltipText: `Official verified national ranking in the ${user?.category ?? 'U-17'} ${user?.primaryDiscipline ?? '100m Sprint'} division in India.`
        },
        {
          label: 'State Rank',
          value: stateRank,
          change: stateChange,
          isPositive: true,
          iconName: 'MapPin',
          colorClass: 'from-[#0a0a0a] to-[#2a2a2a]',
          tooltipText: `Verified state ranking in ${user?.state ?? 'your home state'} athletic trials.`
        },
        {
          label: 'Competitions',
          value: competitionsCount,
          change: `${podiums} podium finishes`,
          isPositive: true,
          iconName: 'Trophy',
          colorClass: 'from-[#0a0a0a] to-[#2a2a2a]',
          tooltipText: 'Total digital-passport-verified official tournaments participated in.'
        },
        {
          label: 'Best Time',
          value: bestTimeStr,
          change: `${user?.bestEvent ?? '100m Sprint'} · verified`,
          isPositive: true,
          iconName: 'Activity',
          colorClass: 'from-[#0a0a0a] to-[#2a2a2a]',
          tooltipText: `Personal best in ${user?.bestEvent ?? '100m Sprint'} sourced from your currentPBs ledger.`
        },
        {
          label: 'Win Rate',
          value: `${podiumRate}%`,
          change: '+5% vs last year',
          isPositive: true,
          iconName: 'TrendingUp',
          colorClass: 'from-[#0a0a0a] to-[#2a2a2a]',
          tooltipText: 'Percentage of races finished in podium positions (Top 3).'
        }
      ];
    },
    [overallScore, appliedIds, trainingHoursAddition, user]
  );

  const sideNavItems: { label: TabId; icon: ComponentType<{ size?: number; className?: string }>; badge?: string }[] = [
    { label: 'Dashboard', icon: Home },
    { label: 'My Profile', icon: User },
    { label: 'Performance', icon: BarChart3 },
    { label: 'Real-time', icon: Smartphone, badge: 'LIVE' },
    { label: 'Achievements', icon: Award },
    { label: 'Career', icon: History },
    { label: 'Competitions', icon: Trophy },
    { label: 'Opportunities', icon: Users },
    { label: 'Coaches', icon: GraduationCap, badge: 'NEW' },
    { label: 'Circles', icon: Globe },
    { label: 'Rewards', icon: Star },
    { label: 'Talent Feed', icon: Heart, badge: 'NEW' },
    { label: 'Showcase Studio', icon: PenSquare, badge: 'NEW' },
    { label: 'Talent Discovery', icon: Search },
    { label: 'Analytics', icon: TrendingUp },
    { label: 'Admin', icon: ShieldCheck },
    { label: 'Messages', icon: MessageCircle },
    { label: 'Settings', icon: Settings }
  ];

  const filteredPosts = posts.filter(
    (p) =>
      p.authorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.text.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleUpdateProfile = (updated: Partial<AthleteProfile>) => {
    setProfile((prev) => {
      const revised = { ...prev, ...updated };
      addSystemLog(`Updated athlete identity parameters: Name to "${revised.name}"`);
      return revised;
    });
  };

  const handleAddMedal = (newMedal: { id: string; type: string; name?: string; body?: string; title?: string; venue?: string; performance?: string; year?: string }) =>
    setMedals((prev) => [
      ...prev,
      {
        id: newMedal.id,
        type: newMedal.type,
        title: newMedal.title ?? newMedal.name ?? 'Untitled',
        venue: newMedal.venue ?? newMedal.body ?? '',
        performance: newMedal.performance ?? 'Recognized',
        year: newMedal.year ?? new Date().getFullYear().toString()
      }
    ]);
  const handleDeleteMedal = (id: string) => setMedals((prev) => prev.filter((m) => m.id !== id));
  const handleAddCertificate = (newCert: Certificate) => setCertificates((prev) => [...prev, newCert]);
  const handleDeleteCertificate = (id: string) => setCertificates((prev) => prev.filter((c) => c.id !== id));
  const handleUpdateExtendedProfile = (updated: typeof extendedProfile) => setExtendedProfile(updated);

  const handleChangeMetric = (subject: string, value: number) => {
    setRadarMetrics((prev) =>
      prev.map((item) => (item.subject === subject ? { ...item, A: value } : item))
    );
    addSystemLog(`Calibrated dynamic Sports Twin metric: "${subject}" adjusted to ${value}%`);
  };

  const handleNewPerformanceRecord = (month: string, time: number, venue: string) => {
    const newRecord: PerformanceProgress = { month, time, windStrength: '+0.1 m/s', venue };
    setPerformanceData((prev) => [...prev, newRecord]);
    addSystemLog(`Trial logged: Sprint timing of ${time}s recorded at "${venue}". Timeline updated.`);
  };

  const handleApplyAITraining = (gains: Record<string, number>) => {
    setRadarMetrics((prev) =>
      prev.map((item) => {
        if (gains[item.subject] !== undefined) {
          return { ...item, A: Math.min(100, item.A + gains[item.subject]) };
        }
        return item;
      })
    );
    addSystemLog(
      `AI biomechanics corrections applied: Skill gained +${gains['Skill'] || 0}%, Speed improved by +${gains['Speed'] || 0}%. Overall KhelOS Score recalculated.`
    );
  };

  const handleAddTrainingHours = (hours: number) => {
    setTrainingHoursAddition((prev) => prev + hours);
    addSystemLog(`Registered smart-wearable training log: added ${hours} verified activity hours.`);
  };

  const handleApplyOpp = (id: string, title: string, organizer: string) => {
    setAppliedIds((prev) => ({ ...prev, [id]: true }));
    addSystemLog(`Submitted certified registration for "${title}" organized by ${organizer}. Custom ledger receipt generated.`);
  };

  const handleSharePassport = (id: string, name: string) => {
    setInvitedViewers((prev) => ({ ...prev, [id]: true }));
    addSystemLog(`Shared dynamic verified credentials / passport access link with scout: ${name}`);
  };

  const handleLikePost = (postId: string) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id === postId) {
          const isLiked = !p.isLikedByUser;
          return {
            ...p,
            isLikedByUser: isLiked,
            likes: isLiked ? p.likes + 1 : p.likes - 1
          };
        }
        return p;
      })
    );
  };

  const handleAddPost = (newPost: FeedPost) => {
    setPosts((prev) => [newPost, ...prev]);
    addSystemLog(`Published new training activity status: "${newPost.text.substring(0, 30)}..."`);
  };

  const handleAddComment = (postId: string, commentText: string) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id === postId) {
          const newComment = {
            id: `c-${Date.now()}`,
            author: profile.name,
            text: commentText,
            time: 'Just now'
          };
          return { ...p, comments: [...p.comments, newComment] };
        }
        return p;
      })
    );
    addSystemLog(`Added state-verified comment to post ID: ${postId}`);
  };

  const triggerComposeScroll = () => {
    setActiveTab('Talent Feed');
    addSystemLog('Navigated viewpoint context to active Talent Feed page and launched composition creator');
    setTimeout(() => {
      const feedCardEl = document.getElementById('trigger-create-post-header');
      feedCardEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const publisherForm = document.querySelector('form[class*="border-dashed"]');
      if (!publisherForm) {
        feedCardEl?.click();
      }
    }, 250);
  };

  const renderActiveTabContent = () => {
    switch (activeTab) {
      case 'Dashboard':
        return (
          <div className="space-y-6 animate-fadeIn" id="dashboard-tab-view">
            <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
                  <span>Welcome back, {profile.name}</span>
                  <Zap className="h-5 w-5 text-[#0a0a0a]" />
                </h2>
                <p className="text-xs text-slate-500 mt-1 font-medium">
                  KhelOS Professional Sports OS — Operational Hub
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-1 bg-[#f1efe9] border border-[#e2e0db] text-[#0a0a0a] font-extrabold text-[10px] font-mono rounded uppercase tracking-wider">
                  Active Passport: OK
                </span>
                <span className="px-2.5 py-1 bg-[#f1efe9] border border-[#e2e0db] text-[#0a0a0a] font-extrabold text-[10px] font-mono rounded uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0a0a0a] animate-pulse" />
                  Ledger Live
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3.5">
              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm hover:border-[#0a0a0a] transition-colors">
                <span className="text-[10px] uppercase font-black text-slate-400 font-mono tracking-wider block">Khel Score</span>
                <span className="text-2xl font-black text-slate-800 font-mono block mt-1">{Math.round(overallScore * 10)}</span>
                <span className="text-[10px] text-[#0a0a0a] font-bold mt-1 block">Tier 1 Elite</span>
              </div>
              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm hover:border-[#0a0a0a] transition-colors">
                <span className="text-[10px] uppercase font-black text-slate-400 font-mono tracking-wider block">National Rank</span>
                <span className="text-2xl font-black text-[#0a0a0a] font-mono block mt-1">#12 U-17</span>
                <span className="text-[10px] text-slate-500 font-semibold block mt-1">Top 1.5% nationwide</span>
              </div>
              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm hover:border-[#0a0a0a] transition-colors">
                <span className="text-[10px] uppercase font-black text-slate-400 font-mono tracking-wider block">State Rank</span>
                <span className="text-2xl font-black text-[#0a0a0a] font-mono block mt-1">#3 UP</span>
                <span className="text-[10px] text-slate-500 font-bold block mt-1">Meerut Zone Lead</span>
              </div>
              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm hover:border-[#0a0a0a] transition-colors">
                <span className="text-[10px] uppercase font-black text-slate-400 font-mono tracking-wider block">Growth This Month</span>
                <span className="text-2xl font-black text-[#0a0a0a] font-mono block mt-1">+4.2%</span>
                <span className="text-[10px] text-slate-500 font-semibold block mt-1">stride width gains</span>
              </div>
              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm hover:border-[#0a0a0a] transition-colors col-span-2 sm:col-span-1">
                <span className="text-[10px] uppercase font-black text-slate-400 font-mono tracking-wider block">Best Time</span>
                <div className="flex items-center gap-2 mt-2">
                  <svg className="w-20 h-6 shrink-0" viewBox="0 0 100 30" aria-hidden="true">
                    <path d="M 0 25 Q 25 15 50 18 T 100 5" fill="none" stroke="#818cf8" strokeWidth="2.5" />
                    <circle cx="100" cy="5" r="3" fill="#ef4444" />
                  </svg>
                  <span className="text-base font-mono font-black text-slate-800 leading-none">
                  {user?.currentPBs?.find((p) => p.event === user.bestEvent)?.time ?? '—'}
                </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
              <div className="xl:col-span-3 space-y-6">
                <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
                  <div className="text-center pb-4 border-b border-slate-100">
                    <img
                      referrerPolicy="no-referrer"
                      src={profile.avatarUrl}
                      className="w-16 h-16 rounded-full mx-auto object-cover border-2 border-[#e2e0db]0"
                      alt="avatar_snapshot"
                    />
                    <h3 className="text-sm font-extrabold text-slate-800 mt-2 flex items-center justify-center gap-1">
                      <span>{profile.name}</span>
                      <ShieldCheck size={14} className="text-[#0a0a0a] shrink-0" />
                    </h3>
                    <span className="text-[10px] text-[#0a0a0a] bg-[#f1efe9] border border-[#e2e0db] px-2 py-0.5 mt-1 rounded font-mono font-bold uppercase tracking-wider inline-block">
                      {profile.sport}
                    </span>
                  </div>
                  <div className="space-y-3 text-xs font-semibold text-slate-700">
                    <div className="flex justify-between font-mono">
                      <span className="text-slate-500">Khel Score:</span>
                      <span className="text-slate-900 font-bold">{Math.round(overallScore * 10)}/1000</span>
                    </div>
                    <div className="flex justify-between font-mono">
                      <span className="text-slate-500">Position Level:</span>
                      <span className="text-[#0a0a0a] font-black">Tier 1 Elite</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Active Coach:</span>
                      <span className="text-slate-900 font-bold truncate max-w-[130px]">{extendedProfile.trainer}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Affiliation:</span>
                      <span className="text-slate-900 font-bold truncate max-w-[130px]">{extendedProfile.academy}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('My Profile')}
                    className="w-full py-2 bg-slate-900 text-white rounded-xl text-xs font-bold uppercase hover:bg-slate-800 transition"
                  >
                    Manage Sports Resume
                  </button>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
                  <div className="flex items-center justify-between border-b border-[#e2e0db] pb-2">
                    <h4 className="text-[11px] font-black uppercase text-slate-800 flex items-center gap-1.5 tracking-wider">
                      <Flame size={14} className="text-[#0a0a0a] animate-pulse" />
                      <span>Daily Consistency Core</span>
                    </h4>
                    <span className="text-[9px] font-mono font-extrabold text-[#0a0a0a] bg-[#f1efe9] px-2 py-0.5 rounded-full">
                      5 Day Streak
                    </span>
                  </div>
                  <div className="flex justify-between items-center bg-slate-50 p-2 rounded-xl border border-slate-200">
                    {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, idx) => {
                      const isTrained = idx < 5;
                      return (
                        <div key={idx} className="flex flex-col items-center gap-1">
                          <span className="text-[9px] font-mono font-extrabold text-slate-400">{day}</span>
                          <div
                            className={`w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-mono font-bold transition-all ${
                              isTrained
                                ? 'bg-[#0a0a0a] text-white scale-105'
                                : 'bg-slate-200 text-slate-500'
                            }`}
                          >
                            {isTrained ? <Check size={12} strokeWidth={3} /> : '•'}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <div className="space-y-2.5">
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block">Core Drills Checklist</span>
                    <div className="space-y-1.5">
                      {dashboardChecklist.map((item) => (
                        <button
                          key={item.id}
                          onClick={() => {
                            setDashboardChecklist((prev) =>
                              prev.map((c) => (c.id === item.id ? { ...c, checked: !c.checked } : c))
                            );
                            addSystemLog(
                              `${item.checked ? 'Deselected' : 'Checked off'} daily sports target: "${item.label}"`
                            );
                          }}
                          className="w-full flex items-center gap-2.5 text-left text-xs font-semibold hover:bg-slate-50 p-2 rounded-lg transition-all border border-transparent"
                        >
                          <div
                            className={`w-4 h-4 rounded border flex items-center justify-center transition-all shrink-0 ${
                              item.checked
                                ? 'border-[#0a0a0a] bg-[#f1efe9] text-[#0a0a0a]'
                                : 'border-slate-300 bg-white'
                            }`}
                          >
                            {item.checked && <Check size={10} strokeWidth={3.5} />}
                          </div>
                          <span
                            className={`text-[11px] leading-tight transition-all text-left ${
                              item.checked
                                ? 'text-slate-400 line-through font-medium'
                                : 'text-slate-700 font-semibold'
                            }`}
                          >
                            {item.label}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3.5">
                  <div className="flex items-center justify-between border-b border-[#e2e0db] pb-2">
                    <h4 className="text-[11px] font-black uppercase text-slate-800 flex items-center gap-1.5 tracking-wider">
                      <Terminal size={14} className="text-[#0a0a0a]" />
                      <span>Ledger Feed</span>
                    </h4>
                    <div className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0a0a0a] animate-pulse" />
                      <span className="text-[9px] font-mono text-[#0a0a0a] font-extrabold uppercase">Streaming</span>
                    </div>
                  </div>
                  <div className="space-y-2 mt-1 max-h-[160px] overflow-hidden">
                    {systemLogs.slice(0, 3).map((log, index) => {
                      const hasTime = log.startsWith('[');
                      const timePart = hasTime ? log.substring(1, log.indexOf(']')) : 'LOG';
                      const textPart = hasTime ? log.substring(log.indexOf(']') + 2) : log;
                      return (
                        <div
                          key={index}
                          className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl space-y-1 hover:border-slate-300 transition-colors text-left"
                        >
                          <div className="flex items-center justify-between font-mono text-[8px] font-black text-slate-400 uppercase tracking-widest">
                            <span>Verified Entry</span>
                            <span className="text-[#0a0a0a] font-bold">{timePart}</span>
                          </div>
                          <p className="text-[10px] text-slate-700 font-medium leading-normal break-words">{textPart}</p>
                        </div>
                      );
                    })}
                    {systemLogs.length === 0 && (
                      <div className="text-center py-4 text-xs font-semibold text-slate-400">
                        No verified ledger entries in current session.
                      </div>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const consoleEl = document.getElementById('cryptographic-ledger-console');
                      if (consoleEl) {
                        consoleEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        addSystemLog('Navigated viewpoint directly to primary Sports Ledger cryptographic log terminal console');
                      } else {
                        setShowLogs(true);
                        addSystemLog('Opened system sports ledger panel overlay');
                      }
                    }}
                    className="w-full text-center text-[10px] font-black text-slate-500 bg-slate-100 hover:bg-slate-200 py-2 rounded-lg uppercase tracking-wider border border-slate-200 mt-1 transition"
                  >
                    Inspect Sports Ledger
                  </button>
                </div>
              </div>

              <div className="xl:col-span-6 space-y-6">
                <AIVideoAnalysis
                  onAddLog={addSystemLog}
                  onApplyAITraining={handleApplyAITraining}
                  defaultSport={user?.primaryDiscipline}
                />
                <SmartwatchIntegration
                  onAddLog={addSystemLog}
                  onAddTrainingHours={handleAddTrainingHours}
                  isWatchConnected={isWatchConnected}
                  setIsWatchConnected={setIsWatchConnected}
                  compact
                  onNavigateToRealtime={() => {
                    setActiveTab('Real-time');
                    addSystemLog('Opened system Smartwatch & Health Vault stream dashboard');
                  }}
                />
              </div>

              <div className="xl:col-span-3 space-y-5">
                <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
                  <h4 className="text-[11px] font-black uppercase text-[#0a0a0a] tracking-wider">Upcoming Selection Trials</h4>
                  <div className="space-y-3 text-xs leading-normal">
                    <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                      <h5 className="font-extrabold text-slate-800">AFI Junior Federation Cup</h5>
                      <p className="text-[10px] text-slate-500">JLN Stadium New Delhi · June 28 (U-17 track)</p>
                    </div>
                    <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                      <h5 className="font-extrabold text-slate-800">UP Fast-Track Athletics Roster</h5>
                      <p className="text-[10px] text-slate-500">Meerut Stadium Trials · July 12</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('Competitions')}
                    className="w-full text-center text-[10px] font-bold text-[#0a0a0a] bg-[#f1efe9] hover:bg-[#ecebe7] py-1.5 rounded-xl uppercase tracking-wide border border-[#e2e0db]"
                  >
                    Load Selection Marketplaces
                  </button>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
                  <h4 className="text-[11px] font-black uppercase text-[#0a0a0a] tracking-wider">Matched Scholarships</h4>
                  <div className="p-3 bg-gradient-to-br from-slate-900 to-indigo-950 text-white rounded-2xl border border-slate-800 space-y-1 text-xs">
                    <div className="text-[9px] font-mono text-[#525252] font-bold uppercase">Reliance Foundation Elite Grant</div>
                    <p className="font-extrabold mt-1">₹5,00,000 Annual Funding Pool</p>
                    <p className="text-[9px] text-slate-400">Automated match trigger active based on overall score</p>
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
                  <h4 className="text-[11px] font-black uppercase text-slate-500 tracking-wider">Coach Consults & Relays</h4>
                  <div className="space-y-2.5">
                    <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                      <div className="min-w-0">
                        <h5 className="text-slate-800 font-extrabold text-xs">National Camp relay invitation</h5>
                        <p className="text-[9px] text-slate-500">Uttar Pradesh U-17 relay team squad pairings</p>
                      </div>
                      <span className="text-[9px] bg-[#f1efe9] border border-[#e2e0db] text-[#0a0a0a] font-bold px-2 py-0.5 rounded font-mono uppercase shrink-0">
                        Pending
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3.5 relative overflow-hidden">
                  <div className="flex items-center justify-between border-b border-[#e2e0db] pb-2">
                    <h4 className="text-[11px] font-black uppercase text-[#0a0a0a] flex items-center gap-1.5 tracking-wider">
                      <Sparkles size={14} className="text-[#0a0a0a] animate-pulse" />
                      <span>Coaching Smart-Advisor</span>
                    </h4>
                    <span className="text-[9px] font-mono font-black text-[#0a0a0a] bg-[#f1efe9] border border-[#e2e0db] px-1.5 py-0.5 rounded uppercase">
                      AI Powered
                    </span>
                  </div>
                  <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-950 text-white rounded-xl p-4 border border-slate-800 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-1.5 py-0.5 text-[9px] font-mono font-black text-white/70 bg-[#f1efe9]0/20 border border-white/20 rounded uppercase tracking-wider truncate">
                        {(() => {
                          const tips = tipsForDiscipline(user?.primaryDiscipline);
                          return tips[activeTipIndex % tips.length].focus;
                        })()}
                      </span>
                      <span className="text-[9px] font-mono text-white/70 font-extrabold shrink-0">
                        {(() => {
                          const tips = tipsForDiscipline(user?.primaryDiscipline);
                          return tips[activeTipIndex % tips.length].benefit;
                        })()}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-300 leading-relaxed font-medium">
                      &ldquo;{(() => {
                        const tips = tipsForDiscipline(user?.primaryDiscipline);
                        return tips[activeTipIndex % tips.length].body;
                      })()}&rdquo;
                    </p>
                    <div className="pt-1.5 border-t border-white/10 flex items-center justify-between text-[9px] text-slate-400 font-mono">
                      <span>Tactical Focus</span>
                      <span className="text-white/70 font-bold">AFI Match Aligned</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const nextIdx = (activeTipIndex + 1) % COACH_TIPS.length;
                      setActiveTipIndex(nextIdx);
                      addSystemLog(`Cycled Coaching smart-advisor advice for ${user?.primaryDiscipline ?? 'sprint'}: loaded focus target "${tipsForDiscipline(user?.primaryDiscipline)[nextIdx % tipsForDiscipline(user?.primaryDiscipline).length].focus}"`);
                    }}
                    className="w-full flex items-center justify-center gap-1.5 text-center text-[10px] font-extrabold text-[#0a0a0a] bg-[#f1efe9] hover:bg-[#ecebe7] py-2 rounded-xl uppercase tracking-wide border border-[#e2e0db] transition"
                  >
                    <Sparkles size={12} className="text-[#0a0a0a] shrink-0" />
                    <span>Cycle Coaching Focus</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="flex justify-center pt-2">
              <div className="w-full bg-gradient-to-r from-slate-900 to-indigo-950 border border-slate-800 rounded-2xl p-5 text-white shadow-md relative overflow-hidden">
                <div className="absolute right-0 top-0 w-32 h-32 bg-[#f1efe9]0/10 rounded-full blur-2xl" />
                <div className="flex items-start gap-3 relative z-10 text-xs">
                  <div className="h-10 w-10 bg-[#0a0a0a] rounded-xl border border-white/20 flex items-center justify-center text-white/70 shrink-0">
                    <Sparkles className="h-5 w-5 animate-pulse" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-black text-sm tracking-tight">Active Talent Sphere Outreach</h4>
                    <p className="text-[11px] text-white/65 mt-1 leading-relaxed">
                      Your verified high-performance speed metrics place you in the{' '}
                      <span className="text-[#0a0a0a] font-black">
                        Top 1% National {user?.primaryDiscipline ?? 'Sprint'} Bracket
                      </span>
                      . 24 elite recruiters have logged passport access checks on your profile this week.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'Real-time':
        return (
          <div className="space-y-6 animate-fadeIn" id="realtime-tab-view">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
                  <Smartphone className="h-5 w-5 text-[#0a0a0a] animate-pulse" />
                  <span>Real-time Wearables Hub &amp; Health Vault</span>
                </h2>
                <p className="text-xs text-slate-500 mt-0.5 font-medium">
                  Connect smartwatches, authorize sensors, and analyse real-time biometric telemetry stream outputs.
                </p>
              </div>
              <div className="flex items-center gap-2 self-start md:self-center bg-[#f1efe9] border border-[#e2e0db] px-3 py-1.5 rounded-xl">
                <span className="w-2.5 h-2.5 rounded-full bg-[#0a0a0a] animate-pulse" />
                <span className="text-[10px] font-mono text-[#0a0a0a] font-extrabold uppercase">Live Feed Active</span>
              </div>
            </div>
            <SmartwatchIntegration
              onAddLog={addSystemLog}
              onAddTrainingHours={handleAddTrainingHours}
              isWatchConnected={isWatchConnected}
              setIsWatchConnected={setIsWatchConnected}
              compact={false}
            />
          </div>
        );

      case 'My Profile':
        return (
          <div className="space-y-6 animate-fadeIn" id="profile-tab-view">
            <HeroBanner
              profile={profile}
              user={user}
              onUpdateProfile={handleUpdateProfile}
              onOpenVision={() => setIsVisionOpen(true)}
              stats={dynamicStats}
            />
            <ProfileVault
              profile={profile}
              user={user}
              onUpdateProfile={handleUpdateProfile}
              extendedProfile={extendedProfile}
              onUpdateExtendedProfile={handleUpdateExtendedProfile}
              radarMetrics={radarMetrics}
              onChangeMetric={handleChangeMetric}
              overallScore={overallScore}
              medals={medals}
              onAddMedal={handleAddMedal}
              onDeleteMedal={handleDeleteMedal}
              certificates={certificates}
              onAddCertificate={handleAddCertificate}
              onDeleteCertificate={handleDeleteCertificate}
              careerTimeline={CAREER_TIMELINE}
              profileViewers={PROFILE_VIEWERS}
              performanceProgress={PERFORMANCE_PROGRESS_DATA}
              addSystemLog={addSystemLog}
            />
          </div>
        );

      case 'Performance':
        return (
          <div className="space-y-6 animate-fadeIn" id="performance-tab-view">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-[#0a0a0a]" />
                  <span>Sprint Performance Analytics</span>
                </h2>
                <p className="text-xs text-slate-500 mt-0.5 font-medium">
                  Immutable timeline graphs displaying race trials progress in seconds.
                </p>
              </div>
              <div className="bg-[#f1efe9] p-3 rounded-xl border border-[#e2e0db] flex gap-4 text-xs font-bold text-[#0a0a0a]">
                <div>
                  <p className="text-[9px] text-slate-500 font-medium uppercase">Personal Best</p>
                  <p className="text-lg font-black text-[#0a0a0a] mt-0.5">
                    {user?.currentPBs?.find((p) => p.event === user.bestEvent)?.time ?? '—'}
                  </p>
                </div>
                <div className="w-px bg-[#e2e0db] self-stretch" />
                <div>
                  <p className="text-[9px] text-slate-500 font-medium uppercase">Total Trials</p>
                  <p className="text-lg font-black text-[#0a0a0a] mt-0.5">{performanceData.length} Runs</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <h3 className="text-xs font-black uppercase text-slate-800 tracking-wider">Active Timeline Index Progressions</h3>
                <div id="performance-trend-container">
                  <PerformanceTrend data={performanceData} />
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 mb-2">
                    <Flame className="h-4 w-4 text-[#0a0a0a]" />
                    <h3 className="text-xs font-black uppercase text-slate-800 tracking-wider">Log New Sprint Run</h3>
                  </div>
                  <p className="text-[11px] text-slate-500 leading-relaxed mb-4">
                    Record your direct stop-watch or photogate trial times to update charts dynamically.
                  </p>
                  <div className="space-y-3.5 text-xs text-slate-700 font-medium">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Time in seconds (e.g. 10.35)</label>
                      <input
                        type="number"
                        step="0.01"
                        value={perfFormTime}
                        onChange={(e) => setPerfFormTime(e.target.value)}
                        className="w-full px-3 py-2 text-xs border border-slate-200 focus:border-[#0a0a0a] focus:outline-none rounded-xl font-mono text-slate-800 bg-white"
                        placeholder="10.35"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Venue / Event name</label>
                      <input
                        type="text"
                        value={perfFormVenue}
                        onChange={(e) => setPerfFormVenue(e.target.value)}
                        className="w-full px-3 py-2 text-xs border border-slate-200 focus:border-[#0a0a0a] focus:outline-none rounded-xl bg-white"
                        placeholder="Sports Authority Center Kanpur"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Month / Label</label>
                      <input
                        type="text"
                        value={perfFormMonth}
                        onChange={(e) => setPerfFormMonth(e.target.value)}
                        className="w-full px-3 py-2 text-xs border border-slate-200 focus:border-[#0a0a0a] focus:outline-none rounded-xl font-mono bg-white"
                        placeholder="Jun 26"
                      />
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => {
                    const parsedTime = parseFloat(perfFormTime);
                    if (!parsedTime || !perfFormVenue.trim()) {
                      addSystemLog('Sprint form submit rejected: time and venue values are required');
                      return;
                    }
                    handleNewPerformanceRecord(perfFormMonth, parsedTime, perfFormVenue);
                    setPerfFormVenue('');
                    setPerfFormTime('10.35');
                  }}
                  className="w-full mt-4 py-2.5 bg-[#0a0a0a] hover:bg-[#0a0a0a] text-white font-black text-xs uppercase tracking-wider rounded-xl transition"
                >
                  Append Trial Run Record
                </button>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-xs font-black uppercase text-slate-800 tracking-wider">Verified Historic Time Trials</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left min-w-[640px]">
                  <thead>
                    <tr className="border-b border-slate-100 text-slate-500 font-bold uppercase tracking-wider text-[9px]">
                      <th className="py-2.5">Month</th>
                      <th className="py-2.5">Time (sec)</th>
                      <th className="py-2.5">Venue</th>
                      <th className="py-2.5">Wind Modulator</th>
                      <th className="py-2.5">Status Code</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-semibold text-xs">
                    {performanceData.map((item, id) => (
                      <tr key={id} className="hover:bg-slate-50">
                        <td className="py-2.5 font-mono text-[10px] text-slate-500">{item.month}</td>
                        <td className="py-2.5 text-slate-900 font-black">{item.time}s</td>
                        <td className="py-2.5 text-slate-700">{item.venue}</td>
                        <td className="py-2.5 font-mono text-[10px] text-slate-500">{item.windStrength || 'N/A'}</td>
                        <td className="py-2.5">
                          <span className="inline-flex items-center gap-1.5 text-[9px] bg-[#f1efe9] text-[#0a0a0a] px-2.5 py-0.5 rounded-full border border-[#e2e0db] font-bold uppercase">
                            <ShieldCheck className="h-3 w-3" />
                            Verified
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      case 'Achievements':
        return (
          <div className="space-y-6 animate-fadeIn" id="achievements-tab-view">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
                <Award className="h-5 w-5 text-[#0a0a0a]" />
                <span>Athletic Achievements &amp; Medallic Vault</span>
              </h2>
              <p className="text-xs text-slate-500 mt-0.5 font-medium">
                Immutable proofs of championships victories, selection trials, and state certificates.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              {medals.map((medal, idx) => {
                const isGold = medal.type.toLowerCase().includes('gold');
                const isSilver = medal.type.toLowerCase().includes('silver');
                const borderClass = isGold
                  ? 'border-[#e2e0db] bg-gradient-to-b from-white to-amber-50'
                  : isSilver
                    ? 'border-slate-200 bg-gradient-to-b from-white to-slate-50'
                    : 'border-[#e2e0db] bg-gradient-to-b from-white to-indigo-50';
                const badgeColor = isGold
                  ? 'bg-[#f1efe9] text-[#0a0a0a] border-[#e2e0db]'
                  : isSilver
                    ? 'bg-slate-100 text-slate-700 border-slate-200'
                    : 'bg-[#f1efe9] text-[#0a0a0a] border-[#e2e0db]';

                return (
                  <motion.div
                    layout
                    key={medal.id}
                    className={`bg-white p-5 rounded-2xl border ${borderClass} shadow-sm relative overflow-hidden flex flex-col justify-between min-h-[176px]`}
                  >
                    <div className="absolute top-1 right-2 font-black text-[55px] text-slate-900/[0.03] select-none leading-none">
                      {String(idx + 1).padStart(2, '0')}
                    </div>
                    <div>
                      <span className={`inline-block px-2 py-0.5 rounded-lg border text-[9px] uppercase tracking-wider mb-2 ${badgeColor}`}>
                        {medal.type}
                      </span>
                      <p className="text-xs font-black text-slate-800 leading-snug line-clamp-2">{medal.title}</p>
                      <p className="text-[10px] text-slate-500 mt-1 font-medium truncate">{medal.venue}</p>
                    </div>
                    <div className="flex items-center justify-between text-[10px] font-mono border-t border-slate-100 pt-2.5 font-bold">
                      <span className="text-slate-500">Record: {medal.performance || 'N/A'}</span>
                      <span
                        className={`${isGold ? 'text-[#0a0a0a]' : isSilver ? 'text-slate-700' : 'text-[#0a0a0a]'} flex items-center gap-1`}
                      >
                        {medal.year} · Verified
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="text-xs font-black uppercase text-slate-800 tracking-wider flex items-center gap-1.5">
                  <Lock className="h-4 w-4 text-[#0a0a0a]" />
                  <span>Federation Credentials Proof Validation Center</span>
                </h3>
                <span className="text-[9px] font-mono text-slate-500">Total verified: {certificates.length}</span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed max-w-4xl font-medium">
                Every certificate in KhelOS is cryptographically checked against national trial archives to prevent
                sports qualification forgery or age fraud.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-[10.5px]">
                {certificates.map((cert) => (
                  <div
                    key={cert.id}
                    className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="text-[9px] font-black text-slate-500 uppercase truncate">{cert.name}</div>
                      <div className="mt-1 text-slate-700 font-bold break-all leading-tight text-[10px] select-all">
                        {cert.hash}
                      </div>
                    </div>
                    <div className="flex items-center justify-between gap-1.5 text-[#0a0a0a] font-bold uppercase text-[9px]">
                      <div className="flex items-center gap-1 truncate min-w-0">
                        <span className="w-1.5 h-1.5 bg-[#f1efe9]0 rounded-full animate-pulse shrink-0" />
                        <span className="truncate">{cert.authority}</span>
                      </div>
                      <span className="text-slate-500 font-normal shrink-0">{cert.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'Competitions':
        return (
          <TournamentMarketplace
            onAddLog={addSystemLog}
            registeredCompetitions={registeredCompetitions}
            onRegisterCompetition={(id, name) => {
              setRegisteredCompetitions((prev) => {
                const isReg = !!prev[id];
                addSystemLog(
                  isReg
                    ? `Cancelled slot registration for "${name}"`
                    : `Registered slot for "${name}". Entry voucher logged in ledger.`
                );
                return { ...prev, [id]: !isReg };
              });
            }}
          />
        );

      case 'Opportunities':
        return (
          <div className="space-y-6 animate-fadeIn" id="opportunities-tab-view">
            <div className="bg-white p-6 rounded-2xl border border-slate-200">
              <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
                <Compass className="h-5 w-5 text-[#0a0a0a] animate-pulse" />
                <span>Scout Opportunities &amp; Sponsorship Matching</span>
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Explore active scout outreach listings customized for your sprint capabilities.
              </p>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <Opportunities
                athleteScore={overallScore}
                onAddLog={addSystemLog}
                appliedIds={appliedIds}
                onApplyOpp={handleApplyOpp}
              />
              <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-5">
                <h3 className="text-xs font-black uppercase text-slate-800 tracking-wider">Active Recruitment Entities</h3>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  The following certified sports foundations are actively viewing profiles in Uttar Pradesh.
                </p>
                <div className="space-y-4">
                  {[
                    { name: 'Reliance Foundation Youth Sports', rating: '94% Match Rate', rep: 'A-Class Sponsorship Pool' },
                    { name: 'Sports Authority of India U-17 Hostels', rating: '90% Match Rate', rep: 'Federation Development Camp' },
                    { name: 'JSW Sports Excellence Group', rating: '88% Match Rate', rep: 'High-Potential Development Funding' }
                  ].map((ag, index) => (
                    <div
                      key={index}
                      className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl flex justify-between items-center text-xs gap-3"
                    >
                      <div className="min-w-0">
                        <h4 className="font-extrabold text-slate-800 leading-tight">{ag.name}</h4>
                        <p className="text-[9.5px] text-slate-500 mt-1 font-medium">{ag.rep}</p>
                      </div>
                      <span className="text-[9px] bg-[#f1efe9] text-[#0a0a0a] rounded-md font-bold px-2.5 py-1 border border-[#e2e0db] font-mono shrink-0">
                        {ag.rating}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 'Circles':
        return (
          <CircleSocialNetwork
            onAddLog={addSystemLog}
            posts={posts}
            onSetPosts={setPosts}
            avatarUrl={profile.avatarUrl}
            athleteName={profile.name}
          />
        );

      case 'Career':
        return (
          <div className="space-y-6 animate-fadeIn" id="career-tab-view">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
                <History className="h-5 w-5 text-[#0a0a0a]" />
                <span>Athlete Career Timeline</span>
              </h2>
              <p className="text-xs text-slate-500 mt-0.5 font-medium">
                Verified milestones from school podiums to national selection trials. Every entry is signed
                cryptographically on the KhelOS Sports Passport.
              </p>
            </div>
            <CareerTimeline onAddLog={addSystemLog} />
          </div>
        );

      case 'Coaches':
        return (
          <div className="space-y-6 animate-fadeIn" id="coaches-tab-view">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-[#0a0a0a]" />
                <span>Verified Coach Network</span>
              </h2>
              <p className="text-xs text-slate-500 mt-0.5 font-medium">
                Browse AFI / NIS-certified coaches with full profile, certifications, athlete rosters, and live
                booking slots. One-click connect to enroll in coaching programs.
              </p>
            </div>
            <CoachesNetwork onAddLog={addSystemLog} />
          </div>
        );

      case 'Admin':
        return (
          <div className="space-y-6 animate-fadeIn" id="admin-tab-view">
            <AdminCommandCenter />
          </div>
        );

      case 'Rewards':
        return <RewardsStore onAddLog={addSystemLog} />;

      case 'Talent Feed':
        return (
          <div className="space-y-6 animate-fadeIn" id="talent-feed-tab-view">
            <div className="bg-white p-5 rounded-2xl border border-slate-200">
              <TalentFeed
                athleteName={profile.name}
                athleteAvatar={profile.avatarUrl}
                posts={filteredPosts}
                onAddPost={handleAddPost}
                onLikePost={handleLikePost}
                onAddComment={handleAddComment}
              />
            </div>
          </div>
        );

      case 'Showcase Studio':
        return (
          <ShowcaseStudio
            onAddLog={addSystemLog}
            athleteName={profile.name}
            sport={profile.sport}
            overallScore={Math.round(overallScore * 10)}
          />
        );

      case 'Talent Discovery':
        return (
          <div className="space-y-6 animate-fadeIn" id="talent-discovery-tab-view">
            <div className="bg-white p-6 rounded-2xl border border-slate-200">
              <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
                <Compass className="h-5 w-5 text-[#0a0a0a]" />
                <span>India Talent Map</span>
              </h2>
              <p className="text-xs text-slate-500 mt-0.5 font-medium">
                National athlete density grid · state-by-state sport pipeline.{' '}
                {user?.state && (
                  <span className="text-[#0a0a0a] font-bold">
                    Your home state ({user.state}) is highlighted.
                  </span>
                )}
              </p>
            </div>
            <TalentDiscoveryMap />
            <TalentHeatmap highlightState={user?.state} />
          </div>
        );

      case 'Analytics':
        return (
          <div className="space-y-6 animate-fadeIn" id="analytics-tab-view">
            <div className="bg-white p-6 rounded-2xl border border-slate-200">
              <h1 className="text-lg font-black text-slate-900 flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-[#0a0a0a]" />
                <span>Deep Biometric Telemetry Analytics</span>
              </h1>
              <p className="text-xs text-slate-500 mt-0.5 font-medium">
                Advanced Garmin wearables, Fitbits simulations, ground contact kinetics parameters, and pacing metrics calculations.
              </p>
            </div>

            {!isWatchConnected ? (
              <div className="bg-white p-12 text-center rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <div className="text-4xl">⌚</div>
                <h3 className="font-bold text-slate-800">Biometric Wearable Feed Disconnected</h3>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  Please connect your Garmin Select Active watch or other health-sync sensors from the Dashboard/Settings
                  panel to retrieve smart biometric pacing calculations.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setIsWatchConnected(true);
                    addSystemLog('Authorized simulated Garmin Wearables connection');
                  }}
                  className="px-4 py-2 bg-[#0a0a0a] hover:bg-[#0a0a0a] text-white rounded-xl text-xs font-bold uppercase transform transition hover:-translate-y-0.5"
                >
                  Simulate Smartwatch Connection
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                  <h3 className="text-xs font-black uppercase text-slate-800 tracking-wider">Timings Progression Curve Diagram</h3>
                  <PerformanceTrend data={performanceData} />
                </div>
                <ScoreAnalytics
                  metrics={radarMetrics}
                  onChangeMetric={handleChangeMetric}
                  overallScore={overallScore}
                />
              </div>
            )}
          </div>
        );

      case 'Messages':
        return <MessagesDiscord onAddLog={addSystemLog} />;

      case 'Settings':
      default:
        return (
          <ProductionSettings
            onAddLog={addSystemLog}
            extendedProfile={extendedProfile}
            setExtendedProfile={setExtendedProfile}
          />
        );
    }
  };

  if (view === 'landing') {
    return (
      <LandingPage
        onGetStarted={() => setView('auth')}
        onLogin={() => setView('auth')}
        onExploreDemo={() => {
          exploreAsDemo();
          addSystemLog('Loaded live demo athlete (Vishal Saraswat, U-17 100m sprinter, UP)');
        }}
        onNavigateAthletes={() => {
          addSystemLog('Navigated to For Athletes page from landing.');
          setView('athletes');
        }}
        onNavigateCoaches={() => {
          addSystemLog('Navigated to For Coaches page from landing.');
          setView('coaches');
        }}
        onNavigateFederations={() => {
          addSystemLog('Navigated to For Federations page from landing.');
          setView('federations');
        }}
        onNavigatePricing={() => {
          addSystemLog('Navigated to Pricing page from landing.');
          setView('pricing');
        }}
        onNavigatePlatform={() => {
          addSystemLog('Jumped to Platform section on landing.');
          const el = document.getElementById('platform');
          el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }}
      />
    );
  }

  if (view === 'auth') {
    return (
      <AuthPage
        onBackToLanding={() => setView('landing')}
        onExploreDemo={() => {
          exploreAsDemo();
          addSystemLog('Loaded live demo athlete (Vishal Saraswat, U-17 100m sprinter, UP)');
        }}
        onAuth={(creds: AuthCredentials, mode: 'login' | 'signup') => {
          if (mode === 'signup') {
            createBlankUser(creds.email, creds.role ?? 'Athlete', creds.fullName ?? 'New Athlete');
            addSystemLog(`Account created for ${creds.email}. Onboarding started.`);
            return { ok: true };
          }
          const existing = loginExistingUser(creds.email);
          if (existing) {
            addSystemLog(`Signed in as ${existing.email}`);
            return { ok: true };
          }
          return {
            ok: false,
            message: 'No account found for that email. Try signing up first, or use Explore Demo.'
          };
        }}
      />
    );
  }

  if (view === 'profile-setup' && user && !user.isOnboarded) {
    return (
      <ProfileSetup
        user={user}
        onUpdate={updateUser}
        onComplete={() => {
          completeOnboarding();
          addSystemLog('Passport onboarding complete. Dashboard opened with user-tuned defaults.');
        }}
        onAddLog={addSystemLog}
      />
    );
  }

  if (view === 'athletes') {
    return (
      <ForAthletes
        onGetStarted={() => {
          if (user) {
            if (!user.isOnboarded) {
              setView('profile-setup');
            } else {
              setView('dashboard');
            }
          } else {
            setView('auth');
          }
        }}
        onSignIn={() => setView('auth')}
        onBack={() => setView('landing')}
      />
    );
  }

  if (view === 'coaches') {
    return (
      <ForCoaches
        onGetStarted={() => {
          addSystemLog('Coach application started from For Coaches page.');
          setView('auth');
        }}
        onSignIn={() => setView('auth')}
        onBack={() => setView('landing')}
      />
    );
  }

  if (view === 'federations') {
    return (
      <ForFederations
        onGetStarted={() => {
          addSystemLog('Federation onboarding request submitted from For Federations page.');
          setView('auth');
        }}
        onSignIn={() => setView('auth')}
        onBack={() => setView('landing')}
      />
    );
  }

  if (view === 'pricing') {
    return (
      <Pricing
        onGetStarted={() => {
          if (user) {
            if (!user.isOnboarded) {
              setView('profile-setup');
            } else {
              setView('dashboard');
            }
          } else {
            setView('auth');
          }
        }}
        onSignIn={() => setView('auth')}
        onContactSales={() => {
          addSystemLog('Pricing sales contact requested — routed to Auth for sign-up.');
          setView('auth');
        }}
        onBack={() => setView('landing')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white text-[#0a0a0a] flex font-sans">
      <aside className="w-[270px] bg-[#0a0a0a] text-white flex-shrink-0 flex-col p-4 border-r border-[#1f1f1f] sticky top-0 h-screen overflow-y-auto hidden lg:flex select-none z-30">
        <div className="flex items-center gap-3 px-2 py-3 mb-5">
          <div className="w-10 h-10 rounded-2xl bg-white text-[#0a0a0a] flex items-center justify-center font-black text-lg">
            K
          </div>
          <div className="min-w-0">
            <div className="text-xl font-black leading-none tracking-tight">KhelOS</div>
            <div className="text-[10px] text-white/45 tracking-wide font-mono mt-1 uppercase">OS For Every Athlete</div>
          </div>
        </div>

        <div className="space-y-0.5 my-1">
          {sideNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.label;
            return (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.label)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl cursor-pointer transition-all duration-150 text-left ${
                  isActive
                    ? 'bg-white text-[#0a0a0a] font-bold'
                    : 'text-white/70 hover:bg-white/5 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Icon size={15} className={isActive ? 'text-[#0a0a0a]' : 'text-white/55'} />
                  <span className="text-xs font-semibold truncate">{item.label}</span>
                </div>
                {item.badge ? (
                  <span className={`text-[9px] px-1.5 py-0.5 rounded-md font-black font-mono tracking-wider shrink-0 ${
                    isActive ? 'bg-[#0a0a0a] text-white' : 'bg-white/10 text-white/85'
                  }`}>
                    {item.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>

        <div className="my-5 rounded-2xl p-4 bg-white/5 border border-white/10">
          <div className="text-xs font-extrabold text-white">Upgrade to KhelOS Pro</div>
          <div className="text-[10px] text-white/55 mt-1 leading-relaxed">
            Secure premium scout telemetry vectors &amp; smart sports matching.
          </div>
          <button
            onClick={() => {
              setIsVisionOpen(true);
              addSystemLog('Opened system platform specifications documentation');
            }}
            className="mt-3.5 w-full bg-white text-[#0a0a0a] hover:bg-white/90 rounded-xl py-2 text-xs font-bold transition border border-white"
          >
            Upgrade Now
          </button>
        </div>

        <div className="mt-auto pt-3 border-t border-white/10">
          <button
            onClick={() => handleNavClick('My Profile')}
            className="w-full flex items-center justify-between rounded-2xl bg-white/5 px-3 py-2.5 border border-white/10 hover:bg-white/10 transition text-left"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-white text-[#0a0a0a] flex items-center justify-center font-black border border-white/10 text-xs shrink-0">
                {(profile.name || 'NA').split(' ').map((n) => n[0]).slice(0, 2).join('')}
              </div>
              <div className="truncate min-w-0">
                <div className="text-xs font-bold leading-none text-white truncate">{profile.name}</div>
                <div className="text-[10px] text-white/45 mt-1 leading-none truncate">{profile.sport}</div>
              </div>
            </div>
            <ChevronRight size={14} className="text-white/40 shrink-0" />
          </button>
        </div>
      </aside>

      <AnimatePresence>
        {mobileSidebarOpen && (
          <>
            <div
              onClick={() => setMobileSidebarOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden"
              aria-hidden="true"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.2 }}
              className="fixed top-0 bottom-0 left-0 w-[280px] bg-[#0a0a0a] text-white p-4 z-50 flex flex-col overflow-y-auto lg:hidden"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 px-2 py-3">
                  <div className="w-8 h-8 rounded-xl bg-white text-[#0a0a0a] flex items-center justify-center font-black text-sm">K</div>
                  <span className="text-base font-black">KhelOS</span>
                </div>
                <button
                  onClick={() => setMobileSidebarOpen(false)}
                  className="p-1.5 hover:bg-white/5 rounded-lg"
                  aria-label="Close menu"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="space-y-1.5">
                {sideNavItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.label;
                  return (
                    <button
                      key={item.label}
                      onClick={() => handleNavClick(item.label)}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left ${
                        isActive ? 'bg-white text-[#0a0a0a] font-bold' : 'text-white/70 hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Icon size={15} className={isActive ? 'text-[#0a0a0a]' : 'text-white/55'} />
                        <span className="text-xs font-medium truncate">{item.label}</span>
                      </div>
                      {item.badge && (
                        <span className={`text-[8px] px-1.5 py-0.5 rounded font-bold shrink-0 ${
                          isActive ? 'bg-[#0a0a0a] text-white' : 'bg-white/10 text-white/85'
                        }`}>
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="mt-auto pt-4 border-t border-white/10 flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-white text-[#0a0a0a] flex items-center justify-center font-black shrink-0">
                  {(profile.name || 'NA').split(' ').map((n) => n[0]).slice(0, 2).join('')}
                </div>
                <div className="truncate min-w-0">
                  <div className="text-xs font-bold leading-none text-white truncate">{profile.name}</div>
                  <div className="text-[10px] text-white/45 mt-1 leading-none">{profile.sport}</div>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <div className="flex-1 min-w-0 flex flex-col p-4 md:p-6 lg:p-7 space-y-6">
        <header className="sticky top-3 z-20 glass rounded-2xl px-3.5 py-2.5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden w-10 h-10 rounded-xl bg-white border border-[#e2e0db] flex items-center justify-center hover:bg-[#f1efe9] transition shrink-0 text-[#0a0a0a]"
              aria-label="Open menu"
            >
              <Menu size={18} />
            </button>

            <div className="flex-1 min-w-0 max-w-[620px] bg-white/80 rounded-xl border border-[#e2e0db] px-3.5 py-2 flex items-center gap-3 hover:border-[#0a0a0a]/30 transition duration-150">
              <Search size={16} className="text-[#a3a19c] shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (e.target.value) {
                    addSystemLog(`Filtering sports ledger stream results for query: "${e.target.value}"`);
                  }
                }}
                className="flex-1 min-w-0 outline-none text-xs text-[#0a0a0a] placeholder:text-[#a3a19c] bg-transparent"
                placeholder="Search athletes, coaches, matches, or posts..."
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="p-0.5 hover:bg-[#f1efe9] rounded-lg"
                  aria-label="Clear search"
                >
                  <X size={12} className="text-[#a3a19c]" />
                </button>
              )}
              <div className="hidden sm:inline-block text-[9px] text-[#6b6a66] bg-[#f1efe9] px-2 py-0.5 rounded-md font-mono border border-[#e2e0db] font-bold select-none">
                Live Filtering
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 px-1">
            <button
              onClick={triggerComposeScroll}
              className="w-10 h-10 rounded-xl bg-[#0a0a0a] hover:bg-[#2a2a2a] text-white flex items-center justify-center border border-[#0a0a0a] active:scale-95 transition"
              title="Publish new activity"
              aria-label="Publish new activity"
            >
              <Plus size={18} className="text-white" />
            </button>

            <button
              onClick={() => {
                const viewerEl = document.getElementById('who-viewed-you-card');
                if (viewerEl) {
                  viewerEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  setHighlightedCard('who-viewed-you-card');
                  addSystemLog('Focused viewport on Who Viewed You list');
                  setTimeout(() => setHighlightedCard(null), 2000);
                } else {
                  setActiveTab('Dashboard');
                  setTimeout(() => {
                    const el = document.getElementById('who-viewed-you-card');
                    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }, 250);
                }
              }}
              className="w-10 h-10 rounded-xl bg-white border border-[#e2e0db] flex items-center justify-center relative hover:bg-[#f1efe9] transition text-[#0a0a0a]"
              title="Platform alerts"
              aria-label="Platform alerts"
            >
              <Bell size={17} />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-[#0a0a0a]" />
            </button>

            <button
              onClick={() => {
                setIsVisionOpen(true);
                addSystemLog('Opened system platform specifications documentation');
              }}
              className="w-10 h-10 rounded-xl bg-white border border-[#e2e0db] flex items-center justify-center relative hover:bg-[#f1efe9] transition text-[#0a0a0a]"
              title="System documentation"
              aria-label="System documentation"
            >
              <BookOpen size={17} />
            </button>

            <button
              onClick={() => {
                setActiveTab('My Profile');
                addSystemLog('Navigated to My Profile from header profile node context');
              }}
              className="flex items-center gap-2.5 bg-white rounded-xl px-3 py-1.5 border border-[#e2e0db] hover:bg-[#f1efe9] transition text-left"
              title="View profile vault"
            >
              <div className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#6b6a66] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0a0a0a]" />
              </div>
              <div className="hidden sm:block leading-none text-right min-w-0">
                <span className="block text-[11px] font-black text-[#0a0a0a] tracking-tight leading-none truncate">
                  {profile.name}
                </span>
                <span className="text-[9px] font-bold text-[#6b6a66] leading-none mt-1 inline-block">
                  {user?.role ?? 'Athlete'}
                </span>
              </div>
            </button>

            <button
              onClick={() => {
                setView('landing');
                addSystemLog('Signed out. Returned to landing page.');
              }}
              className="w-10 h-10 rounded-xl bg-white border border-[#e2e0db] flex items-center justify-center hover:bg-[#f1efe9] hover:border-[#0a0a0a] transition text-[#0a0a0a]"
              title="Sign out"
              aria-label="Sign out"
            >
              <LogOut size={16} />
            </button>
          </div>
        </header>

        <main className="min-h-[600px] mb-6">{renderActiveTabContent()}</main>

        <div
          id="developer-terminal-section"
          className="glass p-5 rounded-2xl transition-all duration-300"
          style={{
            boxShadow:
              highlightedCard === 'developer-terminal-section'
                ? '0 0 0 4px rgba(10, 10, 10, 0.18)'
                : 'var(--shadow-card)'
          }}
        >
          <button
            onClick={() => {
              setShowLogs(!showLogs);
              addSystemLog(
                showLogs
                  ? 'Minimized active sports passport stream'
                  : 'Expanded cryptographically signed athletic activity logs ledger'
              );
            }}
            className="w-full flex items-center justify-between text-slate-500 hover:text-[#0a0a0a] transition"
            aria-expanded={showLogs}
          >
            <div className="flex items-center gap-2 text-[11px] font-bold font-mono tracking-wider text-[#0a0a0a]">
              <Terminal className="h-4 w-4 text-[#0a0a0a]" />
              <span>ACTIVE SPORTS PASSPORT TELEMETRY STREAM</span>
            </div>
            <span className="text-[10px] font-black font-mono text-[#6b6a66] bg-[#f1efe9] px-2.5 py-0.5 rounded-lg border border-[#e2e0db] uppercase tracking-wide">
              {showLogs ? 'Hide Stream' : 'Expand Stream (Active)'}
            </span>
          </button>

          <AnimatePresence>
            {showLogs && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div
                  id="cryptographic-ledger-console"
                  className="mt-4 p-4 bg-[#0a0a0a] rounded-2xl font-mono text-[10px] text-white/80 space-y-2 max-h-48 overflow-y-auto border border-[#1f1f1f] shadow-md"
                >
                  {systemLogs.map((log, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-1 pb-1 last:pb-0 border-b border-white/10"
                    >
                      <span className="text-white/40 shrink-0">&gt;</span>
                      <p className="break-words leading-relaxed font-semibold text-[9.5px] text-white/85">{log}</p>
                    </div>
                  ))}
                  <div className="flex items-center gap-1.5 text-white/70 pt-1 text-[9px] font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                    <span>Listening on standard Web-Wearables and sensor telemetry APIs.</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="fixed bottom-6 right-6 z-40">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={triggerComposeScroll}
          className="flex items-center gap-2 px-5 py-3.5 bg-[#0a0a0a] hover:bg-[#2a2a2a] text-white rounded-full border border-[#0a0a0a] active:translate-y-0.5 font-black text-xs uppercase tracking-wider"
        >
          <PenSquare className="h-4 w-4 text-white" />
          <span className="hidden sm:inline">Create Post</span>
        </motion.button>
      </div>

      <ProductVisionModal isOpen={isVisionOpen} onClose={() => setIsVisionOpen(false)} />
    </div>
  );
}
