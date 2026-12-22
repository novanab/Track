import { useEffect, useMemo, useState } from 'react';
import { RefreshCw, Save, Check, Settings2 } from 'lucide-react';

const formatRupiah = (value) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);

const dotColor = (code) => {
  switch (code) {
    case 'ANTAM':
      return 'bg-amber-500';
    case 'UBS':
      return 'bg-yellow-500';
    case 'PEGADAIAN_DIGITAL':
      return 'bg-emerald-500';
    case 'GALERI_24':
      return 'bg-sky-500';
    case 'LOTUS_ARCHI':
      return 'bg-violet-500';
    case 'WARIS_SAMPOERNA':
      return 'bg-rose-500';
    default:
      return 'bg-slate-400';
  }
};

export default function CompactPriceList({
  items = [],
  onSaveOne,
  onSaveAll,
  onSyncApi,
  onManageBrands,
  syncing = false,
}) {
  const [drafts, setDrafts] = useState({});
  const [savingCode, setSavingCode] = useState(null);
  const [savingAll, setSavingAll] = useState(false);

  // Sinkronkan draft saat data dari database / hasil Sync API berubah
  useEffect(() => {
    const next = {};
    for (const item of items) {
      next[item.code] = {
        sell_price: String(item.sell_price ?? ''),
        buyback_price: String(item.buyback_price ?? ''),
      };
    }
    setDrafts(next);
  }, [items]);

  const dirtyItems = useMemo(() => {
    return items.filter((item) => {
      const d = drafts[item.code];
      if (!d) return false;
      return (
        Number(d.sell_price) !== Number(item.sell_price) ||
        Number(d.buyback_price) !== Number(item.buyback_price)
      );
    });
  }, [items, drafts]);

  const handleChange = (code, field, value) => {
    // Hanya terima angka
    const cleaned = value.replace(/[^\d]/g, '');
    setDrafts((prev) => ({
      ...prev,
      [code]: {
        ...prev[code],
        [field]: cleaned,
      },
    }));
  };

  const handleSaveRow = async (item) => {
    const d = drafts[item.code];
    if (!d) return;
    if (d.sell_price === '' || d.buyback_price === '') return;
    setSavingCode(item.code);
    try {
      await onSaveOne({
        ...item,
        sell_price: Number(d.sell_price),
        buyback_price: Number(d.buyback_price),
      });
    } finally {
      setSavingCode(null);
    }
  };

  const handleSaveBulk = async () => {
    const validDirty = dirtyItems.filter((item) => {
      const d = drafts[item.code];
      return d && d.sell_price !== '' && d.buyback_price !== '';
    });
    if (validDirty.length === 0) return;
    setSavingAll(true);
    try {
      const payload = validDirty.map((item) => ({
        ...item,
        sell_price: Number(drafts[item.code].sell_price),
        buyback_price: Number(drafts[item.code].buyback_price),
      }));
      await onSaveAll(payload);
    } finally {
      setSavingAll(false);
    }
  };

  return (
    <div className="space-y-3 pb-28">
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Harga Emas</h2>
          <p className="text-xs text-slate-500">
            Ubah nilai pada baris lalu simpan yang berubah.
          </p>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onSyncApi}
            disabled={syncing}
            className="inline-flex items-center gap-1.5 rounded-full bg-amber-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-600 disabled:opacity-60"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${syncing ? 'animate-spin' : ''}`} />
            {syncing ? 'Sync...' : 'Sync API'}
          </button>
          <button
            type="button"
            onClick={onManageBrands}
            className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            <Settings2 className="h-3.5 w-3.5" />
            Kelola
          </button>
        </div>
      </div>

      {/* Daftar Baris Ringkas */}
      <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200/80 bg-white shadow-sm overflow-hidden">
        {/* Label Kolom */}
        <div className="grid grid-cols-12 items-center gap-2 px-3 py-2 text-[11px] font-medium text-slate-400 bg-slate-50/70">
          <div className="col-span-4">Brand</div>
          <div className="col-span-3 text-right">Jual /gr</div>
          <div className="col-span-3 text-right">Buyback /gr</div>
          <div className="col-span-2 text-right">Aksi</div>
        </div>

        {items.map((item) => {
          const d = drafts[item.code] || { sell_price: '', buyback_price: '' };
          const isDirty = dirtyItems.some((x) => x.code === item.code);
          const isSaving = savingCode === item.code;

          return (
            <div
              key={item.id || item.code}
              className={`grid grid-cols-12 items-center gap-2 px-3 py-2.5 transition-colors ${
                isDirty ? 'bg-amber-50/60' : 'bg-white'
              }`}
            >
              {/* Brand + metadata sumber & tanggal */}
              <div className="col-span-4 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span
                    className={`h-2 w-2 shrink-0 rounded-full ${dotColor(item.code)}`}
                    style={item.color ? { backgroundColor: item.color } : undefined}
                  />
                  <span className="truncate text-xs font-semibold text-slate-900">
                    {item.name}
                  </span>
                </div>
                <div className="mt-0.5 flex flex-wrap items-center gap-1 text-[10px] text-slate-400">
                  {item.resource && (
                    <span className="rounded bg-slate-100 px-1 py-0.5 text-slate-500">
                      {item.resource}
                    </span>
                  )}
                  {item.source_updated_at && <span>{item.source_updated_at}</span>}
                </div>
              </div>

              {/* Input Harga Jual */}
              <div className="col-span-3">
                <input
                  type="text"
                  inputMode="numeric"
                  value={d.sell_price}
                  onChange={(e) => handleChange(item.code, 'sell_price', e.target.value)}
                  title={formatRupiah(d.sell_price)}
                  className="w-full rounded-lg border border-slate-200 bg-slate-50/70 px-2 py-1.5 text-right text-xs font-medium text-slate-900 outline-none focus:border-slate-400 focus:bg-white"
                />
              </div>

              {/* Input Harga Buyback */}
              <div className="col-span-3">
                <input
                  type="text"
                  inputMode="numeric"
                  value={d.buyback_price}
                  onChange={(e) => handleChange(item.code, 'buyback_price', e.target.value)}
                  title={formatRupiah(d.buyback_price)}
                  className="w-full rounded-lg border border-emerald-200 bg-emerald-50/60 px-2 py-1.5 text-right text-xs font-medium text-emerald-800 outline-none focus:border-emerald-400 focus:bg-white"
                />
              </div>

              {/* Tombol Simpan Baris */}
              <div className="col-span-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => handleSaveRow(item)}
                  disabled={!isDirty || isSaving}
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
                    isDirty
                      ? 'bg-slate-900 text-white hover:bg-slate-800'
                      : 'bg-slate-100 text-slate-400'
                  }`}
                  title={isDirty ? 'Simpan perubahan' : 'Sudah tersimpan'}
                >
                  {isDirty ? (
                    <Save className="h-3.5 w-3.5" />
                  ) : (
                    <Check className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Sticky Bulk Save Bar (muncul di atas bottom nav hanya saat ada perubahan) */}
      {dirtyItems.length > 0 && (
        <div className="fixed bottom-24 left-1/2 z-40 w-[calc(100%-2rem)] max-w-md -translate-x-1/2">
          <div className="flex items-center justify-between gap-3 rounded-2xl bg-slate-900 px-4 py-2.5 text-white shadow-lg">
            <span className="text-xs font-medium">
              {dirtyItems.length} brand belum disimpan
            </span>
            <button
              type="button"
              onClick={handleSaveBulk}
              disabled={savingAll}
              className="rounded-xl bg-amber-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-600 disabled:opacity-60"
            >
              {savingAll ? 'Menyimpan...' : 'Simpan Semua'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
