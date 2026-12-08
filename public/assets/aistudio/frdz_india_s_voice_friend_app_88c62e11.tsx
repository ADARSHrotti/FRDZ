import React, { useState, useEffect } from 'react';
import {
  Mic,
  MicOff,
  Heart,
  Phone,
  PhoneOff,
  Volume2,
  VolumeX,
  Bell,
  Search,
  Home,
  Radio,
  Wallet,
  User,
  Users,
  ShieldCheck,
  ShieldAlert,
  Send,
  CheckCircle2,
  Lock,
  Plus,
  ArrowLeft,
  Smartphone,
  LayoutDashboard,
  Ban,
  Check,
  AlertTriangle,
  MessageCircle,
  Play,
  Square,
  Camera,
  ImageOff,
  Crown,
  IndianRupee,
  ChevronRight,
  LogOut,
  RefreshCw,
  Flag,
  Trophy,
  Smile,
  EyeOff,
} from 'lucide-react';

// ============================================================================
// SOUND UTILITY: Synthesized "Ding" Chime for Heart Gifts (Web Audio API)
// ============================================================================

function playHeartDingSound() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();

    osc1.type = 'sine';
    osc2.type = 'triangle';
    osc1.frequency.setValueAtTime(880, now); // A5
    osc1.frequency.exponentialRampToValueAtTime(1318.5, now + 0.12); // E6
    osc2.frequency.setValueAtTime(1760, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.22, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);

    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.55);
    osc2.stop(now + 0.55);
  } catch (e) {
    // Audio playback blocked or unavailable in environment
  }
}

// ============================================================================
// CONSTANTS, SAFETY FILTER & DUMMY DATA (10 GIRLS, 5 ROOMS, HEART GIFTS)
// ============================================================================

const LANGUAGES = [
  { code: 'kn', label: 'Kannada', native: 'ಕನ್ನಡ' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
  { code: 'en', label: 'English', native: 'English' },
  { code: 'te', label: 'Telugu', native: 'తెలుగు' },
  { code: 'ta', label: 'Tamil', native: 'தமிழ்' },
];

const INTERESTS_LIST = [
  'Kannada Movies',
  'Sandalwood Music',
  'Cricket',
  'Bengaluru Food',
  'Travel',
  'Friendship',
  'Comedy',
  'Filter Coffee',
];

// HEART GIFTS ONLY - No Rose anywhere in FRDZ
const HEART_GIFTS = [
  { id: 'small_heart', name: 'Small Heart', kn: 'ಚಿಕ್ಕ ಹೃದಯ', emoji: '❤️', coins: 5, hearts: 5 },
  { id: 'pink_heart', name: 'Pink Heart', kn: 'ಗುಲಾಬಿ ಹೃದಯ', emoji: '💗', coins: 10, hearts: 10 },
  { id: 'big_heart', name: 'Big Heart', kn: 'ದೊಡ್ಡ ಹೃದಯ', emoji: '💖', coins: 50, hearts: 50 },
  { id: 'diamond_heart', name: 'Diamond Heart', kn: 'ವಜ್ರದ ಹೃದಯ', emoji: '💎❤️', coins: 200, hearts: 200 },
  { id: 'golden_heart', name: 'Golden Heart', kn: 'ಚಿನ್ನದ ಹೃದಯ', emoji: '👑❤️', coins: 1000, hearts: 1000 },
];

// 10 Different Heart Stickers for Post-Call Safe Chat
const HEART_STICKERS = [
  { id: 'hs1', emoji: '❤️', label: 'Classic' },
  { id: 'hs2', emoji: '💗', label: 'Growing' },
  { id: 'hs3', emoji: '💖', label: 'Sparkle' },
  { id: 'hs4', emoji: '💘', label: 'Cupid' },
  { id: 'hs5', emoji: '💝', label: 'Gift' },
  { id: 'hs6', emoji: '💞', label: 'Revolving' },
  { id: 'hs7', emoji: '💓', label: 'Beating' },
  { id: 'hs8', emoji: '💜', label: 'FRDZ Purple' },
  { id: 'hs9', emoji: '💎❤️', label: 'Diamond' },
  { id: 'hs10', emoji: '👑❤️', label: 'Royal' },
];

const RECHARGE_PLANS = [
  { id: 'p1', price: 99, coins: 1000, tag: 'Starter' },
  { id: 'p2', price: 199, coins: 2200, tag: 'Popular', highlight: true },
  { id: 'p3', price: 499, coins: 6000, tag: 'Best Value' },
  { id: 'p4', price: 999, coins: 14000, tag: 'VIP Mega' },
];

// Bad words list for 3-strike Auto-Ban Safety Engine
const BAD_WORDS = ['stupid', 'idiot', 'abuse', 'hate', 'scam', 'ugly', 'shut up', 'trash', 'loser', 'badword'];

// 10 Verified Girls Dummy Data
const INITIAL_HOSTS = [
  {
    id: 'h1',
    name: 'Kavya Gowda',
    knName: 'ಕಾವ್ಯ ಗೌಡ',
    age: 23,
    city: 'Bengaluru',
    language: 'Kannada',
    rating: 4.9,
    totalHearts: 14820,
    callsCount: 412,
    online: true,
    verified: true,
    bio: 'Namma Bengaluru hudugi! Love Kannada songs & late night talks.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Kavya&backgroundColor=ffdfbf',
  },
  {
    id: 'h2',
    name: 'Ananya Rao',
    knName: 'ಅನನ್ಯ ರಾವ್',
    age: 24,
    city: 'Mysuru',
    language: 'Kannada',
    rating: 4.9,
    totalHearts: 12950,
    callsCount: 388,
    online: true,
    verified: true,
    bio: 'Friendly listener from Mysuru. Maatadi, stress kammi maadkoli!',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ananya&backgroundColor=c0aede',
  },
  {
    id: 'h3',
    name: 'Spoorthi Shetty',
    knName: 'ಸ್ಪೂರ್ತಿ ಶೆಟ್ಟಿ',
    age: 22,
    city: 'Mangaluru',
    language: 'Kannada',
    rating: 4.8,
    totalHearts: 11430,
    callsCount: 310,
    online: true,
    verified: true,
    bio: 'Kudla vibes & beach talks. Always happy to make new friends!',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Spoorthi&backgroundColor=ffd5dc',
  },
  {
    id: 'h4',
    name: 'Priya Sharma',
    knName: 'ಪ್ರಿಯಾ ಶರ್ಮಾ',
    age: 23,
    city: 'Mumbai',
    language: 'Hindi',
    rating: 4.8,
    totalHearts: 10890,
    callsCount: 289,
    online: true,
    verified: true,
    bio: 'Bollywood buff & RJ. Let us talk about life, dreams and music!',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya&backgroundColor=b6e3f4',
  },
  {
    id: 'h5',
    name: 'Divya Reddy',
    knName: 'ದಿವ್ಯಾ ರೆಡ್ಡಿ',
    age: 25,
    city: 'Hyderabad',
    language: 'Telugu',
    rating: 4.9,
    totalHearts: 9840,
    callsCount: 510,
    online: true,
    verified: true,
    bio: 'Telugu & Kannada speaker. Always smiling & ready to chat.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Divya&backgroundColor=d1d4f9',
  },
  {
    id: 'h6',
    name: 'Meenakshi K',
    knName: 'ಮೀನಾಕ್ಷಿ ಕೆ',
    age: 23,
    city: 'Chennai',
    language: 'Tamil',
    rating: 4.7,
    totalHearts: 8920,
    callsCount: 244,
    online: true,
    verified: true,
    bio: 'Filter coffee & Ilaiyaraaja melodies. Come say hi!',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Meenakshi&backgroundColor=ffdfbf',
  },
  {
    id: 'h7',
    name: 'Rachana Kulkarni',
    knName: 'ರಚನಾ ಕುಲಕರ್ಣಿ',
    age: 24,
    city: 'Hubballi',
    language: 'Kannada',
    rating: 4.8,
    totalHearts: 8450,
    callsCount: 221,
    online: true,
    verified: true,
    bio: 'Uttara Karnataka hudugi! Fun conversations & poetry lover.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rachana&backgroundColor=c0aede',
  },
  {
    id: 'h8',
    name: 'Neha Verma',
    knName: 'ನೇಹಾ ವರ್ಮಾ',
    age: 22,
    city: 'Delhi',
    language: 'Hindi',
    rating: 4.7,
    totalHearts: 7610,
    callsCount: 198,
    online: true,
    verified: true,
    bio: 'Good listener & positive energy only. Send a Heart!',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Neha&backgroundColor=ffd5dc',
  },
  {
    id: 'h9',
    name: 'Harshitha Naidu',
    knName: 'ಹರ್ಷಿತಾ ನಾಯ್ಡು',
    age: 24,
    city: 'Tirupati',
    language: 'Telugu',
    rating: 4.8,
    totalHearts: 6990,
    callsCount: 182,
    online: true,
    verified: true,
    bio: 'Movies, travel & friendship talks. Join my voice room!',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Harshitha&backgroundColor=b6e3f4',
  },
  {
    id: 'h10',
    name: 'Aishwarya Nair',
    knName: 'ಐಶ್ವರ್ಯಾ ನಾಯರ್',
    age: 25,
    city: 'Coimbatore',
    language: 'Tamil',
    rating: 4.7,
    totalHearts: 6340,
    callsCount: 165,
    online: true,
    verified: true,
    bio: 'Calm voice & warm talks. Call madi whenever you feel lonely.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aishwarya&backgroundColor=d1d4f9',
  },
];

// 5 Live Group Voice Rooms Dummy Data
const INITIAL_ROOMS = [
  {
    id: 'r1',
    name: 'Namma Bengaluru Night Adda 🌃',
    language: 'Kannada',
    hostId: 'h1',
    hostName: 'Kavya Gowda',
    hostAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Kavya&backgroundColor=ffdfbf',
    listeners: 164,
    maxSpeakers: 8,
    speakers: [
      { id: 's1', name: 'Kavya Gowda', role: 'RJ', muted: false, speaking: true, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Kavya&backgroundColor=ffdfbf' },
      { id: 's2', name: 'Darshan', role: 'Speaker', muted: false, speaking: false, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Darshan&backgroundColor=b6e3f4' },
      { id: 's3', name: 'Sneha', role: 'Speaker', muted: true, speaking: false, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sneha&backgroundColor=ffd5dc' },
      { id: 's4', name: 'Karthik', role: 'Speaker', muted: false, speaking: true, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Karthik&backgroundColor=c0aede' },
    ],
  },
  {
    id: 'r2',
    name: 'Mysuru Dasara & Music Club 🎵',
    language: 'Kannada',
    hostId: 'h2',
    hostName: 'Ananya Rao',
    hostAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ananya&backgroundColor=c0aede',
    listeners: 118,
    maxSpeakers: 8,
    speakers: [
      { id: 's5', name: 'Ananya Rao', role: 'RJ', muted: false, speaking: true, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ananya&backgroundColor=c0aede' },
      { id: 's6', name: 'Rohan', role: 'Speaker', muted: false, speaking: false, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rohan&backgroundColor=d1d4f9' },
    ],
  },
  {
    id: 'r3',
    name: 'Dil Ki Baatein - Hindi Hearts 💜',
    language: 'Hindi',
    hostId: 'h4',
    hostName: 'Priya Sharma',
    hostAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya&backgroundColor=b6e3f4',
    listeners: 235,
    maxSpeakers: 8,
    speakers: [
      { id: 's7', name: 'Priya Sharma', role: 'RJ', muted: false, speaking: true, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya&backgroundColor=b6e3f4' },
    ],
  },
  {
    id: 'r4',
    name: 'Hyderabad Friendship Zone 🎧',
    language: 'Telugu',
    hostId: 'h5',
    hostName: 'Divya Reddy',
    hostAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Divya&backgroundColor=d1d4f9',
    listeners: 94,
    maxSpeakers: 8,
    speakers: [
      { id: 's8', name: 'Divya Reddy', role: 'RJ', muted: false, speaking: true, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Divya&backgroundColor=d1d4f9' },
    ],
  },
  {
    id: 'r5',
    name: 'Chennai Melody & Coffee Talks ☕',
    language: 'Tamil',
    hostId: 'h6',
    hostName: 'Meenakshi K',
    hostAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Meenakshi&backgroundColor=ffdfbf',
    listeners: 82,
    maxSpeakers: 8,
    speakers: [
      { id: 's9', name: 'Meenakshi K', role: 'RJ', muted: false, speaking: true, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Meenakshi&backgroundColor=ffdfbf' },
    ],
  },
];

const INITIAL_ADMIN_USERS = [
  { id: 'u1', name: 'Arjun Kumar', role: 'BOY', phone: '+91 98450 11223', city: 'Bengaluru', coins: 450, blocked: false },
  { id: 'u2', name: 'Kavya Gowda', role: 'GIRL', phone: '+91 99001 44556', city: 'Bengaluru', hearts: 14820, blocked: false },
  { id: 'u3', name: 'Vikram Shetty', role: 'BOY', phone: '+91 97400 88990', city: 'Mangaluru', coins: 120, blocked: false },
  { id: 'u4', name: 'Ananya Rao', role: 'GIRL', phone: '+91 96112 33445', city: 'Mysuru', hearts: 12950, blocked: false },
  { id: 'u5', name: 'Suresh Nair', role: 'BOY', phone: '+91 98860 77889', city: 'Hubballi', coins: 0, blocked: true },
];

const INITIAL_KYC_QUEUE = [
  {
    id: 'kyc1',
    name: 'Shruthi Hegde',
    phone: '+91 98441 55667',
    aadhaarLast4: '4829',
    city: 'Shivamogga',
    status: 'Pending',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Shruthi&backgroundColor=ffd5dc',
    submittedAt: '10 mins ago',
  },
  {
    id: 'kyc2',
    name: 'Nandini Murthy',
    phone: '+91 97399 22110',
    aadhaarLast4: '9104',
    city: 'Bengaluru',
    status: 'Pending',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Nandini&backgroundColor=c0aede',
    submittedAt: '32 mins ago',
  },
];

const INITIAL_WITHDRAWALS = [
  {
    id: 'w1',
    hostName: 'Kavya Gowda',
    upiId: 'kavyagowda@okaxis',
    amount: 450,
    hearts: 900,
    status: 'Pending',
    date: 'Today, 08:15 PM',
  },
  {
    id: 'w2',
    hostName: 'Ananya Rao',
    upiId: 'ananyarao@ybl',
    amount: 300,
    hearts: 600,
    status: 'Approved',
    date: 'Yesterday',
  },
  {
    id: 'w3',
    hostName: 'Priya Sharma',
    upiId: 'priyasharma@paytm',
    amount: 600,
    hearts: 1200,
    status: 'Paid',
    date: '2 days ago',
  },
];

// ============================================================================
// BRAND LOGO COMPONENT (Purple #7B2FF7 + Pink #FF2E7A, Mic + Heart)
// ============================================================================

function FrdzLogo({ size = 'md', showTagline = false, beating = false }) {
  const dims =
    size === 'lg'
      ? 'w-24 h-24 rounded-3xl'
      : size === 'sm'
      ? 'w-9 h-9 rounded-xl'
      : 'w-12 h-12 rounded-2xl';
  const iconSize = size === 'lg' ? 42 : size === 'sm' ? 18 : 24;

  return (
    <div className="flex items-center gap-2.5 select-none">
      <div
        className={`${dims} relative flex items-center justify-center shadow-xl shadow-pink-500/35 ${
          beating ? 'animate-heartbeat' : ''
        }`}
        style={{ background: 'linear-gradient(135deg, #7B2FF7 0%, #FF2E7A 100%)' }}
      >
        <Mic size={iconSize} className="text-white" strokeWidth={2.4} />
        <Heart
          size={size === 'lg' ? 24 : size === 'sm' ? 11 : 14}
          className="text-white fill-white absolute -bottom-1 -right-1 drop-shadow-md"
        />
      </div>
      <div className="flex flex-col">
        <span
          className={`font-extrabold tracking-tight bg-clip-text text-transparent ${
            size === 'lg' ? 'text-4xl' : size === 'sm' ? 'text-xl' : 'text-2xl'
          }`}
          style={{ backgroundImage: 'linear-gradient(135deg, #A970FF 0%, #FF2E7A 100%)' }}
        >
          FRDZ
        </span>
        {showTagline && (
          <span className="text-xs text-purple-200/80 font-kannada">
            ಮಾತಾಡಿ, ಫ್ರೆಂಡ್ ಆಗು • Maatadi, Friend Aagu
          </span>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // Surface Mode: 'mobile' | 'admin'
  const [surfaceMode, setSurfaceMode] = useState('mobile');

  // Onboarding Flow: 'splash' -> 'age_gate' -> 'language' -> 'gender' -> 'otp' -> 'profile' -> 'kyc' -> 'app'
  const [onboardingStep, setOnboardingStep] = useState('splash');
  const [selectedLang, setSelectedLang] = useState('Kannada');
  const [userRole, setUserRole] = useState('BOY'); // 'BOY' | 'GIRL' | 'RJ'
  const [phoneInput, setPhoneInput] = useState('9845012345');
  const [otpSent, setOtpSent] = useState(false);
  const [otpInput, setOtpInput] = useState('');

  // Current User Profile
  const [userProfile, setUserProfile] = useState({
    name: 'Karthik Gowda',
    age: '24',
    city: 'Bengaluru',
    language: 'Kannada',
    interests: ['Kannada Movies', 'Sandalwood Music', 'Filter Coffee'],
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Karthik&backgroundColor=b6e3f4',
    aadhaarVerified: false,
    kycStatus: 'Not Submitted',
    totalCalls: 42,
    rating: 4.9,
  });

  // Aadhaar KYC (Girl)
  const [aadhaarNumber, setAadhaarNumber] = useState('4512 8890 3312');
  const [selfieCaptured, setSelfieCaptured] = useState(false);

  // Mobile Tabs: 'home' | 'rooms' | 'calls' | 'wallet' | 'profile'
  const [activeTab, setActiveTab] = useState('home');
  const [roomsSubTab, setRoomsSubTab] = useState('group'); // 'group' | 'radio'
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');

  // Dynamic Hosts List (10 Girls - live Hearts counter updates!)
  const [hosts, setHosts] = useState(INITIAL_HOSTS);
  const [blockedHostIds, setBlockedHostIds] = useState([]);
  const [selectedProfileHost, setSelectedProfileHost] = useState(null);

  // Safety: 3-Strike Bad Word Auto-Ban & Report Modal
  const [badWordStrikes, setBadWordStrikes] = useState(0);
  const [isAutoBanned, setIsAutoBanned] = useState(false);
  const [reportModalTarget, setReportModalTarget] = useState(null);
  const [reportReason, setReportReason] = useState('Abusive Language');

  // Wallets & Transactions
  const [boyCoins, setBoyCoins] = useState(120); // Demo Coins
  const [girlHearts, setGirlHearts] = useState(640); // 1 Heart = ₹0.50 -> ₹320 (meets ₹200 min withdraw!)
  const [transactions, setTransactions] = useState([
    { id: 't1', title: 'Welcome Demo Coins', type: 'credit', amount: '+120 Coins', date: 'Today, 09:00 PM' },
    { id: 't2', title: 'Sent Big Heart 💖 to Kavya', type: 'debit', amount: '-50 Coins', date: 'Yesterday' },
  ]);
  const [upiWithdrawId, setUpiWithdrawId] = useState('host@okaxis');
  const [upiWithdrawAmount, setUpiWithdrawAmount] = useState('200');
  const [razorpayPlan, setRazorpayPlan] = useState(null);
  const [razorpayProcessing, setRazorpayProcessing] = useState(false);

  // 1-to-1 Voice Call State
  const [activeCall, setActiveCall] = useState(null);
  const [lowBalanceModal, setLowBalanceModal] = useState(false);
  const [ratingModalHost, setRatingModalHost] = useState(null);
  const [ratingHearts, setRatingHearts] = useState(5);
  const [ratingText, setRatingText] = useState('');
  const [callHistory, setCallHistory] = useState([
    { id: 'c1', host: INITIAL_HOSTS[0], duration: '03:20', date: 'Today, 7:45 PM', coinsSpent: 30 },
    { id: 'c2', host: INITIAL_HOSTS[1], duration: '01:50', date: 'Yesterday', coinsSpent: 20 },
  ]);

  // Group Voice Rooms (5 Rooms)
  const [rooms, setRooms] = useState(INITIAL_ROOMS);
  const [activeRoomId, setActiveRoomId] = useState(null);
  const [showCreateRoomModal, setShowCreateRoomModal] = useState(false);
  const [newRoomName, setNewRoomName] = useState('');
  const [newRoomLang, setNewRoomLang] = useState('Kannada');

  // Heart Gift Sheet & Bursting Animation
  const [heartSheetContext, setHeartSheetContext] = useState(null); // { recipientName, hostId, isRadio }
  const [heartBurstAnim, setHeartBurstAnim] = useState(null); // { gift, sender, recipient }

  // Radio State + Top Fan Badge Tracking
  const [radioListeners] = useState(1284);
  const [radioMuted, setRadioMuted] = useState(false);
  const [radioRequestInput, setRadioRequestInput] = useState('');
  const [radioHeartLeaderboard, setRadioHeartLeaderboard] = useState({
    Deepak: 120,
    Sneha: 85,
  });
  const [radioFeed, setRadioFeed] = useState([
    { id: 'rf1', user: 'Deepak', text: 'Play Mungaru Male title song please! 🎵', type: 'request' },
    { id: 'rf2', user: 'Sneha', text: 'Sent a Big Heart 💖 (50 Coins) to RJ Kavya!', type: 'gift' },
    { id: 'rf3', user: 'Manjunath', text: 'Namaskara Bengaluru! Awesome Kannada show ❤️', type: 'request' },
  ]);

  // Post-Call Safe Chat (Text + Voice Notes + 10 Heart Stickers, NO Photos)
  const [activeChatHost, setActiveChatHost] = useState(null);
  const [showStickerPack, setShowStickerPack] = useState(false);
  const [chatMessages, setChatMessages] = useState({
    h1: [
      { id: 'm1', sender: 'host', type: 'text', text: 'Namaskara! Thanks for calling ❤️ Maatadi khushi aaytu!', time: '7:48 PM' },
      { id: 'm2', sender: 'me', type: 'sticker', text: '💖', time: '7:49 PM' },
    ],
  });
  const [chatInput, setChatInput] = useState('');
  const [isRecordingVoice, setIsRecordingVoice] = useState(false);
  const [voiceRecordSec, setVoiceRecordSec] = useState(0);

  // Notifications & Toasts
  const [notifications, setNotifications] = useState([
    {
      id: 'n1',
      title: 'Send Heart to your favourite friend today ❤️',
      body: '120 Demo Coins credited! Call Madi & make Kannada friends on FRDZ.',
      time: 'Just now',
      unread: true,
    },
  ]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [toast, setToast] = useState(null);

  // Admin Panel Shared State
  const [adminUsers, setAdminUsers] = useState(INITIAL_ADMIN_USERS);
  const [kycQueue, setKycQueue] = useState(INITIAL_KYC_QUEUE);
  const [withdrawals, setWithdrawals] = useState(INITIAL_WITHDRAWALS);
  const [adminStats, setAdminStats] = useState({
    totalUsers: 24680,
    revenueToday: 112450,
    callsToday: 4215,
    heartsSentToday: 68420,
  });
  const [pushTitle, setPushTitle] = useState('FRDZ Heart Special ❤️');
  const [pushBody, setPushBody] = useState('Send Heart to your favourite friend today ❤️');

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3200);
  };

  // ============================================================================
  // SAFETY ENGINE: 3-Strike Bad Word Auto-Ban
  // ============================================================================

  const checkBadWords = (text) => {
    const lower = text.toLowerCase();
    const found = BAD_WORDS.some((w) => lower.includes(w));
    if (!found) return false;

    const nextStrikes = badWordStrikes + 1;
    setBadWordStrikes(nextStrikes);
    if (nextStrikes >= 3) {
      setIsAutoBanned(true);
      showToast('AUTO-BANNED: 3 bad-word violations detected!', 'error');
    } else {
      showToast(`Warning ${nextStrikes}/3: Bad words are not allowed! Auto-ban at 3 strikes.`, 'error');
    }
    return true;
  };

  // ============================================================================
  // EFFECTS: Splash Timer, Live Call Countdown, Voice Note Timer
  // ============================================================================

  useEffect(() => {
    if (onboardingStep === 'splash') {
      const timer = setTimeout(() => setOnboardingStep('age_gate'), 2400);
      return () => clearTimeout(timer);
    }
  }, [onboardingStep]);

  useEffect(() => {
    if (!activeCall) return;

    if (activeCall.status === 'connecting') {
      const connectTimer = setTimeout(() => {
        setActiveCall((prev) => (prev ? { ...prev, status: 'connected' } : null));
      }, 2000);
      return () => clearTimeout(connectTimer);
    }

    if (activeCall.status === 'connected') {
      const interval = setInterval(() => {
        setActiveCall((prev) => (prev ? { ...prev, seconds: prev.seconds + 1 } : null));

        // 10 Coins = 1 Minute -> Deduct 1 Coin every 6 seconds live
        if (userRole === 'BOY') {
          setActiveCall((prev) => {
            if (!prev) return null;
            if ((prev.seconds + 1) % 6 === 0) {
              setBoyCoins((coins) => {
                const updated = Math.max(0, coins - 1);
                if (updated === 0) {
                  setTimeout(() => endActiveCall(true), 60);
                }
                return updated;
              });
            }
            return prev;
          });
        } else {
          setActiveCall((prev) => {
            if (!prev) return null;
            if ((prev.seconds + 1) % 6 === 0) {
              setGirlHearts((h) => h + 1);
            }
            return prev;
          });
        }
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [activeCall?.status, userRole]);

  useEffect(() => {
    if (!isRecordingVoice) {
      setVoiceRecordSec(0);
      return;
    }
    const t = setInterval(() => setVoiceRecordSec((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [isRecordingVoice]);

  // ============================================================================
  // CALL HANDLERS
  // ============================================================================

  const startCall = (host) => {
    if (blockedHostIds.includes(host.id)) {
      showToast('You have blocked this user.', 'error');
      return;
    }
    if (userRole === 'BOY' && boyCoins < 10) {
      setLowBalanceModal(true);
      return;
    }
    setSelectedProfileHost(null);
    setActiveCall({
      host,
      status: 'connecting',
      seconds: 0,
      muted: false,
      speaker: true,
    });
    setAdminStats((s) => ({ ...s, callsToday: s.callsToday + 1 }));
  };

  const endActiveCall = (dueToZeroBalance = false) => {
    if (!activeCall) return;
    const endedHost = activeCall.host;
    const secs = activeCall.seconds;
    const minsFormatted = `${String(Math.floor(secs / 60)).padStart(2, '0')}:${String(secs % 60).padStart(2, '0')}`;
    const coinsUsed = Math.max(1, Math.ceil((secs / 60) * 10));

    if (secs > 0) {
      setCallHistory((prev) => [
        { id: `c-${Date.now()}`, host: endedHost, duration: minsFormatted, date: 'Just now', coinsSpent: coinsUsed },
        ...prev,
      ]);
      if (userRole === 'BOY') {
        setTransactions((prev) => [
          { id: `t-${Date.now()}`, title: `Voice Call: ${endedHost.name}`, type: 'debit', amount: `-${coinsUsed} Coins`, date: 'Just now' },
          ...prev,
        ]);
      }
    }

    setActiveCall(null);
    if (dueToZeroBalance) {
      setLowBalanceModal(true);
      showToast('Balance 0! Call auto-disconnected.', 'error');
    } else {
      setRatingHearts(5);
      setRatingText('');
      setRatingModalHost(endedHost);
    }
  };

  const fastForwardMinuteInCall = () => {
    if (!activeCall || activeCall.status !== 'connected') return;
    setActiveCall((prev) => (prev ? { ...prev, seconds: prev.seconds + 60 } : null));
    if (userRole === 'BOY') {
      setBoyCoins((prev) => {
        const next = Math.max(0, prev - 10);
        if (next === 0) setTimeout(() => endActiveCall(true), 80);
        return next;
      });
    } else {
      setGirlHearts((h) => h + 10);
    }
  };

  // ============================================================================
  // HEART GIFT HANDLER (Ding Sound + Burst Animation + Live Host Hearts + Top Fan)
  // ============================================================================

  const handleSendHeartGift = (gift, ctx) => {
    const recipientName = ctx?.recipientName || 'Kavya Gowda';
    const hostId = ctx?.hostId || 'h1';
    const isRadio = Boolean(ctx?.isRadio);

    if (userRole === 'BOY' && boyCoins < gift.coins) {
      setHeartSheetContext(null);
      setLowBalanceModal(true);
      return;
    }

    if (userRole === 'BOY') {
      setBoyCoins((c) => c - gift.coins);
      setTransactions((prev) => [
        {
          id: `g-${Date.now()}`,
          title: `Sent ${gift.name} ${gift.emoji} to ${recipientName}`,
          type: 'debit',
          amount: `-${gift.coins} Coins`,
          date: 'Just now',
        },
        ...prev,
      ]);
    } else {
      setGirlHearts((h) => h + gift.hearts);
    }

    // Increase Host's Total Hearts Live!
    setHosts((prev) =>
      prev.map((h) => (h.id === hostId ? { ...h, totalHearts: h.totalHearts + gift.hearts } : h))
    );

    // Update Admin Stats Live!
    setAdminStats((s) => ({ ...s, heartsSentToday: s.heartsSentToday + gift.hearts }));

    // Play Ding Sound & Trigger Bursting Heart Animation
    playHeartDingSound();
    setHeartSheetContext(null);
    setHeartBurstAnim({ gift, sender: userProfile.name, recipient: recipientName });

    if (isRadio) {
      setRadioHeartLeaderboard((prev) => ({
        ...prev,
        [userProfile.name]: (prev[userProfile.name] || 0) + gift.hearts,
      }));
      setRadioFeed((prev) => [
        {
          id: `rf-${Date.now()}`,
          user: userProfile.name,
          text: `Sent ${gift.name} ${gift.emoji} (+${gift.hearts} Hearts)!`,
          type: 'gift',
        },
        ...prev,
      ]);
    }

    setTimeout(() => setHeartBurstAnim(null), 2600);
  };

  // Compute Radio Top Fan dynamically
  const topRadioFan = Object.entries(radioHeartLeaderboard).sort((a, b) => b[1] - a[1])[0] || ['Deepak', 120];

  // ============================================================================
  // WALLET: RAZORPAY RECHARGE & GIRL WITHDRAW (Min ₹200)
  // ============================================================================

  const confirmRazorpayPayment = () => {
    if (!razorpayPlan) return;
    setRazorpayProcessing(true);
    setTimeout(() => {
      setBoyCoins((c) => c + razorpayPlan.coins);
      setTransactions((prev) => [
        {
          id: `rzp-${Date.now()}`,
          title: `UPI Recharge (₹${razorpayPlan.price})`,
          type: 'credit',
          amount: `+${razorpayPlan.coins} Coins`,
          date: 'Just now',
        },
        ...prev,
      ]);
      setAdminStats((s) => ({ ...s, revenueToday: s.revenueToday + razorpayPlan.price }));
      setRazorpayProcessing(false);
      setRazorpayPlan(null);
      setLowBalanceModal(false);
      showToast(`₹${razorpayPlan.price} Paid! +${razorpayPlan.coins} Coins added ❤️`, 'success');
    }, 1100);
  };

  const handleGirlWithdraw = () => {
    const amountNum = Number(upiWithdrawAmount);
    const maxRs = Math.floor(girlHearts * 0.5);
    if (!upiWithdrawId.includes('@')) {
      showToast('Enter a valid UPI ID (e.g. name@okaxis)', 'error');
      return;
    }
    if (isNaN(amountNum) || amountNum < 200) {
      showToast('Minimum withdrawal is ₹200 (400 Hearts)', 'error');
      return;
    }
    if (amountNum > maxRs) {
      showToast(`Insufficient Hearts! Max available: ₹${maxRs}`, 'error');
      return;
    }

    const heartsNeeded = amountNum * 2;
    setGirlHearts((h) => h - heartsNeeded);
    setWithdrawals((prev) => [
      {
        id: `w-${Date.now()}`,
        hostName: userProfile.name,
        upiId: upiWithdrawId,
        amount: amountNum,
        hearts: heartsNeeded,
        status: 'Pending',
        date: 'Just now',
      },
      ...prev,
    ]);
    showToast(`₹${amountNum} withdraw request submitted!`, 'success');
  };

  // ============================================================================
  // ROOMS: CREATE, JOIN, MODERATE
  // ============================================================================

  const handleCreateRoom = () => {
    if (!newRoomName.trim()) {
      showToast('Please enter a Room Name', 'error');
      return;
    }
    const created = {
      id: `r-${Date.now()}`,
      name: newRoomName.trim(),
      language: newRoomLang,
      hostId: 'h1',
      hostName: userProfile.name,
      hostAvatar: userProfile.avatar,
      listeners: 1,
      maxSpeakers: 8,
      speakers: [
        {
          id: 'me-host',
          name: userProfile.name,
          role: 'RJ',
          muted: false,
          speaking: true,
          avatar: userProfile.avatar,
        },
      ],
    };
    setRooms((prev) => [created, ...prev]);
    setNewRoomName('');
    setShowCreateRoomModal(false);
    setActiveRoomId(created.id);
    showToast('Live Voice Room Created! 🎙️', 'success');
  };

  const toggleSpeakerMute = (roomId, speakerId) => {
    setRooms((prev) =>
      prev.map((r) => {
        if (r.id !== roomId) return r;
        return {
          ...r,
          speakers: r.speakers.map((sp) =>
            sp.id === speakerId ? { ...sp, muted: !sp.muted, speaking: sp.muted } : sp
          ),
        };
      })
    );
  };

  // ============================================================================
  // CHAT: TEXT + VOICE NOTE + 10 HEART STICKERS (NO PHOTOS + BAD WORD FILTER)
  // ============================================================================

  const sendChatMessage = (type = 'text', content = '') => {
    if (!activeChatHost) return;
    if (type === 'text') {
      if (!content.trim()) return;
      if (checkBadWords(content)) {
        setChatInput('');
        return;
      }
    }

    const hostId = activeChatHost.id;
    const msg = {
      id: `msg-${Date.now()}`,
      sender: 'me',
      type,
      text: type === 'voice' ? `Voice Note (${voiceRecordSec || 3}s)` : content.trim(),
      time: 'Just now',
    };

    setChatMessages((prev) => ({
      ...prev,
      [hostId]: [...(prev[hostId] || []), msg],
    }));
    setChatInput('');
    setShowStickerPack(false);

    if (type === 'sticker') playHeartDingSound();

    setTimeout(() => {
      setChatMessages((prev) => ({
        ...prev,
        [hostId]: [
          ...(prev[hostId] || []),
          {
            id: `reply-${Date.now()}`,
            sender: 'host',
            type: 'text',
            text: type === 'sticker' ? 'Aww thank you for the Heart! 💖 Call madi soon!' : 'Super! Call madi whenever you are free 💜',
            time: 'Just now',
          },
        ],
      }));
    }, 1000);
  };

  // ============================================================================
  // SAFETY: BLOCK & REPORT HANDLERS
  // ============================================================================

  const handleBlockHost = (host) => {
    if (!blockedHostIds.includes(host.id)) {
      setBlockedHostIds((prev) => [...prev, host.id]);
    }
    if (activeCall?.host?.id === host.id) setActiveCall(null);
    if (selectedProfileHost?.id === host.id) setSelectedProfileHost(null);
    if (activeChatHost?.id === host.id) setActiveChatHost(null);
    showToast(`${host.name} has been blocked.`, 'info');
  };

  const submitReport = () => {
    if (!reportModalTarget) return;
    showToast(`Reported ${reportModalTarget.name} for "${reportReason}". Safety team notified.`, 'success');
    setReportModalTarget(null);
  };

  // ============================================================================
  // ADMIN PANEL HANDLERS
  // ============================================================================

  const toggleBlockUser = (id) => {
    setAdminUsers((prev) => prev.map((u) => (u.id === id ? { ...u, blocked: !u.blocked } : u)));
    showToast('User status updated', 'info');
  };

  const handleKycDecision = (id, status) => {
    setKycQueue((prev) => prev.map((k) => (k.id === id ? { ...k, status } : k)));
    const item = kycQueue.find((k) => k.id === id);
    if (item && item.name === userProfile.name) {
      setUserProfile((p) => ({ ...p, aadhaarVerified: status === 'Approved', kycStatus: status }));
    }
    showToast(`Aadhaar KYC ${status}`, status === 'Approved' ? 'success' : 'error');
  };

  const handleWithdrawDecision = (id, status) => {
    setWithdrawals((prev) => prev.map((w) => (w.id === id ? { ...w, status } : w)));
    showToast(`Withdrawal marked ${status}`, 'success');
  };

  const handleSendAdminPush = () => {
    if (!pushTitle.trim() || !pushBody.trim()) {
      showToast('Enter both notification title and message', 'error');
      return;
    }
    setNotifications((prev) => [
      { id: `push-${Date.now()}`, title: pushTitle.trim(), body: pushBody.trim(), time: 'Just now', unread: true },
      ...prev,
    ]);
    showToast('Push Notification sent to all users! ❤️', 'success');
  };

  // Filtered Lists
  const visibleHosts = hosts.filter((h) => !blockedHostIds.includes(h.id));
  const filteredHosts = visibleHosts.filter((h) => {
    const matchesCat = categoryFilter === 'All' || h.language === categoryFilter;
    const matchesSearch =
      !searchQuery.trim() ||
      h.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      h.language.toLowerCase().includes(searchQuery.toLowerCase()) ||
      h.city.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const filteredRooms = rooms.filter((r) => {
    const matchesCat = categoryFilter === 'All' || r.language === categoryFilter;
    const matchesSearch =
      !searchQuery.trim() ||
      r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.language.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const weeklyLeaderboard = [...hosts].sort((a, b) => b.totalHearts - a.totalHearts).slice(0, 10);
  const activeRoom = rooms.find((r) => r.id === activeRoomId);
  const unreadCount = notifications.filter((n) => n.unread).length;

  // ============================================================================
  // RENDER: ONBOARDING FLOW
  // ============================================================================

  const renderOnboarding = () => {
    if (onboardingStep === 'splash') {
      return (
        <div className="h-full flex flex-col items-center justify-center p-6 text-center bg-[#0F0F1A] relative overflow-hidden">
          <div className="absolute w-72 h-72 rounded-full bg-[#7B2FF7]/25 blur-3xl -top-10 -left-10 animate-pulse" />
          <div className="absolute w-72 h-72 rounded-full bg-[#FF2E7A]/25 blur-3xl -bottom-10 -right-10 animate-pulse" />

          {/* Bursting Hearts around Mic + Heart Logo */}
          <div className="relative flex items-center justify-center mb-6">
            <span className="absolute -top-8 -left-8 text-2xl animate-bounce">💖</span>
            <span className="absolute -top-6 -right-10 text-xl animate-ping">❤️</span>
            <span className="absolute -bottom-6 -left-10 text-xl animate-pulse">💗</span>
            <span className="absolute -bottom-8 -right-8 text-2xl animate-bounce">💜</span>
            <FrdzLogo size="lg" beating />
          </div>

          <p className="text-xl font-extrabold text-white font-kannada mt-2">ಮಾತಾಡಿ, ಫ್ರೆಂಡ್ ಆಗು</p>
          <p className="text-sm text-purple-200/85 mt-1">Talk and Become Friends ❤️</p>
          <div className="mt-10 flex items-center gap-2 text-xs text-pink-300/80">
            <Heart size={14} className="fill-pink-500 text-pink-500 animate-ping" />
            Connecting Karnataka's Voice Community...
          </div>
        </div>
      );
    }

    if (onboardingStep === 'age_gate') {
      return (
        <div className="h-full flex flex-col items-center justify-center p-6 bg-[#0F0F1A]">
          <div className="w-full rounded-3xl bg-[#1A1A2E] border border-pink-500/30 p-6 text-center shadow-2xl">
            <div
              className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-pink-500/30"
              style={{ background: 'linear-gradient(135deg, #7B2FF7 0%, #FF2E7A 100%)' }}
            >
              <ShieldCheck size={34} className="text-white" />
            </div>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-pink-500/20 text-pink-300 mb-3">
              SAFETY FIRST • 18+ ONLY
            </span>
            <h2 className="text-xl font-bold text-white">Age Verification</h2>
            <p className="text-sm text-gray-300 mt-2 leading-relaxed">
              FRDZ is a safe, moderated voice community strictly for adults aged <strong className="text-white">18 years and above</strong>. Zero tolerance for abuse (3-strike auto-ban).
            </p>
            <p className="text-xs text-purple-300 font-kannada mt-2">
              ನನಗೆ 18 ವರ್ಷಕ್ಕಿಂತ ಹೆಚ್ಚು ವಯಸ್ಸಾಗಿದೆ ಎಂದು ದೃಢೀಕರಿಸುತ್ತೇನೆ.
            </p>
            <button
              onClick={() => setOnboardingStep('language')}
              className="w-full mt-6 py-3.5 rounded-2xl font-bold text-white shadow-lg shadow-pink-500/30 active:scale-95 transition"
              style={{ background: 'linear-gradient(135deg, #7B2FF7 0%, #FF2E7A 100%)' }}
            >
              Yes, I am 18+ • ಮುಂದುವರಿಸಿ
            </button>
            <button
              onClick={() => showToast('FRDZ is strictly for users aged 18+ only.', 'error')}
              className="w-full mt-3 py-2.5 rounded-2xl text-sm text-gray-400 hover:text-white transition"
            >
              I am under 18 (Exit)
            </button>
          </div>
        </div>
      );
    }

    if (onboardingStep === 'language') {
      return (
        <div className="h-full flex flex-col p-6 bg-[#0F0F1A]">
          <div className="mt-4 mb-6">
            <FrdzLogo size="sm" />
            <h2 className="text-2xl font-bold text-white mt-5">Select Your Language</h2>
            <p className="text-sm text-purple-200/70 font-kannada mt-1">ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ</p>
          </div>

          <div className="grid grid-cols-1 gap-3 flex-1 overflow-y-auto">
            {LANGUAGES.map((lang) => {
              const active = selectedLang === lang.label;
              return (
                <button
                  key={lang.code}
                  onClick={() => {
                    setSelectedLang(lang.label);
                    setUserProfile((p) => ({ ...p, language: lang.label }));
                  }}
                  className={`flex items-center justify-between p-4 rounded-2xl border transition ${
                    active
                      ? 'border-pink-500 bg-gradient-to-r from-[#7B2FF7]/25 to-[#FF2E7A]/25'
                      : 'border-white/10 bg-[#1A1A2E] hover:border-purple-500/40'
                  }`}
                >
                  <div className="text-left">
                    <div className="text-base font-bold text-white">{lang.native}</div>
                    <div className="text-xs text-gray-400">
                      {lang.label} {lang.code === 'kn' && '(Default)'}
                    </div>
                  </div>
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center ${
                      active ? 'bg-pink-500 text-white' : 'border border-gray-500'
                    }`}
                  >
                    {active && <Heart size={12} className="fill-white" />}
                  </div>
                </button>
              );
            })}
          </div>

          <button
            onClick={() => setOnboardingStep('gender')}
            className="w-full mt-4 py-3.5 rounded-2xl font-bold text-white shadow-lg shadow-pink-500/30"
            style={{ background: 'linear-gradient(135deg, #7B2FF7 0%, #FF2E7A 100%)' }}
          >
            Continue • ಮುಂದುವರಿಸಿ
          </button>
        </div>
      );
    }

    if (onboardingStep === 'gender') {
      return (
        <div className="h-full flex flex-col p-6 bg-[#0F0F1A]">
          <button onClick={() => setOnboardingStep('language')} className="text-gray-400 hover:text-white flex items-center gap-1 text-sm mb-4">
            <ArrowLeft size={16} /> Back
          </button>
          <h2 className="text-2xl font-bold text-white">Select Gender / Role</h2>
          <p className="text-sm text-purple-200/70 font-kannada mt-1">ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ಆಯ್ಕೆಮಾಡಿ</p>

          <div className="grid grid-cols-1 gap-4 mt-6 flex-1">
            {[
              {
                role: 'BOY',
                title: 'Boy / Listener',
                kn: 'ಹುಡುಗ (Call Madi & Heart Kodu)',
                desc: 'Recharge coins via UPI, make 1-to-1 calls, send Hearts & join live rooms.',
                emoji: '🎧',
              },
              {
                role: 'GIRL',
                title: 'Girl / Voice Host',
                kn: 'ಹುಡುಗಿ (ಮಾತನಾಡಿ ಹಣ ಗಳಿಸಿ ❤️)',
                desc: 'Earn Hearts (1 Heart = ₹0.50) & withdraw via UPI (Min ₹200). Aadhaar verified.',
                emoji: '🎙️',
              },
              {
                role: 'RJ',
                title: 'RJ / Room Moderator',
                kn: 'ಆರ್‌ಜೆ (ರೂಮ್ ನಿರ್ವಹಿಸಿ)',
                desc: 'Host live voice rooms, Radio shows & moderate speakers.',
                emoji: '👑',
              },
            ].map((item) => {
              const active = userRole === item.role;
              return (
                <button
                  key={item.role}
                  onClick={() => setUserRole(item.role)}
                  className={`p-4 rounded-2xl border text-left transition flex items-start gap-3.5 ${
                    active
                      ? 'border-pink-500 bg-gradient-to-r from-[#7B2FF7]/25 to-[#FF2E7A]/25'
                      : 'border-white/10 bg-[#1A1A2E]'
                  }`}
                >
                  <div className="text-3xl">{item.emoji}</div>
                  <div className="flex-1">
                    <div className="font-bold text-white flex items-center justify-between">
                      <span>{item.title}</span>
                      {active && <Heart size={16} className="text-pink-400 fill-pink-400" />}
                    </div>
                    <div className="text-xs text-pink-300 font-kannada mt-0.5">{item.kn}</div>
                    <p className="text-xs text-gray-400 mt-1.5 leading-relaxed">{item.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>

          <button
            onClick={() => setOnboardingStep('otp')}
            className="w-full mt-4 py-3.5 rounded-2xl font-bold text-white shadow-lg shadow-pink-500/30"
            style={{ background: 'linear-gradient(135deg, #7B2FF7 0%, #FF2E7A 100%)' }}
          >
            Continue • ಮುಂದುವರಿಸಿ
          </button>
        </div>
      );
    }

    if (onboardingStep === 'otp') {
      return (
        <div className="h-full flex flex-col p-6 bg-[#0F0F1A]">
          <button onClick={() => setOnboardingStep('gender')} className="text-gray-400 hover:text-white flex items-center gap-1 text-sm mb-4">
            <ArrowLeft size={16} /> Back
          </button>
          <h2 className="text-2xl font-bold text-white">Phone Login</h2>
          <p className="text-sm text-purple-200/70 font-kannada mt-1">ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಮತ್ತು OTP ನಮೂದಿಸಿ</p>

          <div className="mt-6 space-y-4 flex-1">
            <div>
              <label className="text-xs text-gray-400">Mobile Number (India)</label>
              <div className="mt-1.5 flex items-center bg-[#1A1A2E] border border-white/10 rounded-2xl px-4 py-3">
                <span className="text-white font-bold pr-3 border-r border-white/10">+91</span>
                <input
                  type="tel"
                  maxLength={10}
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value.replace(/\D/g, ''))}
                  placeholder="98450 12345"
                  className="bg-transparent text-white outline-none pl-3 flex-1 text-base tracking-wider"
                />
              </div>
            </div>

            {!otpSent ? (
              <button
                onClick={() => {
                  if (phoneInput.length < 10) {
                    showToast('Enter a valid 10-digit mobile number', 'error');
                    return;
                  }
                  setOtpSent(true);
                  setOtpInput('1234');
                  showToast('Demo OTP sent: 1234', 'success');
                }}
                className="w-full py-3.5 rounded-2xl font-bold text-white shadow-lg"
                style={{ background: 'linear-gradient(135deg, #7B2FF7 0%, #FF2E7A 100%)' }}
              >
                Send OTP • OTP ಕಳುಹಿಸಿ
              </button>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="text-xs text-gray-400">Enter 4-Digit OTP (Demo: 1234)</label>
                  <input
                    type="text"
                    maxLength={4}
                    value={otpInput}
                    onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, ''))}
                    className="mt-1.5 w-full bg-[#1A1A2E] border border-pink-500/50 rounded-2xl px-4 py-3 text-center text-2xl font-bold tracking-[0.6em] text-white outline-none"
                  />
                </div>
                <button
                  onClick={() => {
                    if (otpInput.length < 4) {
                      showToast('Enter 4-digit OTP', 'error');
                      return;
                    }
                    setOnboardingStep('profile');
                  }}
                  className="w-full py-3.5 rounded-2xl font-bold text-white shadow-lg shadow-pink-500/30"
                  style={{ background: 'linear-gradient(135deg, #7B2FF7 0%, #FF2E7A 100%)' }}
                >
                  Verify & Login • ಲಾಗಿನ್ ಆಗಿ
                </button>
              </div>
            )}
          </div>
          <p className="text-[11px] text-center text-gray-500">
            Powered by Firebase Auth • Your number is never shared.
          </p>
        </div>
      );
    }

    if (onboardingStep === 'profile') {
      return (
        <div className="h-full flex flex-col p-6 bg-[#0F0F1A] overflow-y-auto">
          <h2 className="text-2xl font-bold text-white">Profile Setup</h2>
          <p className="text-xs text-purple-200/70 font-kannada mt-1">ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ</p>

          <div className="mt-5 space-y-4 flex-1">
            <div className="flex items-center gap-4">
              <img
                src={userProfile.avatar}
                alt="Avatar"
                className="w-16 h-16 rounded-2xl border-2 border-pink-500 bg-[#1A1A2E]"
              />
              <button
                onClick={() => {
                  const seed = Math.random().toString(36).substring(7);
                  setUserProfile((p) => ({
                    ...p,
                    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}&backgroundColor=ffd5dc`,
                  }));
                }}
                className="px-3.5 py-2 rounded-xl bg-[#1A1A2E] border border-white/10 text-xs text-purple-200 hover:border-pink-500"
              >
                Change Photo ❤️
              </button>
            </div>

            <div>
              <label className="text-xs text-gray-400">Your Name</label>
              <input
                type="text"
                value={userProfile.name}
                onChange={(e) => setUserProfile((p) => ({ ...p, name: e.target.value }))}
                className="mt-1 w-full bg-[#1A1A2E] border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none focus:border-pink-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-gray-400">Age (18+ Only)</label>
                <input
                  type="number"
                  min={18}
                  max={70}
                  value={userProfile.age}
                  onChange={(e) => setUserProfile((p) => ({ ...p, age: e.target.value }))}
                  className="mt-1 w-full bg-[#1A1A2E] border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none focus:border-pink-500"
                />
              </div>
              <div>
                <label className="text-xs text-gray-400">City</label>
                <input
                  type="text"
                  value={userProfile.city}
                  onChange={(e) => setUserProfile((p) => ({ ...p, city: e.target.value }))}
                  className="mt-1 w-full bg-[#1A1A2E] border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none focus:border-pink-500"
                />
              </div>
            </div>

            <div>
              <label className="text-xs text-gray-400">Interests</label>
              <div className="flex flex-wrap gap-2 mt-2">
                {INTERESTS_LIST.map((tag) => {
                  const active = userProfile.interests.includes(tag);
                  return (
                    <button
                      key={tag}
                      onClick={() => {
                        setUserProfile((p) => ({
                          ...p,
                          interests: active ? p.interests.filter((i) => i !== tag) : [...p.interests, tag],
                        }));
                      }}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition ${
                        active
                          ? 'bg-gradient-to-r from-[#7B2FF7] to-[#FF2E7A] text-white'
                          : 'bg-[#1A1A2E] text-gray-300 border border-white/10'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <button
            onClick={() => {
              if (Number(userProfile.age) < 18) {
                showToast('You must be 18+ to join FRDZ', 'error');
                return;
              }
              if (userRole === 'GIRL') {
                setOnboardingStep('kyc');
              } else {
                setOnboardingStep('app');
                showToast('Welcome to FRDZ! Maatadi, Friend Aagu ❤️', 'success');
              }
            }}
            className="w-full mt-4 py-3.5 rounded-2xl font-bold text-white shadow-lg shadow-pink-500/30"
            style={{ background: 'linear-gradient(135deg, #7B2FF7 0%, #FF2E7A 100%)' }}
          >
            {userRole === 'GIRL' ? 'Next: Aadhaar Verification' : 'Enter FRDZ • ಒಳಗೆ ಬನ್ನಿ'}
          </button>
        </div>
      );
    }

    if (onboardingStep === 'kyc') {
      return (
        <div className="h-full flex flex-col p-6 bg-[#0F0F1A] overflow-y-auto">
          <div className="flex items-center gap-2 text-pink-400 text-xs font-bold mb-2">
            <ShieldCheck size={16} /> HOST VERIFICATION
          </div>
          <h2 className="text-2xl font-bold text-white">Aadhaar + Selfie KYC</h2>
          <p className="text-xs text-gray-400 mt-1">
            Required for Girl Hosts to ensure genuine profiles & enable ₹200+ UPI withdrawals.
          </p>

          <div className="mt-5 space-y-4 flex-1">
            <div>
              <label className="text-xs text-gray-400">12-Digit Aadhaar Number</label>
              <input
                type="text"
                value={aadhaarNumber}
                onChange={(e) => setAadhaarNumber(e.target.value)}
                className="mt-1 w-full bg-[#1A1A2E] border border-white/10 rounded-xl px-4 py-3 text-white tracking-widest outline-none focus:border-pink-500"
              />
            </div>

            <div className="rounded-2xl border border-dashed border-purple-500/40 bg-[#1A1A2E] p-5 text-center">
              {selfieCaptured ? (
                <div className="flex flex-col items-center">
                  <img
                    src={userProfile.avatar}
                    alt="Selfie"
                    className="w-20 h-20 rounded-full border-2 border-emerald-400 mb-2"
                  />
                  <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
                    <CheckCircle2 size={14} /> Live Selfie Captured
                  </span>
                </div>
              ) : (
                <div className="flex flex-col items-center">
                  <Camera size={32} className="text-pink-400 mb-2" />
                  <p className="text-xs text-gray-300">Take a quick live selfie to match Aadhaar</p>
                  <button
                    onClick={() => setSelfieCaptured(true)}
                    className="mt-3 px-4 py-2 rounded-xl bg-pink-600/30 border border-pink-500/40 text-xs font-semibold text-pink-200 hover:bg-pink-600/50"
                  >
                    Capture Live Selfie
                  </button>
                </div>
              )}
            </div>
          </div>

          <button
            onClick={() => {
              if (!selfieCaptured) {
                showToast('Please capture your selfie first', 'error');
                return;
              }
              setKycQueue((prev) => [
                {
                  id: `kyc-${Date.now()}`,
                  name: userProfile.name,
                  phone: `+91 ${phoneInput}`,
                  aadhaarLast4: aadhaarNumber.replace(/\s/g, '').slice(-4) || '3312',
                  city: userProfile.city,
                  status: 'Pending',
                  avatar: userProfile.avatar,
                  submittedAt: 'Just now',
                },
                ...prev,
              ]);
              setUserProfile((p) => ({ ...p, kycStatus: 'Pending' }));
              setOnboardingStep('app');
              showToast('KYC Submitted! Admin can approve in Admin Panel.', 'success');
            }}
            className="w-full mt-4 py-3.5 rounded-2xl font-bold text-white shadow-lg shadow-pink-500/30"
            style={{ background: 'linear-gradient(135deg, #7B2FF7 0%, #FF2E7A 100%)' }}
          >
            Submit Verification • ಸಲ್ಲಿಸಿ
          </button>
        </div>
      );
    }

    return null;
  };

  // ============================================================================
  // RENDER: MOBILE APP TABS
  // ============================================================================

  const renderHomeTab = () => (
    <div className="space-y-5 pb-24">
      {/* Search Bar */}
      <div className="relative">
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-purple-300/70" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Find Kannada Friends / ಕನ್ನಡ ಸ್ನೇಹಿತರನ್ನು ಹುಡುಕಿ"
          className="w-full bg-[#1A1A2E] border border-white/10 rounded-2xl pl-10 pr-4 py-3 text-xs text-white placeholder-gray-400 outline-none focus:border-pink-500/60"
        />
      </div>

      {/* Categories Row */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {['All', 'Kannada', 'Hindi', 'Telugu', 'Tamil'].map((cat) => {
          const active = categoryFilter === cat;
          return (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition ${
                active
                  ? 'text-white shadow-md shadow-pink-500/25'
                  : 'bg-[#1A1A2E] text-gray-300 border border-white/10 hover:border-purple-500/40'
              }`}
              style={active ? { background: 'linear-gradient(135deg, #7B2FF7 0%, #FF2E7A 100%)' } : undefined}
            >
              {cat === 'Kannada' ? 'ಕನ್ನಡ • Kannada' : cat}
            </button>
          );
        })}
      </div>

      {/* Section 1: Online Now (10 Girls Horizontal Cards with Total Hearts) */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Online Now ({filteredHosts.length})
            </h3>
            <p className="text-[11px] text-purple-300/70 font-kannada">ಈಗ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿದ್ದಾರೆ • 10 Coins/min</p>
          </div>
          <span className="text-[11px] text-pink-400 font-semibold flex items-center gap-1">
            <Heart size={12} className="fill-pink-500 text-pink-500" /> Hearts Live
          </span>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
          {filteredHosts.map((host) => (
            <div
              key={host.id}
              className="min-w-[168px] rounded-3xl bg-[#1A1A2E] border border-white/10 p-3 flex flex-col justify-between shadow-lg hover:border-pink-500/40 transition"
            >
              <div onClick={() => setSelectedProfileHost(host)} className="cursor-pointer">
                <div className="relative w-16 h-16 mx-auto">
                  <img
                    src={host.avatar}
                    alt={host.name}
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-purple-500/40"
                  />
                  <span className="w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-[#1A1A2E] absolute -bottom-0.5 -right-0.5" />
                </div>
                <div className="text-center mt-2">
                  <div className="text-sm font-bold text-white truncate flex items-center justify-center gap-1">
                    {host.name}
                    {host.verified && <ShieldCheck size={13} className="text-sky-400 shrink-0" />}
                  </div>
                  <div className="text-[11px] text-purple-300/80 font-kannada">{host.knName}</div>

                  {/* Rating & Language */}
                  <div className="flex items-center justify-center gap-1.5 mt-1.5">
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-200">
                      {host.language}
                    </span>
                    <span className="text-[10px] text-pink-300 flex items-center gap-0.5 font-bold">
                      <Heart size={10} className="fill-pink-400 text-pink-400" /> {host.rating}
                    </span>
                  </div>

                  {/* Total Hearts Received */}
                  <div className="mt-1.5 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-pink-500/15 border border-pink-500/30 text-[10px] font-bold text-pink-300">
                    ❤️ {host.totalHearts.toLocaleString()} Hearts
                  </div>
                </div>
              </div>

              <button
                onClick={() => startCall(host)}
                className="mt-3 w-full py-2 rounded-xl text-xs font-bold text-white flex items-center justify-center gap-1.5 shadow-md shadow-pink-500/25 active:scale-95 transition"
                style={{ background: 'linear-gradient(135deg, #7B2FF7 0%, #FF2E7A 100%)' }}
              >
                <Phone size={13} /> Call Madi
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Live Radio Promo Banner */}
      <div
        onClick={() => {
          setActiveTab('rooms');
          setRoomsSubTab('radio');
        }}
        className="rounded-3xl p-4 cursor-pointer relative overflow-hidden border border-pink-500/30 shadow-lg"
        style={{ background: 'linear-gradient(135deg, rgba(123,47,247,0.35) 0%, rgba(255,46,122,0.35) 100%)' }}
      >
        <div className="flex items-center justify-between">
          <div>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-500 text-white">
              <Radio size={10} /> LIVE RADIO
            </span>
            <h4 className="text-sm font-bold text-white mt-1.5">FRDZ Kannada FM • RJ Kavya</h4>
            <p className="text-[11px] text-purple-100/80 mt-0.5">
              {radioListeners.toLocaleString()} listeners • Top Fan: 👑 {topRadioFan[0]}
            </p>
          </div>
          <div className="w-11 h-11 rounded-2xl bg-white/15 backdrop-blur flex items-center justify-center text-white">
            <Play size={20} className="fill-white ml-0.5" />
          </div>
        </div>
      </div>

      {/* Section 2: Live Rooms (5 Rooms) */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="text-sm font-bold text-white">Live Group Rooms ({filteredRooms.length})</h3>
            <p className="text-[11px] text-purple-300/70 font-kannada">ಲೈವ್ ಧ್ವನಿ ರೂಮ್‌ಗಳು</p>
          </div>
          <button
            onClick={() => setActiveTab('rooms')}
            className="text-xs text-pink-400 font-semibold flex items-center"
          >
            See All <ChevronRight size={14} />
          </button>
        </div>

        <div className="space-y-3">
          {filteredRooms.map((room) => (
            <div
              key={room.id}
              className="rounded-3xl bg-[#1A1A2E] border border-white/10 p-3.5 flex items-center justify-between gap-3 hover:border-purple-500/40 transition"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative shrink-0">
                  <img
                    src={room.hostAvatar}
                    alt={room.hostName}
                    className="w-12 h-12 rounded-2xl border border-pink-500/40"
                  />
                  <span className="absolute -bottom-1 -right-1 px-1.5 py-0.5 rounded-md bg-pink-600 text-[9px] font-bold text-white">
                    LIVE
                  </span>
                </div>
                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-white truncate">{room.name}</h4>
                  <div className="flex items-center gap-2 mt-1 text-[11px] text-gray-400">
                    <span className="text-purple-300">{room.language}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1 text-emerald-400">
                      <Users size={11} /> {room.listeners} listening
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setActiveRoomId(room.id)}
                className="shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold text-white shadow-md active:scale-95 transition"
                style={{ background: 'linear-gradient(135deg, #7B2FF7 0%, #FF2E7A 100%)' }}
              >
                Join Aagu
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderRoomsTab = () => (
    <div className="space-y-4 pb-24">
      <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-[#1A1A2E] border border-white/10">
        <button
          onClick={() => setRoomsSubTab('group')}
          className={`py-2 rounded-xl text-xs font-bold transition ${
            roomsSubTab === 'group' ? 'text-white shadow' : 'text-gray-400'
          }`}
          style={roomsSubTab === 'group' ? { background: 'linear-gradient(135deg, #7B2FF7 0%, #FF2E7A 100%)' } : undefined}
        >
          Group Rooms ({rooms.length})
        </button>
        <button
          onClick={() => setRoomsSubTab('radio')}
          className={`py-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
            roomsSubTab === 'radio' ? 'text-white shadow' : 'text-gray-400'
          }`}
          style={roomsSubTab === 'radio' ? { background: 'linear-gradient(135deg, #7B2FF7 0%, #FF2E7A 100%)' } : undefined}
        >
          <Radio size={13} /> Live Radio
        </button>
      </div>

      {roomsSubTab === 'group' ? (
        <>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-white">Voice Rooms</h3>
              <p className="text-[11px] text-gray-400">Max 8 Speakers • Heart Gifts Only ❤️</p>
            </div>
            <button
              onClick={() => setShowCreateRoomModal(true)}
              className="px-3.5 py-2 rounded-xl text-xs font-bold text-white flex items-center gap-1 shadow-md"
              style={{ background: 'linear-gradient(135deg, #7B2FF7 0%, #FF2E7A 100%)' }}
            >
              <Plus size={14} /> Create Room
            </button>
          </div>

          <div className="space-y-3">
            {rooms.map((room) => (
              <div key={room.id} className="rounded-3xl bg-[#1A1A2E] border border-white/10 p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-200 font-semibold">
                      {room.language}
                    </span>
                    <h4 className="text-sm font-bold text-white mt-1.5">{room.name}</h4>
                    <p className="text-xs text-gray-400 mt-0.5">Host: {room.hostName}</p>
                  </div>
                  <button
                    onClick={() => setActiveRoomId(room.id)}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-white"
                    style={{ background: 'linear-gradient(135deg, #7B2FF7 0%, #FF2E7A 100%)' }}
                  >
                    Join Aagu
                  </button>
                </div>

                <div className="mt-3 pt-3 border-t border-white/5 flex items-center justify-between text-xs text-gray-400">
                  <div className="flex -space-x-2">
                    {room.speakers.slice(0, 4).map((sp) => (
                      <img
                        key={sp.id}
                        src={sp.avatar}
                        alt={sp.name}
                        className="w-7 h-7 rounded-full border-2 border-[#1A1A2E]"
                      />
                    ))}
                  </div>
                  <span className="text-emerald-400 font-medium">
                    {room.speakers.length}/8 Speakers • {room.listeners} Listeners
                  </span>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        /* LIVE RADIO INTERFACE (1 Host + 1000+ Listeners + Top Fan Badge) */
        <div className="space-y-4">
          <div
            className="rounded-3xl p-5 text-center border border-pink-500/30 relative overflow-hidden"
            style={{ background: 'linear-gradient(160deg, #251545 0%, #1A1A2E 60%, #2C122B 100%)' }}
          >
            <div className="flex items-center justify-between text-xs mb-3">
              <span className="px-2.5 py-1 rounded-full bg-red-500/20 text-red-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" /> ON AIR
              </span>
              <span className="text-purple-200 font-semibold flex items-center gap-1">
                <Users size={13} /> {radioListeners.toLocaleString()} Listeners
              </span>
            </div>

            {/* Top Fan Badge */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-[11px] font-bold text-amber-300 mb-3">
              <Crown size={13} className="text-amber-400" />
              Top Fan: {topRadioFan[0]} (❤️ {topRadioFan[1]})
            </div>

            <div className="relative w-24 h-24 mx-auto my-1">
              <div className="absolute inset-0 rounded-full bg-pink-500/30 animate-ping" />
              <img
                src={hosts[0].avatar}
                alt="RJ Kavya"
                className="w-24 h-24 rounded-full border-4 border-pink-500 relative z-10"
              />
            </div>

            <h3 className="text-lg font-bold text-white mt-3">RJ Kavya • Bengaluru Night Show</h3>
            <p className="text-xs text-pink-300 font-semibold mt-0.5">
              ❤️ {hosts[0].totalHearts.toLocaleString()} Total Hearts
            </p>

            {/* Audio Bars */}
            <div className="flex items-end justify-center gap-1 h-6 mt-3">
              {[40, 85, 60, 100, 50, 90, 70, 45, 80].map((h, idx) => (
                <div
                  key={idx}
                  className="w-1.5 rounded-full bg-gradient-to-t from-[#7B2FF7] to-[#FF2E7A] animate-pulse"
                  style={{ height: radioMuted ? '20%' : `${h}%`, animationDelay: `${idx * 0.1}s` }}
                />
              ))}
            </div>

            <div className="flex items-center justify-center gap-3 mt-5">
              <button
                onClick={() => setRadioMuted(!radioMuted)}
                className="px-4 py-2.5 rounded-2xl bg-white/10 text-white text-xs font-semibold flex items-center gap-1.5"
              >
                {radioMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                {radioMuted ? 'Unmute' : 'Listening'}
              </button>
              <button
                onClick={() =>
                  setHeartSheetContext({
                    recipientName: hosts[0].name,
                    hostId: hosts[0].id,
                    isRadio: true,
                  })
                }
                className="px-4 py-2.5 rounded-2xl text-white text-xs font-bold flex items-center gap-1.5 shadow-lg"
                style={{ background: 'linear-gradient(135deg, #7B2FF7 0%, #FF2E7A 100%)' }}
              >
                <Heart size={15} className="fill-white" /> Heart Kodu
              </button>
            </div>
          </div>

          {/* Live Song Requests & Heart Feed */}
          <div className="rounded-3xl bg-[#1A1A2E] border border-white/10 p-4">
            <h4 className="text-xs font-bold text-purple-300 uppercase tracking-wider mb-3">
              Live Song Requests & Hearts
            </h4>
            <div className="space-y-2.5 max-h-40 overflow-y-auto mb-3">
              {radioFeed.map((item) => (
                <div
                  key={item.id}
                  className={`text-xs p-2.5 rounded-xl ${
                    item.type === 'gift'
                      ? 'bg-pink-500/15 border border-pink-500/30 text-pink-200'
                      : 'bg-white/5 text-gray-200'
                  }`}
                >
                  <span className="font-bold text-white">
                    {item.user}
                    {item.user === topRadioFan[0] && (
                      <span className="ml-1 px-1.5 py-0.5 rounded bg-amber-500/25 text-amber-300 text-[9px]">
                        👑 TOP FAN
                      </span>
                    )}
                    :{' '}
                  </span>
                  {item.text}
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={radioRequestInput}
                onChange={(e) => setRadioRequestInput(e.target.value)}
                placeholder="Send song request..."
                className="flex-1 bg-[#0F0F1A] border border-white/10 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-pink-500"
              />
              <button
                onClick={() => {
                  if (!radioRequestInput.trim()) return;
                  if (checkBadWords(radioRequestInput)) {
                    setRadioRequestInput('');
                    return;
                  }
                  setRadioFeed((prev) => [
                    { id: `rf-${Date.now()}`, user: userProfile.name, text: radioRequestInput.trim(), type: 'request' },
                    ...prev,
                  ]);
                  setRadioRequestInput('');
                }}
                className="px-3.5 py-2 rounded-xl text-white"
                style={{ background: 'linear-gradient(135deg, #7B2FF7 0%, #FF2E7A 100%)' }}
              >
                <Send size={14} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderCallsTab = () => (
    <div className="space-y-4 pb-24">
      <div>
        <h3 className="text-base font-bold text-white">Recent Calls & Safe Chat</h3>
        <p className="text-xs text-gray-400">Text + Voice Notes + 10 Heart Stickers (No Photos)</p>
      </div>

      <div className="space-y-3">
        {callHistory.map((item) => (
          <div
            key={item.id}
            className="rounded-3xl bg-[#1A1A2E] border border-white/10 p-3.5 flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <img src={item.host.avatar} alt={item.host.name} className="w-12 h-12 rounded-2xl" />
              <div>
                <h4 className="text-sm font-bold text-white">{item.host.name}</h4>
                <p className="text-[11px] text-gray-400">
                  {item.date} • {item.duration} • {item.coinsSpent} Coins
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveChatHost(item.host)}
                className="p-2.5 rounded-xl bg-purple-500/20 text-purple-300 hover:bg-purple-500/30"
                title="Safe Chat"
              >
                <MessageCircle size={16} />
              </button>
              <button
                onClick={() => startCall(item.host)}
                className="p-2.5 rounded-xl text-white"
                style={{ background: 'linear-gradient(135deg, #7B2FF7 0%, #FF2E7A 100%)' }}
                title="Call Madi"
              >
                <Phone size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderWalletTab = () => (
    <div className="space-y-5 pb-24">
      {userRole === 'BOY' ? (
        <>
          <div
            className="rounded-3xl p-5 text-white shadow-xl"
            style={{ background: 'linear-gradient(135deg, #7B2FF7 0%, #FF2E7A 100%)' }}
          >
            <div className="text-xs text-white/80 font-medium">Available Talktime Balance</div>
            <div className="text-3xl font-extrabold mt-1 flex items-center gap-2">
              🪙 {boyCoins.toLocaleString()} <span className="text-base font-semibold">Coins</span>
            </div>
            <div className="text-xs text-white/85 mt-2">
              10 Coins = 1 Min Call • Send Hearts ❤️ via Razorpay UPI
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white mb-3">Recharge Plans (Razorpay UPI)</h3>
            <div className="grid grid-cols-2 gap-3">
              {RECHARGE_PLANS.map((plan) => (
                <button
                  key={plan.id}
                  onClick={() => setRazorpayPlan(plan)}
                  className={`p-4 rounded-2xl border text-left relative transition active:scale-95 ${
                    plan.highlight
                      ? 'bg-gradient-to-br from-[#7B2FF7]/25 to-[#FF2E7A]/25 border-pink-500'
                      : 'bg-[#1A1A2E] border-white/10 hover:border-purple-500/50'
                  }`}
                >
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/10 text-pink-300">
                    {plan.tag}
                  </span>
                  <div className="text-lg font-extrabold text-white mt-2">
                    🪙 {plan.coins.toLocaleString()}
                  </div>
                  <div className="text-xs text-gray-400">Coins</div>
                  <div className="mt-3 py-1.5 rounded-xl bg-white/10 text-center text-xs font-bold text-white">
                    Pay ₹{plan.price}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white mb-2.5">Transaction History</h3>
            <div className="space-y-2">
              {transactions.map((tx) => (
                <div
                  key={tx.id}
                  className="p-3 rounded-2xl bg-[#1A1A2E] border border-white/5 flex items-center justify-between"
                >
                  <div>
                    <div className="text-xs font-semibold text-white">{tx.title}</div>
                    <div className="text-[10px] text-gray-400">{tx.date}</div>
                  </div>
                  <span className={`text-xs font-bold ${tx.type === 'credit' ? 'text-emerald-400' : 'text-pink-400'}`}>
                    {tx.amount}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </>
      ) : (
        /* GIRL / HOST WALLET + TOP 10 WEEKLY HEARTS LEADERBOARD */
        <>
          <div
            className="rounded-3xl p-5 text-white shadow-xl"
            style={{ background: 'linear-gradient(135deg, #FF2E7A 0%, #7B2FF7 100%)' }}
          >
            <div className="text-xs text-white/80 font-medium">Host Earnings (1 Heart = ₹0.50)</div>
            <div className="text-3xl font-extrabold mt-1 flex items-center gap-2">
              ❤️ {girlHearts.toLocaleString()} <span className="text-base font-semibold">Hearts</span>
            </div>
            <div className="mt-2 inline-block px-3 py-1 rounded-full bg-black/20 text-xs font-bold">
              Withdrawable Balance: ₹{(girlHearts * 0.5).toFixed(2)}
            </div>
          </div>

          {/* Withdraw Form (Min ₹200) */}
          <div className="rounded-3xl bg-[#1A1A2E] border border-white/10 p-4 space-y-3">
            <h3 className="text-sm font-bold text-white">Withdraw to UPI (Minimum ₹200)</h3>
            <div>
              <label className="text-[11px] text-gray-400">Your UPI ID</label>
              <input
                type="text"
                value={upiWithdrawId}
                onChange={(e) => setUpiWithdrawId(e.target.value)}
                placeholder="name@okaxis / name@ybl"
                className="mt-1 w-full bg-[#0F0F1A] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white outline-none focus:border-pink-500"
              />
            </div>
            <div>
              <label className="text-[11px] text-gray-400">Amount in ₹ (Min ₹200)</label>
              <input
                type="number"
                value={upiWithdrawAmount}
                onChange={(e) => setUpiWithdrawAmount(e.target.value)}
                className="mt-1 w-full bg-[#0F0F1A] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white outline-none focus:border-pink-500"
              />
            </div>
            <button
              onClick={handleGirlWithdraw}
              className="w-full py-3 rounded-xl text-xs font-bold text-white shadow-lg"
              style={{ background: 'linear-gradient(135deg, #7B2FF7 0%, #FF2E7A 100%)' }}
            >
              Withdraw Now • ಹಣ ಪಡೆಯಿರಿ
            </button>
          </div>

          {/* Withdraw History */}
          <div>
            <h3 className="text-sm font-bold text-white mb-2.5">Withdraw History</h3>
            <div className="space-y-2">
              {withdrawals.map((w) => (
                <div
                  key={w.id}
                  className="p-3.5 rounded-2xl bg-[#1A1A2E] border border-white/5 flex items-center justify-between"
                >
                  <div>
                    <div className="text-xs font-bold text-white">₹{w.amount} → {w.upiId}</div>
                    <div className="text-[10px] text-gray-400">{w.date}</div>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                      w.status === 'Paid'
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : w.status === 'Approved'
                        ? 'bg-sky-500/20 text-sky-400'
                        : w.status === 'Rejected'
                        ? 'bg-red-500/20 text-red-400'
                        : 'bg-amber-500/20 text-amber-400'
                    }`}
                  >
                    {w.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Top 10 Girls Weekly Hearts Leaderboard */}
          <div className="rounded-3xl bg-[#1A1A2E] border border-pink-500/25 p-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2 mb-3">
              <Trophy size={16} className="text-amber-400" /> Top 10 Girls • Most Hearts This Week
            </h3>
            <div className="space-y-2">
              {weeklyLeaderboard.map((g, idx) => (
                <div
                  key={g.id}
                  className="flex items-center justify-between p-2.5 rounded-2xl bg-[#0F0F1A] border border-white/5"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`w-6 h-6 rounded-full text-[11px] font-extrabold flex items-center justify-center ${
                        idx === 0
                          ? 'bg-amber-400 text-black'
                          : idx === 1
                          ? 'bg-gray-300 text-black'
                          : idx === 2
                          ? 'bg-amber-700 text-white'
                          : 'bg-white/10 text-gray-300'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <img src={g.avatar} alt={g.name} className="w-8 h-8 rounded-full" />
                    <div>
                      <div className="text-xs font-bold text-white">{g.name}</div>
                      <div className="text-[10px] text-gray-400">{g.language}</div>
                    </div>
                  </div>
                  <div className="text-xs font-extrabold text-pink-400">
                    ❤️ {g.totalHearts.toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );

  // PROFILE TAB: White Cards as required by Design Rules!
  const renderProfileTab = () => (
    <div className="space-y-4 pb-24">
      <div className="rounded-3xl bg-white text-[#0F0F1A] p-5 shadow-xl">
        <div className="flex items-center gap-4">
          <img
            src={userProfile.avatar}
            alt={userProfile.name}
            className="w-16 h-16 rounded-2xl border-2 border-purple-500 bg-purple-50"
          />
          <div className="flex-1">
            <div className="flex items-center gap-1.5">
              <h3 className="text-lg font-extrabold text-[#0F0F1A]">{userProfile.name}</h3>
              {userProfile.aadhaarVerified && <ShieldCheck size={16} className="text-sky-500" />}
            </div>
            <p className="text-xs text-gray-500">
              {userProfile.age} yrs • {userProfile.city} • {userProfile.language}
            </p>
            <div className="mt-1.5 flex items-center gap-1.5 flex-wrap">
              <span
                className="px-2.5 py-0.5 rounded-full text-[10px] font-bold text-white"
                style={{ background: 'linear-gradient(135deg, #7B2FF7 0%, #FF2E7A 100%)' }}
              >
                {userRole} ACCOUNT
              </span>
              {userRole === 'GIRL' && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-100 text-purple-700">
                  KYC: {userProfile.kycStatus}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Girl Profile Stats: Total Hearts Earned, Total Calls, Rating */}
        <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-gray-100 text-center">
          <div className="p-2 rounded-2xl bg-pink-50">
            <div className="text-sm font-extrabold text-pink-600">❤️ {girlHearts}</div>
            <div className="text-[10px] text-gray-500 font-semibold">Total Hearts</div>
          </div>
          <div className="p-2 rounded-2xl bg-purple-50">
            <div className="text-sm font-extrabold text-purple-700">{userProfile.totalCalls}</div>
            <div className="text-[10px] text-gray-500 font-semibold">Total Calls</div>
          </div>
          <div className="p-2 rounded-2xl bg-pink-50">
            <div className="text-sm font-extrabold text-pink-600">❤️ {userProfile.rating}</div>
            <div className="text-[10px] text-gray-500 font-semibold">Rating</div>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 mt-4">
          {userProfile.interests.map((tag) => (
            <span key={tag} className="px-2.5 py-1 rounded-full bg-purple-50 text-purple-700 text-[11px] font-semibold">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Role Switcher White Card */}
      <div className="rounded-3xl bg-white text-[#0F0F1A] p-4 shadow-lg">
        <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2.5">
          Switch Demo Role (Boy / Girl / RJ)
        </h4>
        <div className="grid grid-cols-3 gap-2">
          {['BOY', 'GIRL', 'RJ'].map((r) => (
            <button
              key={r}
              onClick={() => {
                setUserRole(r);
                showToast(`Switched to ${r} mode`, 'info');
              }}
              className={`py-2 rounded-xl text-xs font-bold transition ${
                userRole === r ? 'text-white shadow' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              style={userRole === r ? { background: 'linear-gradient(135deg, #7B2FF7 0%, #FF2E7A 100%)' } : undefined}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Safety & Settings White Card */}
      <div className="rounded-3xl bg-white text-[#0F0F1A] p-4 shadow-lg space-y-2.5">
        <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">
          Safety & Play Store Protections
        </h4>
        <div className="flex items-center justify-between text-xs py-1">
          <span className="font-semibold flex items-center gap-2">
            <ShieldCheck size={16} className="text-emerald-500" /> 18+ Verified & Bad-Word Auto-Ban
          </span>
          <span className="text-emerald-600 font-bold">{badWordStrikes}/3 Strikes</span>
        </div>
        <div className="flex items-center justify-between text-xs py-1 border-t border-gray-100 pt-2">
          <span className="font-semibold flex items-center gap-2">
            <EyeOff size={16} className="text-purple-600" /> No Screenshot in Calls (FLAG_SECURE)
          </span>
          <span className="text-purple-600 font-bold">ON</span>
        </div>
        <div className="flex items-center justify-between text-xs py-1 border-t border-gray-100 pt-2">
          <span className="font-semibold flex items-center gap-2">
            <ImageOff size={16} className="text-pink-500" /> Safe Chat (No Photo Sharing)
          </span>
          <span className="text-pink-600 font-bold">Protected</span>
        </div>
        <button
          onClick={() => setOnboardingStep('splash')}
          className="w-full mt-2 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-xs font-bold text-gray-700 flex items-center justify-center gap-1.5"
        >
          <LogOut size={14} /> Replay Splash & Onboarding
        </button>
      </div>
    </div>
  );

  // ============================================================================
  // OVERLAYS INSIDE MOBILE FRAME
  // ============================================================================

  const renderActiveCallOverlay = () => {
    if (!activeCall) return null;
    const mins = String(Math.floor(activeCall.seconds / 60)).padStart(2, '0');
    const secs = String(activeCall.seconds % 60).padStart(2, '0');

    return (
      <div
        className="absolute inset-0 z-40 flex flex-col justify-between p-5 text-white select-none"
        style={{ background: 'linear-gradient(180deg, #1E1038 0%, #0F0F1A 60%, #2B0D25 100%)' }}
      >
        {/* Top Bar: No Screenshot Shield + Balance + Report */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 font-semibold flex items-center gap-1 text-emerald-300">
              <EyeOff size={11} /> No Screenshot Protected
            </span>
            <span className="text-xs px-3 py-1 rounded-full bg-pink-500/20 border border-pink-500/40 font-bold text-pink-300">
              {userRole === 'BOY' ? `🪙 ${boyCoins} Coins` : `❤️ ${girlHearts} Hearts`}
            </span>
          </div>
          <div className="flex items-center justify-end gap-2">
            <button
              onClick={() => setReportModalTarget(activeCall.host)}
              className="text-[10px] px-2.5 py-1 rounded-lg bg-white/10 text-amber-300 flex items-center gap-1"
            >
              <Flag size={10} /> Report
            </button>
            <button
              onClick={() => handleBlockHost(activeCall.host)}
              className="text-[10px] px-2.5 py-1 rounded-lg bg-red-500/20 text-red-300 flex items-center gap-1"
            >
              <Ban size={10} /> Block
            </button>
          </div>
        </div>

        {/* Center Avatar + Beating Heart Animation + Timer */}
        <div className="flex flex-col items-center text-center">
          <div className="relative">
            <div className="absolute -inset-5 rounded-full bg-purple-500/25 animate-ping" />
            <div className="absolute -inset-2 rounded-full bg-pink-500/35 animate-pulse" />
            <img
              src={activeCall.host.avatar}
              alt={activeCall.host.name}
              className="w-28 h-28 rounded-full border-4 border-pink-500 relative z-10"
            />
            <span className="absolute -bottom-2 right-1 z-20 text-2xl animate-bounce">💖</span>
          </div>
          <h2 className="text-2xl font-extrabold mt-6">{activeCall.host.name}</h2>
          <p className="text-xs text-purple-200 font-kannada mt-0.5">{activeCall.host.knName}</p>

          {activeCall.status === 'connecting' ? (
            <p className="text-sm text-pink-300 mt-3 animate-pulse">Connecting Voice Call ❤️...</p>
          ) : (
            <div className="mt-3 flex flex-col items-center">
              <div className="text-3xl font-mono font-bold tracking-wider">{mins}:{secs}</div>
              <span className="text-[11px] text-purple-300 mt-1">
                10 Coins / Min • Live Balance Countdown
              </span>
              <button
                onClick={fastForwardMinuteInCall}
                className="mt-3 px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-[11px] text-amber-300 border border-amber-400/30"
              >
                ⚡ Test: Fast-Forward +1 Min (-10 Coins)
              </button>
            </div>
          )}
        </div>

        {/* Bottom Controls: Mute, Speaker, Heart Kodu, End */}
        <div className="grid grid-cols-4 gap-2.5">
          <button
            onClick={() => setActiveCall((c) => ({ ...c, muted: !c.muted }))}
            className={`py-3.5 rounded-2xl flex flex-col items-center gap-1 text-[11px] ${
              activeCall.muted ? 'bg-red-500/30 text-red-200' : 'bg-white/10 text-white'
            }`}
          >
            {activeCall.muted ? <MicOff size={20} /> : <Mic size={20} />}
            {activeCall.muted ? 'Muted' : 'Mute'}
          </button>
          <button
            onClick={() => setActiveCall((c) => ({ ...c, speaker: !c.speaker }))}
            className={`py-3.5 rounded-2xl flex flex-col items-center gap-1 text-[11px] ${
              activeCall.speaker ? 'bg-purple-500/30 text-purple-200' : 'bg-white/10 text-white'
            }`}
          >
            {activeCall.speaker ? <Volume2 size={20} /> : <VolumeX size={20} />}
            Speaker
          </button>
          <button
            onClick={() =>
              setHeartSheetContext({
                recipientName: activeCall.host.name,
                hostId: activeCall.host.id,
                isRadio: false,
              })
            }
            className="py-3.5 rounded-2xl bg-gradient-to-br from-[#7B2FF7] to-[#FF2E7A] flex flex-col items-center gap-1 text-[11px] font-bold shadow-lg"
          >
            <Heart size={20} className="fill-white" />
            Heart Kodu
          </button>
          <button
            onClick={() => endActiveCall(false)}
            className="py-3.5 rounded-2xl bg-red-600 hover:bg-red-500 flex flex-col items-center gap-1 text-[11px] font-bold shadow-lg"
          >
            <PhoneOff size={20} />
            End
          </button>
        </div>
      </div>
    );
  };

  const renderActiveRoomOverlay = () => {
    if (!activeRoom) return null;
    const isModerator = userRole === 'RJ' || userRole === 'GIRL' || activeRoom.hostName === userProfile.name;
    const roomHostObj = hosts.find((h) => h.id === activeRoom.hostId) || hosts[0];

    return (
      <div className="absolute inset-0 z-30 flex flex-col bg-[#0F0F1A] text-white">
        <div className="p-4 border-b border-white/10 flex items-center justify-between bg-[#151526]">
          <div className="min-w-0 pr-2">
            <h3 className="text-sm font-bold truncate">{activeRoom.name}</h3>
            <p className="text-[11px] text-pink-300 font-semibold">
              ❤️ {roomHostObj.totalHearts.toLocaleString()} Host Hearts • {activeRoom.listeners} Listeners
            </p>
          </div>
          <button
            onClick={() => setActiveRoomId(null)}
            className="px-3 py-1.5 rounded-xl bg-red-500/20 text-red-400 text-xs font-bold shrink-0"
          >
            Leave
          </button>
        </div>

        <div className="p-4 flex-1 overflow-y-auto">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-gray-300">Speakers ({activeRoom.speakers.length}/8)</span>
            {isModerator && (
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-semibold">
                RJ Mod: Tap speaker to mute
              </span>
            )}
          </div>

          <div className="grid grid-cols-4 gap-3">
            {Array.from({ length: 8 }).map((_, idx) => {
              const sp = activeRoom.speakers[idx];
              if (!sp) {
                return (
                  <div
                    key={idx}
                    className="flex flex-col items-center justify-center p-2 rounded-2xl bg-[#1A1A2E]/60 border border-dashed border-white/10 h-24"
                  >
                    <Plus size={16} className="text-gray-500" />
                    <span className="text-[10px] text-gray-500 mt-1">Seat {idx + 1}</span>
                  </div>
                );
              }
              return (
                <div
                  key={sp.id}
                  onClick={() => isModerator && toggleSpeakerMute(activeRoom.id, sp.id)}
                  className={`flex flex-col items-center justify-center p-2 rounded-2xl bg-[#1A1A2E] border h-24 relative ${
                    sp.speaking && !sp.muted ? 'border-pink-500 shadow-md shadow-pink-500/20' : 'border-white/10'
                  } ${isModerator ? 'cursor-pointer' : ''}`}
                >
                  {sp.role === 'RJ' && <Crown size={12} className="text-amber-400 absolute top-1.5 right-1.5" />}
                  <img src={sp.avatar} alt={sp.name} className="w-11 h-11 rounded-full" />
                  <span className="text-[10px] font-semibold mt-1 truncate w-full text-center">{sp.name}</span>
                  <span className="mt-0.5">
                    {sp.muted ? <MicOff size={11} className="text-red-400" /> : <Mic size={11} className="text-emerald-400" />}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-5 rounded-2xl bg-[#1A1A2E] p-3.5 border border-pink-500/20">
            <div className="text-xs font-bold text-pink-300 mb-1 flex items-center gap-1.5">
              <Heart size={13} className="fill-pink-400" /> Heart Gifts Only
            </div>
            <p className="text-[11px] text-gray-400">
              Send Small, Pink, Big, Diamond, or Golden Hearts! Watch them burst with a "ding" sound & boost the host's live Hearts count.
            </p>
          </div>
        </div>

        <div className="p-4 border-t border-white/10 bg-[#151526] flex items-center justify-between gap-3">
          <div className="text-xs text-gray-300">
            Balance: <strong className="text-pink-400">{userRole === 'BOY' ? `🪙 ${boyCoins}` : `❤️ ${girlHearts}`}</strong>
          </div>
          <button
            onClick={() =>
              setHeartSheetContext({
                recipientName: activeRoom.hostName,
                hostId: activeRoom.hostId,
                isRadio: false,
              })
            }
            className="px-5 py-2.5 rounded-2xl text-xs font-bold text-white flex items-center gap-1.5 shadow-lg"
            style={{ background: 'linear-gradient(135deg, #7B2FF7 0%, #FF2E7A 100%)' }}
          >
            <Heart size={15} className="fill-white" /> Heart Kodu
          </button>
        </div>
      </div>
    );
  };

  const renderSafeChatOverlay = () => {
    if (!activeChatHost) return null;
    const msgs = chatMessages[activeChatHost.id] || [];

    return (
      <div className="absolute inset-0 z-30 flex flex-col bg-[#0F0F1A] text-white">
        <div className="p-4 border-b border-white/10 bg-[#151526] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <button onClick={() => setActiveChatHost(null)} className="text-gray-300 hover:text-white">
              <ArrowLeft size={18} />
            </button>
            <img src={activeChatHost.avatar} alt={activeChatHost.name} className="w-9 h-9 rounded-full" />
            <div>
              <div className="text-sm font-bold">{activeChatHost.name}</div>
              <div className="text-[10px] text-emerald-400">Safe Chat • Text, Voice & Hearts</div>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setReportModalTarget(activeChatHost)}
              className="p-2 rounded-xl bg-white/5 text-amber-300"
              title="Report User"
            >
              <Flag size={14} />
            </button>
            <button
              onClick={() => {
                const h = activeChatHost;
                setActiveChatHost(null);
                startCall(h);
              }}
              className="p-2 rounded-xl text-white"
              style={{ background: 'linear-gradient(135deg, #7B2FF7 0%, #FF2E7A 100%)' }}
            >
              <Phone size={15} />
            </button>
          </div>
        </div>

        <div className="px-4 py-2 bg-purple-900/30 border-b border-purple-500/20 text-[10px] text-purple-200 flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <ImageOff size={12} className="text-pink-400 shrink-0" />
            No photo sharing • Bad-word filter active
          </span>
          <span className="text-amber-300 font-bold">Strikes: {badWordStrikes}/3</span>
        </div>

        <div className="flex-1 p-4 space-y-2.5 overflow-y-auto">
          {msgs.map((m) => (
            <div key={m.id} className={`flex ${m.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
              {m.type === 'sticker' ? (
                <div className="text-4xl p-1 animate-bounce">{m.text}</div>
              ) : (
                <div
                  className={`max-w-[78%] rounded-2xl px-3.5 py-2.5 text-xs ${
                    m.sender === 'me'
                      ? 'text-white rounded-br-none'
                      : 'bg-[#1A1A2E] text-gray-200 rounded-bl-none border border-white/10'
                  }`}
                  style={m.sender === 'me' ? { background: 'linear-gradient(135deg, #7B2FF7 0%, #FF2E7A 100%)' } : undefined}
                >
                  {m.type === 'voice' ? (
                    <div className="flex items-center gap-2 font-semibold">
                      <Play size={12} className="fill-white" /> {m.text}
                    </div>
                  ) : (
                    m.text
                  )}
                  <div className="text-[9px] opacity-70 mt-1 text-right">{m.time}</div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* 10 Heart Sticker Pack Drawer */}
        {showStickerPack && (
          <div className="p-3 bg-[#1A1A2E] border-t border-pink-500/30">
            <div className="text-[10px] font-bold text-pink-300 mb-2">FRDZ Heart Sticker Pack (10 Hearts)</div>
            <div className="grid grid-cols-5 gap-2">
              {HEART_STICKERS.map((st) => (
                <button
                  key={st.id}
                  onClick={() => sendChatMessage('sticker', st.emoji)}
                  className="p-2 rounded-xl bg-[#0F0F1A] hover:bg-pink-500/20 flex flex-col items-center transition active:scale-90"
                >
                  <span className="text-xl">{st.emoji}</span>
                  <span className="text-[9px] text-gray-400 mt-0.5">{st.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="p-3 border-t border-white/10 bg-[#151526] flex items-center gap-1.5">
          <button
            onClick={() => setShowStickerPack(!showStickerPack)}
            className={`p-2.5 rounded-xl ${showStickerPack ? 'bg-pink-500 text-white' : 'bg-pink-500/20 text-pink-300'}`}
            title="Heart Stickers"
          >
            <Smile size={16} />
          </button>
          <input
            type="text"
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendChatMessage('text', chatInput)}
            placeholder={isRecordingVoice ? `Recording voice... ${voiceRecordSec}s` : 'Type message (try badword)...'}
            className="flex-1 bg-[#0F0F1A] border border-white/10 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-pink-500"
          />
          <button
            onClick={() => {
              if (isRecordingVoice) {
                setIsRecordingVoice(false);
                sendChatMessage('voice');
              } else {
                setIsRecordingVoice(true);
              }
            }}
            className={`p-2.5 rounded-xl ${
              isRecordingVoice ? 'bg-red-500 text-white animate-pulse' : 'bg-purple-500/20 text-purple-300'
            }`}
          >
            {isRecordingVoice ? <Square size={15} /> : <Mic size={16} />}
          </button>
          <button
            onClick={() => sendChatMessage('text', chatInput)}
            className="p-2.5 rounded-xl text-white"
            style={{ background: 'linear-gradient(135deg, #7B2FF7 0%, #FF2E7A 100%)' }}
          >
            <Send size={15} />
          </button>
        </div>
      </div>
    );
  };

  // ============================================================================
  // RENDER: WEB ADMIN PANEL
  // ============================================================================

  const renderAdminPanel = () => (
    <div className="w-full max-w-6xl mx-auto p-4 md:p-6 space-y-6 text-white">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#1A1A2E] border border-white/10 p-5 rounded-3xl">
        <div className="flex items-center gap-3">
          <FrdzLogo size="sm" />
          <div className="pl-2 border-l border-white/10">
            <h1 className="text-lg font-extrabold">FRDZ Web Admin Panel</h1>
            <p className="text-xs text-gray-400">Live Synced • Firebase + Firestore + Agora + Razorpay</p>
          </div>
        </div>
        <button
          onClick={() => setSurfaceMode('mobile')}
          className="px-4 py-2.5 rounded-xl text-xs font-bold text-white flex items-center gap-2 self-start md:self-auto"
          style={{ background: 'linear-gradient(135deg, #7B2FF7 0%, #FF2E7A 100%)' }}
        >
          <Smartphone size={15} /> Back to Mobile App
        </button>
      </div>

      {/* 4 Dashboard Cards (including Total Hearts Sent Today!) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-3xl bg-[#1A1A2E] border border-purple-500/25 p-5">
          <div className="text-xs text-gray-400">Total Users</div>
          <div className="text-2xl font-extrabold mt-1">{adminStats.totalUsers.toLocaleString()}</div>
          <div className="text-xs text-emerald-400 mt-1">+412 today</div>
        </div>
        <div className="rounded-3xl bg-[#1A1A2E] border border-pink-500/25 p-5">
          <div className="text-xs text-gray-400">Total Revenue Today</div>
          <div className="text-2xl font-extrabold mt-1 text-pink-400">₹{adminStats.revenueToday.toLocaleString()}</div>
          <div className="text-xs text-gray-400 mt-1">Razorpay UPI</div>
        </div>
        <div className="rounded-3xl bg-[#1A1A2E] border border-purple-500/25 p-5">
          <div className="text-xs text-gray-400">Total Calls Today</div>
          <div className="text-2xl font-extrabold mt-1 text-purple-300">{adminStats.callsToday.toLocaleString()}</div>
          <div className="text-xs text-emerald-400 mt-1">Agora 1-to-1 & Rooms</div>
        </div>
        <div className="rounded-3xl bg-[#1A1A2E] border border-pink-500/40 p-5">
          <div className="text-xs text-gray-400">Total Hearts Sent Today</div>
          <div className="text-2xl font-extrabold mt-1 text-pink-400">❤️ {adminStats.heartsSentToday.toLocaleString()}</div>
          <div className="text-xs text-pink-300 mt-1">Updates live from app!</div>
        </div>
      </div>

      {/* Girl KYC & Withdrawals */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-3xl bg-[#1A1A2E] border border-white/10 p-5">
          <h2 className="text-base font-bold flex items-center gap-2 mb-4">
            <ShieldCheck size={18} className="text-pink-400" /> Girl Aadhaar Verification Queue
          </h2>
          <div className="space-y-3">
            {kycQueue.map((item) => (
              <div key={item.id} className="p-3.5 rounded-2xl bg-[#0F0F1A] border border-white/5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img src={item.avatar} alt={item.name} className="w-11 h-11 rounded-xl" />
                  <div>
                    <div className="text-sm font-bold">{item.name}</div>
                    <div className="text-xs text-gray-400">
                      Aadhaar: XXXX-XXXX-{item.aadhaarLast4} • {item.city}
                    </div>
                  </div>
                </div>
                {item.status === 'Pending' ? (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleKycDecision(item.id, 'Approved')}
                      className="px-3 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-400 text-xs font-bold"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleKycDecision(item.id, 'Rejected')}
                      className="px-3 py-1.5 rounded-xl bg-red-500/20 text-red-400 text-xs font-bold"
                    >
                      Reject
                    </button>
                  </div>
                ) : (
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold ${
                      item.status === 'Approved' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
                    }`}
                  >
                    {item.status}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-[#1A1A2E] border border-white/10 p-5">
          <h2 className="text-base font-bold flex items-center gap-2 mb-4">
            <IndianRupee size={18} className="text-emerald-400" /> Host Withdraw Requests (Min ₹200)
          </h2>
          <div className="space-y-3">
            {withdrawals.map((w) => (
              <div key={w.id} className="p-3.5 rounded-2xl bg-[#0F0F1A] border border-white/5 flex items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-bold">{w.hostName} • ₹{w.amount}</div>
                  <div className="text-xs text-gray-400">UPI: {w.upiId} • {w.date}</div>
                </div>
                {w.status === 'Pending' ? (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleWithdrawDecision(w.id, 'Approved')}
                      className="px-3 py-1.5 rounded-xl bg-sky-500/20 text-sky-400 text-xs font-bold"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleWithdrawDecision(w.id, 'Rejected')}
                      className="px-3 py-1.5 rounded-xl bg-red-500/20 text-red-400 text-xs font-bold"
                    >
                      Reject
                    </button>
                  </div>
                ) : w.status === 'Approved' ? (
                  <button
                    onClick={() => handleWithdrawDecision(w.id, 'Paid')}
                    className="px-3 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-400 text-xs font-bold"
                  >
                    Mark Paid
                  </button>
                ) : (
                  <span className="px-3 py-1 rounded-full bg-white/10 text-xs font-bold text-gray-300">
                    {w.status}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Users + Broadcast Push */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-3xl bg-[#1A1A2E] border border-white/10 p-5">
          <h2 className="text-base font-bold flex items-center gap-2 mb-4">
            <Users size={18} className="text-purple-400" /> User List (Block / Unblock)
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="text-gray-400 border-b border-white/10">
                <tr>
                  <th className="pb-2">User</th>
                  <th className="pb-2">Role</th>
                  <th className="pb-2">City</th>
                  <th className="pb-2">Status</th>
                  <th className="pb-2 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {adminUsers.map((u) => (
                  <tr key={u.id}>
                    <td className="py-3">
                      <div className="font-bold text-white">{u.name}</div>
                      <div className="text-[11px] text-gray-400">{u.phone}</div>
                    </td>
                    <td className="py-3">
                      <span className="px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-200 text-[10px] font-bold">
                        {u.role}
                      </span>
                    </td>
                    <td className="py-3 text-gray-300">{u.city}</td>
                    <td className="py-3">
                      <span className={u.blocked ? 'text-red-400 font-bold' : 'text-emerald-400 font-bold'}>
                        {u.blocked ? 'Blocked' : 'Active'}
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      <button
                        onClick={() => toggleBlockUser(u.id)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                          u.blocked ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
                        }`}
                      >
                        {u.blocked ? 'Unblock' : 'Block'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-3xl bg-[#1A1A2E] border border-white/10 p-5 space-y-3">
          <h2 className="text-base font-bold flex items-center gap-2">
            <Bell size={18} className="text-pink-400" /> Send Push Notification
          </h2>
          <p className="text-xs text-gray-400">
            Broadcasts live to the Mobile App Notification Bell.
          </p>
          <input
            type="text"
            value={pushTitle}
            onChange={(e) => setPushTitle(e.target.value)}
            className="w-full bg-[#0F0F1A] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white outline-none focus:border-pink-500"
          />
          <textarea
            rows={3}
            value={pushBody}
            onChange={(e) => setPushBody(e.target.value)}
            className="w-full bg-[#0F0F1A] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white outline-none focus:border-pink-500 resize-none"
          />
          <button
            onClick={handleSendAdminPush}
            className="w-full py-3 rounded-xl text-xs font-bold text-white shadow-lg"
            style={{ background: 'linear-gradient(135deg, #7B2FF7 0%, #FF2E7A 100%)' }}
          >
            Send to All Users ❤️
          </button>
        </div>
      </div>
    </div>
  );

  // ============================================================================
  // MAIN SHELL RENDER
  // ============================================================================

  return (
    <div className="min-h-screen bg-[#090912] text-white font-sans flex flex-col">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Kannada:wght@400;600;700&family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap');
        body { font-family: 'Plus Jakarta Sans', 'Noto Sans Kannada', sans-serif; }
        .font-kannada { font-family: 'Noto Sans Kannada', 'Plus Jakarta Sans', sans-serif; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes heartbeat {
          0%, 100% { transform: scale(1); }
          25% { transform: scale(1.12); }
          50% { transform: scale(1); }
          75% { transform: scale(1.15); }
        }
        .animate-heartbeat { animation: heartbeat 1.1s infinite ease-in-out; }
      `}</style>

      {/* Top Workspace Switcher Bar */}
      <div className="w-full border-b border-white/10 bg-[#121222]/90 backdrop-blur px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <FrdzLogo size="sm" />
          <span className="hidden sm:inline-block text-xs text-purple-200/75 font-kannada">
            ಮಾತಾಡಿ, ಫ್ರೆಂಡ್ ಆಗು • Heart is our symbol ❤️
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setSurfaceMode('mobile')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
              surfaceMode === 'mobile' ? 'text-white shadow' : 'bg-white/5 text-gray-300 hover:bg-white/10'
            }`}
            style={surfaceMode === 'mobile' ? { background: 'linear-gradient(135deg, #7B2FF7 0%, #FF2E7A 100%)' } : undefined}
          >
            <Smartphone size={14} /> Mobile App
          </button>
          <button
            onClick={() => setSurfaceMode('admin')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
              surfaceMode === 'admin' ? 'text-white shadow' : 'bg-white/5 text-gray-300 hover:bg-white/10'
            }`}
            style={surfaceMode === 'admin' ? { background: 'linear-gradient(135deg, #7B2FF7 0%, #FF2E7A 100%)' } : undefined}
          >
            <LayoutDashboard size={14} /> Admin Panel (Web)
          </button>
          {surfaceMode === 'mobile' && onboardingStep !== 'app' && (
            <button
              onClick={() => setOnboardingStep('app')}
              className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-purple-200"
            >
              Skip to Home →
            </button>
          )}
        </div>
      </div>

      {/* Global Toast */}
      {toast && (
        <div
          className={`fixed top-16 left-1/2 -translate-x-1/2 z-[100] px-4 py-2.5 rounded-2xl text-xs font-bold shadow-2xl border backdrop-blur ${
            toast.type === 'error'
              ? 'bg-red-950/90 border-red-500/50 text-red-200'
              : toast.type === 'success'
              ? 'bg-emerald-950/90 border-emerald-500/50 text-emerald-200'
              : 'bg-[#1E1E36]/95 border-pink-500/50 text-white'
          }`}
        >
          {toast.message}
        </div>
      )}

      {/* Main Content */}
      {surfaceMode === 'admin' ? (
        <div className="flex-1 overflow-y-auto">{renderAdminPanel()}</div>
      ) : (
        <div className="flex-1 flex items-center justify-center p-3 sm:p-6">
          {/* Mobile Phone Frame */}
          <div className="w-full max-w-[400px] h-[780px] max-h-[88vh] rounded-[42px] bg-[#0F0F1A] border-[6px] border-[#25253D] shadow-2xl shadow-purple-900/40 relative overflow-hidden flex flex-col">
            {onboardingStep !== 'app' ? (
              renderOnboarding()
            ) : (
              <>
                {/* Mobile App Top Bar */}
                <div className="px-4 pt-4 pb-3 bg-[#0F0F1A]/95 border-b border-white/5 flex items-center justify-between shrink-0">
                  <FrdzLogo size="sm" />
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setActiveTab('wallet')}
                      className="px-3 py-1.5 rounded-full bg-[#1A1A2E] border border-pink-500/35 text-xs font-bold text-white flex items-center gap-1.5"
                    >
                      {userRole === 'BOY' ? (
                        <>
                          <span>🪙</span> {boyCoins}
                        </>
                      ) : (
                        <>
                          <span>❤️</span> {girlHearts}
                        </>
                      )}
                    </button>
                    <button
                      onClick={() => {
                        setShowNotifications(!showNotifications);
                        setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
                      }}
                      className="relative p-2 rounded-full bg-[#1A1A2E] border border-white/10 text-gray-200"
                    >
                      <Bell size={16} />
                      {unreadCount > 0 && (
                        <span className="w-2.5 h-2.5 rounded-full bg-pink-500 absolute top-1 right-1 animate-ping" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Notifications Dropdown */}
                {showNotifications && (
                  <div className="absolute top-16 right-4 left-4 z-40 rounded-2xl bg-[#1A1A2E] border border-pink-500/40 p-3 shadow-2xl space-y-2">
                    <div className="flex items-center justify-between text-xs font-bold text-pink-300">
                      <span>Notifications</span>
                      <button onClick={() => setShowNotifications(false)} className="text-gray-400">Close</button>
                    </div>
                    {notifications.map((n) => (
                      <div key={n.id} className="p-2.5 rounded-xl bg-[#0F0F1A] text-xs">
                        <div className="font-bold text-white">{n.title}</div>
                        <div className="text-gray-400 text-[11px] mt-0.5">{n.body}</div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Scrollable Tab Content */}
                <div className="flex-1 overflow-y-auto px-4 pt-4 no-scrollbar">
                  {activeTab === 'home' && renderHomeTab()}
                  {activeTab === 'rooms' && renderRoomsTab()}
                  {activeTab === 'calls' && renderCallsTab()}
                  {activeTab === 'wallet' && renderWalletTab()}
                  {activeTab === 'profile' && renderProfileTab()}
                </div>

                {/* Bottom Navigation */}
                <div className="px-2 py-2.5 bg-[#151526]/95 backdrop-blur border-t border-white/10 grid grid-cols-5 gap-1 shrink-0">
                  {[
                    { id: 'home', label: 'Home', icon: Home },
                    { id: 'rooms', label: 'Rooms', icon: Radio },
                    { id: 'calls', label: 'Calls', icon: Phone },
                    { id: 'wallet', label: 'Wallet', icon: Wallet },
                    { id: 'profile', label: 'Profile', icon: User },
                  ].map((tab) => {
                    const Icon = tab.icon;
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex flex-col items-center py-1 rounded-xl transition ${
                          active ? 'text-pink-400' : 'text-gray-400 hover:text-gray-200'
                        }`}
                      >
                        <Icon size={19} strokeWidth={active ? 2.5 : 2} />
                        <span className="text-[10px] font-semibold mt-0.5">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Full-Screen Overlays inside Phone */}
                {renderActiveRoomOverlay()}
                {renderSafeChatOverlay()}
                {renderActiveCallOverlay()}

                {/* Girl Profile Quick Sheet (with Report & Block Buttons) */}
                {selectedProfileHost && (
                  <div className="absolute inset-0 z-40 bg-black/70 backdrop-blur-sm flex items-end p-3">
                    <div className="w-full rounded-3xl bg-white text-[#0F0F1A] p-5 space-y-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <img src={selectedProfileHost.avatar} alt={selectedProfileHost.name} className="w-16 h-16 rounded-2xl border-2 border-pink-500" />
                          <div>
                            <h3 className="text-base font-extrabold flex items-center gap-1">
                              {selectedProfileHost.name}
                              <ShieldCheck size={15} className="text-sky-500" />
                            </h3>
                            <p className="text-xs text-purple-600 font-kannada">{selectedProfileHost.knName}</p>
                            <p className="text-[11px] text-gray-500">{selectedProfileHost.city} • {selectedProfileHost.language}</p>
                          </div>
                        </div>
                        <button onClick={() => setSelectedProfileHost(null)} className="text-xs font-bold text-gray-400">✕</button>
                      </div>

                      <p className="text-xs text-gray-600 leading-relaxed">{selectedProfileHost.bio}</p>

                      <div className="grid grid-cols-3 gap-2 text-center">
                        <div className="p-2 rounded-2xl bg-pink-50">
                          <div className="text-xs font-extrabold text-pink-600">❤️ {selectedProfileHost.totalHearts.toLocaleString()}</div>
                          <div className="text-[10px] text-gray-500">Hearts</div>
                        </div>
                        <div className="p-2 rounded-2xl bg-purple-50">
                          <div className="text-xs font-extrabold text-purple-700">{selectedProfileHost.callsCount}</div>
                          <div className="text-[10px] text-gray-500">Calls</div>
                        </div>
                        <div className="p-2 rounded-2xl bg-pink-50">
                          <div className="text-xs font-extrabold text-pink-600">❤️ {selectedProfileHost.rating}</div>
                          <div className="text-[10px] text-gray-500">Rating</div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => startCall(selectedProfileHost)}
                          className="py-3 rounded-2xl text-xs font-bold text-white flex items-center justify-center gap-1.5"
                          style={{ background: 'linear-gradient(135deg, #7B2FF7 0%, #FF2E7A 100%)' }}
                        >
                          <Phone size={14} /> Call Madi
                        </button>
                        <button
                          onClick={() => {
                            const target = selectedProfileHost;
                            setSelectedProfileHost(null);
                            setHeartSheetContext({ recipientName: target.name, hostId: target.id, isRadio: false });
                          }}
                          className="py-3 rounded-2xl text-xs font-bold text-pink-600 bg-pink-100 flex items-center justify-center gap-1.5"
                        >
                          <Heart size={14} className="fill-pink-600" /> Heart Kodu
                        </button>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                        <button
                          onClick={() => {
                            setReportModalTarget(selectedProfileHost);
                            setSelectedProfileHost(null);
                          }}
                          className="text-xs font-bold text-amber-600 flex items-center gap-1"
                        >
                          <Flag size={13} /> Report User
                        </button>
                        <button
                          onClick={() => handleBlockHost(selectedProfileHost)}
                          className="text-xs font-bold text-red-600 flex items-center gap-1"
                        >
                          <Ban size={13} /> Block User
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Heart Gift Picker Sheet (HEART GIFTS ONLY - No Rose) */}
                {heartSheetContext && (
                  <div className="absolute inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-end p-3">
                    <div className="w-full rounded-3xl bg-[#1A1A2E] border border-pink-500/40 p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                            ❤️ Heart Kodu to {heartSheetContext.recipientName}
                          </h4>
                          <p className="text-[11px] text-gray-400">Heart gifts burst live with a ding sound!</p>
                        </div>
                        <button onClick={() => setHeartSheetContext(null)} className="text-xs text-gray-400">Close</button>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {HEART_GIFTS.map((g) => (
                          <button
                            key={g.id}
                            onClick={() => handleSendHeartGift(g, heartSheetContext)}
                            className="p-3 rounded-2xl bg-[#0F0F1A] border border-white/10 hover:border-pink-500 flex flex-col items-center text-center transition active:scale-95"
                          >
                            <span className="text-2xl">{g.emoji}</span>
                            <span className="text-[11px] font-bold text-white mt-1">{g.name}</span>
                            <span className="text-[10px] text-pink-400 font-bold">🪙 {g.coins}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Big Bursting Heart Animation Overlay */}
                {heartBurstAnim && (
                  <div className="absolute inset-0 z-50 pointer-events-none flex flex-col items-center justify-center bg-black/40 backdrop-blur-[2px]">
                    <div className="relative flex flex-col items-center animate-bounce">
                      <span className="absolute -top-10 -left-12 text-3xl animate-ping">💖</span>
                      <span className="absolute -top-8 -right-12 text-3xl animate-ping">❤️</span>
                      <span className="text-7xl drop-shadow-2xl">{heartBurstAnim.gift.emoji}</span>
                      <div
                        className="mt-3 px-4 py-2 rounded-full text-xs font-extrabold text-white shadow-xl"
                        style={{ background: 'linear-gradient(135deg, #7B2FF7 0%, #FF2E7A 100%)' }}
                      >
                        {heartBurstAnim.sender} sent {heartBurstAnim.gift.name}! (+{heartBurstAnim.gift.hearts} ❤️)
                      </div>
                    </div>
                  </div>
                )}

                {/* Low Balance Popup ("Recharge to Continue") */}
                {lowBalanceModal && (
                  <div className="absolute inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-5">
                    <div className="w-full rounded-3xl bg-[#1A1A2E] border border-pink-500/40 p-5 text-center space-y-3">
                      <AlertTriangle size={36} className="text-amber-400 mx-auto" />
                      <h3 className="text-lg font-extrabold text-white">Recharge to Continue</h3>
                      <p className="text-xs text-gray-300">
                        Your coin balance reached 0. Recharge instantly via Razorpay UPI to continue talking & sending Hearts!
                      </p>
                      <button
                        onClick={() => {
                          setLowBalanceModal(false);
                          setActiveTab('wallet');
                        }}
                        className="w-full py-3 rounded-2xl text-xs font-bold text-white shadow-lg"
                        style={{ background: 'linear-gradient(135deg, #7B2FF7 0%, #FF2E7A 100%)' }}
                      >
                        Recharge Now • ರೀಚಾರ್ಜ್ ಮಾಡಿ
                      </button>
                      <button
                        onClick={() => setLowBalanceModal(false)}
                        className="w-full py-2 text-xs text-gray-400"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}

                {/* Post-Call Rating + Review + Send Heart Tip Modal */}
                {ratingModalHost && (
                  <div className="absolute inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-5">
                    <div className="w-full rounded-3xl bg-[#1A1A2E] border border-purple-500/40 p-5 text-center space-y-3">
                      <img src={ratingModalHost.avatar} alt={ratingModalHost.name} className="w-16 h-16 rounded-full mx-auto border-2 border-pink-500" />
                      <h3 className="text-base font-extrabold text-white">Rate {ratingModalHost.name}</h3>
                      <div className="flex items-center justify-center gap-2">
                        {[1, 2, 3, 4, 5].map((n) => (
                          <button key={n} onClick={() => setRatingHearts(n)}>
                            <Heart
                              size={26}
                              className={n <= ratingHearts ? 'fill-pink-500 text-pink-500 scale-110 transition' : 'text-gray-600'}
                            />
                          </button>
                        ))}
                      </div>
                      <input
                        type="text"
                        value={ratingText}
                        onChange={(e) => setRatingText(e.target.value)}
                        placeholder="Write a quick review..."
                        className="w-full bg-[#0F0F1A] border border-white/10 rounded-xl px-3 py-2 text-xs text-white outline-none"
                      />
                      <button
                        onClick={() => {
                          handleSendHeartGift(HEART_GIFTS[1], {
                            recipientName: ratingModalHost.name,
                            hostId: ratingModalHost.id,
                            isRadio: false,
                          });
                        }}
                        className="w-full py-2.5 rounded-xl bg-pink-500/20 border border-pink-500/40 text-pink-300 text-xs font-bold"
                      >
                        💗 Send Pink Heart Tip (10 Coins) • Heart Kodu
                      </button>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => {
                            const h = ratingModalHost;
                            setRatingModalHost(null);
                            setActiveChatHost(h);
                          }}
                          className="py-2.5 rounded-xl bg-purple-500/25 text-purple-200 text-xs font-bold"
                        >
                          Open Safe Chat
                        </button>
                        <button
                          onClick={() => {
                            setRatingModalHost(null);
                            showToast('Thanks for rating! ❤️', 'success');
                          }}
                          className="py-2.5 rounded-xl text-white text-xs font-bold"
                          style={{ background: 'linear-gradient(135deg, #7B2FF7 0%, #FF2E7A 100%)' }}
                        >
                          Submit
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Report User Modal */}
                {reportModalTarget && (
                  <div className="absolute inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-5">
                    <div className="w-full rounded-3xl bg-[#1A1A2E] border border-amber-500/40 p-5 space-y-3">
                      <h3 className="text-base font-bold text-white flex items-center gap-2">
                        <Flag size={16} className="text-amber-400" /> Report {reportModalTarget.name}
                      </h3>
                      <div className="space-y-2">
                        {['Abusive Language', 'Inappropriate Behavior', 'Fake Profile / Spam', 'Underage User'].map((reason) => (
                          <button
                            key={reason}
                            onClick={() => setReportReason(reason)}
                            className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold border ${
                              reportReason === reason
                                ? 'border-pink-500 bg-pink-500/20 text-white'
                                : 'border-white/10 bg-[#0F0F1A] text-gray-300'
                            }`}
                          >
                            {reason}
                          </button>
                        ))}
                      </div>
                      <div className="flex gap-2 pt-1">
                        <button onClick={() => setReportModalTarget(null)} className="flex-1 py-2.5 rounded-xl bg-white/10 text-xs">
                          Cancel
                        </button>
                        <button onClick={submitReport} className="flex-1 py-2.5 rounded-xl bg-red-600 text-xs font-bold text-white">
                          Submit Report
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Create Room Modal */}
                {showCreateRoomModal && (
                  <div className="absolute inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-5">
                    <div className="w-full rounded-3xl bg-[#1A1A2E] border border-purple-500/40 p-5 space-y-3">
                      <h3 className="text-base font-bold text-white">Create Group Voice Room</h3>
                      <input
                        type="text"
                        value={newRoomName}
                        onChange={(e) => setNewRoomName(e.target.value)}
                        placeholder="Room Name (e.g. Bengaluru Chai Talks)"
                        className="w-full bg-[#0F0F1A] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white outline-none"
                      />
                      <select
                        value={newRoomLang}
                        onChange={(e) => setNewRoomLang(e.target.value)}
                        className="w-full bg-[#0F0F1A] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white outline-none"
                      >
                        <option value="Kannada">Kannada (ಕನ್ನಡ)</option>
                        <option value="Hindi">Hindi</option>
                        <option value="Telugu">Telugu</option>
                        <option value="Tamil">Tamil</option>
                        <option value="English">English</option>
                      </select>
                      <div className="flex gap-2">
                        <button onClick={() => setShowCreateRoomModal(false)} className="flex-1 py-2.5 rounded-xl bg-white/10 text-xs">
                          Cancel
                        </button>
                        <button
                          onClick={handleCreateRoom}
                          className="flex-1 py-2.5 rounded-xl text-xs font-bold text-white"
                          style={{ background: 'linear-gradient(135deg, #7B2FF7 0%, #FF2E7A 100%)' }}
                        >
                          Go Live 🎙️
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Razorpay UPI Simulation Modal */}
                {razorpayPlan && (
                  <div className="absolute inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-5">
                    <div className="w-full rounded-3xl bg-white text-[#0F0F1A] p-5 space-y-4">
                      <div className="flex items-center justify-between border-b pb-3">
                        <div>
                          <div className="text-xs font-bold text-blue-600">Razorpay UPI Checkout</div>
                          <div className="text-sm font-extrabold">FRDZ Coins Recharge</div>
                        </div>
                        <div className="text-lg font-extrabold text-purple-700">₹{razorpayPlan.price}</div>
                      </div>
                      <div className="p-3 rounded-2xl bg-purple-50 text-xs flex items-center justify-between">
                        <span>You receive:</span>
                        <strong className="text-purple-700">🪙 {razorpayPlan.coins.toLocaleString()} Coins</strong>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-center text-[11px] font-bold">
                        <div className="p-2 rounded-xl border border-purple-200 bg-purple-50/50">PhonePe</div>
                        <div className="p-2 rounded-xl border border-purple-200 bg-purple-50/50">GPay</div>
                        <div className="p-2 rounded-xl border border-purple-200 bg-purple-50/50">Paytm</div>
                      </div>
                      <button
                        disabled={razorpayProcessing}
                        onClick={confirmRazorpayPayment}
                        className="w-full py-3 rounded-2xl text-xs font-bold text-white shadow-lg flex items-center justify-center gap-2"
                        style={{ background: 'linear-gradient(135deg, #7B2FF7 0%, #FF2E7A 100%)' }}
                      >
                        {razorpayProcessing ? (
                          <>
                            <RefreshCw size={14} className="animate-spin" /> Processing UPI...
                          </>
                        ) : (
                          `Pay ₹${razorpayPlan.price} Now`
                        )}
                      </button>
                      <button onClick={() => setRazorpayPlan(null)} className="w-full text-xs text-gray-500">
                        Cancel
                      </button>
                    </div>
                  </div>
                )}

                {/* 3-Strike Bad-Word Auto-Ban Lockout Screen */}
                {isAutoBanned && (
                  <div className="absolute inset-0 z-[60] bg-[#0F0F1A]/95 backdrop-blur flex flex-col items-center justify-center p-6 text-center">
                    <ShieldAlert size={52} className="text-red-500 mb-3" />
                    <h2 className="text-xl font-extrabold text-white">Account Auto-Banned</h2>
                    <p className="text-xs text-gray-300 mt-2 leading-relaxed">
                      You used restricted bad words 3 times. FRDZ enforces strict community safety for all users.
                    </p>
                    <button
                      onClick={() => {
                        setIsAutoBanned(false);
                        setBadWordStrikes(0);
                        showToast('Demo Ban Reset for testing.', 'info');
                      }}
                      className="mt-6 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-purple-200"
                    >
                      Reset Demo Account
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}