/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  ArrowLeft, 
  Brain, 
  Coins, 
  Trophy, 
  ChevronRight, 
  Hash, 
  Plus, 
  X, 
  Shapes, 
  Ruler, 
  Lock,
  Rocket,
  Zap,
  Puzzle,
  Pentagon,
  FlaskConical,
  Star
} from 'lucide-react';
import { motion } from 'motion/react';

interface QuestData {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  iconBg: string;
  iconColor: string;
  borderColor: string;
  progress: number;
  stars: number;
  status: 'start' | 'continue';
  badgeIcon?: React.ReactNode;
}

const quests: QuestData[] = [
  {
    id: 1,
    title: "Bilangan",
    description: "Kuasai angka 1-100 dan jadilah raja perhitungan!",
    icon: <Hash size={32} />,
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    borderColor: "border-blue-500",
    progress: 35,
    stars: 1,
    status: 'start',
    badgeIcon: <Rocket size={16} className="text-blue-400" />
  },
  {
    id: 2,
    title: "Tambah & Kurang",
    description: "Asah kecepatan berhitungmu untuk membuka lencana baru!",
    icon: <Plus size={32} />,
    iconBg: "bg-yellow-100",
    iconColor: "text-yellow-600",
    borderColor: "border-yellow-500",
    progress: 68,
    stars: 2,
    status: 'continue',
    badgeIcon: <Zap size={16} className="text-yellow-500" />
  },
  {
    id: 3,
    title: "Kali & Bagi",
    description: "Pecahkan teka-teki pembagian yang menantang!",
    icon: <X size={32} />,
    iconBg: "bg-purple-100",
    iconColor: "text-purple-600",
    borderColor: "border-purple-500",
    progress: 5,
    stars: 0,
    status: 'start',
    badgeIcon: <Puzzle size={16} className="text-purple-400" />
  },
  {
    id: 4,
    title: "Bangun Datar",
    description: "Temukan rahasia bentuk di sekitarmu!",
    icon: <Shapes size={32} />,
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-600",
    borderColor: "border-emerald-500",
    progress: 12,
    stars: 1,
    status: 'start',
    badgeIcon: <Pentagon size={16} className="text-emerald-400" />
  },
  {
    id: 5,
    title: "Pengukuran",
    description: "Jadilah ilmuwan cilik dengan mengukur segalanya!",
    icon: <Ruler size={32} />,
    iconBg: "bg-orange-100",
    iconColor: "text-orange-600",
    borderColor: "border-orange-500",
    progress: 0,
    stars: 0,
    status: 'start',
    badgeIcon: <FlaskConical size={16} className="text-orange-400" />
  }
];

const QuestCard = ({ quest }: { quest: QuestData }) => {
  return (
    <motion.button
      whileHover={{ y: -8 }}
      className={`flex flex-col text-left p-8 bg-white rounded-[2.5rem] border-b-[12px] ${quest.borderColor} shadow-sm hover:shadow-xl transition-all group w-full`}
    >
      <div className="flex justify-between items-start mb-6">
        <div className={`w-16 h-16 rounded-2xl ${quest.iconBg} flex items-center justify-center group-hover:rotate-6 transition-transform`}>
          <span className={quest.iconColor}>{quest.icon}</span>
        </div>
        <div className="flex gap-1">
          {[...Array(3)].map((_, i) => (
            <Star 
              key={i} 
              size={20} 
              fill={i < quest.stars ? "currentColor" : "none"} 
              className={i < quest.stars ? quest.iconColor : "text-gray-200"} 
            />
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2 mb-3">
        <h3 className="text-2xl font-black text-[#001F2A]">{quest.title}</h3>
        {quest.badgeIcon}
      </div>

      <p className="text-[#3C4758] font-medium mb-8 flex-grow leading-relaxed">
        {quest.description}
      </p>

      <div className="space-y-2 mb-6">
        <div className="flex justify-between text-xs font-black uppercase tracking-widest text-[#6C788A]">
          <span>Progress</span>
          <span className={quest.iconColor}>{quest.progress}%</span>
        </div>
        <div className="w-full bg-gray-100 h-4 rounded-full overflow-hidden border-2 border-gray-50">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${quest.progress}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            className={`h-full rounded-full ${quest.iconColor.replace('text-', 'bg-')} shadow-sm`}
          />
        </div>
      </div>

      <div className={`flex items-center gap-2 text-sm font-black ${quest.iconColor} group-hover:translate-x-2 transition-transform`}>
        <span>{quest.status === 'start' ? 'Mulai Quest' : 'Lanjutkan Quest'}</span>
        <ChevronRight size={18} />
      </div>
    </motion.button>
  );
};

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#F4FAFF]/90 backdrop-blur-md border-b-4 border-blue-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-10">
            <span className="text-3xl font-black tracking-tight text-[#0060A9]">MathPlay</span>
            <nav className="hidden md:flex gap-8">
              <a href="#" className="font-bold text-lg text-[#0060A9] border-b-4 border-[#0060A9] pb-1">Materi</a>
              <a href="#" className="font-bold text-lg text-[#3C4758]/60 hover:text-[#0060A9] transition-colors">Latihan</a>
              <a href="#" className="font-bold text-lg text-[#3C4758]/60 hover:text-[#0060A9] transition-colors">Peringkat</a>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-[#EDDCFF] px-4 py-2 rounded-full text-[#290055] border-2 border-[#7E28DF]/10">
              <Trophy size={18} fill="currentColor" />
              <span className="font-black text-xs uppercase tracking-wider">Juara</span>
            </div>
            <div className="flex items-center gap-2 bg-[#D3E4FF] px-4 py-2 rounded-full text-[#001C38] border-2 border-[#0060A9]/10">
              <Brain size={18} fill="currentColor" />
              <span className="font-black text-sm">850</span>
            </div>
            <div className="flex items-center gap-2 bg-[#FFE170] px-4 py-2 rounded-full text-[#221B00] border-2 border-[#705D00]/10">
              <Coins size={18} fill="currentColor" />
              <span className="font-black text-sm">1,250</span>
            </div>
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCfavCzaV-5LBNKHwHzfbiBT1L8yZu-lglVeWV3yJzkNkuu_G0u6qvA8NbjRwgk5gSmJzfQQ6eDNsI4E1wH1V0b0hSMr29_m10aJ8ISIULmKrzAm_6svjTxjB2WZD10EEIRiIb_vTkI5b7e9OLy_D2Tf6LzaKxjzcE6Iym_Mf9ilKZIRmw_Y-Lqfkh76-KtORrpuJiMQJB_GqVYjR-YfP2gejt_Yn66omZerXU2tcGCEhNLwOxq15g9KsEA4NFKJaZdtljJbcbnvvKt" 
              alt="User Avatar" 
              className="w-12 h-12 rounded-full border-4 border-white shadow-md"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto w-full px-6 py-12 flex-grow">
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="relative">
            <button className="flex items-center gap-2 text-[#0060A9] font-black mb-6 hover:-translate-x-1 transition-transform group">
              <div className="bg-[#D3E4FF] p-1 rounded-full group-hover:bg-[#0060A9] group-hover:text-white transition-colors">
                <ArrowLeft size={20} />
              </div>
              <span className="text-lg">Kembali ke Pelajaran</span>
            </button>
            
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-5xl md:text-7xl font-black text-[#001F2A] mb-4 leading-tight tracking-tight">
                Math Quest Board
              </h1>
              <div className="flex items-center gap-3">
                <span className="text-[#3C4758] text-xl md:text-2xl font-medium">
                  Pilih misimu hari ini, Juara!
                </span>
                <motion.span 
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="text-2xl"
                >
                  🚀
                </motion.span>
              </div>
            </motion.div>
          </div>

          <div className="hidden lg:block">
            <motion.img 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3, type: "spring" }}
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBOslu_2biCk8Sj3N974Ss-Gk_xRd5UTVx0ZhSAja2V0X9dOrrxQc4Rn6b3j0eLZDfbAclDHDKBo192yxW2DtRO4Bp9-VlbjAYwAvJDftYYHRcoI1dUV3jHqsfV4rV-g5r5tYgObkEAbpHrPb6r3ood1TLk7WINO80J425fsWirhejANS8gmsTnwUIZ35u84ie-2Lz8kv101US1EA_5_PilpAW7m6mi7Q43KCPkBd4v822doVjWKvltSRnTClyPHyShswKnMzJBxx9I" 
              alt="Rocket Mascot" 
              className="w-48 h-48 object-contain drop-shadow-2xl"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Quest Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {quests.map((quest) => (
            <QuestCard key={quest.id} quest={quest} />
          ))}

          {/* Locked Card */}
          <div className="flex flex-col items-center justify-center p-8 bg-[#CEEDFD]/30 rounded-[2.5rem] border-4 border-dashed border-[#0060A9]/20 opacity-60">
            <div className="bg-white p-6 rounded-full shadow-lg mb-4">
              <Lock size={48} className="text-[#0060A9]/30" />
            </div>
            <p className="text-center font-black text-[#004881] text-xl tracking-tight">
              QUEST BARU SEGERA DATANG!
            </p>
            <p className="text-center text-sm font-bold text-[#0060A9]/60 mt-2">
              Teruslah belajar untuk membukanya!
            </p>
          </div>
        </div>
      </main>

      {/* Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white shadow-[0_-8px_24px_rgba(0,0,0,0.1)] z-40 px-6 py-4 rounded-t-[2.5rem] border-t-4 border-blue-50">
        <div className="flex justify-between items-center max-w-md mx-auto">
          <button className="flex flex-col items-center p-2 text-[#0060A9]">
            <Rocket size={28} fill="currentColor" />
            <span className="text-[10px] font-black uppercase tracking-wider mt-1">Quest</span>
          </button>
          <button className="flex flex-col items-center p-2 text-[#6C788A]">
            <Trophy size={28} />
            <span className="text-[10px] font-black uppercase tracking-wider mt-1">Piala</span>
          </button>
          <button className="flex flex-col items-center p-2 text-[#6C788A]">
            <Star size={28} />
            <span className="text-[10px] font-black uppercase tracking-wider mt-1">Teman</span>
          </button>
          <button className="flex flex-col items-center p-2 text-[#6C788A]">
            <Brain size={28} />
            <span className="text-[10px] font-black uppercase tracking-wider mt-1">Menu</span>
          </button>
        </div>
      </div>
    </div>
  );
}
