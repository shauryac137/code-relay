import { useState } from 'react';
import { Store, BadgeCheck, PhoneCall, Plus } from 'lucide-react';
import { INITIAL_LISTINGS } from '../data/mockData';

export default function MandiView() {
  const [listings, setListings] = useState(INITIAL_LISTINGS);
  const [category, setCategory] = useState('All');
  const [inquiryLot, setInquiryLot] = useState(null);
  const [form, setForm] = useState({
    title: '',
    seller: '',
    village: 'Rampur',
    category: 'Grains',
    quantity: '',
    price: '',
  });

  const categories = ['All', 'Grains', 'Vegetables', 'Dairy & SHG', 'Oils & Pulses'];

  const filtered = listings.filter(
    (item) => category === 'All' || item.category === category
  );

  const addListing = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.seller.trim()) return;
    setListings((prev) => [
      {
        id: `ml-${Date.now()}`,
        ...form,
        verified: true,
        phone: '+91 98230-11900',
      },
      ...prev,
    ]);
    setForm({
      title: '',
      seller: '',
      village: 'Rampur',
      category: 'Grains',
      quantity: '',
      price: '',
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-2xl border border-[#1C3A5E]/10 dark:border-slate-700 bg-white dark:bg-[#1E2A3A] p-5 shadow-sm">
        <div className="flex items-center gap-2.5">
          <Store className="h-6 w-6 text-[#E3914E]" />
          <div>
            <h2 className="text-lg font-bold text-[#1C3A5E] dark:text-white">
              Gaon Mandi Direct Produce Marketplace
            </h2>
            <p className="text-xs text-[#1C3A5E]/65 dark:text-slate-400">
              Zero-middleman farm & SHG lots verified by Panchayat cluster coordinators
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`min-h-[40px] rounded-xl px-3.5 text-xs font-bold cursor-pointer ${
                category === cat
                  ? 'bg-[#1C3A5E] text-white dark:bg-[#E3914E] dark:text-[#141E2B]'
                  : 'bg-[#F6F1E7] dark:bg-[#141E2B] text-[#1C3A5E] dark:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {inquiryLot && (
        <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/15 p-4 text-sm flex items-center justify-between gap-2">
          <span>
            Inquiry sent to <strong>{inquiryLot.seller}</strong> ({inquiryLot.village}) for{' '}
            <strong>{inquiryLot.title}</strong>. Direct phone: <strong>{inquiryLot.phone}</strong>
          </span>
          <button
            type="button"
            onClick={() => setInquiryLot(null)}
            className="text-xs font-bold underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-[#1C3A5E]/10 dark:border-slate-700 bg-white dark:bg-[#1E2A3A] p-5 shadow-sm flex flex-col justify-between space-y-3"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="rounded-lg bg-[#F6F1E7] dark:bg-[#141E2B] px-2.5 py-1 text-xs font-bold text-[#1C3A5E] dark:text-[#8FB8D9]">
                    {item.category}
                  </span>
                  {item.verified && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                      <BadgeCheck className="h-4 w-4" /> Verified Lot
                    </span>
                  )}
                </div>
                <h3 className="text-base font-bold text-[#1C3A5E] dark:text-white pt-1">
                  {item.title}
                </h3>
                <p className="text-xs text-[#1C3A5E]/70 dark:text-slate-300">
                  Seller: {item.seller} ({item.village})
                </p>
                <div className="flex items-center justify-between pt-2 text-sm">
                  <span className="font-semibold">Qty: {item.quantity}</span>
                  <span className="font-bold text-[#E3914E]">{item.price}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setInquiryLot(item)}
                className="min-h-[44px] w-full rounded-xl bg-[#1C3A5E] dark:bg-[#E3914E] text-white dark:text-[#141E2B] text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <PhoneCall className="h-4 w-4" /> Connect with Farmer
              </button>
            </div>
          ))}
        </div>

        {/* Post Produce Form */}
        <div className="xl:col-span-4 rounded-2xl border border-[#1C3A5E]/10 dark:border-slate-700 bg-white dark:bg-[#1E2A3A] p-5 shadow-sm space-y-3 h-fit">
          <div className="flex items-center gap-2">
            <Plus className="h-5 w-5 text-[#E3914E]" />
            <h3 className="text-base font-bold text-[#1C3A5E] dark:text-white">
              List Produce on Gaon Mandi
            </h3>
          </div>
          <form onSubmit={addListing} className="space-y-2.5">
            <input
              type="text"
              placeholder="Produce Title (e.g. Organic Turmeric)"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="min-h-[44px] w-full rounded-xl border border-[#1C3A5E]/15 dark:border-slate-600 bg-[#F6F1E7]/70 dark:bg-[#141E2B] px-3 text-sm"
            />
            <input
              type="text"
              placeholder="Farmer / SHG Name"
              value={form.seller}
              onChange={(e) => setForm({ ...form, seller: e.target.value })}
              className="min-h-[44px] w-full rounded-xl border border-[#1C3A5E]/15 dark:border-slate-600 bg-[#F6F1E7]/70 dark:bg-[#141E2B] px-3 text-sm"
            />
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="min-h-[44px] w-full rounded-xl border border-[#1C3A5E]/15 dark:border-slate-600 bg-[#F6F1E7]/70 dark:bg-[#141E2B] px-3 text-sm"
            >
              <option>Grains</option>
              <option>Vegetables</option>
              <option>Dairy & SHG</option>
              <option>Oils & Pulses</option>
            </select>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                placeholder="Qty (e.g. 10 Quintal)"
                value={form.quantity}
                onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                className="min-h-[44px] rounded-xl border border-[#1C3A5E]/15 dark:border-slate-600 bg-[#F6F1E7]/70 dark:bg-[#141E2B] px-3 text-sm"
              />
              <input
                type="text"
                placeholder="Price (e.g. ₹2,400/qtl)"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                className="min-h-[44px] rounded-xl border border-[#1C3A5E]/15 dark:border-slate-600 bg-[#F6F1E7]/70 dark:bg-[#141E2B] px-3 text-sm"
              />
            </div>
            <button
              type="submit"
              className="min-h-[44px] w-full rounded-xl bg-[#E3914E] text-white text-sm font-bold cursor-pointer"
            >
              Publish Listing
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
