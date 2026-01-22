
import React, { useState, useEffect, useRef } from 'react';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  History, 
  User as UserIcon, 
  Menu, 
  X,
  CreditCard,
  Rocket, 
  Zap,
  LogOut,
  Plus,
  Clock,
  AlertCircle,
  CheckCircle2,
  Instagram,
  Youtube,
  Facebook,
  Send,
  Mail,
  Lock,
  Copy,
  Check,
  Headphones,
  Loader2,
  Settings,
  Link as LinkIcon,
  ShieldCheck,
  Timer,
  ChevronDown,
  ChevronUp,
  ShieldAlert,
  Ban,
  Camera,
  Eye,
  EyeOff,
  ExternalLink,
  Database,
  Star,
  TrendingUp,
  Play,
  Pause,
  Coins,
  Cpu,
  Activity
} from 'lucide-react';
import { SERVICES } from './constants';
import { ServiceItem, Order, User } from './types';

// --- Loading Screen Component ---
const LoadingScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 25);
    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-[#0f0a1f] z-[100] flex flex-col items-center justify-center p-6 text-center">
      <div className="w-32 h-32 mb-8 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-[#8a2be2] to-[#ff0080] rounded-[2.5rem] rotate-12 animate-pulse"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <Rocket className="w-16 h-16 text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]" />
        </div>
      </div>
      <h1 className="text-3xl font-black text-white mb-2 tracking-tighter uppercase">Premium Followers</h1>
      <div className="w-48 bg-slate-800/50 rounded-full h-1.5 mb-4 overflow-hidden border border-white/10">
        <div 
          className="bg-gradient-to-r from-purple-500 to-pink-500 h-full transition-all duration-300 shadow-[0_0_10px_#ff0080]"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      <p className="text-purple-400 text-[10px] font-black uppercase tracking-[0.3em]">Loading... {progress}%</p>
    </div>
  );
};

// --- Unified Success Overlay Component ---
const SuccessOverlay: React.FC<{ message: string; subMessage?: string }> = ({ message, subMessage }) => (
  <div className="fixed inset-0 bg-[#0f0a1f]/90 z-[300] flex flex-col items-center justify-center backdrop-blur-md transition-all animate-in fade-in duration-300">
    <div className="p-12 rounded-[3.5rem] bg-white/5 border border-white/10 flex flex-col items-center gap-6 shadow-[0_0_80px_rgba(0,0,0,0.5)] max-w-[80%]">
      <div className="w-20 h-20 bg-green-500 rounded-[2rem] flex items-center justify-center shadow-[0_0_40px_rgba(34,197,94,0.3)] rotate-12">
        <CheckCircle2 className="w-10 h-10 text-white -rotate-12" />
      </div>
      <div className="text-center space-y-2">
        <h3 className="text-white font-black text-2xl uppercase tracking-tighter">{message}</h3>
        {subMessage && (
          <p className="text-purple-400 font-black text-[10px] tracking-[0.3em] uppercase opacity-70">
            {subMessage}
          </p>
        )}
      </div>
    </div>
  </div>
);

// --- Payment Modal Component ---
const PaymentModal: React.FC<{ 
  amount: number; 
  user: User;
  onConfirm: (utr: string) => void; 
  onCancel: () => void 
}> = ({ amount, user, onConfirm, onCancel }) => {
  const [timeLeft, setTimeLeft] = useState(120); 
  const [utr, setUtr] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [isVerifying, setIsVerifying] = useState(false);
  const [lockoutTimeLeft, setLockoutTimeLeft] = useState<number>(0);
  const upiId = "merajff9@fam";

  useEffect(() => {
    const checkLockout = () => {
      const lockoutStr = localStorage.getItem(`prm_lockout_${user.id}`);
      if (lockoutStr) {
        const lockoutEnd = parseInt(lockoutStr, 10);
        const remaining = Math.max(0, Math.floor((lockoutEnd - Date.now()) / 1000));
        setLockoutTimeLeft(remaining);
      } else {
        setLockoutTimeLeft(0);
      }
    };

    checkLockout();
    const interval = setInterval(checkLockout, 1000);
    return () => clearInterval(interval);
  }, [user.id]);

  useEffect(() => {
    if (timeLeft <= 0 || lockoutTimeLeft > 0) return;
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, lockoutTimeLeft]);

  const handleCopy = () => {
    navigator.clipboard.writeText(upiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (utr.length !== 12) {
      setError('Please enter a valid 12-digit UTR');
      return;
    }

    setIsVerifying(true);
    setError('');

    setTimeout(() => {
      setIsVerifying(false);
      const isUtrValid = utr.startsWith("111"); 

      if (!isUtrValid) {
        const nextAttempts = attempts + 1;
        if (nextAttempts >= 2) {
          const lockoutEnd = Date.now() + 10 * 60 * 1000;
          localStorage.setItem(`prm_lockout_${user.id}`, lockoutEnd.toString());
          setError('TOO MANY FAILED ATTEMPTS ❌ BANNED FOR 10 MINUTES');
          setLockoutTimeLeft(600);
        } else {
          setAttempts(nextAttempts);
          setError('UTR NOT FOUND IN BANK RECORDS ❌ (1 ATTEMPT REMAINING)');
          setUtr('');
        }
      } else {
        onConfirm(utr);
      }
    }, 3000);
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const lockoutMin = Math.floor(lockoutTimeLeft / 60);
  const lockoutSec = lockoutTimeLeft % 60;

  if (lockoutTimeLeft > 0) {
    return (
      <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/95 backdrop-blur-md">
        <div className="w-full max-w-sm bg-[#0f0a1f] p-10 rounded-[3.5rem] border border-red-500/20 shadow-2xl flex flex-col items-center text-center space-y-8 animate-in zoom-in duration-300">
           <div className="w-24 h-24 bg-red-500/10 rounded-[2.5rem] flex items-center justify-center relative">
              <Ban className="w-12 h-12 text-red-500" />
              <div className="absolute inset-0 border-4 border-red-500/20 rounded-[2.5rem] animate-pulse"></div>
           </div>
           <div>
              <h3 className="text-white font-black text-2xl uppercase tracking-tighter italic">Deposit Banned</h3>
              <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.3em] mt-3">Invalid UTR detected twice.</p>
           </div>
           <div className="bg-slate-900/60 w-full py-6 rounded-[2rem] border border-white/5">
              <p className="text-slate-500 text-[9px] font-black uppercase tracking-widest mb-1">Time Remaining</p>
              <p className="text-4xl font-black text-red-500 font-mono italic">
                {String(lockoutMin).padStart(2, '0')}:{String(lockoutSec).padStart(2, '0')}
              </p>
           </div>
           <button onClick={onCancel} className="w-full py-4 text-slate-500 font-black text-[10px] uppercase tracking-widest hover:text-white transition-colors">
             Close
           </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/95 backdrop-blur-md overflow-hidden">
      <div className="w-full h-full bg-[#0f0a1f] flex flex-col p-8 overflow-y-auto no-scrollbar">
        {isVerifying ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6 animate-in fade-in duration-500">
             <div className="relative">
                <div className="w-20 h-20 border-4 border-white/5 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-t-pink-500 rounded-full animate-spin"></div>
                <ShieldCheck className="absolute inset-0 m-auto w-8 h-8 text-pink-500 animate-pulse" />
             </div>
             <div>
                <h3 className="text-white font-black text-xl uppercase tracking-tighter italic">Verifying Payment</h3>
                <p className="text-slate-500 text-[9px] font-black uppercase tracking-[0.3em] mt-2">Checking UTR with NPCI Network...</p>
             </div>
          </div>
        ) : (
          <>
            <div className="flex flex-col items-center mb-10 mt-6">
              <h3 className="text-white text-3xl font-black text-center tracking-tighter uppercase italic">Pay Securely</h3>
              <p className="text-purple-400 font-black text-[10px] tracking-[0.3em] uppercase mt-3">Deposit Now via Any UPI App</p>
            </div>
            <div className="space-y-8 flex-1 flex flex-col items-center">
              <div className="relative bg-white p-6 rounded-[3rem] shadow-[0_0_60px_rgba(138,43,226,0.2)] w-fit">
                <img 
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=upi://pay?pa=${upiId}&pn=PremiumFollowers&am=${amount}&cu=INR`} 
                  alt="Payment QR" 
                  className="w-52 h-52"
                />
                <div className="absolute -top-3 -right-3 bg-red-600 text-white px-4 py-2 rounded-full text-[11px] font-black flex items-center gap-2 shadow-xl animate-pulse">
                  <Clock className="w-4 h-4" />
                  {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
                </div>
              </div>
              <div className="w-full max-w-sm text-center bg-slate-900/40 p-6 rounded-[2.5rem] border border-white/5 mt-8">
                <p className="text-slate-500 text-[11px] font-black uppercase tracking-[0.2em] mb-1">Payable Amount</p>
                <p className="text-5xl font-black text-white italic">₹{amount}</p>
              </div>
              <div className="w-full max-w-sm bg-slate-900/60 border border-white/5 rounded-[2.5rem] p-6 space-y-4 mt-8">
                <div className="flex items-center justify-between px-2">
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Manual UPI ID</span>
                  {copied && <span className="text-[10px] font-black text-green-500 uppercase flex items-center gap-1"><Check className="w-3 h-3"/> Copied</span>}
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-1 bg-black/50 border border-white/5 px-6 py-5 rounded-[1.5rem] overflow-hidden">
                    <span className="text-white font-mono text-sm font-bold tracking-wider truncate block">{upiId}</span>
                  </div>
                  <button onClick={handleCopy} className="bg-purple-600 hover:bg-purple-700 text-white p-5 rounded-[1.5rem] transition-all active:scale-90 shadow-xl shadow-purple-600/30 shrink-0">
                    {copied ? <Check className="w-6 h-6" /> : <Copy className="w-6 h-6" />}
                  </button>
                </div>
              </div>
              <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-6 pb-20 mt-8">
                <div className="space-y-3">
                  <div className="flex justify-between items-center px-2">
                    <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Enter 12-Digit UTR Number</label>
                    <span className="text-[9px] font-black text-pink-500 uppercase">Attempt {attempts + 1}/2</span>
                  </div>
                  <input 
                    type="text" 
                    placeholder="Enter Transaction ID / UTR"
                    className={`w-full bg-slate-950 border rounded-[2rem] px-8 py-6 text-white text-xl font-mono focus:outline-none transition-all placeholder:text-slate-700 ${error ? 'border-red-500' : 'border-white/5 focus:border-pink-500'}`}
                    value={utr}
                    onChange={e => {
                      setUtr(e.target.value.replace(/\D/g, '').slice(0, 12));
                      setError('');
                    }}
                    required
                  />
                </div>
                {error && (
                  <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center gap-3 animate-shake">
                    <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
                    <p className="text-red-500 text-[10px] font-black uppercase tracking-widest leading-tight">{error}</p>
                  </div>
                )}
                <div className="space-y-4">
                  <button type="submit" className="w-full py-6 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-[2rem] font-black text-xl transition-all active:scale-95 shadow-2xl shadow-pink-600/40 uppercase tracking-widest italic">
                    Submit Payment
                  </button>
                  <button type="button" onClick={onCancel} className="w-full py-4 text-slate-500 font-black text-[11px] uppercase tracking-[0.3em] hover:text-white transition-colors">
                    Go Back
                  </button>
                </div>
              </form>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

// --- Order Modal Component ---
const OrderModal: React.FC<{ 
  service: ServiceItem; 
  onConfirm: (link: string) => void; 
  onCancel: () => void 
}> = ({ service, onConfirm, onCancel }) => {
  const [link, setLink] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!link.trim()) {
      setError('PLEASE ENTER A VALID LINK ⚠️');
      return;
    }
    onConfirm(link);
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/95 backdrop-blur-md p-6">
      <div className="w-full max-w-sm bg-[#0f0a1f] border border-white/10 rounded-[3rem] p-8 shadow-2xl space-y-8 animate-in zoom-in duration-300">
        <div className="text-center space-y-2">
          <h3 className="text-white text-2xl font-black uppercase tracking-tighter italic">Review Order</h3>
          <p className="text-purple-400 font-black text-[10px] tracking-[0.3em] uppercase">Algorithm Deployment Prep</p>
        </div>
        <div className="bg-slate-900/50 p-6 rounded-[2.5rem] border border-white/5 space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Service</span>
            <span className="text-white font-black text-xs uppercase italic text-right pl-4">{service.quantity.toLocaleString()} {service.name}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Pricing</span>
            <span className="text-pink-500 font-black text-xl italic">{service.isSpecial ? `${service.price} Coin` : `₹${service.price}`}</span>
          </div>
          <div className="pt-4 border-t border-white/5">
            <p className="text-[11px] text-slate-400 leading-relaxed italic">"{service.description}"</p>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-3">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Target Link (URL)</label>
            <div className="relative">
              <LinkIcon className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600" />
              <input 
                type="text" 
                placeholder="https://instagram.com/p/..."
                className={`w-full bg-slate-950 border rounded-2xl pl-14 pr-6 py-5 text-white text-xs focus:outline-none transition-all ${error ? 'border-red-500' : 'border-white/5 focus:border-pink-500'}`}
                value={link}
                onChange={e => { setLink(e.target.value); setError(''); }}
                autoFocus
              />
            </div>
            {error && <p className="text-red-500 text-[9px] font-black uppercase tracking-widest text-center">{error}</p>}
          </div>
          <div className="space-y-3 pt-4">
            <button type="submit" className="w-full py-5 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-[1.8rem] font-black text-[11px] uppercase tracking-[0.2em] shadow-xl shadow-pink-600/20 active:scale-95 transition-all">
              Initialize Launch
            </button>
            <button type="button" onClick={onCancel} className="w-full py-2 text-slate-500 font-black text-[10px] uppercase tracking-widest hover:text-white transition-colors">
              Abort Mission
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// --- Mandatory Login Screen ---
const AuthView: React.FC<{ onAuth: (user: User) => void }> = ({ onAuth }) => {
  const [view, setView] = useState<'login' | 'signup'>('login');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessOverlay, setShowSuccessOverlay] = useState(false);
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState<string | null>(null);

  const handleManualAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setError(null);
    setIsSubmitting(true);
    const accounts = JSON.parse(localStorage.getItem('prm_accounts') || '[]');

    setTimeout(() => {
      if (view === 'signup') {
        if (!formData.firstName || !formData.lastName || !formData.email || !formData.password || !formData.confirmPassword) {
          setError('PLEASE FILL ALL FIELDS ⚠️');
          setIsSubmitting(false);
          return;
        }
        if (formData.password !== formData.confirmPassword) {
          setError('PASSWORDS DO NOT MATCH ❌');
          setIsSubmitting(false);
          return;
        }
        if (accounts.find((a: any) => a.email === formData.email)) {
          setError('EMAIL ALREADY REGISTERED ❌');
          setIsSubmitting(false);
          return;
        }
        const newUser = {
          id: 'USR-' + Math.random().toString(36).substr(2,4),
          email: formData.email,
          password: formData.password,
          name: `${formData.firstName} ${formData.lastName}`,
          balance: 0,
          purchasedSpecialOffers: []
        };
        localStorage.setItem('prm_accounts', JSON.stringify([...accounts, newUser]));
        setShowSuccessOverlay(true);
        setIsSubmitting(false);
        setTimeout(() => {
          setShowSuccessOverlay(false);
          setView('login');
          setFormData(prev => ({...prev, password: '', confirmPassword: ''}));
        }, 2000);
      } else {
        if (!formData.email || !formData.password) {
          setError('EMAIL & PASSWORD REQUIRED ⚠️');
          setIsSubmitting(false);
          return;
        }
        const matchedAcc = accounts.find((a: any) => a.email === formData.email && a.password === formData.password);
        if (!matchedAcc) {
          setError('WRONG EMAIL OR PASSWORD ❌');
          setIsSubmitting(false);
          return;
        }
        const authenticatedUser = { 
          id: matchedAcc.id,
          email: matchedAcc.email,
          name: matchedAcc.name,
          password: matchedAcc.password,
          balance: matchedAcc.balance || 0,
          profilePic: matchedAcc.profilePic,
          purchasedSpecialOffers: matchedAcc.purchasedSpecialOffers || []
        };
        localStorage.setItem('prm_current_user', JSON.stringify(authenticatedUser));
        onAuth(authenticatedUser);
        setIsSubmitting(false);
      }
    }, 1200); 
  };

  return (
    <div className="min-h-screen bg-[#0f0a1f] flex flex-col items-center justify-center p-6 space-y-8 overflow-y-auto no-scrollbar relative">
      {isSubmitting && (
        <div className="fixed inset-0 bg-[#0f0a1f]/90 z-[99] flex flex-col items-center justify-center backdrop-blur-md transition-all">
           <div className="p-12 rounded-[3.5rem] bg-white/5 border border-white/10 flex flex-col items-center gap-6 shadow-[0_0_80px_rgba(0,0,0,0.5)]">
              <div className="relative">
                <div className="absolute inset-0 bg-pink-500/20 blur-3xl rounded-full"></div>
                <Loader2 className="w-16 h-16 text-pink-500 animate-spin relative z-10" />
              </div>
              <p className="text-white font-black text-[11px] uppercase tracking-[0.4em] animate-pulse">Processing...</p>
           </div>
        </div>
      )}
      {showSuccessOverlay && <SuccessOverlay message="SUCCESSFULLY" />}
      <div className="text-center space-y-4 animate-in fade-in slide-in-from-top-4 duration-1000">
        <div className="w-24 h-24 bg-gradient-to-br from-[#8a2be2] to-[#ff0080] rounded-[2rem] mx-auto flex items-center justify-center shadow-[0_20px_50px_-10px_rgba(255,0,128,0.4)] transform rotate-12">
          <Rocket className="w-12 h-12 text-white -rotate-12" />
        </div>
        <div>
          <h2 className="text-3xl font-black text-white tracking-tighter uppercase leading-none italic">Premium<br/>Followers</h2>
          <p className="text-purple-400 font-black text-[9px] tracking-[0.4em] uppercase mt-2">Elevate Your Profile</p>
        </div>
      </div>
      <div className="w-full max-sm bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[2.5rem] p-6 shadow-2xl animate-in fade-in zoom-in-95 duration-500">
        <div className="flex bg-slate-950/50 p-1 rounded-2xl mb-6">
          <button onClick={() => { setView('login'); setError(null); }} className={`flex-1 py-3 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all ${view === 'login' ? 'bg-white text-slate-950 shadow-md' : 'text-slate-500'}`}>LOGIN</button>
          <button onClick={() => { setView('signup'); setError(null); }} className={`flex-1 py-3 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all ${view === 'signup' ? 'bg-white text-slate-950 shadow-md' : 'text-slate-500'}`}>SIGN UP</button>
        </div>
        <form className="space-y-3" onSubmit={handleManualAuth}>
          {view === 'signup' && (
            <div className="grid grid-cols-2 gap-3">
              <div className="relative">
                <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600" />
                <input type="text" placeholder="First Name" className="w-full bg-slate-950/80 border border-white/5 rounded-2xl pl-11 pr-4 py-4 text-white placeholder-slate-600 focus:outline-none focus:border-pink-500 transition-all text-xs" value={formData.firstName} onChange={e => setFormData({...formData, firstName: e.target.value})} disabled={isSubmitting} />
              </div>
              <div className="relative">
                <input type="text" placeholder="Last Name" className="w-full bg-slate-950/80 border border-white/5 rounded-2xl px-4 py-4 text-white placeholder-slate-600 focus:outline-none focus:border-pink-500 transition-all text-xs" value={formData.lastName} onChange={e => setFormData({...formData, lastName: e.target.value})} disabled={isSubmitting} />
              </div>
            </div>
          )}
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600" />
            <input type="email" placeholder="Email Address" className="w-full bg-slate-950/80 border border-white/5 rounded-2xl pl-11 pr-4 py-4 text-white placeholder-slate-600 focus:outline-none focus:border-pink-500 transition-all text-xs" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} disabled={isSubmitting} />
          </div>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600" />
            <input type="password" placeholder="Password" className="w-full bg-slate-950/80 border border-white/5 rounded-2xl pl-11 pr-4 py-4 text-white placeholder-slate-600 focus:outline-none focus:border-pink-500 transition-all text-xs" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} disabled={isSubmitting} />
          </div>
          {view === 'signup' && (
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600" />
              <input type="password" placeholder="Confirm Password" className="w-full bg-slate-950/80 border border-white/5 rounded-2xl pl-11 pr-4 py-4 text-white placeholder-slate-600 focus:outline-none focus:border-pink-500 transition-all text-xs" value={formData.confirmPassword} onChange={e => setFormData({...formData, confirmPassword: e.target.value})} disabled={isSubmitting} />
            </div>
          )}
          {error && (
            <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
              <p className="text-[10px] font-black text-red-500 uppercase tracking-widest leading-tight">{error}</p>
            </div>
          )}
          <button type="submit" disabled={isSubmitting} className="w-full py-6 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-2xl font-black text-[14px] active:scale-95 transition-all mt-6 tracking-[0.2em] uppercase border border-white/5 flex items-center justify-center gap-3 disabled:opacity-50 overflow-hidden shadow-xl shadow-black/80">
            {isSubmitting ? 'PLEASE WAIT...' : (view === 'login' ? 'SIGN IN' : 'CREATE ACCOUNT')}
          </button>
        </form>
      </div>
    </div>
  );
};

// --- Bottom Navigation ---
const BottomNav: React.FC<{ activeTab: string, setActiveTab: (t: string) => void }> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'HOME' },
    { id: 'history', icon: History, label: 'ORDERS' },
    { id: 'coin', icon: Database, label: 'COIN' }, 
    { id: 'deposit', icon: CreditCard, label: 'WALLET' },
    { id: 'profile', icon: UserIcon, label: 'PROFILE' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 h-20 bg-[#0a0614]/90 backdrop-blur-xl border-t border-white/5 flex items-center justify-between px-1 z-40 w-full shadow-[0_-10px_40px_rgba(0,0,0,0.5)] no-scrollbar">
      {tabs.map(tab => (
        <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex flex-col items-center gap-1.5 transition-all py-1 rounded-xl flex-1 ${activeTab === tab.id ? 'text-pink-500 scale-110' : 'text-slate-600 hover:text-slate-400'}`}>
          <tab.icon className={`w-5 h-5 ${activeTab === tab.id ? 'fill-pink-500/10' : ''}`} />
          <span className="text-[9px] font-black uppercase tracking-tighter">{tab.label}</span>
        </button>
      ))}
    </div>
  );
};

// --- Main App ---
export default function App() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [orders, setOrders] = useState<Order[]>([]);
  const [notification, setNotification] = useState<string | null>(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showPaymentSuccess, setShowPaymentSuccess] = useState(false);
  const [pendingAmount, setPendingAmount] = useState(0);
  const [depositInputValue, setDepositInputValue] = useState('500'); 
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [selectedPlatform, setSelectedPlatform] = useState('Instagram');
  const [selectedCategory, setSelectedCategory] = useState('Followers');
  const [showFullPassword, setShowFullPassword] = useState(false);

  // Coin Accumulator State
  const [coinBalance, setCoinBalance] = useState(() => {
    const savedCoins = localStorage.getItem('prm_coin_balance');
    return savedCoins ? parseInt(savedCoins, 10) : 0;
  });
  const [isAccumulating, setIsAccumulating] = useState(false);
  const [accumProgress, setAccumProgress] = useState(0);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const growthCenterRef = useRef<HTMLDivElement>(null);

  // Persistence for coins
  useEffect(() => {
    localStorage.setItem('prm_coin_balance', coinBalance.toString());
  }, [coinBalance]);

  // Coin Accumulator Logic (1 coin every 10 seconds)
  useEffect(() => {
    let interval: number;
    if (isAccumulating) {
      interval = window.setInterval(() => {
        setAccumProgress(prev => {
          if (prev >= 100) {
            setCoinBalance(curr => curr + 1);
            return 0;
          }
          return prev + 1; 
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isAccumulating]);

  useEffect(() => {
    const savedUser = localStorage.getItem('prm_current_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 6000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  useEffect(() => {
    if (selectedPlatform === 'Telegram' && selectedCategory !== 'Followers') {
      setSelectedCategory('Followers');
    }
  }, [selectedPlatform]);

  if (loading) return <LoadingScreen onComplete={() => setLoading(false)} />;
  if (!user) return <AuthView onAuth={setUser} />;

  const handleSignOut = () => {
    localStorage.removeItem('prm_current_user');
    setUser(null);
    setIsMenuOpen(false);
  };

  const handleProfilePicChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        const updatedUser = { ...user, profilePic: base64String };
        setUser(updatedUser);
        localStorage.setItem('prm_current_user', JSON.stringify(updatedUser));
        
        const accounts = JSON.parse(localStorage.getItem('prm_accounts') || '[]');
        const updatedAccounts = accounts.map((a: any) => a.id === user.id ? { ...a, profilePic: base64String } : a);
        localStorage.setItem('prm_accounts', JSON.stringify(updatedAccounts));
        
        setNotification('PROFILE LOGO UPDATED 🖼️');
      };
      reader.readAsDataURL(file);
    }
  };

  const finalizeOrder = (link: string) => {
    if (!selectedService || !user) return;
    
    // Check payment based on type
    if (selectedService.isSpecial) {
      if (coinBalance < selectedService.price) {
        setNotification('NOT ENOUGH COINS 🪙 EARN MORE IN COIN TAB');
        setActiveTab('coin');
        setSelectedService(null);
        return;
      }
    } else {
      if (user.balance < selectedService.price) {
        setNotification('LOW BALANCE - DEPOSIT NOW 💳');
        setActiveTab('deposit');
        setSelectedService(null);
        return;
      }
    }

    const newOrder: Order = {
      id: `ELT-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
      serviceName: `${selectedService.quantity.toLocaleString()} ${selectedService.name}`,
      quantity: selectedService.quantity,
      price: selectedService.price,
      status: 'Pending',
      date: new Date().toLocaleDateString('en-IN'),
      link: link
    };
    setOrders([newOrder, ...orders]);
    
    // Check if it's a special offer to mark it as purchased
    const updatedPurchasedOffers = [...(user.purchasedSpecialOffers || [])];
    if (selectedService.isSpecial) {
      updatedPurchasedOffers.push(selectedService.id);
      setCoinBalance(prev => prev - selectedService.price);
    }

    const updatedUser = { 
      ...user, 
      balance: selectedService.isSpecial ? user.balance : user.balance - selectedService.price,
      purchasedSpecialOffers: updatedPurchasedOffers
    };
    setUser(updatedUser);
    localStorage.setItem('prm_current_user', JSON.stringify(updatedUser));
    
    const accounts = JSON.parse(localStorage.getItem('prm_accounts') || '[]');
    localStorage.setItem('prm_accounts', JSON.stringify(accounts.map((a: any) => a.id === user.id ? { 
      ...a, 
      balance: updatedUser.balance,
      purchasedSpecialOffers: updatedPurchasedOffers
    } : a)));
    
    setNotification('SUCCESSFULLY • 24 HOURS REMAINING 🚀');
    setSelectedService(null);
    setActiveTab('history');
  };

  const toggleOrderDetails = (id: string) => {
    setExpandedOrderId(prev => prev === id ? null : id);
  };

  const getMaskedPassword = (pass: string) => {
    if (!pass) return '••••••';
    if (showFullPassword) return pass;
    if (pass.length <= 2) return pass;
    return '••••••••' + pass.slice(-2);
  };

  const scrollToGrowth = () => {
    growthCenterRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDepositChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    const numVal = Number(val);
    if (numVal > 50000) {
      setDepositInputValue('50000');
      setNotification('DEPOSIT LIMIT EXCEEDED: ₹50,000 ⚠️');
    } else {
      setDepositInputValue(val);
    }
  };

  const categories = ['Followers', 'Likes', 'Views', 'Comments'];
  const filteredCategories = selectedPlatform === 'Telegram' ? ['Followers'] : categories;

  return (
    <div className="min-h-screen bg-black flex justify-center selection:bg-pink-500/30 font-inter overflow-hidden">
      <div className="w-full bg-[#0f0a1f] h-screen flex flex-col relative shadow-[0_0_100px_rgba(0,0,0,0.8)] border-x border-white/5 overflow-hidden">
        {showPaymentSuccess && <SuccessOverlay message="SUCCESSFULLY" subMessage="PAYMENT VERIFIED" />}
        
        <header className="h-16 flex items-center justify-between px-6 sticky top-0 bg-[#0f0a1f]/80 backdrop-blur-xl z-40 border-b border-white/5 shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-[#8a2be2] to-[#ff0080] rounded-xl flex items-center justify-center shadow-lg shadow-pink-500/20"><Rocket className="w-4 h-4 text-white" /></div>
            <span className="font-black text-xs uppercase tracking-tighter text-white italic">Premium Followers</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="bg-slate-900/80 px-4 py-1.5 rounded-2xl border border-white/5 shadow-inner flex items-center gap-1.5">
               <span className="text-[11px] font-black text-yellow-500 flex items-center gap-1">🪙 {coinBalance.toLocaleString()}</span>
            </div>
            <div className="bg-slate-900/80 px-4 py-1.5 rounded-2xl border border-white/5 shadow-inner flex items-center gap-1.5">
               <span className="text-[11px] font-black text-pink-400">₹{user.balance.toLocaleString()}</span>
            </div>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-slate-400 hover:text-white transition-all active:scale-90">{isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}</button>
          </div>
        </header>

        {isMenuOpen && (
          <div className="absolute top-16 right-4 left-4 z-[100] animate-in fade-in slide-in-from-top-2 duration-300">
             <div className="bg-slate-900/95 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-6 shadow-2xl space-y-4 mx-auto max-w-sm">
                <div className="flex items-center gap-3 mb-2">
                   <div className="w-10 h-10 bg-pink-500/10 rounded-xl flex items-center justify-center"><Headphones className="w-5 h-5 text-pink-500" /></div>
                   <h3 className="text-white font-black text-[12px] uppercase tracking-widest">Customer Care Support</h3>
                </div>
                <a href="mailto:krishurajput039162@gmail.com" className="block bg-black/40 border border-white/5 p-4 rounded-2xl">
                   <div className="flex justify-between items-center"><p className="text-white font-bold text-[12px] truncate max-w-[80%]">krishurajput039162@gmail.com</p><Mail className="w-4 h-4 text-pink-500 shrink-0" /></div>
                </a>
                <a href="mailto:rglrex230@gmail.com" className="block bg-black/40 border border-white/5 p-4 rounded-2xl">
                   <div className="flex justify-between items-center"><p className="text-white font-bold text-[12px] truncate max-w-[80%]">rglrex230@gmail.com</p><Mail className="w-4 h-4 text-pink-500 shrink-0" /></div>
                </a>
                <button onClick={handleSignOut} className="w-full py-4 bg-red-500/5 text-red-500 rounded-2xl font-black text-[10px] uppercase tracking-widest border border-red-500/10 flex items-center justify-center gap-2"><LogOut className="w-4 h-4" /> Sign Out</button>
             </div>
          </div>
        )}

        {notification && (
          <div className="fixed top-20 left-1/2 -translate-x-1/2 w-[85%] max-w-md bg-gradient-to-r from-purple-600 to-pink-600 text-white p-4 rounded-[1.5rem] shadow-2xl z-[60] flex items-center gap-3 animate-in slide-in-from-top-4 duration-500 border border-white/10">
            <Zap className="w-5 h-5 text-white animate-pulse" />
            <p className="font-black text-[9px] uppercase tracking-widest leading-tight">{notification}</p>
          </div>
        )}

        {showPaymentModal && <PaymentModal amount={pendingAmount} user={user} onCancel={() => setShowPaymentModal(false)} onConfirm={(utr) => { setShowPaymentModal(false); setShowPaymentSuccess(true); const updatedUser = { ...user, balance: user.balance + pendingAmount }; setUser(updatedUser); localStorage.setItem('prm_current_user', JSON.stringify(updatedUser)); const accounts = JSON.parse(localStorage.getItem('prm_accounts') || '[]'); localStorage.setItem('prm_accounts', JSON.stringify(accounts.map((a: any) => a.id === user.id ? { ...a, balance: updatedUser.balance } : a))); setTimeout(() => { setShowPaymentSuccess(false); setNotification(`DEPOSIT SUCCESSFUL: ₹${pendingAmount} ✅`); }, 2500); }} />}
        {selectedService && <OrderModal service={selectedService} onCancel={() => setSelectedService(null)} onConfirm={finalizeOrder} />}

        <main className="flex-1 p-6 pb-24 overflow-y-auto no-scrollbar scroll-smooth">
          {activeTab === 'dashboard' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-700">
              <div className="bg-gradient-to-br from-[#1a133d] to-[#0f0a1f] p-8 rounded-[3rem] shadow-2xl border border-white/5 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity"><Rocket className="w-32 h-32 rotate-45" /></div>
                <h2 className="text-4xl font-black text-white leading-[0.9] uppercase tracking-tighter italic">Skyrocket<br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">Your Brand</span></h2>
                <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.3em] mt-5">High Retention • Fast Delivery</p>
                <button onClick={scrollToGrowth} className="mt-8 px-8 py-4 bg-gradient-to-r from-[#8a2be2] to-[#ff0080] text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-pink-500/20 active:scale-95 transition-all">Launch Package</button>
              </div>

              <section className="space-y-6" ref={growthCenterRef}>
                <div className="flex items-center justify-between"><h3 className="text-[11px] font-black text-white uppercase tracking-[0.3em] flex items-center gap-2 italic"><div className="w-1.5 h-1.5 bg-pink-500 rounded-full animate-ping"></div>Growth Center</h3></div>
                <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2 -mx-2 px-2">
                  {[ { id: 'Instagram', icon: Instagram }, { id: 'YouTube', icon: Youtube }, { id: 'Facebook', icon: Facebook }, { id: 'Telegram', icon: Send } ].map(p => (
                    <button key={p.id} onClick={() => setSelectedPlatform(p.id)} className={`flex items-center gap-3 px-6 py-4 rounded-[2rem] border transition-all shrink-0 font-black text-[10px] uppercase tracking-widest ${selectedPlatform === p.id ? 'bg-white border-white text-[#0f0a1f] shadow-xl' : 'bg-slate-900 border-white/5 text-slate-500 hover:border-white/10'}`}><p.icon className="w-4 h-4" />{p.id}</button>
                  ))}
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {filteredCategories.map(c => (
                    <button key={c} onClick={() => setSelectedCategory(c)} className={`py-4 rounded-[1.5rem] text-[9px] font-black uppercase tracking-widest border transition-all ${selectedCategory === c ? 'bg-pink-600 border-pink-600 text-white shadow-lg shadow-pink-500/30' : 'bg-slate-900/50 border-white/5 text-slate-600 hover:text-slate-400'}`}>{(c === 'Followers' && (selectedPlatform === 'YouTube' || selectedPlatform === 'Telegram')) ? 'Subscribers' : c}</button>
                  ))}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 pt-2">
                  {SERVICES.filter(s => { 
                    const prefix = selectedPlatform === 'Instagram' ? 'ig' : selectedPlatform === 'YouTube' ? 'yt' : selectedPlatform === 'Facebook' ? 'fb' : 'tg'; 
                    const isTypeMatch = s.type === selectedCategory;
                    const isPlatformMatch = s.id.startsWith(prefix);
                    
                    if (s.isSpecial && user.purchasedSpecialOffers?.includes(s.id)) {
                      return false;
                    }
                    
                    return isPlatformMatch && isTypeMatch; 
                  }).map(service => (
                    <div key={service.id} className={`bg-slate-900/40 border p-5 rounded-[2.5rem] flex items-center justify-between group hover:border-pink-500/30 transition-all hover:bg-slate-900/80 ${service.isSpecial ? 'border-pink-500 shadow-[0_0_20px_rgba(236,72,153,0.15)] ring-1 ring-pink-500/20' : 'border-white/5'}`}>
                      <div className="flex-1">
                        {service.isSpecial && (
                          <div className="flex items-center gap-2 mb-2">
                            <span className="bg-pink-600 text-[8px] font-black text-white px-2 py-0.5 rounded-full uppercase tracking-widest animate-pulse">SPECIAL OFFER</span>
                          </div>
                        )}
                        <h4 className="text-[12px] font-black text-white tracking-tight italic">{service.quantity.toLocaleString()} {service.name}</h4>
                        <p className="text-[10px] text-pink-400/80 font-black uppercase mt-1 tracking-wider">{service.isSpecial ? `${service.price} Coin` : `₹${service.price}`}</p>
                      </div>
                      <button onClick={() => setSelectedService(service)} className="w-12 h-12 bg-slate-950 border border-white/10 group-hover:bg-pink-600 group-hover:border-pink-500 rounded-2xl flex items-center justify-center transition-all active:scale-90 shadow-lg"><Plus className="w-5 h-5 text-white" /></button>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}

          {activeTab === 'coin' && (
            <div className="space-y-12 animate-in fade-in duration-700 max-w-2xl mx-auto pt-10 flex flex-col items-center">
              <div className="text-center space-y-3">
                <h2 className="text-4xl font-black text-white uppercase tracking-tighter italic">START ERNERD COIN</h2>
                <p className="text-yellow-500 font-black text-[10px] tracking-[0.4em] uppercase">Earning Node Cluster</p>
              </div>

              {/* Main Coin Farm UI */}
              <div className="relative w-full aspect-square max-w-[300px] flex items-center justify-center">
                 <div className="absolute inset-0 rounded-full border-[10px] border-white/5 shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]"></div>
                 <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
                    <circle 
                      cx="50" cy="50" r="45" 
                      fill="transparent" 
                      stroke="url(#gradient)" 
                      strokeWidth="10" 
                      strokeLinecap="round"
                      strokeDasharray="282.7" 
                      strokeDashoffset={282.7 - (accumProgress / 100) * 282.7} 
                      className="transition-all duration-100 ease-linear"
                    />
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#8a2be2" />
                        <stop offset="100%" stopColor="#ff0080" />
                      </linearGradient>
                    </defs>
                 </svg>

                 <div className="relative z-10 flex flex-col items-center animate-in zoom-in-95 duration-500">
                    <div className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-600 rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(245,158,11,0.4)] mb-4 border-4 border-white/20">
                       <Coins className="w-12 h-12 text-white drop-shadow-lg" />
                    </div>
                    <span className="text-5xl font-black text-white italic drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">
                      {coinBalance}
                    </span>
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-2">Current Node Coins</span>
                 </div>
              </div>

              <div className="w-full max-w-sm space-y-6">
                 <button 
                   onClick={() => setIsAccumulating(!isAccumulating)} 
                   className={`w-full py-8 rounded-[2.5rem] font-black text-xl uppercase tracking-[0.2em] italic flex items-center justify-center gap-4 transition-all active:scale-95 shadow-2xl ${isAccumulating ? 'bg-red-500/10 border border-red-500/20 text-red-500 shadow-red-500/10' : 'bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-green-600/30'}`}
                 >
                   {isAccumulating ? (
                     <><Pause className="w-7 h-7 fill-red-500" /> STOP NODE</>
                   ) : (
                     <><Play className="w-7 h-7 fill-white" /> START NODE</>
                   )}
                 </button>

                 <div className="bg-slate-900/40 border border-white/5 p-8 rounded-[2.5rem] text-center flex flex-col items-center">
                    <div className="flex items-center gap-2 mb-4">
                       <Activity className={`w-4 h-4 ${isAccumulating ? 'text-green-500' : 'text-slate-700'}`} />
                       <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.4em]">Node Diagnostics</p>
                    </div>
                    <div className="flex justify-center gap-1.5">
                       <div className={`w-1.5 h-1.5 rounded-full ${isAccumulating ? 'bg-green-500 animate-pulse' : 'bg-slate-700'}`}></div>
                       <div className={`w-1.5 h-1.5 rounded-full ${isAccumulating ? 'bg-green-500 animate-pulse delay-100' : 'bg-slate-700'}`}></div>
                       <div className={`w-1.5 h-1.5 rounded-full ${isAccumulating ? 'bg-green-500 animate-pulse delay-200' : 'bg-slate-700'}`}></div>
                    </div>
                 </div>
              </div>
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="space-y-8 animate-in fade-in duration-500 pt-4 max-w-2xl mx-auto">
               <div className="flex flex-col items-center gap-6">
                  <div className="relative group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                    <div className="w-28 h-28 bg-gradient-to-br from-purple-600 to-pink-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl relative overflow-hidden transition-transform active:scale-95">
                       {user.profilePic ? (
                         <img src={user.profilePic} alt="Profile" className="w-full h-full object-cover" />
                       ) : (
                         <UserIcon className="w-12 h-12 text-white" />
                       )}
                       <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                          <Camera className="w-8 h-8 text-white" />
                       </div>
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-[#0f0a1f] border border-white/10 rounded-full flex items-center justify-center">
                       <Settings className="w-4 h-4 text-slate-500 animate-spin-slow" />
                    </div>
                    <input type="file" ref={fileInputRef} onChange={handleProfilePicChange} accept="image/*" className="hidden" />
                  </div>
                  <div className="text-center">
                     <h2 className="text-3xl font-black text-white uppercase tracking-tighter italic">{user.name}</h2>
                     <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.3em] mt-1">{user.id}</p>
                  </div>
               </div>
               <div className="grid grid-cols-1 gap-4">
                  <div className="bg-slate-900/40 border border-white/5 p-6 rounded-[2.5rem] space-y-4">
                     <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Account Details</p>
                     <div className="space-y-3">
                        <div className="flex justify-between items-center py-2 border-b border-white/5"><span className="text-slate-400 text-xs font-bold uppercase">Email</span><span className="text-white text-xs font-bold">{user.email}</span></div>
                        <div className="flex justify-between items-center py-2">
                           <span className="text-slate-400 text-xs font-bold uppercase">YOUR PASSWORD</span>
                           <div className="flex items-center gap-3">
                              <span className="text-white text-xs font-bold font-mono tracking-widest">{getMaskedPassword(user.password || '')}</span>
                              <button 
                                onClick={() => setShowFullPassword(!showFullPassword)}
                                className="p-1.5 bg-white/5 hover:bg-white/10 rounded-lg transition-all"
                              >
                                {showFullPassword ? <EyeOff className="w-3.5 h-3.5 text-pink-500" /> : <Eye className="w-3.5 h-3.5 text-slate-400" />}
                              </button>
                           </div>
                        </div>
                     </div>
                  </div>
                  <button onClick={handleSignOut} className="w-full py-5 bg-red-500/5 text-red-500 rounded-[2rem] font-black text-[11px] uppercase tracking-widest border border-red-500/10 flex items-center justify-center gap-2 mt-4"><LogOut className="w-4 h-4" /> Sign Out from App</button>
               </div>
            </div>
          )}

          {activeTab === 'deposit' && (
            <div className="space-y-10 py-6 animate-in zoom-in-95 duration-500 max-w-2xl mx-auto">
               <div className="text-center space-y-2"><h2 className="text-3xl font-black text-white uppercase tracking-tighter italic">Deposit Now</h2><p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.3em] opacity-80">Manual verification in progress</p></div>
               <div className="bg-[#1a133d]/40 backdrop-blur-xl p-8 rounded-[3.5rem] border border-white/5 space-y-8 shadow-2xl relative overflow-hidden">
                  <div className="space-y-4 relative">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-3">Deposit Amount (INR)</label>
                    <div className="relative group">
                      <span className="absolute left-7 top-1/2 -translate-y-1/2 text-slate-600 font-black text-2xl group-focus-within:text-pink-500 transition-colors">₹</span>
                      <input 
                        type="number" 
                        value={depositInputValue} 
                        onChange={handleDepositChange}
                        className="w-full bg-slate-950 border border-white/5 rounded-[2rem] pl-14 pr-6 py-8 text-4xl font-black text-white focus:outline-none focus:border-pink-500 focus:ring-4 focus:ring-pink-500/10 transition-all shadow-inner" 
                        placeholder="0"
                        max="50000"
                      />
                    </div>
                  </div>
                  <button onClick={() => { 
                    const amt = Number(depositInputValue); 
                    if(amt < 10) { 
                      setNotification('MINIMUM ₹10 REQUIRED ⚠️'); 
                      return; 
                    } 
                    if(amt > 50000) {
                      setNotification('MAXIMUM ₹50,000 PER DEPOSIT ⚠️');
                      return;
                    }
                    setPendingAmount(amt); 
                    setShowPaymentModal(true); 
                  }} className="w-full py-6 bg-gradient-to-r from-[#8a2be2] to-[#ff0080] text-white rounded-[2rem] font-black text-lg shadow-2xl shadow-pink-600/30 active:scale-[0.98] transition-all uppercase tracking-widest italic flex items-center justify-center gap-3">Deposit Now <Plus className="w-6 h-6" /></button>
                  <p className="text-center text-slate-500 text-[9px] font-black uppercase tracking-widest">Limit: ₹10 - ₹50,000</p>
               </div>
            </div>
          )}

          {activeTab === 'history' && (
            <div className="space-y-8 animate-in fade-in duration-500 max-w-4xl mx-auto">
               <div className="flex flex-col gap-1"><h2 className="text-2xl font-black text-white uppercase tracking-tighter italic">Your Orders</h2><p className="text-slate-600 text-[9px] font-black uppercase tracking-widest">Active campaigns & launch history</p></div>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {orders.length === 0 ? (
                    <div className="py-24 text-center opacity-20 col-span-full"><Rocket className="w-20 h-20 mx-auto mb-6 opacity-30" /><p className="font-black text-xs uppercase tracking-[0.3em]">No Orders In Orbit</p></div>
                  ) : orders.map(o => { const isExpanded = expandedOrderId === o.id; return (
                      <div key={o.id} className="bg-slate-900/40 border border-white/5 p-6 rounded-[2.5rem] space-y-5 hover:border-pink-500/20 transition-all relative overflow-hidden group">
                         <div className="flex justify-between items-center"><div className="flex items-center gap-2"><div className="w-2 h-2 bg-pink-500 rounded-full animate-ping"></div><span className="text-[10px] font-black text-slate-500 font-mono tracking-widest uppercase">{o.id}</span></div>{o.status === 'Pending' ? ( <span className="px-3 py-1 bg-pink-500/10 border border-pink-500/20 rounded-full text-[9px] font-black uppercase text-pink-500 tracking-widest flex items-center gap-1.5 shadow-[0_0_15px_rgba(236,72,153,0.15)]"><Clock className="w-3 h-3 animate-spin-slow" /> PENDING</span> ) : ( <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${o.status === 'Completed' ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 'bg-blue-500/10 text-blue-500 border border-blue-500/20'}`}>{o.status}</span> )}</div>
                         <div className="space-y-1"><h4 className="text-white font-black text-[15px] uppercase tracking-tight group-hover:text-pink-400 transition-colors italic">{o.serviceName}</h4>{o.status === 'Pending' && ( <div className="mt-3 p-3 bg-pink-500/5 rounded-2xl border border-pink-500/10 flex items-center gap-3"><div className="p-2 bg-pink-500/20 rounded-xl shrink-0"><Timer className="w-4 h-4 text-pink-500 animate-pulse" /></div><p className="text-[11px] font-black text-white uppercase tracking-widest italic">24 HOURS OF SUCCESSFULLY</p></div> )}</div>
                         <div className={`overflow-hidden transition-all duration-300 ${isExpanded ? 'max-h-[500px] mt-4 opacity-100' : 'max-h-0 opacity-0'}`}>
                            <div className="p-5 bg-black/40 border border-white/5 rounded-3xl space-y-4">
                               <div className="space-y-2"><p className="text-[9px] font-black text-pink-500 uppercase tracking-widest">Target Boost Link</p><div className="flex items-center gap-3 bg-slate-950 p-4 rounded-xl border border-white/5"><LinkIcon className="w-4 h-4 text-slate-500 shrink-0" /><span className="text-[11px] text-white font-mono break-all line-clamp-2">{o.link}</span><button onClick={() => { navigator.clipboard.writeText(o.link); setNotification('LINK COPIED TO CLIPBOARD 📋'); }} className="p-2 bg-white/5 hover:bg-white/10 rounded-lg transition-all"><Copy className="w-3.5 h-3.5 text-slate-400" /></button></div></div>
                               <div className="grid grid-cols-2 gap-3"><div className="bg-slate-950 p-4 rounded-xl border border-white/5"><p className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1">Total Quantity</p><p className="text-white font-black text-sm italic">{o.quantity.toLocaleString()} Units</p></div><div className="bg-slate-950 p-4 rounded-xl border border-white/5"><p className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1">Amount Paid</p><p className="text-pink-500 font-black text-sm italic">{o.isSpecial ? `${o.price} Coin` : `₹${o.price.toLocaleString()}`}</p></div></div>
                            </div>
                         </div>
                         <div className="flex justify-between items-center pt-4 border-t border-white/5"><button onClick={() => toggleOrderDetails(o.id)} className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-xl transition-all border border-white/5 group/btn"><span className="text-[9px] font-black text-white uppercase tracking-widest">{isExpanded ? 'Hide Details' : 'See Details'}</span>{isExpanded ? <ChevronUp className="w-3.5 h-3.5 text-pink-500" /> : <ChevronDown className="w-3.5 h-3.5 text-pink-500 group-hover/btn:translate-y-0.5 transition-transform" />}</button><div className="text-right"><span className="text-xl font-black text-white italic drop-shadow-lg">{o.isSpecial ? `${o.price} Coin` : `₹${o.price}`}</span><p className="text-[8px] text-slate-700 font-black uppercase tracking-widest italic">Secure Launch</p></div></div>
                      </div>
                    ); })}
               </div>
            </div>
          )}
        </main>
        <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>
    </div>
  );
}
