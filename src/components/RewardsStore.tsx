import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Gift, Star, CheckCircle2, Zap } from 'lucide-react';

interface RewardItem {
  id: string;
  category: 'Equipment' | 'Shoes' | 'Jerseys' | 'Nutrition' | 'Training Camps' | 'Premium Features';
  title: string;
  brand: string;
  marketValue: string;
  coinCost: number;
  unlocked: boolean;
  imageUrl: string;
}

interface RewardsStoreProps {
  onAddLog: (logText: string) => void;
}

const CATEGORIES = ['All', 'Equipment', 'Shoes', 'Jerseys', 'Nutrition', 'Training Camps', 'Premium Features'];

const INITIAL_CATALOG: RewardItem[] = [
  {
    id: 'rew1',
    category: 'Shoes',
    title: 'Puma Evospeed Sprinters Spike II',
    brand: 'Puma Athletics',
    marketValue: '₹4,999',
    coinCost: 15000,
    unlocked: true,
    imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 'rew2',
    category: 'Equipment',
    title: 'Adjustable Heavy Zinc Starting Blocks',
    brand: 'KhelOS Premium Gear',
    marketValue: '₹6,499',
    coinCost: 18000,
    unlocked: true,
    imageUrl: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 'rew3',
    category: 'Jerseys',
    title: 'Represent India Aeroready Run Singlet',
    brand: 'Adidas Athletics',
    marketValue: '₹2,199',
    coinCost: 6500,
    unlocked: true,
    imageUrl: 'https://images.unsplash.com/photo-1539185441755-769473a23570?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 'rew4',
    category: 'Nutrition',
    title: 'Hydration Recovery Formula (Triple Pack)',
    brand: 'Fast&Up India',
    marketValue: '₹1,599',
    coinCost: 4500,
    unlocked: true,
    imageUrl: 'https://images.unsplash.com/photo-1579758629938-03607ccdbaba?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 'rew5',
    category: 'Training Camps',
    title: 'Elite Summer Sprint Training Program',
    brand: 'SAI Lucknow Academy',
    marketValue: '₹15,000',
    coinCost: 20000,
    unlocked: true,
    imageUrl: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 'rew6',
    category: 'Premium Features',
    title: 'Full 1-Year Pro Pose Biomechanics Token',
    brand: 'KhelOS AI Suite',
    marketValue: '₹9,999',
    coinCost: 12000,
    unlocked: true,
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&auto=format&fit=crop&q=80'
  }
];

export default function RewardsStore({ onAddLog }: RewardsStoreProps) {
  const [coins, setCoins] = useState(18500);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [claimedList, setClaimedList] = useState<Record<string, boolean>>({});
  const [catalog] = useState<RewardItem[]>(INITIAL_CATALOG);

  const filteredCatalog =
    activeCategory === 'All' ? catalog : catalog.filter((item) => item.category === activeCategory);

  const handleRedeem = (id: string, cost: number, name: string) => {
    if (coins < cost) return;
    setCoins((prev) => prev - cost);
    setClaimedList((prev) => ({ ...prev, [id]: true }));
    onAddLog(`Redeemed items catalog prize: "${name}" for ${cost} Khel Coins.`);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-6">
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div className="space-y-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-1 bg-[#f1efe9] text-[#0a0a0a] rounded-full text-[10px] font-black uppercase font-mono border border-[#e2e0db] animate-pulse">
              Gaming Store
            </span>
            <span className="text-[10px] font-mono text-[#0a0a0a] font-bold">1 KHEL COIN = ₹0.33</span>
          </div>
          <h2 className="text-lg font-black text-slate-800 tracking-tight flex items-center gap-2">
            <Gift className="h-5 w-5 text-[#0a0a0a]" />
            <span>Khel Coins Premium Rewards Store</span>
          </h2>
          <p className="text-xs text-slate-500 max-w-xl font-medium">
            Spend Khel Coins accrued automatically from standard trial check-ins or smartwatch logs on professional
            gear, supplements, or sponsored camps.
          </p>
        </div>

        <div className="bg-[#0a0a0a] p-4 rounded-2xl text-slate-900 border border-[#d8d6cf] font-mono text-right shrink-0 select-none shadow-sm">
          <span className="text-[9px] uppercase font-black tracking-wider block opacity-75">My Coins Balance</span>
          <div className="flex items-baseline gap-1 mt-0.5 justify-end">
            <Star className="h-3.5 w-3.5 fill-current text-slate-900 shrink-0" />
            <span className="text-xl font-black">{coins.toLocaleString()}</span>
            <span className="text-[9px] font-bold">KC</span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 pb-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all ${
              activeCategory === cat
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredCatalog.map((item) => {
          const isClaimed = !!claimedList[item.id];
          const canAfford = coins >= item.coinCost;

          return (
            <motion.div
              key={item.id}
              layout
              className="bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div className="h-44 bg-slate-200 overflow-hidden relative">
                <img
                  referrerPolicy="no-referrer"
                  src={item.imageUrl}
                  className="w-full h-full object-cover hover:scale-105 transition duration-300"
                  alt={item.title}
                />
                <div className="absolute left-3 top-3 py-0.5 px-2.5 bg-black/50 backdrop-blur-sm rounded-full text-[9px] font-mono text-white tracking-wider font-bold">
                  {item.category.toUpperCase()}
                </div>
                <div className="absolute right-3 top-3 py-0.5 px-2 bg-[#0a0a0a] text-slate-900 rounded text-[9.5px] font-mono font-black border border-[#d8d6cf]">
                  {item.coinCost.toLocaleString()} KC
                </div>
              </div>

              <div className="p-4 space-y-3">
                <div className="min-w-0">
                  <span className="text-[9px] text-slate-500 uppercase font-bold tracking-wider leading-none block">
                    {item.brand}
                  </span>
                  <h4 className="text-xs font-black text-slate-800 leading-snug mt-1">{item.title}</h4>
                </div>

                <div className="flex justify-between items-center text-xs font-semibold border-t border-slate-200 pt-3">
                  <span className="text-slate-500">Market value</span>
                  <span className="text-slate-700 font-bold">{item.marketValue}</span>
                </div>

                <div className="pt-2">
                  <button
                    disabled={isClaimed || !canAfford}
                    onClick={() => handleRedeem(item.id, item.coinCost, item.title)}
                    className={`w-full py-2.5 rounded-xl text-xs font-black uppercase transition duration-150 text-center ${
                      isClaimed
                        ? 'bg-[#f1efe9] text-[#0a0a0a] border border-[#e2e0db] font-bold flex items-center justify-center gap-1.5'
                        : !canAfford
                          ? 'bg-slate-200 text-slate-500 border border-slate-300 cursor-not-allowed font-semibold'
                          : 'bg-slate-900 hover:bg-slate-800 text-white shadow-sm'
                    }`}
                  >
                    {isClaimed ? (
                      <>
                        <CheckCircle2 size={14} />
                        <span>Redeemed successfully</span>
                      </>
                    ) : !canAfford ? (
                      <span>Insufficient Khel Coins ({item.coinCost - coins} KC short)</span>
                    ) : (
                      <span className="flex items-center justify-center gap-1.5">
                        <Zap className="h-3 w-3" />
                        Redeem reward deal
                      </span>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
