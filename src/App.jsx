import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { supabase } from './lib/supabase';

// ==========================================
// IKON SVG INLINE
// ==========================================
const Icon = ({ path, size = 18, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    {path}
  </svg>
);

const Icons = {
  Home: (p) => <Icon {...p} path={<><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></>} />,
  History: (p) => <Icon {...p} path={<><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/></>} />,
  Coins: (p) => <Icon {...p} path={<><circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/></>} />,
  TrendingUp: (p) => <Icon {...p} path={<><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></>} />,
  ShieldCheck: (p) => <Icon {...p} path={<><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/></>} />,
  Plus: (p) => <Icon {...p} path={<><path d="M5 12h14"/><path d="M12 5v14"/></>} />,
  X: (p) => <Icon {...p} path={<><path d="M18 6 6 18"/><path d="m6 6 12 12"/></>} />,
  Trash2: (p) => <Icon {...p} path={<><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></>} />,
  Edit: (p) => <Icon {...p} path={<><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></>} />,
  ArrowUpRight: (p) => <Icon {...p} path={<><path d="M7 7h10v10"/><path d="M7 17 17 7"/></>} />,
  ArrowDownRight: (p) => <Icon {...p} path={<><path d="m7 7 10 10"/><path d="M17 7v10H7"/></>} />,
  Info: (p) => <Icon {...p} path={<><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></>} />,
  LogOut: (p) => <Icon {...p} path={<><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></>} />,
  Calendar: (p) => <Icon {...p} path={<><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></>} />,
  FileText: (p) => <Icon {...p} path={<><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/></>} />,
  CheckCircle: (p) => <Icon {...p} path={<><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></>} />,
  AlertCircle: (p) => <Icon {...p} path={<><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12.01" x2="12.01" y1="16" y2="16"/></>} />,
  ChevronDown: (p) => <Icon {...p} path={<polyline points="6 9 12 15 18 9"/>} />,
  ChevronUp: (p) => <Icon {...p} path={<polyline points="18 15 12 9 6 15"/>} />,
  Hash: (p) => <Icon {...p} path={<><line x1="4" x2="20" y1="9" y2="9"/><line x1="4" x2="20" y1="15" y2="15"/><line x1="10" x2="8" y1="3" y2="21"/><line x1="16" x2="14" y1="3" y2="21"/></>} />,
  Search: (p) => <Icon {...p} path={<><circle cx="11" cy="11" r="8"/><line x1="21" x2="16.65" y1="21" y2="16.65"/></>} />,
  User: (p) => <Icon {...p} path={<><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></>} />,
  Eye: (p) => <Icon {...p} path={<><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></>} />,
  EyeOff: (p) => <Icon {...p} path={<><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/></>} />,
  Download: (p) => <Icon {...p} path={<><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></>} />,
};

// ==========================================
// KONSTANTA
// ==========================================
const BRAND_COLORS = ['#d97706', '#f59e0b', '#059669', '#6366f1', '#e11d48', '#0284c7', '#7c3aed', '#0d9488'];
const DENOMINATIONS = [0.5, 1, 2, 3, 5, 10, 25, 50, 100];

const SEED_OWNERS = ['Pribadi', 'Istri', 'Anak 1'];

const SEED_BRANDS = [
  { code: 'ANTAM', label: 'Antam', short_label: 'Antam', color: '#d97706', is_serialized: true, sell_price: 1620000, buyback_price: 1470000 },
  { code: 'UBS', label: 'UBS', short_label: 'UBS', color: '#f59e0b', is_serialized: true, sell_price: 1585000, buyback_price: 1435000 },
  { code: 'PEGADAIAN_DIGITAL', label: 'Pegadaian Digital', short_label: 'Pegadaian', color: '#059669', is_serialized: false, sell_price: 1570000, buyback_price: 1490000 },
  { code: 'PERHIASAN', label: 'Perhiasan', short_label: 'Perhiasan', color: '#6366f1', is_serialized: false, sell_price: 1250000, buyback_price: 1080000 },
];

const TX_TYPES = [
  { id: 'BUY', label: 'Beli', badge: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  { id: 'SELL', label: 'Jual', badge: 'bg-rose-50 text-rose-700 border-rose-200' },
  { id: 'GIFT_IN', label: 'Hadiah Masuk', badge: 'bg-amber-50 text-amber-700 border-amber-200' },
  { id: 'GIFT_OUT', label: 'Hadiah Keluar', badge: 'bg-slate-100 text-slate-700 border-slate-200' },
];

// ==========================================
// FUNGSI FORMATTER & HELPER
// ==========================================
const formatRupiah = (amount) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);

const formatRupiahShort = (amount, decimals = 1) => {
  const num = Number(amount) || 0;
  if (Math.abs(num) >= 1_000_000_000) return `${(num / 1_000_000_000).toFixed(decimals)}M`;
  if (Math.abs(num) >= 1_000_000) return `${(num / 1_000_000).toFixed(decimals)}jt`;
  if (Math.abs(num) >= 1_000) return `${(num / 1_000).toFixed(0)}rb`;
  return String(num);
};

const formatGram = (grams) =>
  new Intl.NumberFormat('id-ID', { minimumFractionDigits: 0, maximumFractionDigits: 4 }).format(Number(grams) || 0);

const formatDateIndo = (dateStr) => {
  if (!dateStr) return '-';
  try {
    return new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(dateStr));
  } catch {
    return dateStr;
  }
};

const formatDateTimeShort = (isoStr) => {
  if (!isoStr) return null;
  try {
    const d = new Date(isoStr);
    if (Number.isNaN(d.getTime())) return null;
    const tgl = new Intl.DateTimeFormat('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }).format(d);
    const jam = new Intl.DateTimeFormat('id-ID', { hour: '2-digit', minute: '2-digit' }).format(d);
    return `${tgl}, ${jam}`;
  } catch {
    return null;
  }
};

const getTxTypeMeta = (typeId) => TX_TYPES.find((t) => t.id === typeId) || TX_TYPES[0];

const getDenomByKey = (obj, w) => {
  if (!obj || typeof obj !== 'object') return undefined;
  return obj[w] ?? obj[String(w)];
};

const csvEscape = (value) => {
  const str = String(value ?? '');
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
};

// ==========================================
// GRAFIK SVG SEDERHANA
// ==========================================
function SimpleTrendChart({ data, privacyMode }) {
  if (!data || data.length === 0) {
    return (
      <div className="h-32 flex items-center justify-center text-xs text-slate-400">
        Belum ada transaksi untuk pemilik yang dipilih.
      </div>
    );
  }

  const width = 340;
  const height = 150;
  const padL = 36;
  const padR = 12;
  const padT = 12;
  const padB = 24;

  const maxVal = Math.max(...data.map((d) => Math.max(d.modal, d.nilaiBuyback)), 1);
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const getX = (i) => (data.length === 1 ? padL + plotW / 2 : padL + (i / (data.length - 1)) * plotW);
  const getY = (val) => padT + plotH - (val / maxVal) * plotH;

  const modalPath = data.map((d, i) => `${i === 0 ? 'M' : 'L'} ${getX(i)} ${getY(d.modal)}`).join(' ');
  const buybackPath = data.map((d, i) => `${i === 0 ? 'M' : 'L'} ${getX(i)} ${getY(d.nilaiBuyback)}`).join(' ');
  const areaPath = `${buybackPath} L ${getX(data.length - 1)} ${padT + plotH} L ${getX(0)} ${padT + plotH} Z`;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-44 overflow-visible">
      <defs>
        <linearGradient id="buybackFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#10b981" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0, 0.5, 1].map((t) => {
        const y = padT + plotH - t * plotH;
        return (
          <g key={t}>
            <line x1={padL} x2={width - padR} y1={y} y2={y} stroke="#e2e8f0" strokeDasharray="3 3" />
            <text x={padL - 5} y={y + 3} textAnchor="end" fontSize="9" fill="#64748b">
              {privacyMode ? '•••' : formatRupiahShort(maxVal * t)}
            </text>
          </g>
        );
      })}
      <path d={areaPath} fill="url(#buybackFill)" />
      <path d={modalPath} fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 2" />
      <path d={buybackPath} fill="none" stroke="#10b981" strokeWidth="2.5" />
      {data.map((d, i) => (
        <g key={i}>
          <circle cx={getX(i)} cy={getY(d.nilaiBuyback)} r="3" fill="#10b981" />
          {(i === 0 || i === data.length - 1 || i === Math.floor(data.length / 2)) && (
            <text x={getX(i)} y={height - 6} textAnchor="middle" fontSize="9" fill="#64748b">
              {d.label}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}

// ==========================================
// HALAMAN LOGIN / DAFTAR
// ==========================================
function AuthScreen({ onAuthSuccess }) {
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setInfo('');
    if (!email.trim() || password.length < 6) {
      return setError('Masukkan email valid dan password minimal 6 karakter.');
    }

    setLoading(true);
    try {
      if (mode === 'login') {
        const { data, error: signInErr } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (signInErr) throw signInErr;
        if (data.session) onAuthSuccess(data.session);
      } else {
        const { data, error: signUpErr } = await supabase.auth.signUp({
          email: email.trim(),
          password,
        });
        if (signUpErr) throw signUpErr;
        if (data.session) {
          onAuthSuccess(data.session);
        } else {
          setInfo('Pendaftaran berhasil! Cek email Anda untuk konfirmasi, lalu silakan masuk.');
          setMode('login');
        }
      }
    } catch (err) {
      setError(err.message || 'Gagal memproses autentikasi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[100dvh] overflow-x-hidden bg-slate-200/70 flex items-center justify-center p-4 safe-top safe-bottom font-sans text-slate-900">
      <div className="w-full max-w-sm bg-white rounded-3xl p-6 shadow-xl border border-slate-200/80 space-y-5">
        <div className="flex flex-col items-center text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center">
            <Icons.Coins className="text-amber-600" size={28} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900">Catat Emas</h1>
            <p className="text-xs text-slate-500 mt-0.5">Terhubung ke Supabase Cloud</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-1.5 bg-slate-100 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => { setMode('login'); setError(''); setInfo(''); }}
            className={`py-2 rounded-lg text-xs font-bold transition ${mode === 'login' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'}`}
          >
            Masuk
          </button>
          <button
            type="button"
            onClick={() => { setMode('register'); setError(''); setInfo(''); }}
            className={`py-2 rounded-lg text-xs font-bold transition ${mode === 'register' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'}`}
          >
            Daftar Baru
          </button>
        </div>

        {error && (
          <div className="text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2.5 flex items-start gap-2">
            <Icons.AlertCircle size={15} className="shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {info && (
          <div className="text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2.5 flex items-start gap-2">
            <Icons.CheckCircle size={15} className="shrink-0 mt-0.5" />
            <span>{info}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="text-[11px] font-bold text-slate-600 block mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@email.com"
              className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-amber-500"
              required
            />
          </div>
          <div>
            <label className="text-[11px] font-bold text-slate-600 block mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimal 6 karakter"
              className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-amber-500"
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-600 disabled:opacity-60 text-white font-bold text-sm shadow-sm transition"
          >
            {loading ? 'Memproses...' : mode === 'login' ? 'Masuk ke Aplikasi' : 'Buat Akun'}
          </button>
        </form>
      </div>
    </div>
  );
}

// ==========================================
// KOMPONEN UTAMA
// ==========================================
export default function App() {
  const [session, setSession] = useState(null);
  const [authReady, setAuthReady] = useState(false);
  const [dataLoading, setDataLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [syncingPrices, setSyncingPrices] = useState(false);

  const [privacyMode, setPrivacyMode] = useState(() => {
    try {
      return localStorage.getItem('catat_emas_privacy') === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('catat_emas_privacy', String(privacyMode));
    } catch {
      // Abaikan jika storage tidak tersedia
    }
  }, [privacyMode]);

  const [expandedPriceBrand, setExpandedPriceBrand] = useState(null);
  const [denominationPrices, setDenominationPrices] = useState(() => {
    try {
      const raw = localStorage.getItem('catat_emas_denom_prices');
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const [denominationBuybackPrices, setDenominationBuybackPrices] = useState(() => {
    try {
      const raw = localStorage.getItem('catat_emas_denom_buyback_prices');
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const persistDenominations = useCallback((nextMap) => {
    try {
      localStorage.setItem('catat_emas_denom_prices', JSON.stringify(nextMap));
    } catch {
      // Abaikan jika storage tidak tersedia
    }
  }, []);

  const persistBuybackDenominations = useCallback((nextMap) => {
    try {
      localStorage.setItem('catat_emas_denom_buyback_prices', JSON.stringify(nextMap));
    } catch {
      // Abaikan jika storage tidak tersedia
    }
  }, []);

  useEffect(() => {
    persistDenominations(denominationPrices);
  }, [denominationPrices, persistDenominations]);

  useEffect(() => {
    persistBuybackDenominations(denominationBuybackPrices);
  }, [denominationBuybackPrices, persistBuybackDenominations]);

  const [editingPriceBrand, setEditingPriceBrand] = useState(null);
  const [editSellPrice, setEditSellPrice] = useState('0');
  const [editBuybackPrice, setEditBuybackPrice] = useState('0');
  const [editDenoms, setEditDenoms] = useState({});
  const [editDenomSources, setEditDenomSources] = useState({});
  const [editBuybackDenoms, setEditBuybackDenoms] = useState({});
  const [editBuybackDenomSources, setEditBuybackDenomSources] = useState({});
  const [savingPriceModal, setSavingPriceModal] = useState(false);

  const displayRupiah = useCallback(
    (amount) => (privacyMode ? 'Rp••••••' : formatRupiah(amount)),
    [privacyMode]
  );

  const displayRupiahShort = useCallback(
    (amount, decimals = 1) => (privacyMode ? '•••' : formatRupiahShort(amount, decimals)),
    [privacyMode]
  );

  const [activeTab, setActiveTab] = useState('beranda');
  const [owners, setOwners] = useState([]);
  const [brands, setBrands] = useState([]);
  const [prices, setPrices] = useState({});
  const [transactions, setTransactions] = useState([]);
  const [goldItems, setGoldItems] = useState([]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [editingTx, setEditingTx] = useState(null);
  const [editNotes, setEditNotes] = useState('');
  const [editOwnerId, setEditOwnerId] = useState('');
  const [editSerials, setEditSerials] = useState({});
  const [expandedBrand, setExpandedBrand] = useState(null);

  const [isManageOwnersOpen, setIsManageOwnersOpen] = useState(false);
  const [renamingOwnerId, setRenamingOwnerId] = useState(null);
  const [renameInput, setRenameInput] = useState('');
  const [manageOwnerError, setManageOwnerError] = useState('');

  const [isManageBrandsOpen, setIsManageBrandsOpen] = useState(false);
  const [newBrandName, setNewBrandName] = useState('');
  const [newBrandSerialized, setNewBrandSerialized] = useState(true);
  const [renamingBrandId, setRenamingBrandId] = useState(null);
  const [renameBrandInput, setRenameBrandInput] = useState('');
  const [manageBrandError, setManageBrandError] = useState('');

  const [toast, setToast] = useState(null);
  const [filterOwnerId, setFilterOwnerId] = useState('ALL');
  const [filterBrandId, setFilterBrandId] = useState('ALL');
  const [filterType, setFilterType] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const [formType, setFormType] = useState('BUY');
  const [formBrandId, setFormBrandId] = useState('');
  const [formOwnerId, setFormOwnerId] = useState('');
  const [newOwnerInput, setNewOwnerInput] = useState('');
  const [showAddOwner, setShowAddOwner] = useState(false);
  const [ownerError, setOwnerError] = useState('');
  const [formWeight, setFormWeight] = useState('');
  const [formTotal, setFormTotal] = useState('');
  const [formDate, setFormDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [formNotes, setFormNotes] = useState('');
  const [formPieces, setFormPieces] = useState([{ weight: '', serial: '' }]);
  const [selectedItemIds, setSelectedItemIds] = useState([]);

  const showToast = useCallback((message, tone = 'success') => {
    setToast({ message, tone });
    setTimeout(() => setToast(null), 3000);
  }, []);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session ?? null);
      setAuthReady(true);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession ?? null);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  const loadUserData = useCallback(async (userId) => {
    setDataLoading(true);
    try {
      const [ownersRes, brandsRes, pricesRes, txRes, itemsRes] = await Promise.all([
        supabase.from('owners').select('*').order('created_at', { ascending: true }),
        supabase.from('brands').select('*').order('created_at', { ascending: true }),
        supabase.from('gold_prices').select('*'),
        supabase.from('transactions').select('*').order('tx_date', { ascending: false }).order('created_at', { ascending: false }),
        supabase.from('gold_items').select('*').order('created_at', { ascending: false }),
      ]);

      if (ownersRes.error) throw ownersRes.error;
      if (brandsRes.error) throw brandsRes.error;
      if (pricesRes.error) throw pricesRes.error;
      if (txRes.error) throw txRes.error;
      if (itemsRes.error) throw itemsRes.error;

      let loadedOwners = ownersRes.data || [];
      let loadedBrands = brandsRes.data || [];
      let loadedPrices = pricesRes.data || [];

      if (loadedOwners.length === 0) {
        const { data: seededOwners, error: seedOwnerErr } = await supabase
          .from('owners')
          .insert(SEED_OWNERS.map((name) => ({ user_id: userId, name })))
          .select();
        if (seedOwnerErr) throw seedOwnerErr;
        loadedOwners = seededOwners || [];
      }

      if (loadedBrands.length === 0) {
        const { data: seededBrands, error: seedBrandErr } = await supabase
          .from('brands')
          .insert(
            SEED_BRANDS.map((b) => ({
              user_id: userId,
              code: b.code,
              label: b.label,
              short_label: b.short_label,
              color: b.color,
              is_serialized: b.is_serialized,
            }))
          )
          .select();
        if (seedBrandErr) throw seedBrandErr;
        loadedBrands = seededBrands || [];

        const pricePayload = loadedBrands.map((b) => {
          const seedMeta = SEED_BRANDS.find((s) => s.code === b.code);
          return {
            user_id: userId,
            brand_id: b.id,
            sell_price: seedMeta?.sell_price || 0,
            buyback_price: seedMeta?.buyback_price || 0,
          };
        });
        const { data: seededPrices, error: seedPriceErr } = await supabase
          .from('gold_prices')
          .insert(pricePayload)
          .select();
        if (seedPriceErr) throw seedPriceErr;
        loadedPrices = seededPrices || [];
      }

      const priceMap = {};
      loadedBrands.forEach((b) => {
        const found = loadedPrices.find((p) => p.brand_id === b.id);
        priceMap[b.id] = {
          sell_price: Number(found?.sell_price) || 0,
          buyback_price: Number(found?.buyback_price) || 0,
          updated_at: found?.updated_at || null,
        };
      });

      setOwners(loadedOwners);
      setBrands(loadedBrands);
      setPrices(priceMap);
      setTransactions(txRes.data || []);
      setGoldItems(itemsRes.data || []);

      setFormOwnerId((prev) => (loadedOwners.some((o) => o.id === prev) ? prev : loadedOwners[0]?.id || ''));
      setFormBrandId((prev) => (loadedBrands.some((b) => b.id === prev) ? prev : loadedBrands[0]?.id || ''));
    } catch (err) {
      showToast(`Gagal memuat data: ${err.message}`, 'error');
    } finally {
      setDataLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    if (session?.user?.id) {
      loadUserData(session.user.id);
    } else {
      setOwners([]);
      setBrands([]);
      setPrices({});
      setTransactions([]);
      setGoldItems([]);
    }
  }, [session?.user?.id, loadUserData]);

  const latestPriceUpdatedAt = useMemo(() => {
    let latestMs = 0;
    let latestIso = null;
    Object.values(prices).forEach((p) => {
      if (!p?.updated_at) return;
      const ms = new Date(p.updated_at).getTime();
      if (!Number.isNaN(ms) && ms > latestMs) {
        latestMs = ms;
        latestIso = p.updated_at;
      }
    });
    return latestIso;
  }, [prices]);

  const getOwnerName = useCallback(
    (ownerId) => owners.find((o) => o.id === ownerId)?.name || 'Tanpa Pemilik',
    [owners]
  );

  const getBrandMeta = useCallback(
    (brandId) =>
      brands.find((b) => b.id === brandId) || {
        id: brandId,
        label: 'Brand',
        short_label: 'Brand',
        color: '#64748b',
        is_serialized: false,
      },
    [brands]
  );

  const getItemBuybackValue = useCallback(
    (item) => {
      const w = Number(item.weight_gram) || 0;
      if (w <= 0) return 0;

      const brand = brands.find((b) => b.id === item.brand_id);
      const fallbackBuybackPerGram = Number(prices[item.brand_id]?.buyback_price) || 0;

      if (brand?.is_serialized) {
        const savedById = denominationBuybackPrices[item.brand_id] || {};
        const savedByCode = denominationBuybackPrices[brand.code] || {};
        const exactDenomBuyback = Number(getDenomByKey(savedById, w) ?? getDenomByKey(savedByCode, w));
        if (Number.isFinite(exactDenomBuyback) && exactDenomBuyback > 0) {
          return exactDenomBuyback;
        }
      }

      return w * fallbackBuybackPerGram;
    },
    [brands, prices, denominationBuybackPrices]
  );

  const brandMetaForm = getBrandMeta(formBrandId);
  const isOutTx = formType === 'SELL' || formType === 'GIFT_OUT';
  const isGiftTx = formType === 'GIFT_IN' || formType === 'GIFT_OUT';

  const getOwnerUsage = (ownerId) => {
    const txCount = transactions.filter((tx) => tx.owner_id === ownerId).length;
    const itemCount = goldItems.filter((it) => it.owner_id === ownerId).length;
    return { txCount, itemCount, hasData: txCount > 0 || itemCount > 0 };
  };

  const getBrandUsage = (brandId) => {
    const txCount = transactions.filter((tx) => tx.brand_id === brandId).length;
    const itemCount = goldItems.filter((it) => it.brand_id === brandId).length;
    return { txCount, itemCount, hasData: txCount > 0 || itemCount > 0 };
  };

  const scopedItems = useMemo(
    () => goldItems.filter((it) => filterOwnerId === 'ALL' || it.owner_id === filterOwnerId),
    [goldItems, filterOwnerId]
  );

  const scopedTransactions = useMemo(
    () => transactions.filter((tx) => filterOwnerId === 'ALL' || tx.owner_id === filterOwnerId),
    [transactions, filterOwnerId]
  );

  const availableItemsForBrand = useMemo(
    () =>
      goldItems.filter(
        (it) => it.brand_id === formBrandId && it.status === 'HELD' && it.owner_id === formOwnerId
      ),
    [goldItems, formBrandId, formOwnerId]
  );

  const effectiveFormWeight = useMemo(() => {
    if (brandMetaForm.is_serialized) {
      if (isOutTx) {
        return goldItems
          .filter((it) => selectedItemIds.includes(it.id))
          .reduce((acc, it) => acc + (Number(it.weight_gram) || 0), 0);
      }
      return formPieces.reduce((acc, p) => acc + (parseFloat(p.weight) || 0), 0);
    }
    return parseFloat(formWeight) || 0;
  }, [brandMetaForm.is_serialized, isOutTx, goldItems, selectedItemIds, formPieces, formWeight]);

  const calculatedUnitPrice = useMemo(() => {
    const t = parseFloat(formTotal) || 0;
    return effectiveFormWeight > 0 && t > 0 ? t / effectiveFormWeight : 0;
  }, [effectiveFormWeight, formTotal]);

  const portfolioStats = useMemo(() => {
    let totalBuyBulkWeight = 0;
    let totalBuyBulkAmount = 0;
    let oldestInDate = null;

    const heldItems = scopedItems.filter((it) => it.status === 'HELD');
    const byBrandWeight = {};
    const byBrandCount = {};
    const byBrandBuybackValue = {};
    const byBrandPurchasedBuybackValue = {};
    brands.forEach((b) => {
      byBrandWeight[b.id] = 0;
      byBrandCount[b.id] = 0;
      byBrandBuybackValue[b.id] = 0;
      byBrandPurchasedBuybackValue[b.id] = 0;
    });

    let heldPhysicalCost = 0;
    let heldPhysicalWeight = 0;
    let giftWeight = 0;

    heldItems.forEach((it) => {
      const w = Number(it.weight_gram) || 0;
      const cost = Number(it.acquisition_cost) || 0;
      const itemBuyback = getItemBuybackValue(it);

      byBrandWeight[it.brand_id] = (byBrandWeight[it.brand_id] || 0) + w;
      byBrandCount[it.brand_id] = (byBrandCount[it.brand_id] || 0) + 1;
      byBrandBuybackValue[it.brand_id] = (byBrandBuybackValue[it.brand_id] || 0) + itemBuyback;
      if (cost > 0) {
        byBrandPurchasedBuybackValue[it.brand_id] = (byBrandPurchasedBuybackValue[it.brand_id] || 0) + itemBuyback;
      }

      heldPhysicalWeight += w;
      heldPhysicalCost += cost;
      if (cost === 0) giftWeight += w;
      if (!oldestInDate || it.acquired_date < oldestInDate) oldestInDate = it.acquired_date;
    });

    scopedTransactions.forEach((tx) => {
      const bMeta = brands.find((b) => b.id === tx.brand_id);
      const w = Number(tx.weight_gram) || 0;
      const amt = Number(tx.total_amount) || 0;
      if (!bMeta?.is_serialized) {
        if (tx.tx_type === 'BUY') {
          byBrandWeight[tx.brand_id] = (byBrandWeight[tx.brand_id] || 0) + w;
          totalBuyBulkWeight += w;
          totalBuyBulkAmount += amt;
          if (!oldestInDate || tx.tx_date < oldestInDate) oldestInDate = tx.tx_date;
        } else if (tx.tx_type === 'GIFT_IN') {
          byBrandWeight[tx.brand_id] = (byBrandWeight[tx.brand_id] || 0) + w;
          giftWeight += w;
          if (!oldestInDate || tx.tx_date < oldestInDate) oldestInDate = tx.tx_date;
        } else {
          byBrandWeight[tx.brand_id] = (byBrandWeight[tx.brand_id] || 0) - w;
        }
      }
    });

    const bulkWeight = brands
      .filter((b) => !b.is_serialized)
      .reduce((sum, b) => sum + Math.max(0, byBrandWeight[b.id] || 0), 0);
    const avgBulkBuyPrice = totalBuyBulkWeight > 0 ? totalBuyBulkAmount / totalBuyBulkWeight : 0;
    const bulkCost = bulkWeight * avgBulkBuyPrice;

    const netWeight = Math.max(0, heldPhysicalWeight + bulkWeight);
    const totalPurchasedCost = heldPhysicalCost + bulkCost;

    let liquidationValue = 0;
    let zakatLiquidationValue = 0;
    let purchasedBuybackValue = 0;

    const brandBreakdown = brands.map((b) => {
      const weight = Math.max(0, byBrandWeight[b.id] || 0);
      const buybackPrice = Number(prices[b.id]?.buyback_price) || 0;
      const gramValue = weight * buybackPrice;
      zakatLiquidationValue += gramValue;

      let value = gramValue;
      if (b.is_serialized) {
        value = byBrandBuybackValue[b.id] || 0;
        purchasedBuybackValue += byBrandPurchasedBuybackValue[b.id] || 0;
      } else {
        purchasedBuybackValue += gramValue;
      }

      liquidationValue += value;
      return { ...b, weight, pieceCount: byBrandCount[b.id] || 0, buybackPrice, value };
    });

    const purchasedPL = purchasedBuybackValue - totalPurchasedCost;
    const purchasedPLPercent = totalPurchasedCost > 0 ? (purchasedPL / totalPurchasedCost) * 100 : 0;
    const avgBuyPrice = (netWeight - giftWeight) > 0 ? totalPurchasedCost / (netWeight - giftWeight) : 0;

    const NISAB_GRAM = 85;
    const nisabProgress = Math.min(100, (netWeight / NISAB_GRAM) * 100);
    const meetsNisab = netWeight >= NISAB_GRAM;
    let ageDays = 0;
    if (oldestInDate && netWeight > 0) {
      ageDays = Math.max(0, Math.floor((new Date() - new Date(oldestInDate)) / (1000 * 60 * 60 * 24)));
    }
    const meetsHaul = ageDays >= 365;
    const estimatedZakat = zakatLiquidationValue * 0.025;

    return {
      netWeight, giftWeight, avgBuyPrice, liquidationValue, totalPurchasedCost,
      unrealizedPL: purchasedPL, unrealizedPLPercent: purchasedPLPercent,
      brandBreakdown, nisabProgress, meetsNisab, ageDays, meetsHaul, oldestInDate, estimatedZakat, NISAB_GRAM,
    };
  }, [scopedTransactions, scopedItems, prices, brands, getItemBuybackValue]);

  const trendData = useMemo(() => {
    if (scopedTransactions.length === 0) return [];
    const sorted = [...scopedTransactions].sort((a, b) => a.tx_date.localeCompare(b.tx_date));
    let runningCost = 0;
    const runningBulkWeight = {};
    const runningHeldItems = [];
    brands.forEach((b) => (runningBulkWeight[b.id] = 0));

    return sorted.map((tx) => {
      const bMeta = brands.find((b) => b.id === tx.brand_id);
      const w = Number(tx.weight_gram) || 0;
      const amt = Number(tx.total_amount) || 0;

      if (bMeta?.is_serialized) {
        if (tx.tx_type === 'BUY' || tx.tx_type === 'GIFT_IN') {
          if (tx.tx_type === 'BUY') runningCost += amt;
          const txPieces = goldItems.filter((it) => it.in_tx_id === tx.id);
          if (txPieces.length > 0) {
            runningHeldItems.push(...txPieces);
          } else {
            runningHeldItems.push({ id: tx.id, brand_id: tx.brand_id, weight_gram: w });
          }
        } else {
          if (tx.tx_type === 'SELL') runningCost = Math.max(0, runningCost - amt);
          const outIds = new Set(goldItems.filter((it) => it.out_tx_id === tx.id).map((it) => it.id));
          if (outIds.size > 0) {
            for (let i = runningHeldItems.length - 1; i >= 0; i--) {
              if (outIds.has(runningHeldItems[i].id)) runningHeldItems.splice(i, 1);
            }
          } else {
            let rem = w;
            for (let i = runningHeldItems.length - 1; i >= 0 && rem > 0; i--) {
              if (runningHeldItems[i].brand_id === tx.brand_id) {
                rem -= Number(runningHeldItems[i].weight_gram) || 0;
                runningHeldItems.splice(i, 1);
              }
            }
          }
        }
      } else if (tx.tx_type === 'BUY') {
        runningCost += amt;
        runningBulkWeight[tx.brand_id] = (runningBulkWeight[tx.brand_id] || 0) + w;
      } else if (tx.tx_type === 'GIFT_IN') {
        runningBulkWeight[tx.brand_id] = (runningBulkWeight[tx.brand_id] || 0) + w;
      } else if (tx.tx_type === 'SELL') {
        runningCost = Math.max(0, runningCost - amt);
        runningBulkWeight[tx.brand_id] = Math.max(0, (runningBulkWeight[tx.brand_id] || 0) - w);
      } else {
        runningBulkWeight[tx.brand_id] = Math.max(0, (runningBulkWeight[tx.brand_id] || 0) - w);
      }

      let estBuyback = 0;
      runningHeldItems.forEach((it) => {
        estBuyback += getItemBuybackValue(it);
      });
      Object.keys(runningBulkWeight).forEach((bId) => {
        estBuyback += (runningBulkWeight[bId] || 0) * (Number(prices[bId]?.buyback_price) || 0);
      });

      const label = new Date(tx.tx_date).toLocaleDateString('id-ID', { month: 'short', year: '2-digit' });
      return { date: tx.tx_date, label, modal: Math.round(runningCost), nilaiBuyback: Math.round(estBuyback) };
    });
  }, [scopedTransactions, goldItems, prices, brands, getItemBuybackValue]);

  const filteredTransactions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return [...transactions]
      .sort((a, b) => b.tx_date.localeCompare(a.tx_date))
      .filter((tx) => {
        if (filterOwnerId !== 'ALL' && tx.owner_id !== filterOwnerId) return false;
        if (filterBrandId !== 'ALL' && tx.brand_id !== filterBrandId) return false;
        if (filterType !== 'ALL' && tx.tx_type !== filterType) return false;
        if (!q) return true;

        const ownerName = getOwnerName(tx.owner_id).toLowerCase();
        const brandLabel = getBrandMeta(tx.brand_id).label.toLowerCase();
        const serialsText = goldItems
          .filter((it) => it.in_tx_id === tx.id || it.out_tx_id === tx.id)
          .map((it) => it.serial_number || '')
          .join(' ')
          .toLowerCase();

        return (
          (tx.notes || '').toLowerCase().includes(q) ||
          ownerName.includes(q) ||
          brandLabel.includes(q) ||
          serialsText.includes(q)
        );
      });
  }, [transactions, goldItems, filterOwnerId, filterBrandId, filterType, searchQuery, getOwnerName, getBrandMeta]);

  const handleExportCSV = () => {
    if (filteredTransactions.length === 0) {
      return showToast('Tidak ada data transaksi untuk diekspor.', 'error');
    }

    const headers = ['Tanggal', 'Tipe', 'Brand', 'Pemilik', 'Berat (gr)', 'Harga/gr (Rp)', 'Total (Rp)', 'No. Seri', 'Catatan'];
    const rows = filteredTransactions.map((tx) => {
      const serials = goldItems
        .filter((it) => it.in_tx_id === tx.id || it.out_tx_id === tx.id)
        .map((it) => it.serial_number)
        .filter(Boolean)
        .join('; ');

      return [
        tx.tx_date,
        getTxTypeMeta(tx.tx_type).label,
        getBrandMeta(tx.brand_id).label,
        getOwnerName(tx.owner_id),
        Number(tx.weight_gram) || 0,
        Math.round(Number(tx.unit_price) || 0),
        Math.round(Number(tx.total_amount) || 0),
        serials,
        tx.notes || '',
      ]
        .map(csvEscape)
        .join(',');
    });

    const csvContent = '\uFEFF' + [headers.map(csvEscape).join(','), ...rows].join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const today = new Date().toISOString().split('T')[0];

    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `catat-emas-transaksi-${today}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showToast(`${filteredTransactions.length} transaksi diekspor ke CSV.`);
  };

  const getBulkBalanceForOwner = (brandId, ownerId) =>
    transactions
      .filter((tx) => tx.brand_id === brandId && tx.owner_id === ownerId)
      .reduce((acc, tx) => {
        const w = Number(tx.weight_gram) || 0;
        return tx.tx_type === 'BUY' || tx.tx_type === 'GIFT_IN' ? acc + w : acc - w;
      }, 0);

  // ==========================================
  // HANDLER SUPABASE: PEMILIK
  // ==========================================
  const handleAddOwner = async () => {
    const trimmed = newOwnerInput.trim();
    if (!trimmed) {
      setOwnerError('Nama pemilik tidak boleh kosong.');
      return showToast('Nama pemilik baru tidak boleh kosong.', 'error');
    }
    if (owners.some((o) => o.name.toLowerCase() === trimmed.toLowerCase())) {
      setOwnerError(`Pemilik "${trimmed}" sudah ada.`);
      return;
    }

    const { data, error } = await supabase
      .from('owners')
      .insert({ user_id: session.user.id, name: trimmed })
      .select()
      .single();

    if (error) return showToast(`Gagal menambah pemilik: ${error.message}`, 'error');

    setOwners((prev) => [...prev, data]);
    setOwnerError('');
    setFormOwnerId(data.id);
    setNewOwnerInput('');
    setShowAddOwner(false);
    setSelectedItemIds([]);
    showToast(`Pemilik "${trimmed}" ditambahkan.`);
    return data.id;
  };

  const handleRenameOwner = async (ownerId) => {
    const trimmed = renameInput.trim();
    if (!trimmed) {
      setManageOwnerError('Nama pemilik tidak boleh kosong.');
      return;
    }
    if (owners.some((o) => o.id !== ownerId && o.name.toLowerCase() === trimmed.toLowerCase())) {
      setManageOwnerError(`Nama "${trimmed}" sudah ada.`);
      return;
    }

    const { error } = await supabase.from('owners').update({ name: trimmed }).eq('id', ownerId);
    if (error) return setManageOwnerError(error.message);

    setOwners((prev) => prev.map((o) => (o.id === ownerId ? { ...o, name: trimmed } : o)));
    setRenamingOwnerId(null);
    setRenameInput('');
    setManageOwnerError('');
    showToast(`Nama pemilik diubah menjadi "${trimmed}".`);
  };

  const handleDeleteOwner = async (ownerId) => {
    const target = owners.find((o) => o.id === ownerId);
    if (owners.length <= 1) return setManageOwnerError('Minimal harus ada 1 nama pemilik.');
    if (getOwnerUsage(ownerId).hasData) {
      return setManageOwnerError(`"${target?.name}" masih memiliki catatan emas/transaksi, hanya bisa diedit.`);
    }

    const { error } = await supabase.from('owners').delete().eq('id', ownerId);
    if (error) return setManageOwnerError(error.message);

    const remaining = owners.filter((o) => o.id !== ownerId);
    setOwners(remaining);
    if (filterOwnerId === ownerId) setFilterOwnerId('ALL');
    if (formOwnerId === ownerId) setFormOwnerId(remaining[0]?.id || '');
    setManageOwnerError('');
    showToast(`Pemilik "${target?.name}" dihapus.`);
  };

  // ==========================================
  // HANDLER SUPABASE: BRAND
  // ==========================================
  const handleAddBrand = async () => {
    const trimmed = newBrandName.trim();
    if (!trimmed) return setManageBrandError('Nama brand tidak boleh kosong.');
    if (brands.some((b) => b.label.toLowerCase() === trimmed.toLowerCase())) {
      return setManageBrandError(`Brand "${trimmed}" sudah ada.`);
    }

    const baseCode = trimmed.toUpperCase().replace(/[^A-Z0-9]+/g, '_').replace(/^_|_$/g, '') || 'BRAND';
    const code = brands.some((b) => b.code === baseCode) ? `${baseCode}_${Date.now()}` : baseCode;
    const color = BRAND_COLORS[brands.length % BRAND_COLORS.length];
    const shortLabel = trimmed.length > 12 ? trimmed.slice(0, 11) + '…' : trimmed;

    const { data: brandData, error: brandErr } = await supabase
      .from('brands')
      .insert({
        user_id: session.user.id,
        code,
        label: trimmed,
        short_label: shortLabel,
        color,
        is_serialized: newBrandSerialized,
      })
      .select()
      .single();

    if (brandErr) return setManageBrandError(brandErr.message);

    await supabase.from('gold_prices').insert({
      user_id: session.user.id,
      brand_id: brandData.id,
      sell_price: 0,
      buyback_price: 0,
    });

    setBrands((prev) => [...prev, brandData]);
    setPrices((prev) => ({
      ...prev,
      [brandData.id]: { sell_price: 0, buyback_price: 0, updated_at: null },
    }));
    setNewBrandName('');
    setNewBrandSerialized(true);
    setManageBrandError('');
    setFormBrandId(brandData.id);
    setSelectedItemIds([]);
    showToast(`Brand "${trimmed}" ditambahkan.`);
  };

  const handleRenameBrand = async (brandId) => {
    const trimmed = renameBrandInput.trim();
    if (!trimmed) return setManageBrandError('Nama brand tidak boleh kosong.');
    if (brands.some((b) => b.id !== brandId && b.label.toLowerCase() === trimmed.toLowerCase())) {
      return setManageBrandError(`Brand "${trimmed}" sudah ada.`);
    }
    const shortLabel = trimmed.length > 12 ? trimmed.slice(0, 11) + '…' : trimmed;

    const { error } = await supabase
      .from('brands')
      .update({ label: trimmed, short_label: shortLabel })
      .eq('id', brandId);
    if (error) return setManageBrandError(error.message);

    setBrands((prev) =>
      prev.map((b) => (b.id === brandId ? { ...b, label: trimmed, short_label: shortLabel } : b))
    );
    setRenamingBrandId(null);
    setRenameBrandInput('');
    setManageBrandError('');
    showToast(`Nama brand diubah menjadi "${trimmed}".`);
  };

  const handleDeleteBrand = async (brandId) => {
    const target = brands.find((b) => b.id === brandId);
    if (brands.length <= 1) return setManageBrandError('Minimal harus ada 1 brand / jenis emas.');
    if (getBrandUsage(brandId).hasData) {
      return setManageBrandError(`"${target?.label}" masih memiliki catatan emas/transaksi, hanya bisa diedit.`);
    }

    const { error } = await supabase.from('brands').delete().eq('id', brandId);
    if (error) return setManageBrandError(error.message);

    const remaining = brands.filter((b) => b.id !== brandId);
    setBrands(remaining);
    if (filterBrandId === brandId) setFilterBrandId('ALL');
    if (formBrandId === brandId) setFormBrandId(remaining[0]?.id || '');
    setManageBrandError('');
    showToast(`Brand "${target?.label}" dihapus.`);
  };

  // ==========================================
  // HANDLER FORM & TRANSAKSI
  // ==========================================
  const addPieceRow = () => setFormPieces((prev) => [...prev, { weight: '', serial: '' }]);
  const removePieceRow = (idx) => setFormPieces((prev) => (prev.length === 1 ? prev : prev.filter((_, i) => i !== idx)));
  const updatePieceRow = (idx, field, value) => {
    setFormPieces((prev) => prev.map((p, i) => (i === idx ? { ...p, [field]: value } : p)));
  };
  const toggleSelectItem = (id) => {
    setSelectedItemIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const resetForm = () => {
    setFormWeight('');
    setFormTotal('');
    setFormNotes('');
    setFormPieces([{ weight: '', serial: '' }]);
    setSelectedItemIds([]);
    setShowAddOwner(false);
    setNewOwnerInput('');
    setOwnerError('');
    setFormOwnerId(filterOwnerId !== 'ALL' ? filterOwnerId : owners[0]?.id || '');
    if (!brands.some((b) => b.id === formBrandId) && brands[0]) {
      setFormBrandId(brands[0].id);
    }
  };

  const handleAddTransaction = async (e) => {
    e.preventDefault();
    if (saving) return;

    let effectiveOwnerId = formOwnerId;
    if (showAddOwner) {
      const createdId = await handleAddOwner();
      if (!createdId) return;
      effectiveOwnerId = createdId;
    } else if (!effectiveOwnerId) {
      setOwnerError('Pilih atau tambahkan nama pemilik terlebih dahulu.');
      return showToast('Nama pemilik wajib diisi.', 'error');
    }

    const totalAmt = formTotal === '' ? 0 : parseFloat(formTotal);
    if (!isGiftTx && (isNaN(totalAmt) || totalAmt <= 0)) {
      return showToast('Masukkan total rupiah yang valid (> 0).', 'error');
    }

    setSaving(true);
    try {
      if (brandMetaForm.is_serialized) {
        if (isOutTx) {
          if (selectedItemIds.length === 0) {
            setSaving(false);
            return showToast('Pilih minimal 1 keping yang akan keluar.', 'error');
          }
          const totalW = effectiveFormWeight;
          const nextStatus = formType === 'SELL' ? 'SOLD' : 'GIFTED';

          const { data: txData, error: txErr } = await supabase
            .from('transactions')
            .insert({
              user_id: session.user.id,
              tx_type: formType,
              brand_id: formBrandId,
              owner_id: effectiveOwnerId,
              weight_gram: totalW,
              unit_price: totalW > 0 ? totalAmt / totalW : 0,
              total_amount: totalAmt,
              tx_date: formDate,
              notes: formNotes.trim(),
            })
            .select()
            .single();
          if (txErr) throw txErr;

          const { error: itemErr } = await supabase
            .from('gold_items')
            .update({ status: nextStatus, out_tx_id: txData.id })
            .in('id', selectedItemIds);
          if (itemErr) throw itemErr;

          setTransactions((prev) => [txData, ...prev]);
          setGoldItems((prev) =>
            prev.map((it) => (selectedItemIds.includes(it.id) ? { ...it, status: nextStatus, out_tx_id: txData.id } : it))
          );
        } else {
          const validPieces = formPieces.map((p) => ({
            weight: parseFloat(p.weight),
            serial: p.serial.trim().toUpperCase(),
          }));

          if (validPieces.some((p) => !p.weight || p.weight <= 0)) {
            setSaving(false);
            return showToast('Setiap keping wajib memiliki berat > 0 gram.', 'error');
          }

          const activeSerials = new Set(
            goldItems
              .filter((it) => it.brand_id === formBrandId && it.status === 'HELD' && it.serial_number)
              .map((it) => it.serial_number.toUpperCase())
          );
          const inputSerials = new Set();
          for (const p of validPieces) {
            if (p.serial) {
              if (activeSerials.has(p.serial) || inputSerials.has(p.serial)) {
                setSaving(false);
                return showToast(`Nomor seri "${p.serial}" sudah ada di stok aktif.`, 'error');
              }
              inputSerials.add(p.serial);
            }
          }

          const totalW = validPieces.reduce((s, p) => s + p.weight, 0);
          const { data: txData, error: txErr } = await supabase
            .from('transactions')
            .insert({
              user_id: session.user.id,
              tx_type: formType,
              brand_id: formBrandId,
              owner_id: effectiveOwnerId,
              weight_gram: totalW,
              unit_price: totalW > 0 ? totalAmt / totalW : 0,
              total_amount: totalAmt,
              tx_date: formDate,
              notes: formNotes.trim(),
            })
            .select()
            .single();
          if (txErr) throw txErr;

          const itemsPayload = validPieces.map((p) => ({
            user_id: session.user.id,
            brand_id: formBrandId,
            owner_id: effectiveOwnerId,
            serial_number: p.serial || '',
            weight_gram: p.weight,
            acquisition_cost: formType === 'BUY' ? (p.weight / totalW) * totalAmt : 0,
            acquired_date: formDate,
            status: 'HELD',
            in_tx_id: txData.id,
            out_tx_id: null,
          }));

          const { data: newItems, error: itemErr } = await supabase
            .from('gold_items')
            .insert(itemsPayload)
            .select();
          if (itemErr) throw itemErr;

          setTransactions((prev) => [txData, ...prev]);
          setGoldItems((prev) => [...(newItems || []), ...prev]);
        }
      } else {
        const w = parseFloat(formWeight);
        if (!w || w <= 0) {
          setSaving(false);
          return showToast('Masukkan berat emas yang valid (> 0 gram).', 'error');
        }

        if (isOutTx) {
          const currentBalance = getBulkBalanceForOwner(formBrandId, effectiveOwnerId);
          if (w > currentBalance + 0.0001) {
            setSaving(false);
            return showToast(
              `Saldo ${brandMetaForm.label} milik ${getOwnerName(effectiveOwnerId)} tidak cukup (${formatGram(Math.max(0, currentBalance))} gr).`,
              'error'
            );
          }
        }

        const { data: txData, error: txErr } = await supabase
          .from('transactions')
          .insert({
            user_id: session.user.id,
            tx_type: formType,
            brand_id: formBrandId,
            owner_id: effectiveOwnerId,
            weight_gram: w,
            unit_price: w > 0 ? totalAmt / w : 0,
            total_amount: totalAmt,
            tx_date: formDate,
            notes: formNotes.trim(),
          })
          .select()
          .single();
        if (txErr) throw txErr;

        setTransactions((prev) => [txData, ...prev]);
      }

      resetForm();
      setIsModalOpen(false);
      showToast('Transaksi tersimpan ke Supabase!');
    } catch (err) {
      showToast(`Gagal menyimpan: ${err.message}`, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteTransaction = async (id) => {
    const target = transactions.find((t) => t.id === id);
    if (!target) return;

    try {
      const bMeta = getBrandMeta(target.brand_id);
      if (bMeta.is_serialized) {
        if (target.tx_type === 'BUY' || target.tx_type === 'GIFT_IN') {
          const soldChild = goldItems.some((it) => it.in_tx_id === id && it.status !== 'HELD');
          if (soldChild) {
            setDeleteConfirmId(null);
            return showToast('Hapus dulu transaksi jual/hadiah keluar terkait keping ini.', 'error');
          }
        } else {
          await supabase.from('gold_items').update({ status: 'HELD', out_tx_id: null }).eq('out_tx_id', id);
        }
      }

      const { error } = await supabase.from('transactions').delete().eq('id', id);
      if (error) throw error;

      if (bMeta.is_serialized) {
        if (target.tx_type === 'BUY' || target.tx_type === 'GIFT_IN') {
          setGoldItems((prev) => prev.filter((it) => it.in_tx_id !== id));
        } else {
          setGoldItems((prev) =>
            prev.map((it) => (it.out_tx_id === id ? { ...it, status: 'HELD', out_tx_id: null } : it))
          );
        }
      }
      setTransactions((prev) => prev.filter((tx) => tx.id !== id));
      setDeleteConfirmId(null);
      showToast('Transaksi dihapus dari Supabase.');
    } catch (err) {
      showToast(`Gagal menghapus: ${err.message}`, 'error');
    }
  };

  const openEditModal = (tx) => {
    setEditingTx(tx);
    setEditNotes(tx.notes || '');
    setEditOwnerId(tx.owner_id);
    const related = goldItems.filter((it) => it.in_tx_id === tx.id);
    const serialMap = {};
    related.forEach((it) => {
      serialMap[it.id] = it.serial_number || '';
    });
    setEditSerials(serialMap);
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (!editingTx) return;

    const editedIds = Object.keys(editSerials);
    const otherActiveSerials = new Set(
      goldItems
        .filter((it) => it.brand_id === editingTx.brand_id && it.status === 'HELD' && !editedIds.includes(it.id) && it.serial_number)
        .map((it) => it.serial_number.toUpperCase())
    );
    const seen = new Set();
    for (const id of editedIds) {
      const sn = (editSerials[id] || '').trim().toUpperCase();
      if (sn) {
        if (otherActiveSerials.has(sn) || seen.has(sn)) {
          return showToast(`Nomor seri "${sn}" sudah dipakai keping aktif lain.`, 'error');
        }
        seen.add(sn);
      }
    }

    try {
      const { error: txErr } = await supabase
        .from('transactions')
        .update({ notes: editNotes.trim(), owner_id: editOwnerId })
        .eq('id', editingTx.id);
      if (txErr) throw txErr;

      for (const itemId of editedIds) {
        const sn = (editSerials[itemId] || '').trim().toUpperCase();
        await supabase.from('gold_items').update({ owner_id: editOwnerId, serial_number: sn }).eq('id', itemId);
      }

      setTransactions((prev) =>
        prev.map((tx) => (tx.id === editingTx.id ? { ...tx, notes: editNotes.trim(), owner_id: editOwnerId } : tx))
      );
      setGoldItems((prev) =>
        prev.map((it) =>
          it.in_tx_id === editingTx.id
            ? { ...it, owner_id: editOwnerId, serial_number: (editSerials[it.id] ?? it.serial_number).trim().toUpperCase() }
            : it
        )
      );
      setEditingTx(null);
      showToast('Perubahan disimpan.');
    } catch (err) {
      showToast(`Gagal memperbarui: ${err.message}`, 'error');
    }
  };

  // ==========================================
  // HANDLER HARGA (TABEL + MODAL EDIT)
  // ==========================================
  const openEditPriceModal = (brand) => {
    const current = prices[brand.id] || { sell_price: 0, buyback_price: 0 };
    const sell = Number(current.sell_price) || 0;
    const buyback = Number(current.buyback_price) || 0;
    const savedById = denominationPrices[brand.id] || {};
    const savedByCode = denominationPrices[brand.code] || {};
    const savedBbById = denominationBuybackPrices[brand.id] || {};
    const savedBbByCode = denominationBuybackPrices[brand.code] || {};

    const initialDenoms = {};
    const initialSources = {};
    const initialBbDenoms = {};
    const initialBbSources = {};

    DENOMINATIONS.forEach((w) => {
      if (w === 1) {
        initialDenoms[w] = sell > 0 ? sell : '';
        initialSources[w] = sell > 0 ? 'api' : 'empty';
        initialBbDenoms[w] = buyback > 0 ? buyback : '';
        initialBbSources[w] = buyback > 0 ? 'api' : 'empty';
        return;
      }
      const rawSaved = getDenomByKey(savedById, w) ?? getDenomByKey(savedByCode, w);
      const savedVal = Number(rawSaved);
      if (Number.isFinite(savedVal) && savedVal > 0) {
        initialDenoms[w] = savedVal;
        initialSources[w] = 'api';
      } else if (sell > 0) {
        initialDenoms[w] = Math.round(sell * w);
        initialSources[w] = 'est';
      } else {
        initialDenoms[w] = '';
        initialSources[w] = 'empty';
      }

      const rawBbSaved = getDenomByKey(savedBbById, w) ?? getDenomByKey(savedBbByCode, w);
      const savedBbVal = Number(rawBbSaved);
      if (Number.isFinite(savedBbVal) && savedBbVal > 0) {
        initialBbDenoms[w] = savedBbVal;
        initialBbSources[w] = 'api';
      } else if (buyback > 0) {
        initialBbDenoms[w] = Math.round(buyback * w);
        initialBbSources[w] = 'est';
      } else {
        initialBbDenoms[w] = '';
        initialBbSources[w] = 'empty';
      }
    });

    setEditingPriceBrand(brand);
    setEditSellPrice(String(current.sell_price ?? 0));
    setEditBuybackPrice(String(current.buyback_price ?? 0));
    setEditDenoms(initialDenoms);
    setEditDenomSources(initialSources);
    setEditBuybackDenoms(initialBbDenoms);
    setEditBuybackDenomSources(initialBbSources);
  };

  const handleResetDenomsToEstimate = () => {
    const sell = Math.max(0, Number(editSellPrice) || 0);
    const buyback = Math.max(0, Number(editBuybackPrice) || 0);
    const nextDenoms = {};
    const nextSources = {};
    const nextBbDenoms = {};
    const nextBbSources = {};

    DENOMINATIONS.forEach((w) => {
      if (sell > 0) {
        nextDenoms[w] = w === 1 ? sell : Math.round(sell * w);
        nextSources[w] = w === 1 ? 'api' : 'est';
      } else {
        nextDenoms[w] = '';
        nextSources[w] = 'empty';
      }

      if (buyback > 0) {
        nextBbDenoms[w] = w === 1 ? buyback : Math.round(buyback * w);
        nextBbSources[w] = w === 1 ? 'api' : 'est';
      } else {
        nextBbDenoms[w] = '';
        nextBbSources[w] = 'empty';
      }
    });

    setEditDenoms(nextDenoms);
    setEditDenomSources(nextSources);
    setEditBuybackDenoms(nextBbDenoms);
    setEditBuybackDenomSources(nextBbSources);
  };

  const handleSavePriceModal = async (e) => {
    e.preventDefault();
    if (!editingPriceBrand || savingPriceModal) return;

    const sellVal = Math.max(0, Number(editSellPrice) || 0);
    const buybackVal = Math.max(0, Number(editBuybackPrice) || 0);
    const nowIso = new Date().toISOString();

    setSavingPriceModal(true);
    try {
      const { error } = await supabase.from('gold_prices').upsert(
        {
          user_id: session.user.id,
          brand_id: editingPriceBrand.id,
          sell_price: sellVal,
          buyback_price: buybackVal,
          updated_at: nowIso,
        },
        { onConflict: 'user_id,brand_id' }
      );
      if (error) throw error;

      setPrices((prev) => ({
        ...prev,
        [editingPriceBrand.id]: {
          sell_price: sellVal,
          buyback_price: buybackVal,
          updated_at: nowIso,
        },
      }));

      if (editingPriceBrand.is_serialized) {
        const cleanedDenoms = {};
        const cleanedBbDenoms = {};
        DENOMINATIONS.forEach((w) => {
          if (w === 1) {
            if (sellVal > 0) cleanedDenoms[1] = sellVal;
            if (buybackVal > 0) cleanedBbDenoms[1] = buybackVal;
            return;
          }
          const source = editDenomSources[w];
          const raw = Number(editDenoms[w]);
          if ((source === 'api' || source === 'manual') && Number.isFinite(raw) && raw > 0) {
            cleanedDenoms[w] = raw;
          }

          const bbSource = editBuybackDenomSources[w];
          const bbRaw = Number(editBuybackDenoms[w]);
          if ((bbSource === 'api' || bbSource === 'manual') && Number.isFinite(bbRaw) && bbRaw > 0) {
            cleanedBbDenoms[w] = bbRaw;
          }
        });
        setDenominationPrices((prev) => {
          const next = { ...prev, [editingPriceBrand.id]: cleanedDenoms };
          persistDenominations(next);
          return next;
        });
        setDenominationBuybackPrices((prev) => {
          const next = { ...prev, [editingPriceBrand.id]: cleanedBbDenoms };
          persistBuybackDenominations(next);
          return next;
        });
      }

      setEditingPriceBrand(null);
      showToast(`Harga ${editingPriceBrand.label} disimpan.`);
    } catch (err) {
      showToast(`Gagal simpan harga: ${err.message}`, 'error');
    } finally {
      setSavingPriceModal(false);
    }
  };

  const handleSyncPricesFromApi = async () => {
    setSyncingPrices(true);
    try {
      const { data, error } = await supabase.functions.invoke('sync-gold-prices');
      if (error) throw error;
      await loadUserData(session.user.id);

      const results = Array.isArray(data?.results) ? data.results : [];
      const topLevelDenoms =
        data?.denominations && typeof data.denominations === 'object' ? data.denominations : {};
      const topLevelBuybackDenoms =
        data?.buybackDenominations && typeof data.buybackDenominations === 'object'
          ? data.buybackDenominations
          : {};

      setDenominationPrices((prev) => {
        const next = { ...prev };
        brands.forEach((b) => {
          const resultItem = results.find((r) => r?.appCode === b.code);
          const incoming =
            topLevelDenoms[b.code] ||
            topLevelDenoms[b.id] ||
            resultItem?.denominations;
          if (!incoming || typeof incoming !== 'object') return;

          const merged = { ...(next[b.id] || {}) };
          DENOMINATIONS.forEach((w) => {
            const val = incoming[w] ?? incoming[String(w)];
            if (Number(val) > 0) merged[w] = Number(val);
          });
          next[b.id] = merged;
        });
        persistDenominations(next);
        return next;
      });

      setDenominationBuybackPrices((prev) => {
        const next = { ...prev };
        brands.forEach((b) => {
          const resultItem = results.find((r) => r?.appCode === b.code);
          const incoming =
            topLevelBuybackDenoms[b.code] ||
            topLevelBuybackDenoms[b.id] ||
            resultItem?.buybackDenominations;
          if (!incoming || typeof incoming !== 'object') return;

          const merged = { ...(next[b.id] || {}) };
          DENOMINATIONS.forEach((w) => {
            const val = incoming[w] ?? incoming[String(w)];
            if (Number(val) > 0) merged[w] = Number(val);
          });
          next[b.id] = merged;
        });
        persistBuybackDenominations(next);
        return next;
      });

      const failed = results.filter((r) => !r.ok);
      if (failed.length > 0) {
        showToast(`Sebagian brand gagal sync (${failed.map((f) => f.appCode).join(', ')}).`, 'error');
      } else {
        showToast('Harga emas & pecahan berhasil disinkronkan.');
      }
    } catch (err) {
      showToast(`Gagal sinkronisasi harga: ${err.message}`, 'error');
    } finally {
      setSyncingPrices(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setFilterOwnerId('ALL');
    setFilterBrandId('ALL');
  };

  const openManageBrands = () => {
    setRenamingBrandId(null);
    setRenameBrandInput('');
    setNewBrandName('');
    setNewBrandSerialized(true);
    setManageBrandError('');
    setIsManageBrandsOpen(true);
  };

  if (!authReady) {
    return (
      <div className="min-h-[100dvh] overflow-x-hidden bg-slate-200/70 flex items-center justify-center text-sm font-semibold text-slate-600">
        Memeriksa sesi...
      </div>
    );
  }

  if (!session) {
    return <AuthScreen onAuthSuccess={(s) => setSession(s)} />;
  }

  const isProfit = portfolioStats.unrealizedPL >= 0;
  const formattedLatestUpdate = formatDateTimeShort(latestPriceUpdatedAt);

  const OwnerFilterBar = () => (
    <div className="flex items-center gap-1.5 min-w-0">
      <div className="flex items-center gap-1.5 overflow-x-auto flex-1 min-w-0">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider shrink-0 mr-0.5 flex items-center gap-1">
          <Icons.User size={11} /> Pemilik:
        </span>
        <button
          onClick={() => setFilterOwnerId('ALL')}
          className={`px-2.5 py-1 rounded-full text-[11px] font-semibold shrink-0 transition ${filterOwnerId === 'ALL' ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-600'}`}
        >
          Semua
        </button>
        {owners.map((o) => (
          <button
            key={o.id}
            onClick={() => setFilterOwnerId(o.id)}
            className={`px-2.5 py-1 rounded-full text-[11px] font-semibold shrink-0 transition ${filterOwnerId === o.id ? 'bg-amber-500 text-white' : 'bg-white border border-slate-200 text-slate-600'}`}
          >
            {o.name}
          </button>
        ))}
      </div>
      <button
        onClick={() => {
          setRenamingOwnerId(null);
          setRenameInput('');
          setManageOwnerError('');
          setIsManageOwnersOpen(true);
        }}
        className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 shrink-0 flex items-center gap-1"
      >
        <Icons.Edit size={11} /> Kelola
      </button>
    </div>
  );

  return (
    <div className="h-[100dvh] w-full overflow-hidden bg-slate-200/70 flex justify-center items-center sm:py-4 font-sans text-slate-900">
      <div className="w-full max-w-md h-full sm:max-h-[860px] bg-[#f8fafc] sm:rounded-[32px] sm:shadow-2xl sm:border sm:border-slate-300/70 flex flex-col relative overflow-hidden">

        {toast && (
          <div className={`fixed sm:absolute top-[max(1rem,env(safe-area-inset-top))] left-1/2 -translate-x-1/2 z-[60] px-4 py-2.5 rounded-full text-xs font-medium shadow-lg flex items-center gap-2 max-w-[90%] ${toast.tone === 'error' ? 'bg-rose-600 text-white' : 'bg-slate-900 text-white'}`}>
            {toast.tone === 'error' ? <Icons.AlertCircle size={14} className="shrink-0" /> : <Icons.CheckCircle size={14} className="text-emerald-400 shrink-0" />}
            <span className="truncate">{toast.message}</span>
          </div>
        )}

        {/* TOP BAR TETAP */}
        <div className="shrink-0 bg-white border-b border-slate-200/80 z-20">
          <header className="px-5 safe-top pb-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center shrink-0">
                <Icons.Coins className="text-amber-600" size={20} />
              </div>
              <div className="min-w-0">
                <h1 className="text-base font-bold tracking-tight text-slate-900 leading-tight truncate">Catat Emas</h1>
                <p className="text-[11px] text-slate-500 font-medium flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                  Terhubung database
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => setPrivacyMode((prev) => !prev)}
                title={privacyMode ? 'Tampilkan nominal' : 'Sembunyikan nominal'}
                aria-label={privacyMode ? 'Tampilkan nominal' : 'Sembunyikan nominal'}
                className={`p-2 rounded-lg transition ${privacyMode ? 'bg-amber-50 text-amber-700' : 'text-slate-500 hover:bg-slate-100'}`}
              >
                {privacyMode ? <Icons.EyeOff size={16} /> : <Icons.Eye size={16} />}
              </button>
              <button
                onClick={handleLogout}
                className="text-xs text-slate-500 hover:text-rose-600 flex items-center gap-1 px-2.5 py-1.5 rounded-lg hover:bg-rose-50 shrink-0"
              >
                <Icons.LogOut size={13} />
                <span>Keluar</span>
              </button>
            </div>
          </header>

          {activeTab !== 'harga' && (
            <div className="border-t border-slate-100 px-4 py-2">
              <OwnerFilterBar />
            </div>
          )}
        </div>

        {/* KONTEN UTAMA */}
        <main className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-y-contain px-4 pt-4 pb-6 space-y-4">
          {dataLoading ? (
            <div className="py-20 text-center text-xs font-semibold text-slate-500">
              Memuat data dari Supabase...
            </div>
          ) : (
            <>
              {activeTab === 'beranda' && (
                <>
                  <div className="bg-slate-900 text-white rounded-2xl p-5 shadow-md relative overflow-hidden">
                    <p className="text-xs text-slate-400 font-medium mb-1">
                      Estimasi Nilai Buyback {filterOwnerId !== 'ALL' ? `(${getOwnerName(filterOwnerId)})` : '(Semua Pemilik)'}
                    </p>
                    <div className="text-2xl font-bold tracking-tight mb-1.5">{displayRupiah(portfolioStats.liquidationValue)}</div>
                    <p className="text-[11px] text-slate-400 mb-3">
                      Modal / pembelian:{' '}
                      <span className="text-slate-200 font-semibold">{displayRupiah(portfolioStats.totalPurchasedCost)}</span>
                      {portfolioStats.giftWeight > 0 && (
                        <span className="text-amber-300/90"> • hadiah 0 modal</span>
                      )}
                    </p>
                    <div className="flex items-center justify-between pt-3 border-t border-slate-800">
                      <div>
                        <p className="text-[10px] text-slate-400 uppercase tracking-wider">Untung / Rugi (Murni Beli)</p>
                        <div className={`text-sm font-bold flex items-center gap-1 mt-0.5 ${isProfit ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {isProfit ? <Icons.ArrowUpRight size={15} /> : <Icons.ArrowDownRight size={15} />}
                          <span>{displayRupiah(Math.abs(portfolioStats.unrealizedPL))}</span>
                        </div>
                      </div>
                      <div className={`px-2.5 py-1 rounded-full text-xs font-bold ${isProfit ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'}`}>
                        {isProfit ? '+' : ''}{portfolioStats.unrealizedPLPercent.toFixed(1)}%
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white border border-slate-200/80 rounded-2xl p-3.5 shadow-sm min-w-0">
                      <p className="text-[11px] text-slate-500 font-medium">Total Berat Bersih</p>
                      <p className="text-xl font-bold text-slate-900 mt-1">
                        {formatGram(portfolioStats.netWeight)} <span className="text-xs font-semibold text-slate-500">gr</span>
                      </p>
                      {portfolioStats.giftWeight > 0 && (
                        <p className="text-[10px] text-amber-600 font-medium mt-0.5">Termasuk {formatGram(portfolioStats.giftWeight)} gr hadiah</p>
                      )}
                    </div>
                    <div className="bg-white border border-slate-200/80 rounded-2xl p-3.5 shadow-sm min-w-0">
                      <p className="text-[11px] text-slate-500 font-medium">Harga Beli Rata-Rata</p>
                      <p className="text-base font-bold text-slate-900 mt-1.5 truncate">
                        {displayRupiah(portfolioStats.avgBuyPrice)}<span className="text-[10px] font-medium text-slate-500">/gr</span>
                      </p>
                    </div>
                  </div>

                  <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <h2 className="text-sm font-bold text-slate-900">Tren Portofolio</h2>
                        <p className="text-[11px] text-slate-500">Modal disetor vs nilai buyback (per keping)</p>
                      </div>
                      <div className="flex items-center gap-3 text-[10px] font-medium shrink-0">
                        <span className="flex items-center gap-1 text-slate-600"><span className="w-2 h-2 rounded-full bg-slate-400" /> Modal</span>
                        <span className="flex items-center gap-1 text-emerald-700"><span className="w-2 h-2 rounded-full bg-emerald-500" /> Buyback</span>
                      </div>
                    </div>
                    <SimpleTrendChart data={trendData} privacyMode={privacyMode} />
                  </div>

                  <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm">
                    <h2 className="text-sm font-bold text-slate-900 mb-3">Rincian per Merek</h2>
                    <div className="space-y-2">
                      {portfolioStats.brandBreakdown.map((item) => {
                        const isExpanded = expandedBrand === item.id;
                        const heldList = item.is_serialized
                          ? scopedItems.filter((it) => it.brand_id === item.id && it.status === 'HELD')
                          : [];
                        return (
                          <div key={item.id} className="border-b border-slate-100 last:border-0 pb-2 last:pb-0">
                            <div
                              onClick={() => item.is_serialized && setExpandedBrand(isExpanded ? null : item.id)}
                              className={`flex items-center justify-between gap-2 py-1.5 ${item.is_serialized ? 'cursor-pointer active:opacity-75' : ''}`}
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <span className="w-2.5 h-8 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                                <div className="min-w-0">
                                  <p className="text-xs font-bold text-slate-900 flex items-center gap-1.5 flex-wrap">
                                    <span className="truncate">{item.label}</span>
                                    {item.is_serialized && (
                                      <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 shrink-0">
                                        {item.pieceCount} keping
                                      </span>
                                    )}
                                  </p>
                                  <p className="text-[11px] text-slate-500 truncate">
                                    {formatGram(item.weight)} gr • Buyback {displayRupiahShort(item.buybackPrice)}/gr
                                  </p>
                                </div>
                              </div>
                              <div className="flex items-center gap-1.5 shrink-0">
                                <p className="text-xs font-bold text-slate-900">{displayRupiah(item.value)}</p>
                                {item.is_serialized && (
                                  isExpanded ? <Icons.ChevronUp size={14} className="text-slate-400" /> : <Icons.ChevronDown size={14} className="text-slate-400" />
                                )}
                              </div>
                            </div>

                            {isExpanded && item.is_serialized && (
                              <div className="mt-1.5 ml-5 space-y-2 bg-slate-50 rounded-xl p-2.5 border border-slate-200/70">
                                {heldList.length === 0 ? (
                                  <p className="text-[11px] text-slate-400">Tidak ada keping aktif.</p>
                                ) : (
                                  heldList.map((it) => {
                                    const cost = Number(it.acquisition_cost) || 0;
                                    const currentBb = getItemBuybackValue(it);
                                    const itemPL = cost > 0 ? currentBb - cost : null;

                                    return (
                                      <div key={it.id} className="pb-1.5 last:pb-0 border-b border-slate-200/60 last:border-0 space-y-0.5">
                                        <div className="flex items-center justify-between text-[11px] gap-2">
                                          <div className="flex items-center gap-1.5 min-w-0">
                                            <span className="font-mono font-semibold text-slate-700 flex items-center gap-1 truncate">
                                              <Icons.Hash size={10} className="text-slate-400 shrink-0" />
                                              {it.serial_number || 'Tanpa No. Seri'}
                                            </span>
                                            <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded bg-slate-200/80 text-slate-700 shrink-0">
                                              {getOwnerName(it.owner_id)}
                                            </span>
                                          </div>
                                          <span className="text-slate-700 font-semibold shrink-0">
                                            {formatGram(it.weight_gram)} gr • {displayRupiahShort(currentBb)}
                                          </span>
                                        </div>
                                        <div className="flex items-center justify-between text-[10px] text-slate-400 pl-3.5">
                                          {cost > 0 ? (
                                            <span>
                                              Modal {displayRupiahShort(cost)}{' '}
                                              <span className={`font-semibold ${itemPL >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                                                ({itemPL >= 0 ? '+' : ''}{displayRupiahShort(itemPL)})
                                              </span>
                                            </span>
                                          ) : (
                                            <span className="text-amber-600 font-medium">Hadiah (0 modal)</span>
                                          )}
                                          <span>{formatDateIndo(it.acquired_date)}</span>
                                        </div>
                                      </div>
                                    );
                                  })
                                )}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}

              {activeTab === 'riwayat' && (
                <>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h2 className="text-base font-bold text-slate-900">Jurnal Transaksi</h2>
                      <p className="text-xs text-slate-500">Menampilkan {filteredTransactions.length} dari {transactions.length} catatan</p>
                    </div>
                    <button
                      type="button"
                      onClick={handleExportCSV}
                      className="px-3 py-1.5 rounded-full text-[11px] font-bold bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 shadow-sm flex items-center gap-1.5 shrink-0"
                    >
                      <Icons.Download size={13} /> Ekspor CSV
                    </button>
                  </div>

                  <div className="relative">
                    <Icons.Search size={15} className="text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Cari no. seri, pemilik, merek, atau catatan..."
                      className="w-full pl-9 pr-8 py-2.5 text-xs bg-white border border-slate-200 rounded-xl shadow-sm focus:outline-none focus:border-amber-500"
                    />
                    {searchQuery && (
                      <button
                        onClick={() => setSearchQuery('')}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-0.5"
                      >
                        <Icons.X size={14} />
                      </button>
                    )}
                  </div>

                  <div className="flex gap-1.5 overflow-x-auto pb-1">
                    <button onClick={() => setFilterBrandId('ALL')} className={`px-3 py-1.5 rounded-full text-xs font-semibold shrink-0 ${filterBrandId === 'ALL' ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-600'}`}>Semua Merek</button>
                    {brands.map((b) => (
                      <button key={b.id} onClick={() => setFilterBrandId(b.id)} className={`px-3 py-1.5 rounded-full text-xs font-semibold shrink-0 ${filterBrandId === b.id ? 'bg-amber-500 text-white' : 'bg-white border border-slate-200 text-slate-600'}`}>{b.short_label}</button>
                    ))}
                  </div>
                  <div className="flex gap-1.5 overflow-x-auto pb-1">
                    {[{ id: 'ALL', label: 'Semua' }, { id: 'BUY', label: 'Beli' }, { id: 'SELL', label: 'Jual' }, { id: 'GIFT_IN', label: 'Hadiah Masuk' }, { id: 'GIFT_OUT', label: 'Hadiah Keluar' }].map((t) => (
                      <button key={t.id} onClick={() => setFilterType(t.id)} className={`px-3 py-1 rounded-lg text-[11px] font-semibold shrink-0 ${filterType === t.id ? 'bg-slate-800 text-white' : 'bg-slate-200/70 text-slate-600'}`}>{t.label}</button>
                    ))}
                  </div>

                  <div className="space-y-2.5">
                    {filteredTransactions.length === 0 ? (
                      <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-8 text-center">
                        <Icons.Search size={24} className="text-slate-300 mx-auto mb-2" />
                        <p className="text-xs font-bold text-slate-700">Belum ada transaksi</p>
                        <p className="text-[11px] text-slate-500 mt-1">Tekan tombol + di bawah untuk mulai mencatat emas Anda.</p>
                      </div>
                    ) : (
                      filteredTransactions.map((tx) => {
                        const typeMeta = getTxTypeMeta(tx.tx_type);
                        const brandMeta = getBrandMeta(tx.brand_id);
                        const isPos = tx.tx_type === 'BUY' || tx.tx_type === 'GIFT_IN';
                        const txSerials = goldItems
                          .filter((it) => it.in_tx_id === tx.id || it.out_tx_id === tx.id)
                          .map((it) => it.serial_number)
                          .filter(Boolean);

                        return (
                          <div key={tx.id} className="bg-white border border-slate-200/80 rounded-2xl p-3.5 shadow-sm">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <div className="flex items-center flex-wrap gap-1.5">
                                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${typeMeta.badge}`}>{typeMeta.label}</span>
                                  <span className="text-xs font-bold text-slate-900">{brandMeta.label}</span>
                                  <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 flex items-center gap-0.5">
                                    <Icons.User size={9} /> {getOwnerName(tx.owner_id)}
                                  </span>
                                </div>
                                <p className="text-[11px] text-slate-500 mt-1.5 flex items-center gap-1"><Icons.Calendar size={11} /> {formatDateIndo(tx.tx_date)}</p>
                              </div>
                              <div className="text-right shrink-0">
                                <p className={`text-sm font-bold ${isPos ? 'text-slate-900' : 'text-rose-600'}`}>{isPos ? '+' : '-'}{formatGram(tx.weight_gram)} gr</p>
                                <p className="text-[11px] font-semibold text-slate-500">{Number(tx.total_amount) > 0 ? displayRupiah(tx.total_amount) : 'Tanpa nominal'}</p>
                              </div>
                            </div>

                            {txSerials.length > 0 && (
                              <div className="flex flex-wrap gap-1 mt-2">
                                {txSerials.map((sn, i) => (
                                  <span key={i} className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200/80">
                                    #{sn}
                                  </span>
                                ))}
                              </div>
                            )}

                            <div className="flex items-center justify-between mt-2.5 pt-2 border-t border-slate-100">
                              <p className="text-[11px] text-slate-500 truncate max-w-[72%] flex items-center gap-1">
                                {tx.notes ? <><Icons.FileText size={11} /> {tx.notes}</> : Number(tx.unit_price) > 0 ? `${displayRupiah(tx.unit_price)}/gr` : '-'}
                              </p>
                              <div className="flex items-center gap-1">
                                <button onClick={() => openEditModal(tx)} className="text-slate-400 hover:text-slate-700 p-1 rounded-lg hover:bg-slate-100">
                                  <Icons.Edit size={14} />
                                </button>
                                <button onClick={() => setDeleteConfirmId(tx.id)} className="text-slate-400 hover:text-rose-600 p-1 rounded-lg hover:bg-rose-50">
                                  <Icons.Trash2 size={14} />
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </>
              )}

              {activeTab === 'zakat' && (
                <>
                  <div>
                    <h2 className="text-base font-bold text-slate-900">Kalkulator Zakat Emas</h2>
                    <p className="text-xs text-slate-500">Pantau nisab (85 gram) dan masa simpan (haul 1 tahun) per pemilik</p>
                  </div>
                  <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-slate-600">
                        Progres Nisab {filterOwnerId !== 'ALL' ? `(${getOwnerName(filterOwnerId)})` : '(Gabungan)'}
                      </span>
                      <span className="text-xs font-bold text-amber-600">{portfolioStats.nisabProgress.toFixed(1)}%</span>
                    </div>
                    <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden mb-2">
                      <div className={`h-full rounded-full transition-all duration-500 ${portfolioStats.meetsNisab ? 'bg-emerald-500' : 'bg-amber-500'}`} style={{ width: `${portfolioStats.nisabProgress}%` }} />
                    </div>
                    <p className="text-[11px] text-slate-500">
                      {formatGram(portfolioStats.netWeight)} gr dari {portfolioStats.NISAB_GRAM} gr ({portfolioStats.meetsNisab ? 'Sudah mencapai nisab' : `Kurang ${formatGram(portfolioStats.NISAB_GRAM - portfolioStats.netWeight)} gr`})
                    </p>
                    <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-slate-100">
                      <div>
                        <p className="text-[11px] text-slate-500">Usia Simpan Tertua</p>
                        <p className="text-sm font-bold text-slate-900 mt-0.5">{portfolioStats.ageDays} hari</p>
                        <p className={`text-[10px] font-semibold mt-0.5 ${portfolioStats.meetsHaul ? 'text-emerald-600' : 'text-amber-600'}`}>{portfolioStats.meetsHaul ? 'Melewati haul 1 tahun' : 'Belum 1 tahun'}</p>
                      </div>
                      <div>
                        <p className="text-[11px] text-slate-500">Estimasi Zakat (2,5%)</p>
                        <p className="text-sm font-bold text-slate-900 mt-0.5">{portfolioStats.meetsNisab && portfolioStats.meetsHaul ? displayRupiah(portfolioStats.estimatedZakat) : (privacyMode ? 'Rp••••••' : 'Rp 0')}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">Nilai penuh (gramasi): {displayRupiahShort(portfolioStats.estimatedZakat)}</p>
                      </div>
                    </div>
                  </div>
                  {filterOwnerId === 'ALL' && (
                    <div className="bg-amber-50/80 border border-amber-200/80 rounded-xl px-3.5 py-2.5 flex items-start gap-2.5">
                      <Icons.Info size={16} className="text-amber-600 shrink-0 mt-0.5" />
                      <p className="text-[11px] text-amber-900/90 leading-relaxed">
                        Tips: pilih nama pemilik tertentu di atas untuk menghitung nisab masing-masing secara terpisah.
                      </p>
                    </div>
                  )}
                </>
              )}

              {activeTab === 'harga' && (
                <>
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h2 className="text-sm font-bold text-slate-900">Harga Emas</h2>
                      <p className="text-[11px] text-slate-500">Klik merek Seri untuk lihat tabel pecahan</p>
                      {formattedLatestUpdate && (
                        <p className="text-[10px] text-slate-400 font-medium mt-0.5 flex items-center gap-1">
                          <Icons.Calendar size={10} className="shrink-0" />
                          <span>Update terakhir: {formattedLatestUpdate}</span>
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={handleSyncPricesFromApi}
                        disabled={syncingPrices}
                        className="px-2.5 py-1.5 rounded-lg text-[10px] font-bold bg-amber-500 hover:bg-amber-600 disabled:opacity-60 text-white"
                      >
                        {syncingPrices ? 'Sync...' : 'Sync API'}
                      </button>
                      <button
                        onClick={openManageBrands}
                        className="px-2.5 py-1.5 rounded-lg text-[10px] font-bold bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 flex items-center gap-1"
                      >
                        <Icons.Edit size={11} /> Kelola
                      </button>
                    </div>
                  </div>

                  <div className="bg-white border border-slate-200/80 rounded-2xl shadow-sm overflow-hidden">
                    <table className="w-full table-fixed text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-100 bg-slate-50/80 text-[9px] font-bold text-slate-500 uppercase tracking-wider">
                          <th className="py-2.5 px-2 w-[27%]">Merek</th>
                          <th className="py-2.5 px-1 text-right w-[21%]">Jual</th>
                          <th className="py-2.5 px-1 text-right w-[21%]">Buyback</th>
                          <th className="py-2.5 px-1 text-right w-[15%]">Spread</th>
                          <th className="py-2.5 px-1.5 text-right w-[16%]">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {brands.map((b) => {
                          const priceInfo = prices[b.id] || {};
                          const sell = Number(priceInfo.sell_price) || 0;
                          const buyback = Number(priceInfo.buyback_price) || 0;
                          const brandUpdatedText = formatDateTimeShort(priceInfo.updated_at);
                          const spreadPct = sell > 0 ? (((buyback - sell) / sell) * 100).toFixed(1) : '0.0';
                          const savedDenoms = denominationPrices[b.id] || {};
                          const savedBbDenoms = denominationBuybackPrices[b.id] || {};
                          const denomCount = DENOMINATIONS.filter((w) => Number(savedDenoms[w]) > 0).length;
                          const isExpanded = b.is_serialized && expandedPriceBrand === b.id;

                          return (
                            <React.Fragment key={b.id}>
                              <tr className="text-[10px] hover:bg-slate-50/60">
                                <td className="py-2.5 px-2 min-w-0">
                                  <button
                                    type="button"
                                    onClick={() => b.is_serialized && setExpandedPriceBrand(isExpanded ? null : b.id)}
                                    className={`w-full text-left ${b.is_serialized ? 'cursor-pointer' : 'cursor-default'}`}
                                  >
                                    <div className="flex items-center gap-1 min-w-0">
                                      <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: b.color }} />
                                      <span className="font-bold text-slate-900 truncate">{b.short_label || b.label}</span>
                                      {b.is_serialized && (
                                        <span className="text-[8px] font-semibold px-1 py-0.5 rounded bg-slate-100 text-slate-500 shrink-0">
                                          {denomCount > 0 ? `${denomCount}/${DENOMINATIONS.length}` : 'Seri'}
                                        </span>
                                      )}
                                    </div>
                                    {brandUpdatedText && (
                                      <p className="text-[8px] text-slate-400 truncate mt-0.5 pl-3">
                                        {brandUpdatedText}
                                      </p>
                                    )}
                                  </button>
                                </td>
                                {isExpanded ? (
                                  <td colSpan={3} className="py-2.5 px-1 text-right text-[9px] text-slate-400 italic">
                                    Rincian pecahan di bawah ↓
                                  </td>
                                ) : (
                                  <>
                                    <td className="py-2.5 px-1 text-right font-semibold text-slate-800 whitespace-nowrap">
                                      {displayRupiahShort(sell)}/gr
                                    </td>
                                    <td className="py-2.5 px-1 text-right font-bold text-emerald-700 whitespace-nowrap">
                                      {displayRupiahShort(buyback)}/gr
                                    </td>
                                    <td className="py-2.5 px-1 text-right text-[9px] font-medium text-slate-500 whitespace-nowrap">
                                      {spreadPct}%
                                    </td>
                                  </>
                                )}
                                <td className="py-2.5 px-1.5 text-right whitespace-nowrap">
                                  <button
                                    type="button"
                                    onClick={() => openEditPriceModal(b)}
                                    className="inline-flex items-center gap-0.5 px-1.5 py-1 rounded-lg text-[9px] font-bold bg-slate-900 hover:bg-slate-800 text-white"
                                  >
                                    <Icons.Edit size={9} /> Edit
                                  </button>
                                </td>
                              </tr>
                              {isExpanded && (
                                <tr className="bg-slate-50/80">
                                  <td colSpan={5} className="px-2 py-2.5">
                                    <div className="flex items-center justify-between gap-2 mb-2 text-[10px]">
                                      <span className="font-bold text-slate-700 truncate">
                                        {b.label} • API {denomCount}/{DENOMINATIONS.length} pecahan
                                      </span>
                                      <span className="text-[9px] text-slate-400 shrink-0">~ = estimasi</span>
                                    </div>
                                    <div className="bg-white border border-slate-200/80 rounded-xl overflow-hidden">
                                      <table className="w-full table-fixed text-left border-collapse">
                                        <thead>
                                          <tr className="border-b border-slate-100 bg-slate-50 text-[9px] font-bold text-slate-500 uppercase">
                                            <th className="py-1.5 px-1.5 w-[18%]">Pecahan</th>
                                            <th className="py-1.5 px-1 text-right w-[32%]">Jual / Keping</th>
                                            <th className="py-1.5 px-1 text-right w-[32%]">Buyback</th>
                                            <th className="py-1.5 px-1.5 text-right w-[18%]">Spread</th>
                                          </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-100 text-[10px]">
                                          {DENOMINATIONS.map((w) => {
                                            const exactSell = Number(savedDenoms[w]) || 0;
                                            const isSellEstimated = !(exactSell > 0) && sell > 0;
                                            const sellDenom = exactSell > 0 ? exactSell : isSellEstimated ? sell * w : 0;

                                            const exactBb = Number(savedBbDenoms[w]) || 0;
                                            const isBbEstimated = !(exactBb > 0) && buyback > 0;
                                            const buybackDenom = exactBb > 0 ? exactBb : isBbEstimated ? buyback * w : 0;

                                            const denomSpread =
                                              sellDenom > 0 && buybackDenom > 0
                                                ? `${isSellEstimated || isBbEstimated ? '~' : ''}${(((buybackDenom - sellDenom) / sellDenom) * 100).toFixed(1)}%`
                                                : '-';

                                            return (
                                              <tr key={w}>
                                                <td className="py-1.5 px-1.5 font-bold text-slate-700 whitespace-nowrap">{w} gr</td>
                                                <td
                                                  className={`py-1.5 px-1 text-right whitespace-nowrap tabular-nums ${
                                                    sellDenom > 0
                                                      ? isSellEstimated
                                                        ? 'italic text-slate-500 font-medium'
                                                        : 'font-semibold text-slate-900'
                                                      : 'text-slate-400'
                                                  }`}
                                                >
                                                  {sellDenom > 0 ? `${isSellEstimated ? '~' : ''}${displayRupiahShort(sellDenom, 3)}` : '-'}
                                                </td>
                                                <td
                                                  className={`py-1.5 px-1 text-right whitespace-nowrap tabular-nums ${
                                                    buybackDenom > 0
                                                      ? isBbEstimated
                                                        ? 'italic text-emerald-700/90 font-semibold'
                                                        : 'font-bold text-emerald-700'
                                                      : 'text-slate-400'
                                                  }`}
                                                >
                                                  {buybackDenom > 0 ? `${isBbEstimated ? '~' : ''}${displayRupiahShort(buybackDenom, 3)}` : '-'}
                                                </td>
                                                <td
                                                  className={`py-1.5 px-1.5 text-right text-[9px] whitespace-nowrap ${
                                                    isSellEstimated || isBbEstimated ? 'italic text-slate-400' : 'font-medium text-slate-500'
                                                  }`}
                                                >
                                                  {denomSpread}
                                                </td>
                                              </tr>
                                            );
                                          })}
                                        </tbody>
                                      </table>
                                    </div>
                                  </td>
                                </tr>
                              )}
                            </React.Fragment>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
            </>
          )}
        </main>

        {/* BOTTOM NAV TETAP */}
        <nav className="shrink-0 bg-white border-t border-slate-200 px-3 pt-2 safe-bottom flex items-center justify-around z-20">
          {[
            { id: 'beranda', label: 'Beranda', icon: Icons.Home },
            { id: 'riwayat', label: 'Riwayat', icon: Icons.History },
          ].map((item) => {
            const IconComp = item.icon;
            const active = activeTab === item.id;
            return (
              <button key={item.id} onClick={() => setActiveTab(item.id)} className={`flex flex-col items-center gap-1 px-3 py-1 rounded-xl ${active ? 'text-amber-600' : 'text-slate-400'}`}>
                <IconComp size={20} />
                <span className="text-[10px] font-bold">{item.label}</span>
              </button>
            );
          })}

          <button onClick={() => { resetForm(); setIsModalOpen(true); }} className="-mt-6 w-14 h-14 rounded-full bg-slate-900 text-white shadow-lg flex items-center justify-center border-4 border-[#f8fafc] active:scale-95 transition-transform shrink-0">
            <Icons.Plus size={24} />
          </button>

          {[
            { id: 'zakat', label: 'Zakat', icon: Icons.ShieldCheck },
            { id: 'harga', label: 'Harga', icon: Icons.TrendingUp },
          ].map((item) => {
            const IconComp = item.icon;
            const active = activeTab === item.id;
            return (
              <button key={item.id} onClick={() => setActiveTab(item.id)} className={`flex flex-col items-center gap-1 px-3 py-1 rounded-xl ${active ? 'text-amber-600' : 'text-slate-400'}`}>
                <IconComp size={20} />
                <span className="text-[10px] font-bold">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* MODAL EDIT HARGA & PECAHAN */}
        {editingPriceBrand && (
          <div className="fixed sm:absolute inset-0 bg-slate-900/50 z-50 flex items-center justify-center p-4">
            <form onSubmit={handleSavePriceModal} className="bg-white rounded-2xl p-5 w-full max-w-sm shadow-xl space-y-3.5 max-h-[88dvh] overflow-y-auto">
              <div className="flex items-center justify-between">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: editingPriceBrand.color }} />
                    <h3 className="text-sm font-bold text-slate-900 truncate">Edit Harga {editingPriceBrand.label}</h3>
                  </div>
                  {prices[editingPriceBrand.id]?.updated_at && (
                    <p className="text-[10px] text-slate-400 mt-0.5 pl-4">
                      Terakhir diperbarui: {formatDateTimeShort(prices[editingPriceBrand.id].updated_at)}
                    </p>
                  )}
                </div>
                <button type="button" onClick={() => setEditingPriceBrand(null)} className="p-1 rounded-full bg-slate-100 text-slate-500 shrink-0">
                  <Icons.X size={16} />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <label className="block">
                  <span className="text-[11px] font-medium text-slate-500">Jual / gr (Rp)</span>
                  <input
                    type="number"
                    value={editSellPrice}
                    onChange={(e) => setEditSellPrice(e.target.value)}
                    className="mt-1 w-full px-3 py-2 text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </label>
                <label className="block">
                  <span className="text-[11px] font-medium text-slate-500">Buyback / gr (Rp)</span>
                  <input
                    type="number"
                    value={editBuybackPrice}
                    onChange={(e) => setEditBuybackPrice(e.target.value)}
                    className="mt-1 w-full px-3 py-2 text-xs font-bold bg-emerald-50/60 border border-emerald-200 rounded-xl text-emerald-900"
                  />
                </label>
              </div>

              {editingPriceBrand.is_serialized && (
                <div className="pt-2 border-t border-slate-100 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] font-bold text-slate-700">Harga Jual per Keping (selain 1 gr)</p>
                    <button
                      type="button"
                      onClick={handleResetDenomsToEstimate}
                      className="text-[10px] font-bold text-amber-600 hover:underline"
                    >
                      Reset Est.
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {DENOMINATIONS.filter((w) => w !== 1).map((w) => {
                      const val = editDenoms[w] ?? '';
                      const src = editDenomSources[w] || 'empty';
                      const badgeClass =
                        src === 'api'
                          ? 'bg-emerald-100 text-emerald-700'
                          : src === 'manual'
                            ? 'bg-amber-100 text-amber-700'
                            : src === 'est'
                              ? 'bg-slate-200 text-slate-600'
                              : 'bg-slate-100 text-slate-400';
                      const badgeText =
                        src === 'api' ? 'API' : src === 'manual' ? 'Edit' : src === 'est' ? 'Est.' : '-';

                      return (
                        <div key={w} className="bg-slate-50 border border-slate-200/80 rounded-lg p-1.5">
                          <div className="flex items-center justify-between text-[9px] text-slate-500 mb-1">
                            <span className="font-bold text-slate-700">{w} gr</span>
                            <span className={`text-[8px] font-bold px-1 rounded ${badgeClass}`}>
                              {badgeText}
                            </span>
                          </div>
                          <input
                            type="number"
                            placeholder="Rp"
                            value={val}
                            onChange={(e) => {
                              const rawStr = e.target.value;
                              const parsed = parseFloat(rawStr);
                              setEditDenoms((prev) => ({
                                ...prev,
                                [w]: rawStr === '' || Number.isNaN(parsed) ? '' : parsed,
                              }));
                              setEditDenomSources((prev) => ({
                                ...prev,
                                [w]: rawStr === '' || Number.isNaN(parsed) || parsed <= 0 ? 'empty' : 'manual',
                              }));
                            }}
                            className="w-full px-1.5 py-1 text-[11px] font-semibold bg-white border border-slate-200 rounded"
                          />
                        </div>
                      );
                    })}
                  </div>

                  <div className="pt-1.5 space-y-1.5">
                    <p className="text-[11px] font-bold text-emerald-800">Buyback per Keping (opsional, selain 1 gr)</p>
                    <div className="grid grid-cols-2 gap-1.5">
                      {DENOMINATIONS.filter((w) => w !== 1).map((w) => {
                        const val = editBuybackDenoms[w] ?? '';
                        const src = editBuybackDenomSources[w] || 'empty';
                        const badgeClass =
                          src === 'api'
                            ? 'bg-emerald-100 text-emerald-700'
                            : src === 'manual'
                              ? 'bg-amber-100 text-amber-700'
                              : src === 'est'
                                ? 'bg-slate-200 text-slate-600'
                                : 'bg-slate-100 text-slate-400';
                        const badgeText =
                          src === 'api' ? 'API' : src === 'manual' ? 'Edit' : src === 'est' ? 'Est.' : '-';

                        return (
                          <div key={`bb-${w}`} className="bg-emerald-50/40 border border-emerald-200/70 rounded-lg p-1.5">
                            <div className="flex items-center justify-between text-[9px] text-slate-500 mb-1">
                              <span className="font-bold text-slate-700">{w} gr</span>
                              <span className={`text-[8px] font-bold px-1 rounded ${badgeClass}`}>
                                {badgeText}
                              </span>
                            </div>
                            <input
                              type="number"
                              placeholder="Rp"
                              value={val}
                              onChange={(e) => {
                                const rawStr = e.target.value;
                                const parsed = parseFloat(rawStr);
                                setEditBuybackDenoms((prev) => ({
                                  ...prev,
                                  [w]: rawStr === '' || Number.isNaN(parsed) ? '' : parsed,
                                }));
                                setEditBuybackDenomSources((prev) => ({
                                  ...prev,
                                  [w]: rawStr === '' || Number.isNaN(parsed) || parsed <= 0 ? 'empty' : 'manual',
                                }));
                              }}
                              className="w-full px-1.5 py-1 text-[11px] font-semibold bg-white border border-emerald-200 rounded"
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              <div className="flex gap-2 pt-2">
                <button type="button" onClick={() => setEditingPriceBrand(null)} className="flex-1 py-2.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-700">
                  Batal
                </button>
                <button type="submit" disabled={savingPriceModal} className="flex-1 py-2.5 rounded-xl text-xs font-bold bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white">
                  {savingPriceModal ? 'Menyimpan...' : 'Simpan Perubahan'}
                </button>
              </div>
            </form>
          </div>
        )}

        {isModalOpen && (
          <div className="fixed sm:absolute inset-0 bg-slate-900/50 z-40 flex items-end justify-center">
            <div className="bg-white w-full max-w-md rounded-t-3xl p-5 safe-top safe-bottom max-h-[92dvh] overflow-y-auto shadow-2xl">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-bold text-slate-900">Catat Transaksi Emas</h2>
                <button onClick={() => setIsModalOpen(false)} className="p-1.5 rounded-full bg-slate-100 text-slate-500">
                  <Icons.X size={18} />
                </button>
              </div>

              <form onSubmit={handleAddTransaction} className="space-y-4">
                <div className="grid grid-cols-2 gap-2">
                  {TX_TYPES.map((t) => (
                    <button
                      type="button"
                      key={t.id}
                      onClick={() => {
                        setFormType(t.id);
                        setSelectedItemIds([]);
                      }}
                      className={`py-2 px-3 rounded-xl text-xs font-bold border transition ${formType === t.id ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200'}`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-[11px] font-bold text-slate-700 flex items-center gap-1">
                      <Icons.User size={12} /> Pemilik Emas
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setShowAddOwner(!showAddOwner);
                        setOwnerError('');
                      }}
                      className="text-[11px] font-bold text-amber-600"
                    >
                      {showAddOwner ? 'Batal' : '+ Tambah Pemilik'}
                    </button>
                  </div>
                  {showAddOwner ? (
                    <div className="space-y-1">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="misal: Anak 2 / Ibu"
                          value={newOwnerInput}
                          onChange={(e) => {
                            setNewOwnerInput(e.target.value);
                            if (ownerError) setOwnerError('');
                          }}
                          className={`flex-1 px-3 py-2 text-xs bg-slate-50 border rounded-xl focus:outline-none ${ownerError ? 'border-rose-500' : 'border-slate-200'}`}
                        />
                        <button type="button" onClick={handleAddOwner} className="px-3 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white">
                          Simpan
                        </button>
                      </div>
                      {ownerError && (
                        <p className="text-[11px] font-semibold text-rose-600 flex items-center gap-1">
                          <Icons.AlertCircle size={12} /> {ownerError}
                        </p>
                      )}
                    </div>
                  ) : (
                    <div className="flex gap-1.5 overflow-x-auto pb-0.5">
                      {owners.map((o) => (
                        <button
                          type="button"
                          key={o.id}
                          onClick={() => {
                            setFormOwnerId(o.id);
                            setOwnerError('');
                            setSelectedItemIds([]);
                          }}
                          className={`px-3 py-1.5 rounded-full text-xs font-bold border shrink-0 transition ${formOwnerId === o.id ? 'bg-slate-900 text-white border-slate-900' : 'bg-slate-50 text-slate-600 border-slate-200'}`}
                        >
                          {o.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-[11px] font-bold text-slate-700 flex items-center gap-1">
                      <Icons.Coins size={12} /> Brand / Jenis Emas
                    </label>
                    <button
                      type="button"
                      onClick={openManageBrands}
                      className="text-[11px] font-bold text-amber-600 flex items-center gap-1"
                    >
                      <Icons.Edit size={11} /> Kelola
                    </button>
                  </div>
                  <div className="flex gap-1.5 overflow-x-auto pb-1">
                    {brands.map((b) => (
                      <button
                        type="button"
                        key={b.id}
                        onClick={() => {
                          setFormBrandId(b.id);
                          setSelectedItemIds([]);
                        }}
                        className={`px-3 py-1.5 rounded-full text-xs font-bold border shrink-0 transition ${formBrandId === b.id ? 'bg-amber-500 text-white border-amber-500' : 'bg-white text-slate-600 border-slate-200'}`}
                      >
                        {b.label}
                      </button>
                    ))}
                  </div>
                </div>

                {brandMetaForm.is_serialized ? (
                  isOutTx ? (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="text-[11px] font-bold text-slate-700">Pilih Keping ({getOwnerName(formOwnerId)})</label>
                        <span className="text-[11px] font-bold text-amber-600">{formatGram(effectiveFormWeight)} gr dipilih</span>
                      </div>
                      {availableItemsForBrand.length === 0 ? (
                        <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-500 text-center">
                          Tidak ada keping {brandMetaForm.label} milik {getOwnerName(formOwnerId)} yang aktif.
                        </div>
                      ) : (
                        <div className="space-y-1.5 max-h-44 overflow-y-auto pr-1">
                          {availableItemsForBrand.map((it) => {
                            const checked = selectedItemIds.includes(it.id);
                            const currentBb = getItemBuybackValue(it);
                            const estPL = Number(it.acquisition_cost) > 0 ? currentBb - Number(it.acquisition_cost) : null;
                            return (
                              <button
                                type="button"
                                key={it.id}
                                onClick={() => toggleSelectItem(it.id)}
                                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl border text-left transition ${checked ? 'bg-amber-50 border-amber-500 text-amber-950' : 'bg-white border-slate-200 text-slate-700'}`}
                              >
                                <div>
                                  <p className="text-xs font-mono font-bold">{it.serial_number || 'Tanpa No. Seri'}</p>
                                  <p className="text-[10px] text-slate-500">
                                    {formatDateIndo(it.acquired_date)} • {Number(it.acquisition_cost) > 0 ? `Modal ${displayRupiahShort(it.acquisition_cost)}` : 'Hadiah'}
                                  </p>
                                </div>
                                <div className="text-right">
                                  <p className="text-xs font-bold">{formatGram(it.weight_gram)} gr</p>
                                  {estPL !== null && (
                                    <p className={`text-[10px] font-semibold ${estPL >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                                      {estPL >= 0 ? '+' : ''}{displayRupiahShort(estPL)}
                                    </p>
                                  )}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="text-[11px] font-bold text-slate-700">Daftar Keping ({formPieces.length})</label>
                        <button type="button" onClick={addPieceRow} className="text-[11px] font-bold text-amber-600 flex items-center gap-1">
                          <Icons.Plus size={12} /> Tambah Keping
                        </button>
                      </div>
                      <div className="space-y-2 max-h-44 overflow-y-auto pr-1">
                        {formPieces.map((p, idx) => (
                          <div key={idx} className="flex gap-2 items-center">
                            <input
                              type="number"
                              step="any"
                              placeholder="Gram"
                              value={p.weight}
                              onChange={(e) => updatePieceRow(idx, 'weight', e.target.value)}
                              className="w-24 px-3 py-2 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl"
                            />
                            <input
                              type="text"
                              placeholder="No. Seri (opsional)"
                              value={p.serial}
                              onChange={(e) => updatePieceRow(idx, 'serial', e.target.value)}
                              className="flex-1 px-3 py-2 text-xs font-mono bg-slate-50 border border-slate-200 rounded-xl"
                            />
                            {formPieces.length > 1 && (
                              <button type="button" onClick={() => removePieceRow(idx)} className="p-2 text-slate-400 hover:text-rose-500">
                                <Icons.X size={14} />
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                      <p className="text-[11px] text-slate-500 text-right">
                        Total berat: <strong>{formatGram(effectiveFormWeight)} gr</strong>
                      </p>
                    </div>
                  )
                ) : (
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-[11px] font-medium text-slate-500">Berat (gram)</label>
                      {isOutTx && (
                        <span className="text-[10px] font-semibold text-slate-500">
                          Saldo {getOwnerName(formOwnerId)}: {formatGram(Math.max(0, getBulkBalanceForOwner(formBrandId, formOwnerId)))} gr
                        </span>
                      )}
                    </div>
                    <input
                      type="number"
                      step="any"
                      placeholder="contoh: 1.5"
                      value={formWeight}
                      onChange={(e) => setFormWeight(e.target.value)}
                      className="w-full px-3 py-2.5 text-sm font-semibold bg-slate-50 border border-slate-200 rounded-xl"
                    />
                  </div>
                )}

                <div>
                  <label className="text-[11px] font-medium text-slate-500 block mb-1">
                    Total Rupiah {isGiftTx && <span className="text-slate-400">(opsional untuk hadiah)</span>}
                  </label>
                  <input
                    type="number"
                    placeholder={isGiftTx ? 'Kosongkan jika tidak tahu' : 'contoh: 2250000'}
                    value={formTotal}
                    onChange={(e) => setFormTotal(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm font-semibold bg-slate-50 border border-slate-200 rounded-xl"
                  />
                  {formTotal !== '' && Number(formTotal) > 0 && (
                    <p className="text-[11px] font-semibold text-emerald-700 mt-1">= {formatRupiah(formTotal)}</p>
                  )}
                </div>

                <div className="flex items-center justify-between px-3 py-2 bg-slate-50 border border-slate-200/80 rounded-xl">
                  <span className="text-[11px] text-slate-500">Harga per gram (otomatis)</span>
                  <span className="text-xs font-bold text-slate-900">{formatRupiah(calculatedUnitPrice)}</span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] font-medium text-slate-500 block mb-1">Tanggal</label>
                    <input type="date" value={formDate} onChange={(e) => setFormDate(e.target.value)} className="w-full px-3 py-2 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl" />
                  </div>
                  <div>
                    <label className="text-[11px] font-medium text-slate-500 block mb-1">Catatan</label>
                    <input type="text" placeholder="Opsional" value={formNotes} onChange={(e) => setFormNotes(e.target.value)} className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl" />
                  </div>
                </div>

                <button type="submit" disabled={saving} className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-600 disabled:opacity-60 text-white font-bold text-sm shadow-sm transition">
                  {saving ? 'Menyimpan...' : 'Simpan Transaksi'}
                </button>
              </form>
            </div>
          </div>
        )}

        {isManageBrandsOpen && (
          <div className="fixed sm:absolute inset-0 bg-slate-900/50 z-50 flex items-center justify-center p-5">
            <div className="bg-white rounded-2xl p-5 w-full max-w-xs shadow-xl space-y-3 max-h-[85dvh] overflow-y-auto">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900">Kelola Brand / Jenis Emas</h3>
                <button
                  onClick={() => {
                    setIsManageBrandsOpen(false);
                    setRenamingBrandId(null);
                    setManageBrandError('');
                  }}
                  className="p-1 rounded-full bg-slate-100 text-slate-500"
                >
                  <Icons.X size={16} />
                </button>
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Brand yang masih memiliki emas/transaksi tidak dapat dihapus, hanya dapat diubah namanya.
              </p>

              <div className="p-3 bg-amber-50/70 border border-amber-200/80 rounded-xl space-y-2">
                <p className="text-[11px] font-bold text-amber-900">Tambah Brand Baru</p>
                <input
                  type="text"
                  value={newBrandName}
                  onChange={(e) => {
                    setNewBrandName(e.target.value);
                    if (manageBrandError) setManageBrandError('');
                  }}
                  placeholder="misal: Galeri 24 / Hartadinata"
                  className="w-full px-3 py-1.5 text-xs bg-white border border-amber-300 rounded-lg focus:outline-none"
                />
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => setNewBrandSerialized(true)}
                    className={`py-1.5 px-2 rounded-lg text-[10px] font-bold border transition ${newBrandSerialized ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200'}`}
                  >
                    Per Keping + Seri
                  </button>
                  <button
                    type="button"
                    onClick={() => setNewBrandSerialized(false)}
                    className={`py-1.5 px-2 rounded-lg text-[10px] font-bold border transition ${!newBrandSerialized ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200'}`}
                  >
                    Saldo Gram
                  </button>
                </div>
                <button
                  type="button"
                  onClick={handleAddBrand}
                  className="w-full py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-white"
                >
                  + Tambah Brand
                </button>
              </div>

              {manageBrandError && (
                <p className="text-[11px] font-semibold text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2 flex items-start gap-1.5">
                  <Icons.AlertCircle size={13} className="shrink-0 mt-0.5" />
                  <span>{manageBrandError}</span>
                </p>
              )}

              <div className="space-y-2">
                {brands.map((b) => {
                  const usage = getBrandUsage(b.id);
                  const canDelete = brands.length > 1 && !usage.hasData;
                  const isEditing = renamingBrandId === b.id;

                  return (
                    <div key={b.id} className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl">
                      {isEditing ? (
                        <div className="space-y-2">
                          <input
                            type="text"
                            value={renameBrandInput}
                            onChange={(e) => {
                              setRenameBrandInput(e.target.value);
                              if (manageBrandError) setManageBrandError('');
                            }}
                            className="w-full px-3 py-1.5 text-xs font-semibold bg-white border border-amber-400 rounded-lg focus:outline-none"
                            autoFocus
                          />
                          <div className="flex gap-1.5">
                            <button type="button" onClick={() => setRenamingBrandId(null)} className="flex-1 py-1.5 rounded-lg text-[11px] font-bold bg-slate-200 text-slate-700">Batal</button>
                            <button type="button" onClick={() => handleRenameBrand(b.id)} className="flex-1 py-1.5 rounded-lg text-[11px] font-bold bg-slate-900 text-white">Simpan</button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between gap-2">
                          <div className="min-w-0 flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: b.color }} />
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-slate-900 truncate">{b.label}</p>
                              <p className="text-[10px] text-slate-500">
                                {b.is_serialized ? 'No. Seri' : 'Saldo Gram'} • {usage.hasData ? `${usage.txCount} tx (terkunci)` : 'kosong'}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => {
                                setRenamingBrandId(b.id);
                                setRenameBrandInput(b.label);
                                setManageBrandError('');
                              }}
                              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200/70"
                            >
                              <Icons.Edit size={14} />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteBrand(b.id)}
                              disabled={!canDelete}
                              className={`p-1.5 rounded-lg transition ${canDelete ? 'text-rose-500 hover:bg-rose-100' : 'text-slate-300 cursor-not-allowed'}`}
                            >
                              <Icons.Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {isManageOwnersOpen && (
          <div className="fixed sm:absolute inset-0 bg-slate-900/50 z-50 flex items-center justify-center p-5">
            <div className="bg-white rounded-2xl p-5 w-full max-w-xs shadow-xl space-y-3 max-h-[85dvh] overflow-y-auto">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900">Kelola Pemilik</h3>
                <button
                  onClick={() => {
                    setIsManageOwnersOpen(false);
                    setRenamingOwnerId(null);
                    setManageOwnerError('');
                  }}
                  className="p-1 rounded-full bg-slate-100 text-slate-500"
                >
                  <Icons.X size={16} />
                </button>
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Pemilik yang masih memiliki emas/transaksi tidak dapat dihapus, hanya dapat diubah namanya.
              </p>

              {manageOwnerError && (
                <p className="text-[11px] font-semibold text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2 flex items-start gap-1.5">
                  <Icons.AlertCircle size={13} className="shrink-0 mt-0.5" />
                  <span>{manageOwnerError}</span>
                </p>
              )}

              <div className="space-y-2">
                {owners.map((owner) => {
                  const usage = getOwnerUsage(owner.id);
                  const canDelete = owners.length > 1 && !usage.hasData;
                  const isEditing = renamingOwnerId === owner.id;

                  return (
                    <div key={owner.id} className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl">
                      {isEditing ? (
                        <div className="space-y-2">
                          <input
                            type="text"
                            value={renameInput}
                            onChange={(e) => {
                              setRenameInput(e.target.value);
                              if (manageOwnerError) setManageOwnerError('');
                            }}
                            className="w-full px-3 py-1.5 text-xs font-semibold bg-white border border-amber-400 rounded-lg focus:outline-none"
                            autoFocus
                          />
                          <div className="flex gap-1.5">
                            <button type="button" onClick={() => setRenamingOwnerId(null)} className="flex-1 py-1.5 rounded-lg text-[11px] font-bold bg-slate-200 text-slate-700">Batal</button>
                            <button type="button" onClick={() => handleRenameOwner(owner.id)} className="flex-1 py-1.5 rounded-lg text-[11px] font-bold bg-slate-900 text-white">Simpan</button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-slate-900 truncate">{owner.name}</p>
                            <p className="text-[10px] text-slate-500">
                              {usage.hasData ? `${usage.txCount} transaksi • terkunci` : 'Kosong • bisa dihapus'}
                            </p>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => {
                                setRenamingOwnerId(owner.id);
                                setRenameInput(owner.name);
                                setManageOwnerError('');
                              }}
                              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200/70"
                            >
                              <Icons.Edit size={14} />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteOwner(owner.id)}
                              disabled={!canDelete}
                              className={`p-1.5 rounded-lg transition ${canDelete ? 'text-rose-500 hover:bg-rose-100' : 'text-slate-300 cursor-not-allowed'}`}
                            >
                              <Icons.Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {deleteConfirmId && (
          <div className="fixed sm:absolute inset-0 bg-slate-900/50 z-50 flex items-center justify-center p-5">
            <div className="bg-white rounded-2xl p-5 w-full max-w-xs shadow-xl space-y-3">
              <h3 className="text-sm font-bold text-slate-900">Hapus transaksi ini?</h3>
              <p className="text-xs text-slate-500">Catatan akan dihapus permanen dari database Supabase.</p>
              <div className="flex gap-2 pt-2">
                <button onClick={() => setDeleteConfirmId(null)} className="flex-1 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-700">Batal</button>
                <button onClick={() => handleDeleteTransaction(deleteConfirmId)} className="flex-1 py-2 rounded-xl text-xs font-bold bg-rose-600 text-white">Hapus</button>
              </div>
            </div>
          </div>
        )}

        {editingTx && (
          <div className="fixed sm:absolute inset-0 bg-slate-900/50 z-50 flex items-center justify-center p-5">
            <form onSubmit={handleSaveEdit} className="bg-white rounded-2xl p-5 w-full max-w-xs shadow-xl space-y-3 max-h-[85dvh] overflow-y-auto">
              <h3 className="text-sm font-bold text-slate-900">Edit Detail Transaksi</h3>

              <div>
                <label className="text-[11px] font-medium text-slate-500 block mb-1">Pemilik</label>
                <select
                  value={editOwnerId}
                  onChange={(e) => setEditOwnerId(e.target.value)}
                  className="w-full px-3 py-2 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl"
                >
                  {owners.map((o) => (
                    <option key={o.id} value={o.id}>{o.name}</option>
                  ))}
                </select>
              </div>

              {Object.keys(editSerials).length > 0 && (
                <div className="space-y-2">
                  <label className="text-[11px] font-medium text-slate-500 block">Nomor Seri Keping</label>
                  {Object.keys(editSerials).map((itemId, idx) => (
                    <input
                      key={itemId}
                      type="text"
                      value={editSerials[itemId]}
                      onChange={(e) => setEditSerials((prev) => ({ ...prev, [itemId]: e.target.value }))}
                      placeholder={`No. seri keping #${idx + 1}`}
                      className="w-full px-3 py-2 text-xs font-mono bg-slate-50 border border-slate-200 rounded-xl"
                    />
                  ))}
                </div>
              )}

              <div>
                <label className="text-[11px] font-medium text-slate-500 block mb-1">Catatan</label>
                <input
                  type="text"
                  value={editNotes}
                  onChange={(e) => setEditNotes(e.target.value)}
                  placeholder="Tambahkan catatan..."
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button type="button" onClick={() => setEditingTx(null)} className="flex-1 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-700">Batal</button>
                <button type="submit" className="flex-1 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white">Simpan</button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
