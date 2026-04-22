export const currentUser = {
  name: "Alex Morgan",
  title: "Senior Cloud Architect at TechNova",
  avatar: "AM",
  location: "San Francisco, CA",
  connections: 487,
};

export const feedPosts = [
  {
    id: 1,
    author: "Priya Sharma",
    avatar: "PS",
    title: "Director of Engineering, Vertex Labs",
    time: "2h",
    content:
      "Just wrapped a deep-dive on multi-region failover patterns with the TechNova architecture group. Sharing the decision matrix we use — would love feedback from other practitioners.",
    likes: 142,
    comments: 24,
    shares: 8,
    tag: "Architecture",
  },
  {
    id: 2,
    author: "TechNova Announcements",
    avatar: "TN",
    title: "Official",
    time: "5h",
    content:
      "Platinum partners: the Q2 executive briefing schedule is now live. Book your slot in the Partner Communications hub before April 30.",
    likes: 318,
    comments: 41,
    shares: 27,
    tag: "Announcement",
  },
  {
    id: 3,
    author: "Marcus Lee",
    avatar: "ML",
    title: "Principal Consultant, Northwind",
    time: "1d",
    content:
      "Earned my Master Partner certification this morning. Shoutout to the study group — six months of weekly sessions paid off. Happy to mentor anyone preparing for the Expert track.",
    likes: 526,
    comments: 87,
    shares: 12,
    tag: "Certification",
  },
];

export const suggestedConnections = [
  { name: "Sara Chen", title: "VP Partnerships, Helix", avatar: "SC", mutual: 12 },
  { name: "David Kumar", title: "Solutions Architect", avatar: "DK", mutual: 8 },
  { name: "Elena Rossi", title: "Cloud Security Lead", avatar: "ER", mutual: 23 },
];

export const upcomingEvents = [
  { title: "Cloud Architecture Summit", date: "Apr 28", attendees: 1240 },
  { title: "Partner Quarterly Review", date: "May 5", attendees: 312 },
  { title: "AMA: AI in Enterprise", date: "May 12", attendees: 890 },
];

export const trendingGroups = [
  { name: "Cloud Architects Guild", members: "12.4k" },
  { name: "DevSecOps Practitioners", members: "8.1k" },
  { name: "FinOps Forum", members: "5.7k" },
];

export const groups = [
  { id: 1, name: "Cloud Architects Guild", members: 12400, posts: 348, private: false, category: "Architecture" },
  { id: 2, name: "DevSecOps Practitioners", members: 8100, posts: 217, private: false, category: "Security" },
  { id: 3, name: "Platinum Partners Roundtable", members: 142, posts: 89, private: true, category: "Partner" },
  { id: 4, name: "FinOps Forum", members: 5700, posts: 156, private: false, category: "Finance" },
  { id: 5, name: "Women in Cloud Leadership", members: 3200, posts: 412, private: false, category: "Community" },
  { id: 6, name: "AI/ML Engineering Circle", members: 9800, posts: 521, private: false, category: "AI/ML" },
];

export const courses = [
  { id: 1, title: "Cloud Architecture Foundations", category: "Architecture", duration: "6h", progress: 78, level: "Foundation" },
  { id: 2, title: "Advanced Kubernetes Operations", category: "DevOps", duration: "12h", progress: 42, level: "Professional" },
  { id: 3, title: "Zero Trust Security Design", category: "Security", duration: "8h", progress: 100, level: "Expert" },
  { id: 4, title: "FinOps Practitioner Track", category: "Finance", duration: "10h", progress: 0, level: "Professional" },
  { id: 5, title: "AI Solutions Architecture", category: "AI/ML", duration: "14h", progress: 23, level: "Expert" },
  { id: 6, title: "Partner Sales Mastery", category: "Sales", duration: "5h", progress: 60, level: "Foundation" },
];

export const events = [
  { id: 1, title: "Cloud Architecture Summit 2025", date: "Apr 28, 2025", time: "9:00 AM PT", description: "Three-day virtual summit on next-gen architecture patterns.", live: false, attendees: 1240 },
  { id: 2, title: "Live: AI in Enterprise AMA", date: "Today", time: "2:00 PM PT", description: "Live Q&A with Dr. Lin and the TechNova AI council.", live: true, attendees: 890 },
  { id: 3, title: "Partner Quarterly Review", date: "May 5, 2025", time: "10:00 AM PT", description: "Quarterly business review for Gold and Platinum partners.", live: false, attendees: 312 },
  { id: 4, title: "Zero Trust Workshop", date: "May 18, 2025", time: "11:00 AM PT", description: "Hands-on workshop covering identity-based access patterns.", live: false, attendees: 540 },
];

export const pastEvents = [
  { title: "Multi-Cloud Strategy Forum", date: "Mar 22, 2025", duration: "1h 42m" },
  { title: "Partner Onboarding Bootcamp", date: "Mar 8, 2025", duration: "2h 15m" },
  { title: "FinOps Deep Dive", date: "Feb 19, 2025", duration: "55m" },
];

export const conversations = [
  { id: 1, name: "Priya Sharma", last: "Sounds great — let's sync Friday at 3.", time: "2m", unread: 2, avatar: "PS", online: true },
  { id: 2, name: "Vertex Labs Team", last: "Marcus: I'll share the deck shortly.", time: "1h", unread: 0, avatar: "VL", online: false, group: true },
  { id: 3, name: "Sara Chen", last: "Thanks for the intro!", time: "3h", unread: 1, avatar: "SC", online: true },
  { id: 4, name: "David Kumar", last: "Reviewed the proposal — comments inline.", time: "1d", unread: 0, avatar: "DK", online: false },
  { id: 5, name: "Elena Rossi", last: "Catch up next week?", time: "2d", unread: 0, avatar: "ER", online: false },
];

export const sampleMessages = [
  { id: 1, from: "them", text: "Hey Alex — saw your post on multi-region failover. Really sharp.", time: "10:42 AM" },
  { id: 2, from: "me", text: "Thanks Priya! Happy to walk through the decision matrix we use.", time: "10:45 AM" },
  { id: 3, from: "them", text: "That would be amazing. Could we hop on a call this week?", time: "10:46 AM" },
  { id: 4, from: "me", text: "Of course — Friday at 3 PT works for me.", time: "10:47 AM" },
  { id: 5, from: "them", text: "Sounds great — let's sync Friday at 3.", time: "10:48 AM" },
];

export const people = [
  { name: "Sara Chen", title: "VP Partnerships, Helix", avatar: "SC", mutual: 12, location: "Austin, TX" },
  { name: "David Kumar", title: "Solutions Architect", avatar: "DK", mutual: 8, location: "Toronto, ON" },
  { name: "Elena Rossi", title: "Cloud Security Lead", avatar: "ER", mutual: 23, location: "Milan, IT" },
  { name: "James Okafor", title: "Principal Engineer", avatar: "JO", mutual: 5, location: "Lagos, NG" },
  { name: "Yuki Tanaka", title: "Director of Platform", avatar: "YT", mutual: 17, location: "Tokyo, JP" },
  { name: "Mateo Alvarez", title: "Head of Partner Success", avatar: "MA", mutual: 31, location: "Madrid, ES" },
];

export const companies = [
  { name: "Vertex Labs", industry: "Cloud Consulting", followers: "24.1k", logo: "VL" },
  { name: "Northwind Systems", industry: "Enterprise Software", followers: "18.7k", logo: "NS" },
  { name: "Helix Partners", industry: "Strategy", followers: "11.3k", logo: "HP" },
  { name: "Aurora Cloud", industry: "Infrastructure", followers: "32.5k", logo: "AC" },
];

export const certifications = [
  { level: "Foundation", description: "Entry-level credential validating core platform fluency.", validity: "1 year", color: "bg-slate-100 text-slate-700", earned: true },
  { level: "Professional", description: "Demonstrates applied expertise in delivering customer outcomes.", validity: "1 year", color: "bg-blue-100 text-blue-700", earned: true },
  { level: "Expert", description: "Advanced credential for architects leading complex engagements.", validity: "2 years", color: "bg-amber-100 text-amber-700", earned: false },
  { level: "Master Partner", description: "Pinnacle credential — strategic advisor and platform thought leader.", validity: "2 years", color: "bg-purple-100 text-purple-700", earned: false },
];

export const partnerTiers = [
  {
    name: "Silver",
    revenue: "$10K+",
    accountManager: "No",
    marketing: "Basic",
    bonus: "5%",
    review: "Annual",
    color: "from-slate-300 to-slate-500",
  },
  {
    name: "Gold",
    revenue: "$50K+",
    accountManager: "Yes",
    marketing: "Standard",
    bonus: "10%",
    review: "Quarterly",
    color: "from-amber-300 to-amber-600",
  },
  {
    name: "Platinum",
    revenue: "$200K+",
    accountManager: "Senior",
    marketing: "Premium",
    bonus: "15%+",
    review: "Monthly",
    color: "from-purple-400 to-indigo-600",
  },
];

export const onboardingSteps = [
  { label: "Sign partner agreement", done: true },
  { label: "Complete profile & company verification", done: true },
  { label: "Foundation certification", done: true },
  { label: "First customer engagement logged", done: true },
  { label: "Marketing kit downloaded", done: false },
  { label: "Quarterly business plan submitted", done: false },
];

export const revenueData = [
  { month: "Jan", revenue: 42, target: 50 },
  { month: "Feb", revenue: 58, target: 55 },
  { month: "Mar", revenue: 71, target: 60 },
  { month: "Apr", revenue: 64, target: 65 },
  { month: "May", revenue: 82, target: 70 },
  { month: "Jun", revenue: 95, target: 75 },
];

export const dealPipeline = [
  { stage: "Prospect", count: 24, value: "$420K" },
  { stage: "Qualified", count: 16, value: "$680K" },
  { stage: "Proposal", count: 9, value: "$540K" },
  { stage: "Negotiation", count: 5, value: "$310K" },
  { stage: "Closed Won", count: 12, value: "$870K" },
];

export const leaderboard = [
  { rank: 1, name: "Northwind Systems", revenue: "$1.42M", deals: 38 },
  { rank: 2, name: "Vertex Labs", revenue: "$1.18M", deals: 31 },
  { rank: 3, name: "Helix Partners", revenue: "$0.94M", deals: 27 },
  { rank: 4, name: "Aurora Cloud", revenue: "$0.81M", deals: 22 },
  { rank: 5, name: "Meridian Group", revenue: "$0.67M", deals: 19 },
];

export const announcements = [
  { title: "Q2 Partner Bonus Acceleration", date: "Apr 18", body: "Hit 110% of quarterly target and unlock a 3% bonus uplift across all closed deals." },
  { title: "New Co-Sell Motion with Strategic Accounts", date: "Apr 12", body: "Gold and Platinum partners now have access to joint pursuits with named enterprise accounts." },
  { title: "Updated Marketing Development Funds", date: "Apr 4", body: "MDF allocations refreshed for FY25. Submit campaign proposals through the partner portal." },
];

export const tickets = [
  { id: "T-2419", subject: "MDF reimbursement question", status: "Open", priority: "Normal", updated: "1h" },
  { id: "T-2403", subject: "Co-sell registration not appearing", status: "In Progress", priority: "High", updated: "4h" },
  { id: "T-2387", subject: "Certification badge sync", status: "Resolved", priority: "Low", updated: "2d" },
];

export const newsletters = [
  { title: "Partner Pulse — April Edition", date: "Apr 1, 2025" },
  { title: "Quarterly Roadmap Briefing", date: "Mar 15, 2025" },
  { title: "Partner Pulse — March Edition", date: "Mar 1, 2025" },
];

export const adminKpis = [
  { label: "Monthly Active Users", value: "2,847", target: "2,500+", trend: "+14%", positive: true },
  { label: "Member Growth Rate", value: "17.2%", target: "15% MoM", trend: "+2.2pp", positive: true },
  { label: "Engagement Rate", value: "43%", target: "40%+", trend: "+3pp", positive: true },
  { label: "Partner Onboarding Time", value: "4.2 days", target: "<5 days", trend: "-0.8d", positive: true },
  { label: "Certification Completion", value: "78%", target: "75%+", trend: "+3pp", positive: true },
  { label: "Partner Retention", value: "87%", target: "85%+", trend: "+2pp", positive: true },
  { label: "Partner Revenue (YTD)", value: "$1.34M", target: "$1.2M Y1", trend: "112%", positive: true },
  { label: "Net Revenue Retention", value: "114%", target: "110%+", trend: "+4pp", positive: true },
  { label: "Customer Satisfaction", value: "4.6 / 5", target: "4.5+", trend: "+0.1", positive: true },
];

export const roadmap = [
  { phase: "Phase 1", months: "Month 1–2", title: "Platform setup", progress: 100 },
  { phase: "Phase 2", months: "Month 3–4", title: "First 50 partners (Silver/Gold tiers)", progress: 100 },
  { phase: "Phase 3", months: "Month 5–8", title: "Platinum tier, certifications, 500+ members", progress: 65 },
  { phase: "Phase 4", months: "Month 9–12", title: "Analytics improvements, content expansion", progress: 18 },
];

export const funnel = [
  { stage: "Awareness", value: 12400, color: "oklch(0.7 0.13 240)" },
  { stage: "Engagement", value: 6200, color: "oklch(0.6 0.14 250)" },
  { stage: "Retention", value: 3100, color: "oklch(0.5 0.15 260)" },
  { stage: "Advocacy", value: 980, color: "oklch(0.42 0.14 270)" },
];

export const userGrowth = [
  { month: "Nov", users: 1820 },
  { month: "Dec", users: 2010 },
  { month: "Jan", users: 2240 },
  { month: "Feb", users: 2480 },
  { month: "Mar", users: 2680 },
  { month: "Apr", users: 2847 },
];