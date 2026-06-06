import { motion, AnimatePresence } from 'motion/react';
import { X, ShieldAlert, Sparkles, Award, Globe, Users, TrendingUp, MonitorPlay, UsersRound, HelpCircle } from 'lucide-react';
import { PRODUCT_VISION_MODULES, ProductModule } from '../data';

interface ProductVisionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const getModuleIcon = (num: number) => {
  switch (num) {
    case 1: return <Users className="h-5 w-5 text-[#525252]" />;
    case 2: return <Award className="h-5 w-5 text-[#525252]" />;
    case 3: return <Sparkles className="h-5 w-5 text-[#525252]" />;
    case 4: return <MonitorPlay className="h-5 w-5 text-[#525252]" />;
    case 5: return <ShieldAlert className="h-5 w-5 text-[#525252]" />;
    case 6: return <Globe className="h-5 w-5 text-[#525252]" />;
    case 7: return <UsersRound className="h-5 w-5 text-[#525252]" />;
    case 8: return <TrendingUp className="h-5 w-5 text-[#525252]" />;
    default: return <HelpCircle className="h-5 w-5 text-[#525252]" />;
  }
};

export default function ProductVisionModal({ isOpen, onClose }: ProductVisionModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div id="product-vision-backdrop" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            id="product-vision-dialog"
            className="relative w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col border border-[#e2e0db]"
          >
            {/* Header */}
            <div className="p-6 bg-[#0a0a0a] text-white flex items-start justify-between relative overflow-hidden">
              <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:20px_20px]" />
              <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#0a0a0a]/15 rounded-full blur-3xl" />
              
              <div className="relative z-10">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-white/15 text-white/65 rounded-full border border-white/20 mb-2">
                    <Sparkles className="h-3 w-3" /> Core Infrastructure Layer
                  </span>
                <h2 className="text-3xl font-black tracking-tight">KhelOS</h2>
                <p className="text-white/65 mt-1.5 max-w-2xl text-sm leading-relaxed">
                  The World&apos;s First AI-Powered Digital Operating System for Sports. Creating a verified identity, computational intelligence, and continuous opportunity network for athletes from school foundations to Olympic glory.
                </p>
              </div>

              <button
                id="close-vision-btn"
                onClick={onClose}
                className="p-2 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors relative z-10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Content Area */}
            <div className="p-8 overflow-y-auto bg-slate-50 flex-1">
              <div className="text-center max-w-xl mx-auto mb-8">
                <h3 className="text-lg font-bold text-slate-800">12 Architecturally Aligned Modules</h3>
                <p className="text-xs text-slate-500 mt-1">
                  How KhelOS transforms scattered matches, subjective selection trials, and unverified credentials into a unified digital sports ledger.
                </p>
              </div>

              <div id="vision-modules-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {PRODUCT_VISION_MODULES.map((mod: ProductModule) => (
                  <motion.div
                    whileHover={{ y: -3, transition: { duration: 0.15 } }}
                    key={mod.number}
                    className="p-5 bg-white rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3.5">
                        <div className="p-2 bg-slate-50 rounded-xl">
                          {getModuleIcon(mod.number)}
                        </div>
                        <span className="text-[10px] font-bold text-[#0a0a0a] bg-[#f1efe9] px-2 py-0.5 rounded-md">
                          Module {String(mod.number).padStart(2, '0')}
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-slate-800 tracking-tight">{mod.title}</h4>
                      <p className="text-xs text-slate-500 mt-2 leading-relaxed">{mod.description}</p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-50 flex items-center justify-between">
                      <span className="text-[10px] font-medium text-slate-400 bg-slate-100 px-2 py-0.5 rounded">
                        {mod.badge}
                      </span>
                      <span className="text-[10px] text-[#525252] font-semibold uppercase hover:underline cursor-pointer">
                        View Spec
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Ecosystem summary */}
              <div className="mt-8 p-6 bg-[#f1efe9] border border-[#e2e0db] rounded-2xl flex flex-col md:flex-row items-center gap-4">
                <div className="p-3 bg-[#0a0a0a] text-white rounded-xl">
                  <Globe className="h-6 w-6" />
                </div>
                <div className="text-center md:text-left">
                  <h4 className="text-xs font-bold text-[#0a0a0a]">Solving Fragmentation</h4>
                  <p className="text-[11px] text-[#0a0a0a] leading-relaxed mt-0.5 max-w-2xl">
                    For governments and Olympic bodies, KhelOS functions as a real-time talent search pipeline. For athletes, it operates as their lifelong sport resume, connecting regional potential directly to corporate sponsorships and global scouts.
                  </p>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 bg-white border-t border-slate-100 flex items-center justify-end">
              <button
                id="close-vision-footer-btn"
                onClick={onClose}
                className="px-5 py-2 text-xs font-semibold bg-[#0a0a0a] hover:bg-[#2a2a2a] text-white rounded-xl transition-all shadow-md shadow-indigo-600/10"
              >
                Enter KhelOS Dashboard
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
