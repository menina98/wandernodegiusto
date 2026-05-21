import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Percent, 
  Search, 
  Copy, 
  Check, 
  ExternalLink, 
  Tag, 
  Filter, 
  Sparkles, 
  Compass, 
  Briefcase, 
  ShieldAlert, 
  PlusCircle, 
  Globe, 
  CheckCircle,
  TrendingUp,
  MapPin,
  Lock,
  MessageSquare
} from 'lucide-react';

interface Perk {
  id: string;
  brand: string;
  logo: string;
  category: 'coworking' | 'tech' | 'finance' | 'travel';
  badge: string;
  discount: string;
  description: string;
  longDescription: string;
  code: string;
  link: string;
  isFeatured: boolean;
  activeUsers: number;
}

const INITIAL_PERKS: Perk[] = [
  {
    id: 'selina',
    brand: 'Selina Co-Living',
    logo: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=120&h=120&q=80',
    category: 'coworking',
    badge: 'Highly Recommended',
    discount: '15% OFF STAYS',
    description: 'Flexible coliving and beautiful hotel stays designed for remote workers in breathtaking spots globally.',
    longDescription: 'Leverage Selina\'s worldwide web of beautiful properties with stable fast Wi-Fi, vibrant coworking zones, daily community meetups, and unique lifestyle accommodations.',
    code: 'WANDERSELINA15',
    link: 'https://selina.com',
    isFeatured: true,
    activeUsers: 342
  },
  {
    id: 'safetywing',
    brand: 'SafetyWing Insurance',
    logo: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&h=120&q=80',
    category: 'finance',
    badge: 'Verified Deal',
    discount: '10% MONTHLY OFF',
    description: 'The global medical and travel insurance built specifically for digital nomads in motion.',
    longDescription: 'Nomad Insurance protects you from unexpected illness, clinic visits, travel delays, lost luggage, and sudden border issues across 180+ countries with effortless month-to-month subscription plans.',
    code: 'WANDERSAFE10',
    link: 'https://safetywing.com',
    isFeatured: true,
    activeUsers: 512
  },
  {
    id: 'airalo',
    brand: 'Airalo eSIM',
    logo: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=120&h=120&q=80',
    category: 'travel',
    badge: 'Connectivity',
    discount: '$3 FREE CREDIT',
    description: 'Stay instantly connected on arrival in any country with local and regional virtual SIM cards.',
    longDescription: 'No more physical cellular SIM card lines at airports. Buy, download, and activate regional and local mobile data packages directly on your smartphone before arriving at your next remote work destination.',
    code: 'WANDERAIRALO3',
    link: 'https://airalo.com',
    isFeatured: false,
    activeUsers: 819
  },
  {
    id: 'n26',
    brand: 'N26 Business',
    logo: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=120&h=120&q=80',
    category: 'finance',
    badge: 'Premium Partner',
    discount: '6 MONTHS FREE METAL',
    description: 'The business account for freelancers with zero foreign transaction fees and complete travel protection.',
    longDescription: 'Digital banking built for remote entrepreneurs. Hold Euros securely, execute fee-free multi-currency payments globally, and enjoy an extensive custom travel and safety protection package included.',
    code: 'N26WANDER6',
    link: 'https://n26.com',
    isFeatured: true,
    activeUsers: 219
  },
  {
    id: 'nordvpn',
    brand: 'NordVPN Security',
    logo: 'https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?auto=format&fit=crop&w=120&h=120&q=80',
    category: 'tech',
    badge: 'Security',
    discount: '68% OFF + 3 MONTHS',
    description: 'Keep your client work and intellectual property secure on public networks in cafes, lounges, and coworking hubs.',
    longDescription: 'Get advanced military-grade data encryption, record-shattering connection speeds, and bypass geo-restrictions to safely access back-office portals, servers, and streaming media anywhere.',
    code: 'NOMADSECURE68',
    link: 'https://nordvpn.com',
    isFeatured: false,
    activeUsers: 624
  },
  {
    id: 'croissant',
    brand: 'Croissant Coworking',
    logo: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=120&h=120&q=80',
    category: 'coworking',
    badge: 'Flexibility',
    discount: '25% OFF FIRST MONTH',
    description: 'A single passport giving you desk and meeting space access in hundreds of curated workspaces worldwide.',
    longDescription: 'Outstanding spatial network for remote professionals moving between cities. Use local premium partner desks simply by checking in on your mobile app, paying solely for the hourly blocks you consume.',
    code: 'CROISSANTNOMAD',
    link: 'https://getcroissant.com',
    isFeatured: false,
    activeUsers: 142
  },
  {
    id: 'starlink',
    brand: 'Starlink Roam',
    logo: 'https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?auto=format&fit=crop&w=120&h=120&q=80',
    category: 'tech',
    badge: 'Hardware',
    discount: '10% OFF ROAM KIT',
    description: 'High-speed, low-latency satellite internet designed to support work from the absolute most remote parts of the globe.',
    longDescription: 'Ideal for wild travelers, camper vans, and outdoor adventure coders. Mount your port kit and obtain high-throughput signal coverage on any off-grid coordinates.',
    code: 'STARLINKNOMAD10',
    link: 'https://starlink.com',
    isFeatured: false,
    activeUsers: 95
  },
  {
    id: 'monogear',
    brand: 'Mono Travel Gear',
    logo: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=120&h=120&q=80',
    category: 'travel',
    badge: 'Bags & Gear',
    discount: '20% OFF ALL GEAR',
    description: 'Rugged modular backpacks and travel accessories engineered for seamless flight carry-on and remote work days.',
    longDescription: 'Premium build specs containing dedicated secure laptop sleeves, easily accessible transit organizers, protective weatherproofing, and strict airline compliance dimensions.',
    code: 'TRAVELGEAR20',
    link: 'https://monotravel.com',
    isFeatured: false,
    activeUsers: 188
  }
];

export function PerksPage() {
  const UNDER_CONSTRUCTION = true; // Set to false to activate the page again

  const [perks, setPerks] = useState<Perk[]>(INITIAL_PERKS);
  const [activeCategory, setActiveCategory] = useState<'all' | 'coworking' | 'tech' | 'finance' | 'travel'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [unlockedCodes, setUnlockedCodes] = useState<Record<string, boolean>>({});
  
  // Submit discount proposal form states
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [partnerName, setPartnerName] = useState('');
  const [brandName, setBrandName] = useState('');
  const [discountOffered, setDiscountOffered] = useState('');
  const [perkDescription, setPerkDescription] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleCopyCode = (id: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  const unlockPerk = (id: string) => {
    setUnlockedCodes(prev => ({ ...prev, [id]: true }));
  };

  const handlePartnerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!partnerName || !brandName || !discountOffered || !contactEmail) return;
    setFormSubmitted(true);
    setTimeout(() => {
      setShowSubmitModal(false);
      setPartnerName('');
      setBrandName('');
      setDiscountOffered('');
      setPerkDescription('');
      setContactEmail('');
      setFormSubmitted(false);
      alert('Offer submitted successfully! A WanderNode partnership manager will contact you shortly.');
    }, 1500);
  };

  const filteredPerks = perks.filter(perk => {
    const matchesCategory = activeCategory === 'all' || perk.category === activeCategory;
    const matchesSearch = perk.brand.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          perk.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          perk.badge.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categories = [
    { id: 'all', label: 'All Benefits', icon: Tag },
    { id: 'coworking', label: 'Stay & Cowork', icon: MapPin },
    { id: 'tech', label: 'Tech & Security', icon: Briefcase },
    { id: 'finance', label: 'Finance & Health', icon: Compass },
    { id: 'travel', label: 'Travel & Gear', icon: Globe },
  ] as const;

  // Render Under Construction Teaser if active
  if (UNDER_CONSTRUCTION) {
    return (
      <div id="perks-hub-construction" className="min-h-[80vh] flex flex-col items-center justify-center px-4 py-20 relative overflow-hidden">
        {/* Background visual graphics */}
        <div className="absolute inset-x-0 top-1/4 h-[500px] bg-gradient-to-b from-amber-500/5 to-transparent pointer-events-none -z-10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/5 blur-[120px] rounded-full pointer-events-none -z-10" />
        
        <div className="max-w-2xl w-full text-center space-y-8 relative z-10">
          {/* Animated Badge */}
          <div className="inline-flex items-center gap-2 bg-zinc-900 border border-zinc-800 text-amber-500 px-4 py-2 rounded-full shadow-xl">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-widest font-mono">Under Construction • Perks Hub</span>
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white leading-none">
              COMING <span className="text-amber-500 italic">SOON.</span>
            </h1>
            <p className="text-zinc-400 text-base md:text-lg font-medium max-w-lg mx-auto">
              We are currently establishing and verifying exclusive commercial code partnerships with leading global brands. This section will launch soon with stellar discounts.
            </p>
          </div>

          {/* SNEAK PEEK Grid */}
          <div className="bg-zinc-900/55 border border-zinc-800/80 rounded-[32px] p-6 text-left max-w-lg mx-auto divide-y divide-zinc-855/35">
            <h4 className="text-[10px] font-black uppercase text-amber-500 tracking-[0.2em] mb-4">Sneak peek of what is brewing:</h4>
            
            <div className="grid grid-cols-1 gap-4 pt-2">
              <div className="flex gap-3 py-1">
                <div className="w-8 h-8 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500 shrink-0">
                  <MapPin size={14} />
                </div>
                <div>
                  <h5 className="text-xs font-bold text-white uppercase tracking-tight">Stay & Co-living Discounts</h5>
                  <p className="text-[11px] text-zinc-500 mt-0.5">Direct partnership benefits for premium work-friendly nomad bases internationally.</p>
                </div>
              </div>

              <div className="flex gap-3 py-1">
                <div className="w-8 h-8 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500 shrink-0">
                  <Globe size={14} />
                </div>
                <div>
                  <h5 className="text-xs font-bold text-white uppercase tracking-tight">Global Connectivity eSIM Plans</h5>
                  <p className="text-[11px] text-zinc-500 mt-0.5">High-speed cellular packages for instant internet access wherever you step.</p>
                </div>
              </div>

              <div className="flex gap-3 py-1">
                <div className="w-8 h-8 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500 shrink-0">
                  <Compass size={14} />
                </div>
                <div>
                  <h5 className="text-xs font-bold text-white uppercase tracking-tight">Nomad Medical & Health Protection</h5>
                  <p className="text-[11px] text-zinc-500 mt-0.5">Full travel policies custom designed for digital roamers at exclusive rates.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive teasing button */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={() => setShowSubmitModal(true)}
              className="bg-amber-500 text-zinc-950 hover:bg-white hover:scale-105 active:scale-95 transition-all px-6 py-3 rounded-2xl font-black uppercase text-xs tracking-wider shrink-0 shadow-lg shadow-amber-500/10 duration-200"
            >
              Partner with Us
            </button>
            <a 
              href="#contact-us"
              onClick={() => {
                // Smooth scroll to newsletter/contact
                const el = document.getElementById('contact-us');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-xs font-black uppercase tracking-wider text-zinc-400 hover:text-white transition-colors"
            >
              Get Notified on Launch →
            </a>
          </div>
        </div>

        {/* Modal is still kept accessible so that partners can propose deals straight away */}
        {/* Submission Modal for Partners is defined later, so we render it here recursively by keeping it inside the container */}
        <AnimatePresence>
          {showSubmitModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowSubmitModal(false)}
                className="absolute inset-0 bg-zinc-950/75 backdrop-blur-sm"
              />
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                transition={{ duration: 0.3 }}
                className="bg-zinc-900 border border-zinc-800 rounded-[36px] w-full max-w-lg overflow-hidden shadow-2xl relative z-10 text-white"
              >
                <div className="p-8">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2">
                      <Tag className="text-amber-500 w-6 h-6" />
                      <h3 className="text-xl font-black uppercase tracking-tight text-white">Propose a Member Perk</h3>
                    </div>
                    <button 
                      onClick={() => setShowSubmitModal(false)}
                      className="text-zinc-400 hover:text-white bg-zinc-800 p-2 rounded-xl text-xs font-black transition-colors"
                    >
                      CLOSE
                    </button>
                  </div>

                  <form onSubmit={handlePartnerSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-black text-zinc-400 uppercase tracking-tight mb-2">Your Name</label>
                      <input
                        type="text"
                        required
                        value={partnerName}
                        onChange={(e) => setPartnerName(e.target.value)}
                        placeholder="e.g. Juliet Rossi"
                        className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-500 rounded-2xl px-4 py-3.5 text-xs font-semibold outline-none transition-all placeholder-zinc-600 text-white animate-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-black text-zinc-400 uppercase tracking-tight mb-2">Company / Brand Name</label>
                      <input
                        type="text"
                        required
                        value={brandName}
                        onChange={(e) => setBrandName(e.target.value)}
                        placeholder="e.g. LocalCoworks Inc."
                        className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-500 rounded-2xl px-4 py-3.5 text-xs font-semibold outline-none transition-all placeholder-zinc-600 text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-black text-zinc-400 uppercase tracking-tight mb-2">Discount Offered</label>
                      <input
                        type="text"
                        required
                        value={discountOffered}
                        onChange={(e) => setDiscountOffered(e.target.value)}
                        placeholder="e.g. 15% OFF, one month free, etc."
                        className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-500 rounded-2xl px-4 py-3.5 text-xs font-semibold outline-none transition-all placeholder-zinc-600 text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-black text-zinc-400 uppercase tracking-tight mb-2">Contact Email</label>
                      <input
                        type="email"
                        required
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="e.g. partnership@brand.com"
                        className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-500 rounded-2xl px-4 py-3.5 text-xs font-semibold outline-none transition-all placeholder-zinc-600 text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-black text-zinc-400 uppercase tracking-tight mb-2">Short Pitch / Details (Optional)</label>
                      <textarea
                        rows={3}
                        value={perkDescription}
                        onChange={(e) => setPerkDescription(e.target.value)}
                        placeholder="Share redeem steps, exclusive eligibility, or integration perks..."
                        className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-500 rounded-2xl px-4 py-4 text-xs font-semibold outline-none transition-all placeholder-zinc-600 text-white h-24"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={formSubmitted}
                      className="w-full mt-4 bg-amber-500 hover:bg-white text-zinc-950 hover:text-zinc-950 py-4 rounded-2xl font-black uppercase text-xs tracking-wider transition-all duration-300 shadow-sm"
                    >
                      {formSubmitted ? 'SUBMITTING...' : 'SUBMIT CO-PARTNERSHIP DEAL'}
                    </button>
                  </form>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div id="perks-hub-container" className="min-h-screen pb-32">
      {/* Background visual graphics */}
      <div className="absolute inset-x-0 top-0 h-[500px] bg-gradient-to-b from-amber-500/5 to-transparent pointer-events-none -z-10" />
      
      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-4 pt-12 md:pt-16 mb-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-8 border-b border-zinc-200/60">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-amber-500 text-white px-3 py-1 rounded-full shadow-lg shadow-amber-500/10">
              <Sparkles size={12} className="animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-wider">Perks & Deals</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white leading-none">
              PERKS & <span className="text-amber-500 italic">SAVINGS.</span>
            </h1>
            <p className="text-zinc-400 text-base md:text-lg font-medium leading-relaxed">
              Save money on premier digital work tools, global accommodation nets, luggage gear, and traveler safety insurance packages. We curate direct partner deals to support the WanderNode collective.
            </p>
          </div>
          
          <button 
            onClick={() => setShowSubmitModal(true)}
            className="flex items-center gap-2 bg-amber-500 text-zinc-950 hover:bg-white hover:scale-105 transition-all px-6 py-3.5 rounded-2xl font-black uppercase text-xs tracking-wider shrink-0 shadow-lg shadow-amber-500/10 duration-300"
          >
            <PlusCircle size={16} />
            Post a Deal
          </button>
        </div>

        {/* Analytics Highlights / Monetization Context */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-10 bg-zinc-900 border border-zinc-800 p-6 rounded-[32px] shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-amber-500/15 rounded-2xl flex items-center justify-center text-amber-500">
              <TrendingUp size={22} />
            </div>
            <div>
              <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-tight">Total Redemptions</h4>
              <p className="text-2xl font-black text-white leading-none mt-1">2,845 active saves</p>
            </div>
          </div>
          <div className="flex items-center gap-4 border-t md:border-t-0 md:border-x border-zinc-800 py-4 md:py-0 md:px-6">
            <div className="w-12 h-12 bg-amber-500/15 rounded-2xl flex items-center justify-center text-amber-500">
              <Percent size={22} />
            </div>
            <div>
              <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-tight">Estimated Savings</h4>
              <p className="text-2xl font-black text-white leading-none mt-1">~$320 / month avg.</p>
            </div>
          </div>
          <div className="flex items-center gap-4 border-t md:border-t-0 border-zinc-800 pt-4 md:pt-0">
            <div className="w-12 h-12 bg-amber-500/15 rounded-2xl flex items-center justify-center text-amber-500">
              <CheckCircle size={22} />
            </div>
            <div>
              <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-tight">Direct Partnerships</h4>
              <p className="text-2xl font-black text-white leading-none mt-1">100% Verified Codes</p>
            </div>
          </div>
        </div>

        {/* Filters and Search Bar Container */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
          <div className="flex flex-wrap gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all duration-300 ${
                  activeCategory === cat.id 
                    ? 'bg-amber-500 text-zinc-950 shadow-md shadow-amber-500/20' 
                    : 'bg-zinc-900 text-zinc-300 border border-zinc-800 hover:border-zinc-700 hover:text-white shadow-sm'
                }`}
              >
                <cat.icon size={14} />
                {cat.label}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:max-w-xs shrink-0 bg-zinc-900 rounded-2xl border border-zinc-800 py-3.5 pl-11 pr-4 focus-within:border-amber-500 transition-colors shadow-sm">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 w-4 h-4" />
            <input
              type="text"
              placeholder="Search brands, codes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs font-medium text-white bg-transparent outline-none placeholder-zinc-500"
            />
          </div>
        </div>

        {/* Perks Grid */}
        <AnimatePresence mode="popLayout">
          {filteredPerks.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPerks.map((perk, index) => {
                const isUnlocked = unlockedCodes[perk.id];
                return (
                  <motion.div
                    key={perk.id}
                    layoutId={`perk-card-${perk.id}`}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className={`bg-zinc-900 border text-white rounded-[32px] overflow-hidden hover:shadow-2xl transition-all duration-300 group flex flex-col justify-between ${
                      perk.isFeatured 
                        ? 'border-amber-500/50 shadow-xl shadow-amber-500/5 ring-1 ring-amber-500/10' 
                        : 'border-zinc-800 shadow-xl shadow-zinc-950/30 hover:border-zinc-700'
                    }`}
                  >
                    <div>
                      {/* Card Top Branding & Badges */}
                      <div className="p-6 pb-2">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-center gap-3">
                            <img 
                              src={perk.logo} 
                              alt={perk.brand} 
                              className="w-12 h-12 rounded-2xl object-cover border border-zinc-800 shadow-sm"
                            />
                            <div>
                              <h3 className="text-base font-black uppercase text-white tracking-tight leading-tight">{perk.brand}</h3>
                              <span className="text-[10px] text-amber-500 font-bold uppercase tracking-wider">{perk.category}</span>
                            </div>
                          </div>
                          
                          {/* Featured Badge */}
                          <div className={`px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-wider shrink-0 ${
                            perk.isFeatured 
                              ? 'bg-amber-500 text-zinc-950 shadow-sm' 
                              : 'bg-zinc-800 text-zinc-400 border border-zinc-700'
                          }`}>
                            {perk.badge}
                          </div>
                        </div>

                        {/* Discount Banner */}
                        <div className="my-5 p-4 bg-zinc-950/50 rounded-2xl border border-zinc-800/80 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Tag size={16} className="text-amber-500" />
                            <span className="text-lg font-black text-white tracking-tight">{perk.discount}</span>
                          </div>
                          <span className="text-[9px] font-semibold text-zinc-500 uppercase tracking-widest">{perk.activeUsers} nomads redeemed</span>
                        </div>

                        {/* Description */}
                        <p className="text-xs font-semibold text-zinc-400 leading-relaxed mb-4">
                          {perk.description}
                        </p>
                        
                        <p className="text-[11px] text-zinc-500 font-normal leading-relaxed mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          {perk.longDescription}
                        </p>
                      </div>
                    </div>

                    {/* Code Reveal and Unlock Area */}
                    <div className="p-6 pt-2 border-t border-zinc-800/60 bg-zinc-950/30">
                      {isUnlocked ? (
                        <div className="flex flex-col sm:flex-row gap-2">
                          {/* Copiable Code Input Row */}
                          <div className="flex-1 flex items-center justify-between bg-zinc-900 border border-zinc-800 rounded-2xl pl-4 pr-1.5 py-1 text-xs">
                            <span className="font-mono font-bold tracking-wider text-amber-500 uppercase">
                              {perk.code}
                            </span>
                            <button
                              onClick={() => handleCopyCode(perk.id, perk.code)}
                              className="bg-zinc-800 text-white rounded-xl p-2.5 hover:bg-amber-500 hover:text-zinc-950 transition-colors"
                              title="Copy code"
                            >
                              {copiedId === perk.id ? (
                                <Check size={14} className="text-emerald-400 bg-transparent" />
                              ) : (
                                <Copy size={14} className="bg-transparent" />
                              )}
                            </button>
                          </div>
                          <a
                            href={perk.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-amber-500 text-zinc-950 font-black uppercase text-[10px] tracking-wider px-4 py-3.5 rounded-2xl flex items-center justify-center gap-2 hover:bg-white hover:text-zinc-950 transition-colors duration-300"
                          >
                            Go <ExternalLink size={12} />
                          </a>
                        </div>
                      ) : (
                        <button
                          onClick={() => unlockPerk(perk.id)}
                          className="w-full bg-zinc-950 text-white border border-zinc-800 hover:bg-amber-500 hover:text-zinc-950 py-3 rounded-2xl font-black uppercase text-xs tracking-wider flex items-center justify-center gap-2 transition-all duration-300 active:scale-95 shadow-sm"
                        >
                          <Lock size={13} />
                          Reveal Promo Code
                        </button>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <div id="no-perks-fallback" className="flex flex-col items-center justify-center text-center py-20 bg-zinc-900 border border-zinc-800 rounded-[40px] p-8 max-w-lg mx-auto shadow-sm">
              <ShieldAlert className="w-16 h-16 text-zinc-700 mb-4 animate-bounce" style={{ animationDuration: '3s' }} />
              <h3 className="text-xl font-bold text-white">No Offers Found</h3>
              <p className="text-zinc-500 text-sm mt-2 font-medium">We can\'t find matching perk codes right now. Try resetting your active category option filters or adjust your search.</p>
              <button 
                onClick={() => { setActiveCategory('all'); setSearchQuery(''); }}
                className="mt-6 bg-amber-500 text-zinc-950 font-black uppercase text-xs tracking-wider px-6 py-3 rounded-2xl hover:scale-105 transition-transform"
              >
                Reset Filters & Search
              </button>
            </div>
          )}
        </AnimatePresence>

        {/* Brand Banner section for future partners / monetization */}
        <div id="perks-cta-banner" className="mt-20 relative bg-gradient-to-r from-zinc-950 via-zinc-900 to-amber-950 text-white rounded-[40px] p-8 md:p-12 overflow-hidden shadow-2xl border border-zinc-800 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 left-12 w-60 h-60 bg-amber-500/5 rounded-full blur-[80px] pointer-events-none" />
          <div className="space-y-4 max-w-xl relative z-10">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] bg-amber-500 text-zinc-950 px-3 py-1 rounded-full">For Partners</span>
            <h2 className="text-2xl md:text-4.5xl font-black tracking-tight leading-tight">OUTFITTING GLOBAL DIGITAL NOMADS?</h2>
            <p className="text-zinc-400 text-sm md:text-base font-semibold leading-relaxed">
              List your product or service right inside our perks page to gain high-quality exposure with thousands of engineers, designers, copywriters, and developers roaming globally.
            </p>
          </div>
          <button 
            onClick={() => setShowSubmitModal(true)}
            className="bg-amber-500 text-zinc-950 hover:bg-white hover:scale-110 active:scale-95 transition-all duration-300 px-8 py-4 rounded-2xl font-black uppercase text-xs tracking-widest relative z-10 shrink-0 shadow-lg shadow-amber-500/30"
          >
            Submit a Co-Partnership Deal
          </button>
        </div>
      </div>

      {/* Submission Modal */}
      <AnimatePresence>
        {showSubmitModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSubmitModal(false)}
              className="absolute inset-0 bg-zinc-950/70 backdrop-blur-sm"
            />
            
            {/* Modal Body */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.3 }}
              className="bg-zinc-900 border border-zinc-800 rounded-[36px] w-full max-w-lg overflow-hidden shadow-2xl relative z-10 text-white"
            >
              <div className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <Tag className="text-amber-500 w-6 h-6" />
                    <h3 className="text-xl font-black uppercase tracking-tight text-white">Propose a Member Perk</h3>
                  </div>
                  <button 
                    onClick={() => setShowSubmitModal(false)}
                    className="text-zinc-400 hover:text-white bg-zinc-800 p-2 rounded-xl text-xs font-black transition-colors"
                  >
                    CLOSE
                  </button>
                </div>

                <form onSubmit={handlePartnerSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-black text-zinc-400 uppercase tracking-tight mb-2">Your Name</label>
                    <input
                      type="text"
                      required
                      value={partnerName}
                      onChange={(e) => setPartnerName(e.target.value)}
                      placeholder="e.g. Juliet Rossi"
                      className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-500 rounded-2xl px-4 py-3.5 text-xs font-semibold outline-none transition-all placeholder-zinc-600 text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-black text-zinc-400 uppercase tracking-tight mb-2">Company / Brand Name</label>
                    <input
                      type="text"
                      required
                      value={brandName}
                      onChange={(e) => setBrandName(e.target.value)}
                      placeholder="e.g. LocalCoworks Inc."
                      className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-500 rounded-2xl px-4 py-3.5 text-xs font-semibold outline-none transition-all placeholder-zinc-600 text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-black text-zinc-400 uppercase tracking-tight mb-2">Discount Offered</label>
                    <input
                      type="text"
                      required
                      value={discountOffered}
                      onChange={(e) => setDiscountOffered(e.target.value)}
                      placeholder="e.g. 15% OFF, one month free, etc."
                      className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-500 rounded-2xl px-4 py-3.5 text-xs font-semibold outline-none transition-all placeholder-zinc-600 text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-black text-zinc-400 uppercase tracking-tight mb-2">Contact Email</label>
                    <input
                      type="email"
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="e.g. partnership@brand.com"
                      className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-500 rounded-2xl px-4 py-3.5 text-xs font-semibold outline-none transition-all placeholder-zinc-600 text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-black text-zinc-400 uppercase tracking-tight mb-2">Short Pitch / Details (Optional)</label>
                    <textarea
                      rows={3}
                      value={perkDescription}
                      onChange={(e) => setPerkDescription(e.target.value)}
                      placeholder="Share redeem steps, exclusive eligibility, or integration perks..."
                      className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-500 rounded-2xl px-4 py-4 text-xs font-semibold outline-none transition-all placeholder-zinc-600 text-white resize-none h-24"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={formSubmitted}
                    className="w-full mt-4 bg-amber-500 hover:bg-white text-zinc-950 hover:text-zinc-950 py-4 rounded-2xl font-black uppercase text-xs tracking-wider transition-all duration-300 shadow-md shadow-amber-500/10"
                  >
                    {formSubmitted ? 'SUBMITTING...' : 'SUBMIT CO-PARTNERSHIP DEAL'}
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
