/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  School, Mail, Lock, EyeOff, LayoutDashboard, Calendar, User, Settings, 
  Bell, Search, Filter, MoreVertical, ChevronRight, CheckCircle2, 
  ArrowLeft, LogOut, Check, RefreshCw as Sync, Download, Table, FileText, 
  MessageSquare, UserCircle, Smartphone, Languages, Moon, ShieldCheck,
  ChevronLeft, Ghost, XCircle, Clock
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types & Constants ---

enum Screen {
  SPLASH = 'SPLASH',
  LOGIN = 'LOGIN',
  DASHBOARD = 'DASHBOARD',
  CLASS_LIST = 'CLASS_LIST',
  ATTENDANCE_FORM = 'ATTENDANCE_FORM',
  HISTORY = 'HISTORY',
  STUDENT_DETAIL = 'STUDENT_DETAIL',
  INTEGRATION = 'INTEGRATION',
  SETTINGS = 'SETTINGS'
}

type Status = 'H' | 'S' | 'I' | 'D' | 'A';

interface Student {
  id: string;
  name: string;
  nis: string;
  avatar?: string;
}

// --- Components ---

const SplashScreen = ({ onComplete }: { onComplete: () => void, key?: string }) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 2500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 bg-primary flex flex-col items-center justify-center p-6 text-on-primary">
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-32 h-32 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl flex items-center justify-center mb-8 overflow-hidden"
      >
        <img src="input_file_0.png" alt="Logo" className="w-24 h-24 object-contain" />
      </motion.div>
      <motion.h1 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="text-3xl font-bold tracking-tight mb-2"
      >
        Absensi Online
      </motion.h1>
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="text-lg text-center max-w-[280px]"
      >
        Absensi mudah, administrasi lancar.
      </motion.p>
      
      <div className="absolute bottom-12 flex flex-col items-center opacity-60">
        <span className="text-[10px] uppercase tracking-widest mb-2 font-bold">Powered by</span>
        <div className="flex items-center gap-2">
          <Table size={16} />
          <span className="text-sm font-medium">Google Sheets</span>
        </div>
      </div>
    </div>
  );
};

const LoginScreen = ({ onLogin }: { onLogin: () => void }) => {
  return (
    <div className="min-h-screen bg-surface flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10"></div>
      
      <motion.div 
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="w-full max-w-[420px] glass-card rounded-[24px] p-8 sm:p-10 relative z-10"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-primary/10 overflow-hidden p-2">
            <img src="input_file_0.png" alt="Logo" className="w-full h-full object-contain" />
          </div>
          <h2 className="text-2xl font-bold text-primary tracking-tight">Absensi Online</h2>
        </div>

        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold text-on-surface mb-2">Selamat Datang</h1>
          <p className="text-on-surface-variant font-medium">Masuk ke akun Anda</p>
        </div>

        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-on-surface px-1">Alamat Email</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" size={20} />
              <input 
                type="email" 
                placeholder="guru@sekolah.edu" 
                className="w-full bg-surface-container-low border-none rounded-xl py-4 pl-12 pr-4 text-on-surface focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                defaultValue="teacher@school.edu"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-on-surface px-1">Kata Sandi</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" size={20} />
              <input 
                type="password" 
                placeholder="••••••••" 
                className="w-full bg-surface-container-low border-none rounded-xl py-4 pl-12 pr-12 text-on-surface focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                defaultValue="password"
              />
              <button type="button" className="absolute right-4 top-1/2 -translate-y-1/2 text-outline">
                <EyeOff size={20} />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between py-1">
            <label className="flex items-center gap-2 cursor-pointer group">
              <div className="w-5 h-5 rounded border border-outline group-hover:border-primary flex items-center justify-center transition-colors">
                <input type="checkbox" className="hidden" />
                <div className="w-3 h-3 bg-primary rounded-sm hidden group-active:block"></div>
              </div>
              <span className="text-xs font-bold text-on-surface-variant">Ingat saya</span>
            </label>
            <button type="button" className="text-xs font-bold text-primary">Lupa Kata Sandi?</button>
          </div>

          <button 
            type="submit" 
            className="w-full bg-primary text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 hover:bg-primary-container transition-all flex items-center justify-center gap-2 group"
          >
            <span>Masuk</span>
            <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-xs font-semibold text-on-surface-variant">
            Belum punya akun? <button className="text-primary font-bold">Hubungi Admin</button>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

const Navigation = ({ activeScreen, setScreen }: { activeScreen: Screen, setScreen: (s: Screen) => void }) => {
  const tabs = [
    { id: Screen.DASHBOARD, icon: LayoutDashboard, label: 'Beranda' },
    { id: Screen.CLASS_LIST, icon: Calendar, label: 'Jadwal' },
    { id: Screen.SETTINGS, icon: Settings, label: 'Pengaturan' }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-surface/80 backdrop-blur-xl border-t border-white/20 z-40 max-w-md mx-auto h-20 flex justify-around items-center px-6 pb-2">
      {tabs.map(tab => (
        <button 
          key={tab.id}
          onClick={() => setScreen(tab.id)}
          className={`flex flex-col items-center gap-1 transition-all ${activeScreen === tab.id ? 'text-primary' : 'text-on-surface-variant'}`}
        >
          <tab.icon size={24} strokeWidth={activeScreen === tab.id ? 3 : 2} />
          <span className="text-[10px] font-bold uppercase tracking-wider">{tab.label}</span>
          {activeScreen === tab.id && <motion.div layoutId="nav-dot" className="w-1 h-1 bg-primary rounded-full mt-0.5" />}
        </button>
      ))}
    </nav>
  );
};

const TopBar = ({ title, showBack, onBack }: { title: string, showBack?: boolean, onBack?: () => void }) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 h-16 bg-surface/70 backdrop-blur-xl border-b border-white/20 max-w-md mx-auto flex items-center justify-between px-5">
      <div className="flex items-center gap-3">
        {showBack ? (
          <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-surface-container transition-colors">
            <ArrowLeft size={20} className="text-on-surface-variant" />
          </button>
        ) : (
          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center overflow-hidden p-1 shadow-sm border border-surface-container">
            <img src="input_file_0.png" alt="Logo" className="w-full h-full object-contain" />
          </div>
        )}
        <h1 className="text-xl font-bold text-primary tracking-tight">{title}</h1>
      </div>
      <button className="p-2 rounded-full hover:bg-surface-container transition-colors relative">
        <Bell size={24} className="text-on-surface-variant" />
        <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full border border-surface"></span>
      </button>
    </header>
  );
};

const Dashboard = ({ setScreen }: { setScreen: (s: Screen) => void, key?: string }) => {
  return (
    <div className="pt-20 px-5 space-y-6 pb-24">
      <section>
        <h3 className="text-lg font-bold text-on-surface mb-4">Ringkasan Hari Ini</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="col-span-2 glass-card rounded-2xl p-4 flex items-center justify-between overflow-hidden relative">
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -mr-8 -mt-8"></div>
            <div>
              <p className="text-xs font-bold text-on-surface-variant mb-1">Total Siswa</p>
              <p className="text-4xl font-extrabold text-on-surface">324</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-primary-container/10 flex items-center justify-center text-primary">
              <UserCircle size={28} />
            </div>
          </div>
          
          <div className="glass-card rounded-2xl p-4 flex flex-col justify-between h-28">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
              <span className="text-xs font-bold text-on-surface-variant">Hadir</span>
            </div>
            <p className="text-2xl font-bold">298</p>
          </div>

          <div className="glass-card rounded-2xl p-4 flex flex-col justify-between h-28">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span className="text-xs font-bold text-on-surface-variant">Sakit</span>
            </div>
            <p className="text-2xl font-bold">12</p>
          </div>

          <div className="glass-card rounded-2xl p-4 flex flex-col justify-between h-28">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
              <span className="text-xs font-bold text-on-surface-variant">Izin</span>
            </div>
            <p className="text-2xl font-bold">8</p>
          </div>

          <div className="glass-card rounded-2xl p-4 flex flex-col justify-between h-28">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-rose-500 rounded-full"></div>
              <span className="text-xs font-bold text-on-surface-variant">Alfa</span>
            </div>
            <p className="text-2xl font-bold">4</p>
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-lg font-bold text-on-surface mb-4">Statistik</h3>
        <div className="glass-card rounded-2xl p-6 flex flex-col items-center">
          <p className="text-xs font-bold text-on-surface-variant w-full mb-4 text-center">Persentase Kehadiran</p>
          <div className="relative w-32 h-32">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="44" className="stroke-surface-container-high fill-none" strokeWidth="8" />
              <motion.circle 
                cx="50" cy="50" r="44" 
                className="stroke-primary fill-none" 
                strokeWidth="8" 
                strokeDasharray="276"
                initial={{ strokeDashoffset: 276 }}
                animate={{ strokeDashoffset: 276 * (1 - 0.92) }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-extrabold text-on-surface">92%</span>
              <span className="text-[10px] font-bold text-on-surface-variant uppercase">Hadir</span>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-on-surface">Aktivitas Terbaru</h3>
          <button className="text-xs font-bold text-primary">Lihat Semua</button>
        </div>
        <div className="space-y-3">
          {[
            { initials: 'AD', name: 'Ahmad Dahlan', cls: '10A', time: '07:15 AM', status: 'present', label: 'Hadir' },
            { initials: 'BS', name: 'Budi Santoso', cls: '11B', time: '07:20 AM', status: 'sick', label: 'Sakit' },
            { initials: 'CW', name: 'Citra Kirana', cls: '12C', time: '07:35 AM', status: 'absent', label: 'Alfa' },
          ].map((item, i) => (
            <div key={i} className="glass-card rounded-xl p-4 flex items-center justify-between border-none">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant font-bold text-sm">
                  {item.initials}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-on-surface">{item.name}</h4>
                  <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-tight">
                    Kelas {item.cls} • {item.time}
                  </p>
                </div>
              </div>
              <span className={`status-badge-${item.status}`}>{item.label}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const ClassList = ({ setScreen }: { setScreen: (s: Screen) => void, key?: string }) => {
  const classes = [
    { name: 'X MIPA 1', students: 32, color: 'primary' },
    { name: 'X MIPA 2', students: 30, color: 'secondary' },
    { name: 'X IPS 1', students: 35, color: 'tertiary' },
    { name: 'X IPS 2', students: 31, color: 'primary' }
  ];

  return (
    <div className="pt-20 px-5 space-y-6 pb-24">
      <div>
        <h2 className="text-3xl font-extrabold text-on-surface mb-1">Data Kelas</h2>
        <p className="text-on-surface-variant font-medium">Kelola absensi dan lihat detail kelas.</p>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 -mx-5 px-5 no-scrollbar">
        {['X', 'XI', 'XII'].map((y, i) => (
          <button 
            key={i} 
            className={`px-6 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${i === 0 ? 'bg-primary text-white shadow-lg' : 'bg-surface-container text-on-surface-variant'}`}
          >
            Kelas {y}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4">
        {classes.map((cls, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card rounded-2xl p-4 border overflow-hidden relative group"
          >
            <div className={`absolute left-0 top-0 bottom-0 w-1.5 bg-${cls.color}`} />
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl bg-${cls.color}/10 flex items-center justify-center text-${cls.color}`}>
                  <UserCircle size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-on-surface">{cls.name}</h3>
                  <div className="flex items-center gap-1 text-[10px] uppercase font-bold text-on-surface-variant">
                    <User size={12} />
                    <span>{cls.students} Siswa</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setScreen(Screen.STUDENT_DETAIL)}
                className="p-2 rounded-full hover:bg-surface-container transition-colors"
                title="Detail Kelas"
              >
                <MoreVertical size={20} className="text-outline" />
              </button>
            </div>
            
            <button 
              onClick={() => setScreen(Screen.ATTENDANCE_FORM)}
              className="w-full bg-primary text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform active:scale-95"
            >
              <CheckCircle2 size={18} />
              Buka Absensi
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const AttendanceForm = ({ onBack, setScreen }: { onBack: () => void, setScreen: (s: Screen) => void, key?: string }) => {
  const students: Student[] = [
    { id: '1', name: 'Ahmad Fauzi', nis: '100234' },
    { id: '2', name: 'Budi Santoso', nis: '100235' },
    { id: '3', name: 'Citra Kirana', nis: '100236' },
    { id: '4', name: 'Dewi Lestari', nis: '100237' },
  ];

  const [attendance, setAttendance] = useState<Record<string, Status>>({});
  const [searchTerm, setSearchTerm] = useState('');

  const toggleAttendance = (id: string, status: Status) => {
    setAttendance(prev => ({ ...prev, [id]: status }));
  };

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.nis.includes(searchTerm)
  );

  return (
    <div className="pt-20 px-5 space-y-6 pb-40">
      <section className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-extrabold text-on-surface">X MIPA 1</h2>
          <p className="text-sm font-bold text-on-surface-variant flex items-center gap-1 mt-1">
            <Calendar size={14} />
            Senin, 23 Oktober 2023
          </p>
        </div>
        <div className="bg-primary/10 text-primary px-4 py-1.5 rounded-full text-xs font-extrabold">
          32 Siswa
        </div>
      </section>

      <section className="flex gap-2">
        <div className="relative flex-1">
          <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-outline" />
          <input 
            className="w-full glass-card border-none rounded-xl py-3 pl-10 pr-4 text-sm font-semibold outline-none" 
            placeholder="Cari siswa atau NIS..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="glass-card h-12 w-12 rounded-xl flex items-center justify-center text-on-surface-variant">
          <Filter size={20} />
        </button>
      </section>

      <section className="glass-card rounded-xl p-3 flex items-center justify-between border-outline-variant/20 shadow-sm">
        <span className="text-sm font-bold text-on-surface">Tandai Semua:</span>
        <div className="flex gap-2">
          <button className="w-10 h-10 rounded-full bg-green-100 text-green-800 font-bold text-xs shadow-sm hover:bg-green-200 active:scale-95 transition-all">H</button>
          <button className="w-10 h-10 rounded-full bg-blue-100 text-blue-800 font-bold text-xs shadow-sm hover:bg-blue-200 active:scale-95 transition-all">S</button>
        </div>
      </section>

      <section className="space-y-3">
        {filteredStudents.map((std, i) => (
          <div key={std.id} className="glass-card rounded-2xl p-4 border border-surface-container flex flex-col gap-4">
            <div className="flex items-center gap-3 border-b border-surface-container pb-3">
              <div className="w-12 h-12 rounded-full overflow-hidden bg-surface-container relative">
                <img src={`https://api.dicebear.com/7.x/pixel-art/svg?seed=${std.id}`} alt="pfp" className="w-full h-full" />
              </div>
              <div 
                className="flex-1 cursor-pointer"
                onClick={() => setScreen(Screen.STUDENT_DETAIL)}
              >
                <h3 className="font-bold text-on-surface">{std.name}</h3>
                <p className="text-xs font-bold text-on-surface-variant">NIS: {std.nis}</p>
              </div>
            </div>
            <div className="flex justify-between gap-1.5">
              {(['H', 'S', 'I', 'D', 'A'] as Status[]).map((status) => (
                <button
                  key={status}
                  onClick={() => toggleAttendance(std.id, status)}
                  className={`flex-1 py-3 rounded-lg text-xs font-black transition-all ${
                    attendance[std.id] === status
                    ? 'bg-primary text-white shadow-md'
                    : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>
        ))}

        {filteredStudents.length === 0 && (
          <div className="py-12 flex flex-col items-center opacity-40">
            <Ghost size={48} className="mb-2" />
            <p className="font-bold">Siswa tidak ditemukan.</p>
          </div>
        )}
      </section>

      <div className="fixed bottom-24 right-5 left-5 pointer-events-none z-50 max-w-[380px] mx-auto">
        <button className="w-full pointer-events-auto bg-primary text-white py-4 rounded-full shadow-2xl flex items-center justify-center gap-3 font-bold hover:bg-primary-container transition-all active:scale-[0.98]">
          <Sync size={20} />
          Simpan & Sinkron
        </button>
      </div>
    </div>
  );
};

const StudentDetail = ({ onBack }: { onBack: () => void, key?: string }) => {
  return (
    <div className="pt-20 px-5 space-y-6 pb-12">
      <section className="glass-card rounded-2xl p-6 border-white/40 overflow-hidden relative">
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-secondary-container rounded-full blur-3xl opacity-30"></div>
        <div className="relative z-10 flex items-center gap-4">
          <div className="w-24 h-24 rounded-full overflow-hidden bg-surface-container border-4 border-white shadow-xl">
            <img src="https://api.dicebear.com/7.x/pixel-art/svg?seed=2" alt="pfp" className="w-full h-full" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-on-surface">Budi Santoso</h1>
            <p className="text-sm font-bold text-on-surface-variant mb-3">NIS: 10452981</p>
            <div className="flex gap-2">
              <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase border border-primary/20">Kelas 11 IPA 2</span>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-black uppercase">Aktif</span>
            </div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-3">
        {[
          { label: 'Hadir', val: '20', color: 'primary', icon: CheckCircle2 },
          { label: 'Sakit', val: '01', color: 'error', icon: Ghost },
          { label: 'Izin', val: '02', color: 'secondary', icon: FileText },
          { label: 'Alfa', val: '00', color: 'tertiary', icon: XCircle },
        ].map((stat, i) => (
          <div key={i} className="glass-card rounded-2xl p-4 h-28 flex flex-col justify-between relative overflow-hidden">
            <div className={`absolute -bottom-4 -right-4 w-16 h-16 bg-${stat.color}/5 rounded-full`}></div>
            <div className={`w-8 h-8 rounded-full bg-${stat.color === 'secondary' ? 'secondary-container' : stat.color + '-container'}/30 flex items-center justify-center text-${stat.color}`}>
              <stat.icon size={18} />
            </div>
            <div>
              <div className={`text-4xl font-extrabold text-${stat.color} leading-none`}>{stat.val}</div>
              <div className="text-[10px] font-black uppercase text-on-surface-variant mt-1 tracking-widest">{stat.label}</div>
            </div>
          </div>
        ))}
      </section>

      <section className="glass-card rounded-2xl p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-bold text-on-surface tracking-tight">Oktober 2023</h2>
          <div className="flex gap-2">
            <button className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-outline"><ChevronLeft size={18}/></button>
            <button className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-outline"><ChevronRight size={18}/></button>
          </div>
        </div>
        
        <div className="grid grid-cols-7 text-center gap-1 mb-4">
          {['S', 'S', 'R', 'K', 'J', 'S', 'M'].map(d => <span key={d} className="text-[10px] font-black text-outline">{d}</span>)}
          {Array.from({ length: 31 }).map((_, i) => {
            const day = i + 1;
            const isSick = day === 7;
            const isLeave = [15, 16].includes(day);
            const isPresent = day < 20 && !isSick && !isLeave;
            
            return (
              <div key={i} className="relative aspect-square flex items-center justify-center text-xs font-bold">
                {isSick && <div className="absolute inset-0 bg-error-container/50 rounded-full m-1" />}
                {isLeave && <div className="absolute inset-0 bg-secondary-container/50 rounded-full m-1" />}
                <span className={`relative ${isSick ? 'text-error' : isLeave ? 'text-on-secondary-container' : 'text-on-surface'}`}>{day}</span>
                {isPresent && <div className="absolute bottom-1 w-1 h-1 bg-primary rounded-full" />}
              </div>
            );
          })}
        </div>

        <div className="flex justify-center gap-4 pt-4 border-t border-surface-container">
          <div className="flex items-center gap-1 text-[10px] font-bold text-on-surface-variant uppercase"><div className="w-1.5 h-1.5 bg-primary rounded-full"></div> Hadir</div>
          <div className="flex items-center gap-1 text-[10px] font-bold text-on-surface-variant uppercase"><div className="w-1.5 h-1.5 bg-error rounded-full"></div> Sakit</div>
          <div className="flex items-center gap-1 text-[10px] font-bold text-on-surface-variant uppercase"><div className="w-1.5 h-1.5 bg-secondary-container rounded-full"></div> Izin</div>
        </div>
      </section>
    </div>
  );
};

const SettingsScreen = ({ onLogout, setScreen }: { onLogout: () => void, setScreen: (s: Screen) => void, key?: string }) => {
  return (
    <div className="pt-20 px-5 space-y-6 pb-24">
      <h2 className="text-3xl font-extrabold text-on-surface">Pengaturan</h2>

      <section className="glass-card rounded-2xl p-4 cursor-pointer">
        <h3 className="text-xs font-black uppercase tracking-widest text-outline mb-4">Profil Guru</h3>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full overflow-hidden bg-surface-container-high border-2 border-primary/10">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=teacher" alt="teacher" />
          </div>
          <div className="flex-1">
            <p className="font-bold text-lg">Budi Santoso</p>
            <p className="text-xs font-bold text-on-surface-variant">NIP: 198005122005011002</p>
          </div>
          <button className="bg-primary/10 text-primary p-2 px-4 rounded-lg text-xs font-black uppercase">Ubah</button>
        </div>
      </section>

      <div className="space-y-4">
        {[
          { title: 'Keamanan', items: [
            { icon: ShieldCheck, label: 'Integrasi & Ekspor', onClick: () => setScreen(Screen.INTEGRATION) },
            { icon: Lock, label: 'Ganti Kata Sandi' },
            { icon: Smartphone, label: 'Face Recognition', toggle: true }
          ]},
          { title: 'Preferensi', items: [
            { icon: Moon, label: 'Mode Gelap', toggle: true },
            { icon: Languages, label: 'Bahasa', val: 'Bahasa Indonesia' }
          ]}
        ].map((group, i) => (
          <section key={i} className="glass-card rounded-2xl p-2">
            <h3 className="text-[10px] font-black uppercase tracking-widest text-outline p-2 px-3">{group.title}</h3>
            <div className="space-y-0.5">
              {group.items.map((item, j) => (
                <button 
                  key={j} 
                  onClick={item.onClick}
                  className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-surface-container/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <item.icon size={20} className="text-outline" strokeWidth={2.5} />
                    <span className="text-sm font-bold text-on-surface">{item.label}</span>
                  </div>
                  {item.toggle ? (
                    <div className="w-10 h-6 bg-primary rounded-full relative p-1 flex items-center justify-end">
                      <div className="w-4 h-4 bg-white rounded-full shadow-sm"></div>
                    </div>
                  ) : item.val ? (
                    <div className="flex items-center gap-1 text-on-surface-variant">
                      <span className="text-xs font-bold">{item.val}</span>
                      <ChevronRight size={16} />
                    </div>
                  ) : <ChevronRight size={20} className="text-outline" />}
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>

      <button 
        onClick={onLogout}
        className="w-full bg-error-container text-error py-4 rounded-2xl flex items-center justify-center gap-2 font-bold shadow-lg shadow-error/5 hover:bg-error/10 transition-all active:scale-[0.98]"
      >
        <LogOut size={20} />
        Keluar
      </button>
    </div>
  );
};

const IntegrationScreen = ({ onBack }: { onBack: () => void, key?: string }) => {
  return (
    <div className="pt-20 px-5 space-y-6 pb-24">
      <div className="glass-card p-0 rounded-[32px] overflow-hidden relative h-32 flex items-end">
        <div className="absolute inset-0 bg-primary/80 z-10 flex flex-col justify-center items-center text-white">
           <Sync size={48} className="animate-pulse mb-2" />
           <span className="font-black uppercase tracking-[0.2em] text-xs">Manajemen Sinkronisasi Data</span>
        </div>
      </div>

      <section className="glass-card p-6 rounded-[24px]">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-600">
            <MessageSquare size={24} />
          </div>
          <div>
            <h3 className="font-bold text-lg">Integrasi WhatsApp</h3>
            <p className="text-xs font-bold text-on-surface-variant">Kelola notifikasi ke orang tua</p>
          </div>
        </div>

        <div className="space-y-4">
          {[
            { label: 'Notifikasi Otomatis', desc: 'Kirim saat siswa datang/pulang', active: true },
            { label: 'Rekap Harian Orang Tua', desc: 'Kirim ringkasan laporan harian', active: false },
            { label: 'Peringatan Absensi', desc: 'Peringatan instan untuk siswa alfa', active: true, error: true }
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-between">
              <div className="flex flex-col">
                <span className={`text-sm font-bold ${item.error ? 'text-error' : 'text-on-surface'}`}>{item.label}</span>
                <span className="text-[10px] font-bold text-on-surface-variant leading-none mt-1">{item.desc}</span>
              </div>
              <div className={`w-10 h-6 ${item.active ? item.error ? 'bg-error' : 'bg-primary' : 'bg-surface-container-high'} rounded-full relative p-1 flex items-center transition-colors ${item.active ? 'justify-end' : 'justify-start'}`}>
                <div className="w-4 h-4 bg-white rounded-full shadow-sm"></div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 bg-surface-container-low rounded-2xl p-4 border relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-primary"></div>
          <span className="text-[10px] font-black uppercase text-primary mb-2 block tracking-widest">Pratinjau Pesan</span>
          <p className="text-xs font-medium text-on-surface italic leading-relaxed opacity-70">
            "Yth. Orang tua dari [Nama Siswa], kami menginformasikan bahwa anak Anda telah tiba di sekolah pada pukul [Waktu]. Terima kasih."
          </p>
        </div>
      </section>

      <section className="glass-card p-6 rounded-[24px]">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-primary-container/10 flex items-center justify-center text-primary">
            <Download size={24} />
          </div>
          <div>
            <h3 className="font-bold text-lg">Ekspor Data</h3>
            <p className="text-xs font-bold text-on-surface-variant">Unduh laporan kehadiran</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button className="flex flex-col items-center justify-center p-4 bg-white rounded-2xl border hover:border-primary transition-all active:scale-95 group">
            <FileText size={32} className="text-error mb-2" />
            <span className="text-[10px] font-black uppercase group-hover:text-primary">Ekspor PDF</span>
          </button>
          <button className="flex flex-col items-center justify-center p-4 bg-white rounded-2xl border hover:border-primary transition-all active:scale-95 group">
            <Table size={32} className="text-emerald-600 mb-2" />
            <span className="text-[10px] font-black uppercase group-hover:text-primary">Ekspor Excel</span>
          </button>
        </div>
      </section>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [screen, setScreen] = useState<Screen>(Screen.SPLASH);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Handle back navigation
  const handleBack = () => {
    switch (screen) {
      case Screen.CLASS_LIST: setScreen(Screen.DASHBOARD); break;
      case Screen.ATTENDANCE_FORM: setScreen(Screen.CLASS_LIST); break;
      case Screen.STUDENT_DETAIL: setScreen(Screen.ATTENDANCE_FORM); break;
      case Screen.INTEGRATION: setScreen(Screen.SETTINGS); break;
      default: setScreen(Screen.DASHBOARD); break;
    }
  };

  const showTopBar = isLoggedIn && screen !== Screen.SPLASH && screen !== Screen.LOGIN;
  const showNav = isLoggedIn && [Screen.DASHBOARD, Screen.CLASS_LIST, Screen.SETTINGS].includes(screen);

  return (
    <div className="min-h-screen max-w-md mx-auto shadow-2xl relative bg-surface overflow-x-hidden">
      <AnimatePresence mode="wait">
        {screen === Screen.SPLASH && (
          <SplashScreen key="splash" onComplete={() => setScreen(Screen.LOGIN)} />
        )}

        {screen === Screen.LOGIN && (
          <motion.div 
            key="login"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <LoginScreen onLogin={() => { setIsLoggedIn(true); setScreen(Screen.DASHBOARD); }} />
          </motion.div>
        )}

        {showTopBar && (
          <TopBar 
            title="Absensi Online" 
            showBack={![Screen.DASHBOARD, Screen.CLASS_LIST, Screen.SETTINGS].includes(screen)}
            onBack={handleBack}
          />
        )}

        <motion.div
          key={screen}
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -20, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="w-full"
        >
          {screen === Screen.DASHBOARD && <Dashboard setScreen={setScreen} />}
          {screen === Screen.CLASS_LIST && <ClassList setScreen={setScreen} />}
          {screen === Screen.ATTENDANCE_FORM && <AttendanceForm onBack={handleBack} setScreen={setScreen} />}
          {screen === Screen.STUDENT_DETAIL && <StudentDetail onBack={handleBack} />}
          {screen === Screen.INTEGRATION && <IntegrationScreen onBack={handleBack} />}
          {screen === Screen.SETTINGS && <SettingsScreen onLogout={() => { setIsLoggedIn(false); setScreen(Screen.LOGIN); }} setScreen={setScreen} />}
        </motion.div>
      </AnimatePresence>

      {showNav && <Navigation activeScreen={screen} setScreen={setScreen} />}
    </div>
  );
}
