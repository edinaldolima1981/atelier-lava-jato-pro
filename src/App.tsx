import React, { useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { 
  LayoutList, 
  History, 
  Star, 
  User, 
  Car, 
  Bike, 
  PlusCircle, 
  Clock, 
  CheckCircle, 
  TrendingUp, 
  Droplets, 
  Sparkles, 
  ShieldCheck, 
  Search, 
  Bell, 
  MoreVertical, 
  ArrowRight,
  QrCode,
  Copy,
  LayoutDashboard,
  Users,
  Wallet,
  Settings,
  BadgeCheck,
  Zap,
  Diamond,
  Trash2,
  Filter,
  Plus,
  UserPlus,
  X,
  Check,
  ShieldAlert
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { View, VehicleType, ServiceType, UserRole, StaffMember, QueueItem, Customer, Service } from './types';
import { supabaseService } from './services/supabaseService';
import { supabase } from './lib/supabase';

// --- Components ---

const BottomNav = ({ activeView, setView, role }: { activeView: View, setView: (v: View) => void, role: UserRole }) => (
  <nav className="fixed bottom-0 w-full flex justify-around items-center h-20 pb-safe px-4 bg-midnight/80 backdrop-blur-xl rounded-t-2xl z-50 shadow-[0_-8px_32px_rgba(0,26,51,0.15)] lg:hidden">
    {role === 'customer' ? (
      <>
        <button 
          onClick={() => setView('queue')}
          className={`flex flex-col items-center justify-center transition-all ${activeView === 'queue' ? 'text-acid-lime bg-acid-lime/10 rounded-xl px-4 py-1' : 'text-slate-500'}`}
        >
          <LayoutList size={24} />
          <span className="text-[10px] font-bold uppercase tracking-widest mt-1">Fila</span>
        </button>
        <button 
          onClick={() => setView('fidelity')}
          className={`flex flex-col items-center justify-center transition-all ${activeView === 'fidelity' ? 'text-acid-lime bg-acid-lime/10 rounded-xl px-4 py-1' : 'text-slate-500'}`}
        >
          <Star size={24} fill={activeView === 'fidelity' ? 'currentColor' : 'none'} />
          <span className="text-[10px] font-bold uppercase tracking-widest mt-1">Fidelidade</span>
        </button>
      </>
    ) : role === 'staff' ? (
      <>
        <button 
          onClick={() => setView('staff-queue')}
          className={`flex flex-col items-center justify-center transition-all ${activeView === 'staff-queue' ? 'text-acid-lime bg-acid-lime/10 rounded-xl px-4 py-1' : 'text-slate-500'}`}
        >
          <Zap size={24} />
          <span className="text-[10px] font-bold uppercase tracking-widest mt-1">Fila</span>
        </button>
        <button 
          onClick={() => setView('customers')}
          className={`flex flex-col items-center justify-center transition-all ${activeView === 'customers' ? 'text-acid-lime bg-acid-lime/10 rounded-xl px-4 py-1' : 'text-slate-500'}`}
        >
          <Users size={24} />
          <span className="text-[10px] font-bold uppercase tracking-widest mt-1">Clientes</span>
        </button>
        <button 
          onClick={() => setView('history')}
          className={`flex flex-col items-center justify-center transition-all ${activeView === 'history' ? 'text-acid-lime bg-acid-lime/10 rounded-xl px-4 py-1' : 'text-slate-500'}`}
        >
          <History size={24} />
          <span className="text-[10px] font-bold uppercase tracking-widest mt-1">Histórico</span>
        </button>
      </>
    ) : (
      <>
        <button 
          onClick={() => setView('dashboard')}
          className={`flex flex-col items-center justify-center transition-all ${activeView === 'dashboard' ? 'text-acid-lime bg-acid-lime/10 rounded-xl px-4 py-1' : 'text-slate-500'}`}
        >
          <LayoutDashboard size={24} />
          <span className="text-[10px] font-bold uppercase tracking-widest mt-1">Dash</span>
        </button>
        <button 
          onClick={() => setView('staff-queue')}
          className={`flex flex-col items-center justify-center transition-all ${activeView === 'staff-queue' ? 'text-acid-lime bg-acid-lime/10 rounded-xl px-4 py-1' : 'text-slate-500'}`}
        >
          <Zap size={24} />
          <span className="text-[10px] font-bold uppercase tracking-widest mt-1">Fila</span>
        </button>
        <button 
          onClick={() => setView('staff-management')}
          className={`flex flex-col items-center justify-center transition-all ${activeView === 'staff-management' ? 'text-acid-lime bg-acid-lime/10 rounded-xl px-4 py-1' : 'text-slate-500'}`}
        >
          <Users size={24} />
          <span className="text-[10px] font-bold uppercase tracking-widest mt-1">Equipe</span>
        </button>
        <button 
          onClick={() => setView('settings')}
          className={`flex flex-col items-center justify-center transition-all ${activeView === 'settings' ? 'text-acid-lime bg-acid-lime/10 rounded-xl px-4 py-1' : 'text-slate-500'}`}
        >
          <Settings size={24} />
          <span className="text-[10px] font-bold uppercase tracking-widest mt-1">Config</span>
        </button>
      </>
    )}
  </nav>
);

const Header = ({ title, role, setView, setRole, isSimulation, setIsSimulation, currentStaff }: { title?: string, role?: UserRole, setView?: (v: View) => void, setRole?: (r: UserRole) => void, isSimulation?: boolean, setIsSimulation?: (s: boolean) => void, currentStaff?: StaffMember | null }) => (
  <header className={`fixed top-0 w-full z-50 bg-black/80 backdrop-blur-xl flex justify-between items-center px-6 h-16 shadow-[0_8px_32px_rgba(0,26,51,0.08)] transition-all duration-300 ${role !== 'customer' ? 'lg:pl-72' : ''}`}>
    <div className="flex items-center gap-3">
      <Zap className="text-acid-lime" size={20} fill="currentColor" />
      <h1 className="text-xl font-black italic tracking-tighter text-acid-lime">{title || "ATELIER"}</h1>
    </div>
    <div className="flex items-center gap-4">
      {isSimulation && role !== 'admin' && (
        <button 
          onClick={() => {
            setRole?.('admin');
            setView?.('dashboard');
            setIsSimulation?.(false);
          }}
          className="bg-acid-lime text-midnight px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-lg flex items-center gap-2"
        >
          <ArrowRight size={12} className="rotate-180" />
          Sair do Teste
        </button>
      )}
      <div className="hidden md:flex gap-4">
        <Bell className="text-slate-400 hover:text-acid-lime transition-colors cursor-pointer" size={20} />
        <Search className="text-slate-400 hover:text-acid-lime transition-colors cursor-pointer" size={20} />
      </div>
      {role !== 'customer' && (
        <button 
          onClick={() => setView?.('profile')}
          className="w-10 h-10 rounded-full bg-midnight flex items-center justify-center overflow-hidden border border-white/10 active:scale-90 transition-transform"
        >
          {currentStaff?.photo ? (
            <img 
              src={currentStaff.photo} 
              alt="Profile" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          ) : (
            <User size={20} className="text-acid-lime" />
          )}
        </button>
      )}
    </div>
  </header>
);

// --- Views ---

const QueueStatusView: React.FC<{ 
  onJoinQueue: () => void, 
  queue: QueueItem[], 
  role: UserRole, 
  staff: StaffMember[],
  services: Service[] 
}> = ({ onJoinQueue, queue, role, staff, services }) => {
  const activeService = queue.find(item => item.status === 'washing' || item.status === 'finishing');
  const waitingQueue = queue.filter(item => item.status === 'waiting');
  
  const getServiceTime = (serviceName: string) => {
    const service = services.find(s => s.name === serviceName);
    return service ? parseInt(service.time) || 15 : 15;
  };

  const estimatedTime = waitingQueue.reduce((acc, item) => acc + getServiceTime(item.service), 0);
  
  // For demo purposes, we'll assume the user is the first one in the waiting queue if they exist
  const userInQueue = waitingQueue[0];
  const userPosition = userInQueue ? 1 : 0;

  const getStaffName = (staffId?: string) => {
    if (!staffId) return null;
    return staff.find(s => s.id === staffId)?.name;
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="pt-20 pb-32 px-4 md:px-8 max-w-2xl mx-auto space-y-8"
    >
      {/* Hero Status Card */}
      <section className="relative overflow-hidden bg-midnight rounded-[2rem] p-8 text-white shadow-2xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-deep-lime/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-6">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-acid-lime opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-acid-lime"></span>
            </span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-acid-lime">Status da Fila ao Vivo</span>
          </div>
          <div className="mb-8">
            <p className="text-slate-400 text-sm mb-1 font-medium">Posição Atual</p>
            {userInQueue ? (
              <h2 className="text-5xl font-black tracking-tighter uppercase">Você é o <span className="text-acid-lime">{userPosition}º</span> da fila</h2>
            ) : (
              <h2 className="text-5xl font-black tracking-tighter uppercase">Fila <span className="text-acid-lime">Livre</span></h2>
            )}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-black/20 p-4 rounded-2xl backdrop-blur-md">
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Tempo Estimado</p>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold">{estimatedTime}</span>
                <span className="text-xs font-medium text-slate-400">min</span>
              </div>
            </div>
            <div className="bg-black/20 p-4 rounded-2xl backdrop-blur-md">
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Veículos Aguardando</p>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold">{waitingQueue.length}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Primary CTA - Only for Staff/Admin */}
      {role !== 'customer' && (
        <button 
          onClick={onJoinQueue}
          className="w-full py-5 bg-acid-lime text-midnight font-black text-lg rounded-2xl shadow-[0_12px_24px_-8px_rgba(182,243,0,0.4)] active:scale-95 transition-all flex items-center justify-center gap-3"
        >
          <PlusCircle size={24} />
          Entrar na Fila
        </button>
      )}

      {/* Queue Visualization */}
      <section>
        <div className="flex justify-between items-end mb-6">
          <h3 className="text-lg font-bold tracking-tight">Próximos Veículos</h3>
          <span className="text-xs font-bold text-deep-lime uppercase tracking-wider">{waitingQueue.length + (activeService ? 1 : 0)} no total</span>
        </div>
        <div className="space-y-3">
          {activeService && (
            <div className="flex items-center gap-4 p-4 bg-white rounded-2xl border-l-4 border-acid-lime shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-acid-lime/10 flex items-center justify-center text-deep-lime">
                {activeService.vehicle === 'car' ? <Car size={24} /> : <Bike size={24} />}
              </div>
              <div className="flex-1">
                <p className="font-bold text-sm uppercase">{activeService.customerName} - {activeService.plate}</p>
                <div className="flex items-center gap-2">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">{activeService.service} • Em Andamento</p>
                  {getStaffName(activeService.assignedStaffId) && (
                    <span className="text-[9px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded font-bold uppercase tracking-tighter">
                      Limpador: {getStaffName(activeService.assignedStaffId)}
                    </span>
                  )}
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs font-black text-deep-lime">AGORA</span>
              </div>
            </div>
          )}
          
          {waitingQueue.slice(0, 5).map((item, index) => (
            <div key={item.id} className={`flex items-center gap-4 p-4 rounded-2xl shadow-sm ${index === 0 ? 'bg-midnight ring-2 ring-acid-lime/50' : 'bg-white'}`}>
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${index === 0 ? 'bg-acid-lime text-midnight' : 'bg-slate-100 text-slate-400'}`}>
                {item.vehicle === 'car' ? <Car size={24} /> : <Bike size={24} />}
              </div>
              <div className="flex-1">
                <p className={`font-bold text-sm ${index === 0 ? 'text-white' : 'text-midnight'} uppercase`}>
                  {index === 0 ? 'Próximo' : item.customerName} • {item.plate}
                </p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">{item.service}</p>
              </div>
              <div className="text-right">
                <span className={`text-xs font-black ${index === 0 ? 'text-acid-lime' : 'text-slate-400'}`}>
                  {index === 0 ? 'EM BREVE' : `+${waitingQueue.slice(0, index).reduce((acc, curr) => acc + getServiceTime(curr.service), 0)} min`}
                </span>
              </div>
            </div>
          ))}

          {waitingQueue.length > 5 && (
            <p className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest pt-2">
              + {waitingQueue.length - 5} veículos na fila
            </p>
          )}

          {waitingQueue.length === 0 && !activeService && (
            <div className="text-center py-10 bg-white rounded-2xl border-2 border-dashed border-slate-100">
              <p className="text-slate-400 font-bold text-sm uppercase tracking-widest">Fila Vazia</p>
            </div>
          )}
        </div>
      </section>

      {/* Stats Grid */}
      <section className="grid grid-cols-2 gap-4">
        <div className="p-5 bg-white rounded-3xl shadow-sm border border-slate-100">
          <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center mb-4">
            <Clock size={18} className="text-deep-lime" />
          </div>
          <h4 className="text-2xl font-black mb-1">{estimatedTime} min</h4>
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Tempo Médio</p>
        </div>
        <div className="p-5 bg-white rounded-3xl shadow-sm border border-slate-100">
          <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center mb-4">
            <CheckCircle size={18} className="text-deep-lime" />
          </div>
          <h4 className="text-2xl font-black mb-1">{queue.filter(i => i.status === 'completed').length}</h4>
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Atendidos Hoje</p>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="bg-gradient-to-br from-acid-lime/20 to-transparent p-6 rounded-3xl border border-acid-lime/10">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-acid-lime rounded-2xl">
            <Star size={20} className="text-midnight" fill="currentColor" />
          </div>
          <div>
            <h4 className="font-bold text-sm mb-1">Programa de Fidelidade</h4>
            <p className="text-xs text-slate-500 leading-relaxed">Acumule pontos em cada serviço e troque por descontos exclusivos e lavagens gratuitas.</p>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

const FidelityView: React.FC<{ onBack?: () => void }> = ({ onBack }) => (
  <motion.div 
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
    className="pt-20 pb-32 px-4 md:px-8 max-w-4xl mx-auto space-y-8"
  >
    <div className="flex items-center gap-4 mb-4">
      {onBack && (
        <button 
          onClick={onBack}
          className="p-2 hover:bg-slate-100 rounded-xl text-slate-400 transition-colors"
          title="Voltar"
        >
          <ArrowRight size={20} className="rotate-180" />
        </button>
      )}
      <h2 className="text-2xl font-black tracking-tight text-midnight uppercase italic">FIDELIDADE</h2>
    </div>
    <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-2 bg-midnight rounded-3xl p-8 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-acid-lime/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
        <div className="relative z-10">
          <span className="text-acid-lime font-bold tracking-widest text-[10px] uppercase block mb-4">Cartão Fidelidade Digital</span>
          <h2 className="text-white text-3xl font-extrabold tracking-tight mb-6">Acompanhe seus pontos e ganhe prêmios!</h2>
          <div className="flex gap-3 mb-8">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="h-2 flex-1 rounded-full bg-white/10"></div>
            ))}
          </div>
          <div className="flex items-center justify-between bg-black/40 rounded-2xl p-4 border border-white/5 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <Star size={18} className="text-acid-lime" fill="currentColor" />
              <span className="text-white text-sm font-medium">Nível Iniciante</span>
            </div>
            <span className="text-acid-lime text-xs font-bold">0%</span>
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-3xl p-8 flex flex-col justify-center items-center text-center space-y-4 shadow-sm border border-slate-100">
        <div className="w-16 h-16 rounded-2xl bg-acid-lime flex items-center justify-center mb-2">
          <QrCode size={32} className="text-midnight" />
        </div>
        <div>
          <h3 className="font-bold text-lg leading-tight">Check-in Rápido</h3>
          <p className="text-slate-400 text-sm mt-1">Apresente no balcão para validar sua lavagem</p>
        </div>
        <button className="w-full py-3 turbo-gradient text-midnight font-bold rounded-xl active:scale-95 transition-transform">
          GERAR QR CODE
        </button>
      </div>
    </section>

    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold tracking-tight">Cupons Disponíveis</h3>
      </div>
      <div className="bg-white rounded-3xl p-12 text-center border border-slate-100">
        <p className="text-slate-400 font-bold text-sm uppercase tracking-widest">Nenhum cupom disponível no momento</p>
      </div>
    </section>

    <section className="space-y-6">
      <h3 className="text-xl font-bold tracking-tight">Histórico de Serviços</h3>
      <div className="bg-slate-50 rounded-3xl overflow-hidden border border-slate-100 p-12 text-center">
        <p className="text-slate-400 font-bold text-sm uppercase tracking-widest">Nenhum histórico disponível</p>
      </div>
    </section>
  </motion.div>
);

const AdminHUDView: React.FC<{ setView: (v: View) => void, queue: QueueItem[], onUpdateQueue: (newQueue: QueueItem[]) => void, role: UserRole }> = ({ setView, queue, onUpdateQueue, role }) => {
  const completedToday = queue.filter(item => item.status === 'completed').length;
  const activeService = queue.find(item => item.status === 'washing' || item.status === 'finishing');
  const waitingQueue = queue.filter(item => item.status === 'waiting');

  const updateStatus = (id: string, newStatus: QueueItem['status']) => {
    const newQueue = queue.map(item => {
      if (item.id === id) {
        return { ...item, status: newStatus };
      }
      return item;
    });
    onUpdateQueue(newQueue);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-20 pb-32 px-4 md:px-8 max-w-5xl mx-auto space-y-10"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center gap-4">
          {role === 'admin' && (
            <button 
              onClick={() => setView('dashboard')}
              className="p-2 hover:bg-slate-100 rounded-xl text-slate-400 transition-colors"
              title="Voltar ao Dashboard"
            >
              <ArrowRight size={20} className="rotate-180" />
            </button>
          )}
          <div>
            <h2 className="text-3xl font-black tracking-tight text-midnight uppercase">Operação Fila</h2>
            <p className="text-slate-400 text-sm font-medium">Gestão de fluxo e serviços em tempo real</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {role === 'staff' && (
            <div className="bg-acid-lime/10 px-4 py-2 rounded-xl flex items-center gap-2 border border-acid-lime/20">
              <CheckCircle size={18} className="text-acid-lime" />
              <div>
                <p className="text-[8px] font-black uppercase text-slate-500 tracking-tighter">LAVAGENS HOJE</p>
                <p className="text-lg font-black text-midnight leading-none">{completedToday}</p>
              </div>
            </div>
          )}
          <button 
            onClick={() => setView('customers')}
            className="bg-white border border-slate-100 text-midnight px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 shadow-sm hover:bg-slate-50 transition-all active:scale-95"
          >
            <Users size={18} />
            Clientes
          </button>
          <button 
            onClick={() => setView('entry')}
            className="bg-midnight text-white px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 shadow-lg hover:bg-black transition-all active:scale-95"
          >
            <PlusCircle size={18} />
            Novo Serviço
          </button>
        </div>
      </div>

    <section>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-acid-lime animate-pulse"></span>
          Serviço Ativo
        </h2>
        <span className="text-xs font-medium text-acid-lime bg-acid-lime/10 px-3 py-1 rounded-full border border-acid-lime/20">
          {activeService ? 'BOX 01' : 'NENHUM ATIVO'}
        </span>
      </div>
      
      {activeService ? (
        <div className="bg-midnight rounded-2xl p-6 text-white overflow-hidden relative border border-white/5 shadow-2xl">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="mb-4">
                <span className="text-[10px] font-bold uppercase tracking-widest text-acid-lime block mb-1">VEÍCULO EM TRATAMENTO</span>
                <h3 className="text-3xl font-black tracking-tight leading-none uppercase">{activeService.customerName}</h3>
                <div className="flex items-center gap-3 mt-2">
                  <span className="bg-white/10 px-2 py-0.5 rounded text-xs font-mono font-bold border border-white/10 tracking-widest uppercase">{activeService.plate}</span>
                  <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">{activeService.vehicle === 'car' ? 'Carro' : 'Moto'}</span>
                </div>
              </div>
              <div className="flex items-center gap-4 mb-6">
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Status Atual</span>
                  <span className="text-2xl font-black font-mono text-acid-lime uppercase tabular-nums">
                    {activeService.status === 'washing' ? 'Lavando' : 'Finalizando'}
                  </span>
                </div>
                <div className="h-10 w-px bg-white/10"></div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Tipo de Serviço</span>
                  <span className="text-sm font-bold text-white uppercase">{activeService.service}</span>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={() => updateStatus(activeService.id, 'washing')}
                  className={`flex items-center justify-center gap-2 border py-3 rounded-xl transition-all active:scale-95 ${activeService.status === 'washing' ? 'bg-acid-lime text-midnight border-acid-lime' : 'bg-white/5 hover:bg-white/10 border-white/10'}`}
                >
                  <Droplets size={16} />
                  <span className="text-xs font-bold uppercase tracking-widest">Lavando</span>
                </button>
                <button 
                  onClick={() => updateStatus(activeService.id, 'finishing')}
                  className={`flex items-center justify-center gap-2 border py-3 rounded-xl transition-all active:scale-95 ${activeService.status === 'finishing' ? 'bg-acid-lime text-midnight border-acid-lime' : 'bg-white/5 hover:bg-white/10 border-white/10'}`}
                >
                  <Sparkles size={16} />
                  <span className="text-xs font-bold uppercase tracking-widest">Finalizando</span>
                </button>
              </div>
              <button 
                onClick={() => updateStatus(activeService.id, 'completed')}
                className="turbo-gradient text-midnight py-4 rounded-xl font-bold uppercase tracking-widest text-sm flex items-center justify-center gap-2 active:scale-95 transition-transform shadow-[0_0_20px_rgba(182,243,0,0.3)]"
              >
                <CheckCircle size={20} />
                Concluir Serviço
              </button>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 w-full h-1.5 bg-white/5">
            <div className="h-full turbo-gradient transition-all duration-500" style={{ width: activeService.status === 'washing' ? '50%' : '85%' }}></div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl p-12 text-center border-2 border-dashed border-slate-100">
          <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <Zap size={32} className="text-slate-200" />
          </div>
          <h3 className="text-lg font-bold text-midnight">Nenhum serviço ativo</h3>
          <p className="text-slate-400 text-sm mt-1">Assuma um veículo da fila abaixo para começar.</p>
        </div>
      )}
    </section>

    <section>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400">Fila de Espera ({waitingQueue.length})</h2>
        <MoreVertical className="text-slate-400 cursor-pointer" size={20} />
      </div>
      
      {waitingQueue.length === 0 ? (
        <div className="bg-slate-50 rounded-2xl p-10 text-center border border-slate-100">
          <p className="text-slate-400 font-bold text-sm uppercase tracking-widest">Fila Vazia</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {waitingQueue.map((item, index) => (
            <div key={item.id} className={`bg-white rounded-2xl p-5 shadow-sm border transition-all flex flex-col justify-between group ${index === 0 ? 'border-acid-lime/30 ring-1 ring-acid-lime/10' : 'border-slate-100'}`}>
              <div className="flex justify-between items-start mb-4">
                <div>
                  {index === 0 && (
                    <span className="inline-block px-2 py-0.5 rounded bg-midnight text-white text-[10px] font-bold uppercase tracking-widest mb-2">PRÓXIMO DA FILA</span>
                  )}
                  <h4 className="text-xl font-bold text-midnight tracking-tight uppercase">{item.customerName}</h4>
                  <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">Placa: {item.plate} • {item.vehicle === 'car' ? 'Carro' : 'Moto'}</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-midnight">
                  {item.vehicle === 'car' ? <Car size={24} /> : <Bike size={24} />}
                </div>
              </div>
              <div className="flex items-center gap-4 py-3 border-y border-slate-50 mb-4">
                <div className="flex items-center gap-1.5">
                  <Clock size={14} className="text-deep-lime" />
                  <span className="text-xs font-bold text-slate-500">Aguardando: {item.timeInQueue}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Droplets size={14} className="text-deep-lime" />
                  <span className="text-xs font-bold text-slate-500 uppercase">{item.service}</span>
                </div>
              </div>
              <button 
                onClick={() => updateStatus(item.id, 'washing')}
                className="w-full bg-midnight text-white py-3 rounded-lg font-bold uppercase tracking-widest text-[11px] hover:bg-black transition-colors active:scale-95 flex items-center justify-center gap-2"
              >
                Assumir Serviço
                <ArrowRight size={14} />
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
    </motion.div>
  );
};

const AnalyticsView: React.FC<{ setView: (v: View) => void, queue: QueueItem[] }> = ({ setView, queue }) => {
  const completedToday = queue.filter(item => item.status === 'completed').length;
  const revenueToday = completedToday * 120;

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      className="pt-20 pb-32 px-4 md:px-8 max-w-7xl mx-auto space-y-8"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setView('dashboard')}
            className="p-2 hover:bg-slate-100 rounded-xl text-slate-400 transition-colors"
            title="Voltar ao Dashboard"
          >
            <ArrowRight size={20} className="rotate-180" />
          </button>
          <div>
            <h2 className="text-3xl font-black tracking-tight text-midnight uppercase italic">FINANCEIRO & ANÁLISE</h2>
            <p className="text-slate-400 text-sm font-medium">Desempenho e métricas do Atelier</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setView('customers')}
            className="bg-white border border-slate-100 text-midnight px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 shadow-sm hover:bg-slate-50 transition-all active:scale-95"
          >
            <Users size={18} />
            Clientes
          </button>
          <button 
            onClick={() => setView('entry')}
            className="bg-midnight text-white px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 shadow-lg hover:bg-black transition-all active:scale-95"
          >
            <PlusCircle size={18} />
            Novo Serviço
          </button>
        </div>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-midnight p-6 rounded-xl relative overflow-hidden group border-l-4 border-acid-lime shadow-lg">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Wallet size={80} className="text-white" />
          </div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-acid-lime mb-1">HOJE</p>
          <h2 className="text-4xl font-extrabold text-white tracking-tight">R$ {revenueToday.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</h2>
          <div className="mt-4 flex items-center gap-2">
            <span className="text-[10px] bg-acid-lime text-midnight px-2 py-0.5 rounded-full font-bold">
              {completedToday} serviços concluídos
            </span>
          </div>
        </div>
      
      <div className="bg-white p-6 rounded-xl border-l-4 border-slate-200 shadow-sm">
        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">ESTA SEMANA</p>
        <h2 className="text-4xl font-extrabold text-midnight tracking-tight">R$ 0,00</h2>
        <div className="mt-4 flex items-center gap-2">
          <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
            <div className="bg-slate-200 h-full w-[0%] rounded-full"></div>
          </div>
          <span className="text-[10px] font-bold text-slate-400">0% da meta</span>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl border-l-4 border-slate-200 shadow-sm">
        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">MÊS ATUAL</p>
        <h2 className="text-4xl font-extrabold text-midnight tracking-tight">R$ 0,00</h2>
        <div className="mt-4 flex items-center gap-2">
          <TrendingUp size={16} className="text-slate-300" />
          <span className="text-[10px] font-bold text-slate-400">Aguardando dados</span>
        </div>
      </div>
    </section>

    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-8 space-y-8">
        <div className="bg-midnight text-white p-8 rounded-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-acid-lime/10 to-transparent"></div>
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <h3 className="text-2xl font-bold mb-2">Produtividade Semanal</h3>
              <p className="text-slate-400 text-sm max-w-md">Acompanhe aqui o desempenho da sua equipe em tempo real.</p>
            </div>
            <div className="flex gap-4">
              <div className="text-center">
                <p className="text-[10px] font-bold uppercase tracking-widest text-acid-lime mb-1">VEÍCULOS</p>
                <p className="text-2xl font-black">0</p>
              </div>
              <div className="w-px h-10 bg-white/10"></div>
              <div className="text-center">
                <p className="text-[10px] font-bold uppercase tracking-widest text-acid-lime mb-1">AVALIAÇÃO</p>
                <p className="text-2xl font-black">-</p>
              </div>
            </div>
          </div>
          <div className="relative z-10 mt-8 flex items-end justify-between h-32 gap-2">
            {[
              { day: 'SEG', height: '0%' },
              { day: 'TER', height: '0%' },
              { day: 'QUA', height: '0%' },
              { day: 'QUI', height: '0%' },
              { day: 'SEX', height: '0%' },
              { day: 'SAB', height: '0%' },
            ].map((bar, i) => (
              <div key={i} className="w-full bg-white/5 rounded-t-lg relative group h-full flex flex-col justify-end">
                <div 
                  className="w-full bg-white/10 rounded-t-lg transition-all" 
                  style={{ height: bar.height }}
                ></div>
                <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[9px] font-bold text-slate-500">
                  {bar.day}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-end">
            <h3 className="text-xl font-bold tracking-tight">Últimas Comissões</h3>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest cursor-pointer">Ver Histórico</span>
          </div>
          <div className="space-y-2">
            <div className="bg-white p-12 rounded-xl text-center border border-slate-100">
              <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">Nenhum registro de comissão</p>
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-4">
        <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-24 border border-slate-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold">Ranking de Produtividade</h3>
            <BadgeCheck size={20} className="text-acid-lime" fill="currentColor" />
          </div>
          <div className="space-y-6">
            <p className="text-center py-8 text-slate-400 text-xs font-bold uppercase tracking-widest">Nenhum dado de produtividade disponível</p>
          </div>
          <button className="w-full mt-8 turbo-gradient text-midnight font-black text-xs uppercase tracking-[0.2em] py-4 rounded-xl shadow-lg active:scale-95 transition-transform">
            Ver Ranking Completo
          </button>
        </div>
      </div>
    </div>
  </motion.div>
  );
};

const CustomersView: React.FC<{ onBack?: () => void, customers: Customer[], onUpdateCustomers: (c: Customer[]) => void }> = ({ onBack, customers, onUpdateCustomers }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<any>(null);
  const [customerToDelete, setCustomerToDelete] = useState<number | string | null>(null);
  
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    plate: '',
    vehicle: ''
  });

  useEffect(() => {
    if (editingCustomer) {
      setFormData({
        name: editingCustomer.name,
        phone: editingCustomer.phone,
        plate: editingCustomer.plate,
        vehicle: editingCustomer.vehicle
      });
      setIsAdding(true);
    } else {
      if (!isAdding) {
        setFormData({ name: '', phone: '', plate: '', vehicle: '' });
      }
    }
  }, [editingCustomer, isAdding]);

  const handleSaveCustomer = () => {
    if (!formData.name || !formData.plate) return;
    
    if (editingCustomer) {
      const updatedCustomers = customers.map((c: any) => 
        c.id === editingCustomer.id ? { ...c, ...formData } : c
      );
      onUpdateCustomers(updatedCustomers);
    } else {
      const newCustomer = {
        id: Date.now(),
        ...formData,
        email: `${formData.name.toLowerCase().replace(/\s+/g, '.')}@example.com`,
        points: 0
      } as Customer;
      onUpdateCustomers([newCustomer, ...customers]);
    }

    setIsAdding(false);
    setEditingCustomer(null);
    setFormData({ name: '', phone: '', plate: '', vehicle: '' });
  };

  const handleDeleteCustomer = (id: number | string) => {
    onUpdateCustomers(customers.filter((c: any) => c.id !== id));
    setCustomerToDelete(null);
  };

  const filteredCustomers = customers.filter((c: any) => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.plate.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="pt-20 pb-32 px-4 md:px-8 max-w-5xl mx-auto space-y-8"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center gap-4">
          {onBack && (
            <button 
              onClick={onBack}
              className="p-2 hover:bg-slate-100 rounded-xl text-slate-400 transition-colors"
              title="Voltar"
            >
              <ArrowRight size={20} className="rotate-180" />
            </button>
          )}
          <div>
            <h2 className="text-3xl font-black tracking-tight text-midnight uppercase">Cadastro de Clientes</h2>
            <p className="text-slate-400 text-sm font-medium">Gerencie sua base de clientes e fidelidade</p>
          </div>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="bg-acid-lime text-midnight px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 shadow-lg active:scale-95 transition-all"
        >
          <PlusCircle size={18} />
          Novo Cliente
        </button>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
        <input 
          type="text" 
          placeholder="Buscar por nome ou placa..." 
          className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl border border-slate-100 shadow-sm focus:ring-2 focus:ring-acid-lime focus:border-transparent outline-none transition-all"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredCustomers.map((customer: any) => (
          <div key={customer.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all group">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-midnight flex items-center justify-center text-acid-lime">
                  <User size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-midnight">{customer.name}</h4>
                  <p className="text-xs text-slate-400 font-medium">{customer.phone}</p>
                </div>
              </div>
              <div className="flex items-center gap-1 bg-acid-lime/10 px-3 py-1 rounded-full">
                <Star size={12} className="text-deep-lime" fill="currentColor" />
                <span className="text-xs font-black text-deep-lime">{customer.points}</span>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 py-4 border-y border-slate-50 mb-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Veículo Principal</p>
                <p className="text-sm font-bold text-midnight">{customer.vehicle}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Placa</p>
                <p className="text-sm font-bold text-midnight">{customer.plate}</p>
              </div>
            </div>

            <div className="flex gap-2">
              <button className="flex-1 py-2 bg-slate-50 hover:bg-slate-100 text-midnight text-xs font-bold rounded-lg transition-colors">
                Ver Histórico
              </button>
              <button 
                onClick={() => setEditingCustomer(customer)}
                className="p-2 bg-slate-50 hover:bg-acid-lime/20 text-midnight rounded-lg transition-colors"
                title="Editar"
              >
                <Settings size={16} />
              </button>
              <button 
                onClick={() => setCustomerToDelete(customer.id)}
                className="p-2 bg-slate-50 hover:bg-red-50 text-red-500 rounded-lg transition-colors"
                title="Excluir"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {isAdding && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-midnight/60 backdrop-blur-sm"
              onClick={() => setIsAdding(false)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md bg-white rounded-[2.5rem] p-8 shadow-2xl space-y-6"
            >
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-black text-midnight italic tracking-tight">
                  {editingCustomer ? 'EDITAR CLIENTE' : 'NOVO CLIENTE'}
                </h3>
                <button 
                  onClick={() => { setIsAdding(false); setEditingCustomer(null); }} 
                  className="p-2 hover:bg-slate-100 rounded-full transition-colors"
                >
                  <X size={20} className="text-slate-400" />
                </button>
              </div>

              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-1">Nome Completo</label>
                  <input 
                    type="text" 
                    placeholder="Ex: João Silva" 
                    className="w-full px-5 py-4 bg-slate-50 rounded-2xl border-none focus:ring-2 focus:ring-acid-lime outline-none transition-all"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-1">Telefone</label>
                    <input 
                      type="text" 
                      placeholder="(00) 00000-0000" 
                      className="w-full px-5 py-4 bg-slate-50 rounded-2xl border-none focus:ring-2 focus:ring-acid-lime outline-none transition-all"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-1">Placa</label>
                    <input 
                      type="text" 
                      placeholder="ABC-1234" 
                      className="w-full px-5 py-4 bg-slate-50 rounded-2xl border-none focus:ring-2 focus:ring-acid-lime outline-none transition-all uppercase"
                      value={formData.plate}
                      onChange={(e) => setFormData({...formData, plate: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-1">Veículo</label>
                  <input 
                    type="text" 
                    placeholder="Ex: BMW M4" 
                    className="w-full px-5 py-4 bg-slate-50 rounded-2xl border-none focus:ring-2 focus:ring-acid-lime outline-none transition-all"
                    value={formData.vehicle}
                    onChange={(e) => setFormData({...formData, vehicle: e.target.value})}
                  />
                </div>
              </div>

              <button 
                onClick={handleSaveCustomer}
                className="w-full py-5 bg-midnight text-white font-black rounded-2xl shadow-xl active:scale-95 transition-all uppercase tracking-widest text-sm"
              >
                {editingCustomer ? 'Salvar Alterações' : 'Cadastrar Cliente'}
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {customerToDelete !== null && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-midnight/60 backdrop-blur-sm"
              onClick={() => setCustomerToDelete(null)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative w-full max-w-sm bg-white rounded-[2rem] p-8 shadow-2xl text-center space-y-6"
            >
              <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center text-red-500 mx-auto">
                <Trash2 size={32} />
              </div>
              <div>
                <h3 className="text-xl font-black text-midnight uppercase italic">Excluir Cliente?</h3>
                <p className="text-slate-500 text-sm mt-2">Esta ação não pode ser desfeita. O histórico do cliente também será afetado.</p>
              </div>
              <div className="flex gap-3">
                <button 
                  onClick={() => setCustomerToDelete(null)}
                  className="flex-1 py-4 bg-slate-100 text-slate-600 font-bold rounded-xl hover:bg-slate-200 transition-colors"
                >
                  Cancelar
                </button>
                <button 
                  onClick={() => handleDeleteCustomer(customerToDelete)}
                  className="flex-1 py-4 bg-red-500 text-white font-bold rounded-xl hover:bg-red-600 transition-colors shadow-lg shadow-red-200"
                >
                  Excluir
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const CheckinView: React.FC<{ onProceed: () => void }> = ({ onProceed }) => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="min-h-[100dvh] flex flex-col items-center justify-center p-6 bg-midnight text-white text-center space-y-8"
  >
    <div className="w-24 h-24 bg-acid-lime rounded-3xl flex items-center justify-center shadow-[0_0_50px_rgba(191,255,0,0.3)]">
      <Zap size={48} className="text-midnight" fill="currentColor" />
    </div>
    
    <div className="space-y-2">
      <h2 className="text-4xl font-black italic tracking-tighter text-acid-lime">BEM-VINDO AO ATELIER</h2>
      <p className="text-slate-400 font-medium">Precision Detailing & Care</p>
    </div>

    <div className="bg-white/5 p-8 rounded-[2.5rem] border border-white/10 space-y-6 max-w-sm w-full">
      <div className="space-y-2">
        <h3 className="text-xl font-bold">Check-in Realizado!</h3>
        <p className="text-sm text-slate-400 leading-relaxed">
          Você agora está conectado ao nosso painel em tempo real. Acompanhe sua posição na fila e ganhe pontos de fidelidade.
        </p>
      </div>
      
      <button 
        onClick={onProceed}
        className="w-full bg-acid-lime text-midnight py-5 rounded-2xl font-black text-sm uppercase tracking-widest shadow-lg hover:scale-105 transition-all active:scale-95"
      >
        Ver Fila de Espera
      </button>
    </div>

    <p className="text-[10px] text-slate-500 uppercase tracking-[0.3em] font-bold">
      Qualidade • Precisão • Estilo
    </p>
  </motion.div>
);

const StaffRegistrationView: React.FC<{ onComplete: (member: StaffMember) => void }> = ({ onComplete }) => {
  const [formData, setFormData] = useState<Partial<StaffMember>>({
    role: 'washer',
    status: 'offline',
    completedToday: 0,
    rating: 5.0,
    authorized: false
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.cpf || !formData.phone) {
      alert('Por favor, preencha todos os campos obrigatórios.');
      return;
    }
    
    const newMember: StaffMember = {
      ...formData,
      id: `pending_${Date.now()}`,
      photo: `https://picsum.photos/seed/${Date.now()}/100/100`,
      startTime: '-',
      authorized: false
    } as StaffMember;
    
    onComplete(newMember);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="min-h-[100dvh] flex items-center justify-center p-6 bg-slate-50"
      >
        <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl text-center space-y-6 max-w-md border border-slate-100">
          <div className="w-20 h-20 bg-acid-lime/20 rounded-full flex items-center justify-center text-acid-lime mx-auto">
            <ShieldCheck size={40} />
          </div>
          <h2 className="text-3xl font-black text-midnight italic uppercase leading-tight">CADASTRO ENVIADO!</h2>
          <p className="text-slate-500 font-medium">Seu cadastro foi enviado para o administrador. Por favor, aguarde a autorização para acessar o painel da equipe.</p>
          <div className="pt-4">
            <div className="inline-flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest text-slate-400">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
              Aguardando Aprovação
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="min-h-[100dvh] pt-20 pb-32 px-4 bg-slate-50"
    >
      <div className="max-w-md mx-auto space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 bg-midnight text-acid-lime px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">
            <Zap size={14} fill="currentColor" />
            Portal do Colaborador
          </div>
          <h1 className="text-4xl font-black text-midnight italic uppercase tracking-tighter">NOVO CADASTRO</h1>
          <p className="text-slate-400 font-medium">Preencha seus dados para solicitar acesso ao sistema.</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-[2rem] shadow-xl border border-slate-100 space-y-6">
          <div className="space-y-4">
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 block">Nome Completo</label>
              <input 
                type="text" 
                required
                value={formData.name || ''}
                onChange={e => setFormData({...formData, name: e.target.value})}
                className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-acid-lime outline-none"
                placeholder="Seu nome completo"
              />
            </div>
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 block">CPF</label>
              <input 
                type="text" 
                required
                value={formData.cpf || ''}
                onChange={e => setFormData({...formData, cpf: e.target.value})}
                className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-acid-lime outline-none"
                placeholder="000.000.000-00"
              />
            </div>
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 block">WhatsApp / Celular</label>
              <input 
                type="tel" 
                required
                value={formData.phone || ''}
                onChange={e => setFormData({...formData, phone: e.target.value})}
                className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-acid-lime outline-none"
                placeholder="(00) 00000-0000"
              />
            </div>
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 block">Cargo Pretendido</label>
              <select 
                value={formData.role}
                onChange={e => setFormData({...formData, role: e.target.value as any})}
                className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-acid-lime outline-none"
              >
                <option value="washer">Lavador</option>
                <option value="detailer">Detailer / Polidor</option>
              </select>
            </div>
          </div>

          <div className="pt-4">
            <button 
              type="submit"
              className="w-full py-4 bg-midnight text-acid-lime font-black text-sm rounded-xl shadow-lg active:scale-95 transition-all uppercase tracking-widest"
            >
              Solicitar Autorização
            </button>
          </div>
          
          <div className="flex gap-3 p-4 bg-blue-50 rounded-2xl border border-blue-100">
            <ShieldCheck size={18} className="text-blue-600 shrink-0" />
            <p className="text-[10px] text-blue-800 leading-tight font-medium">Seus dados serão processados de acordo com a LGPD e estão sujeitos à aprovação do administrador da unidade.</p>
          </div>
        </form>
      </div>
    </motion.div>
  );
};

const ShareView: React.FC<{ onBack?: () => void }> = ({ onBack }) => {
  const [copied, setCopied] = useState<string | null>(null);
  const [showQR, setShowQR] = useState<string | null>(null);

  const getShareLink = (role: UserRole, view: View, setup?: string) => {
    const url = new URL(window.location.href);
    url.searchParams.set('role', role);
    url.searchParams.set('view', view);
    if (setup) url.searchParams.set('setup', setup);
    return url.toString();
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const shareOptions = [
    {
      id: 'customer',
      title: 'Versão do Cliente',
      role: 'customer' as UserRole,
      view: 'queue' as View,
      icon: <User size={24} />,
      desc: 'Link para clientes entrarem na fila e verem fidelidade.'
    },
    {
      id: 'staff-setup',
      title: 'Configurar Celular Equipe',
      role: 'staff' as UserRole,
      view: 'staff-setup' as View,
      setup: 'staff',
      icon: <UserPlus size={24} />,
      desc: 'Use este QR Code no celular do funcionário para autenticá-lo rapidamente.'
    },
    {
      id: 'staff',
      title: 'Portal do Funcionário',
      role: 'staff' as UserRole,
      view: 'staff-setup' as View,
      setup: 'staff',
      icon: <Zap size={24} />,
      desc: 'Link para funcionários acessarem o painel de operação.'
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="pt-20 pb-32 px-4 md:px-8 max-w-4xl mx-auto space-y-12"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center gap-4">
          {onBack && (
            <button 
              onClick={onBack}
              className="p-2 hover:bg-slate-100 rounded-xl text-slate-400 transition-colors"
              title="Voltar"
            >
              <ArrowRight size={20} className="rotate-180" />
            </button>
          )}
          <div>
            <h2 className="text-3xl font-black tracking-tight text-midnight uppercase italic">COMPARTILHAR & ACESSO</h2>
            <p className="text-slate-400 text-sm font-medium">Gere links e QR Codes para sua equipe e clientes</p>
          </div>
        </div>
      </div>

      {/* Totem de Autoatendimento Section */}
      <section className="bg-acid-lime p-8 rounded-[3rem] shadow-2xl relative overflow-hidden group print:fixed print:inset-0 print:z-[9999] print:bg-white print:p-0 print:m-0 print:rounded-none print:shadow-none print:flex print:items-center print:justify-center">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 rounded-full -mr-20 -mt-20 blur-3xl group-hover:bg-white/30 transition-all duration-700 print:hidden"></div>
        
        {/* Logo para Impressão */}
        <div className="hidden print:flex absolute top-12 left-0 right-0 flex-col items-center gap-4">
          <div className="flex items-center gap-3">
            <Zap className="text-midnight" size={40} fill="currentColor" />
            <h1 className="text-4xl font-black italic tracking-tighter text-midnight">ATELIER</h1>
          </div>
          <div className="h-1 w-32 bg-midnight rounded-full"></div>
        </div>

        <div className="relative z-10 flex flex-col md:flex-row items-center gap-10 print:flex-col print:gap-12">
          <div className="bg-white p-6 rounded-[2rem] shadow-xl print:shadow-none print:border-[12px] print:border-midnight print:p-10">
            <QRCodeSVG 
              value={getShareLink('customer', 'checkin')} 
              size={220}
              level="H"
              includeMargin={false}
              className="print:w-[400px] print:h-[400px]"
              imageSettings={{
                src: "https://picsum.photos/seed/atelier/100/100",
                x: undefined,
                y: undefined,
                height: 50,
                width: 50,
                excavate: true,
              }}
            />
          </div>
          <div className="flex-1 text-center md:text-left space-y-4 print:text-center">
            <div className="inline-flex items-center gap-2 bg-midnight text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest print:hidden">
              <QrCode size={14} />
              Totem de Entrada
            </div>
            <h3 className="text-4xl font-black text-midnight italic leading-none print:text-6xl print:mb-6">QR CODE PARA CLIENTES</h3>
            <p className="text-midnight/70 font-medium text-lg leading-relaxed print:text-2xl print:text-midnight">
              Imprima este QR Code e coloque na entrada da sua oficina. <br className="hidden md:block" />
              O cliente escaneia e já entra direto no seu aplicativo para ver a fila.
            </p>
            
            {/* Mensagem extra na impressão */}
            <div className="hidden print:block pt-8">
              <p className="text-midnight font-black text-xl uppercase tracking-[0.2em]">Escaneie e entre na fila agora</p>
            </div>

            <div className="flex flex-wrap gap-3 pt-2 print:hidden">
              <button 
                onClick={() => window.print()}
                className="bg-midnight text-white px-8 py-4 rounded-2xl font-bold text-sm shadow-lg hover:scale-105 transition-all active:scale-95 flex items-center gap-2"
              >
                <PlusCircle size={18} />
                Imprimir para Balcão
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {shareOptions.map((opt) => {
          const link = getShareLink(opt.role, opt.view, (opt as any).setup);
          const isStaff = opt.id === 'staff' || opt.id === 'staff-setup';
          return (
            <div key={opt.id} className={`bg-white p-8 rounded-[2.5rem] border shadow-sm space-y-6 flex flex-col relative overflow-hidden ${isStaff ? 'border-amber-100' : 'border-slate-100'}`}>
              {isStaff && (
                <div className="absolute top-0 right-0 p-1 bg-amber-400 text-midnight text-[8px] font-black uppercase tracking-tighter px-3 rounded-bl-lg">USO INTERNO</div>
              )}
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-midnight flex items-center justify-center text-acid-lime shadow-lg">
                  {opt.icon}
                </div>
                <div>
                  <h3 className="font-bold text-xl text-midnight">{opt.title}</h3>
                  <p className="text-xs text-slate-400 font-medium">{opt.desc}</p>
                </div>
              </div>

              <div className="flex-1 bg-slate-50 p-4 rounded-2xl border border-slate-100 break-all">
                <p className="text-[10px] font-mono text-slate-500 leading-relaxed">
                  {link}
                </p>
              </div>

              <div className="flex gap-3">
                <button 
                  onClick={() => copyToClipboard(link, opt.id)}
                  className={`flex-1 py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all active:scale-95 ${copied === opt.id ? 'bg-acid-lime text-midnight' : 'bg-midnight text-white'}`}
                >
                  {copied === opt.id ? <CheckCircle size={18} /> : <Copy size={18} />}
                  {copied === opt.id ? 'Copiado!' : 'Copiar Link'}
                </button>
                <button 
                  onClick={() => setShowQR(showQR === opt.id ? null : opt.id)}
                  className={`p-4 rounded-xl transition-all ${showQR === opt.id ? 'bg-acid-lime text-midnight' : 'bg-slate-100 text-midnight hover:bg-slate-200'}`}
                >
                  <QrCode size={20} />
                </button>
              </div>

              {showQR === opt.id && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute inset-0 bg-white/95 backdrop-blur-sm z-20 flex flex-col items-center justify-center p-8 space-y-4"
                >
                  <div className="bg-white p-4 rounded-2xl shadow-2xl border border-slate-100">
                    <QRCodeSVG value={link} size={180} />
                  </div>
                  <p className="text-sm font-bold text-midnight">Escaneie para acessar</p>
                  <button 
                    onClick={() => setShowQR(null)}
                    className="text-xs font-bold text-slate-400 uppercase tracking-widest hover:text-midnight transition-colors"
                  >
                    Fechar
                  </button>
                </motion.div>
              )}
            </div>
          );
        })}
      </div>

      <section className="bg-midnight rounded-3xl p-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-acid-lime/5 rounded-full -mr-20 -mt-20 blur-3xl"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-2xl font-bold mb-2">Como funciona?</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Ao abrir esses links, o aplicativo detecta automaticamente o cargo (Cliente ou Funcionário) e abre na tela correta. 
              Isso facilita o envio via WhatsApp para sua equipe ou para os clientes no balcão.
            </p>
          </div>
          <div className="w-32 h-32 bg-white p-2 rounded-2xl shadow-2xl">
            <QrCode size={112} className="text-midnight" />
          </div>
        </div>
      </section>
    </motion.div>
  );
};

const HistoryView: React.FC<{ onBack?: () => void, queue: QueueItem[], role: UserRole }> = ({ onBack, queue, role }) => {
  const historyItems = queue.filter(item => item.status === 'completed');

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="pt-20 pb-32 px-4 md:px-8 max-w-2xl mx-auto space-y-6"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          {onBack && (
            <button 
              onClick={onBack}
              className="p-2 hover:bg-slate-100 rounded-xl text-slate-400 transition-colors"
              title="Voltar"
            >
              <ArrowRight size={20} className="rotate-180" />
            </button>
          )}
          <h2 className="text-2xl font-black tracking-tight text-midnight uppercase">Histórico de Lavagens</h2>
        </div>
        <button className="p-2 bg-slate-100 rounded-xl text-slate-500">
          <Filter size={20} />
        </button>
      </div>

      <div className="space-y-4">
        {historyItems.length === 0 ? (
          <div className="bg-white p-10 rounded-3xl border-2 border-dashed border-slate-100 text-center">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <History size={32} className="text-slate-300" />
            </div>
            <h3 className="text-lg font-bold text-midnight">Nenhuma lavagem concluída</h3>
            <p className="text-slate-400 text-sm mt-1">As lavagens finalizadas aparecerão aqui.</p>
          </div>
        ) : (
          historyItems.map((item, i) => (
            <div key={i} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Concluído</p>
                  <h4 className="font-bold text-midnight uppercase">{item.vehicle === 'car' ? 'Carro' : 'Moto'} • {item.plate}</h4>
                  <p className="text-xs font-medium text-slate-500">{item.customerName}</p>
                </div>
                <span className="text-[10px] font-black uppercase px-2 py-1 rounded-full bg-acid-lime/10 text-deep-lime">
                  Concluído
                </span>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-slate-50">
                <div className="flex items-center gap-2">
                  <Droplets size={14} className="text-acid-lime" />
                  <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">{item.service}</span>
                </div>
                {role === 'admin' && (
                  <p className="font-black text-midnight">R$ 85,00</p>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </motion.div>
  );
};

const DashboardAdmin: React.FC<{ setView: (v: View) => void, queue: QueueItem[] }> = ({ setView, queue }) => {
  const [copied, setCopied] = useState<string | null>(null);
  
  const waitingCount = queue.filter(item => item.status === 'waiting').length;
  const activeCount = queue.filter(item => item.status === 'washing' || item.status === 'finishing').length;
  const completedToday = queue.filter(item => item.status === 'completed').length;
  
  // Mock financial calculation based on completed services
  const revenueToday = completedToday * 120; // Average price R$ 120

  const copyLink = (role: UserRole, view: View, id: string) => {
    const url = new URL(window.location.href);
    url.searchParams.set('role', role);
    url.searchParams.set('view', view);
    navigator.clipboard.writeText(url.toString());
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-20 pb-32 px-4 md:px-8 max-w-7xl mx-auto space-y-8"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black tracking-tight text-midnight uppercase italic">PAINEL COMPLETO</h2>
          <p className="text-slate-400 text-sm font-medium">Gestão Integral - Atelier Precision Detailing</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setView('share')}
            className="bg-white border border-slate-100 text-midnight px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 shadow-sm hover:bg-slate-50 transition-all active:scale-95"
          >
            <QrCode size={18} />
            Compartilhar
          </button>
          <button 
            onClick={() => setView('customers')}
            className="bg-white border border-slate-100 text-midnight px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 shadow-sm hover:bg-slate-50 transition-all active:scale-95"
          >
            <Users size={18} />
            Clientes
          </button>
          <button 
            onClick={() => setView('entry')}
            className="bg-midnight text-white px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 shadow-lg hover:bg-black transition-all active:scale-95"
          >
            <PlusCircle size={18} />
            Novo Serviço
          </button>
          <button className="bg-white border border-slate-100 p-3 rounded-xl text-midnight shadow-sm hover:bg-slate-50 transition-all">
            <Filter size={20} />
          </button>
        </div>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm group hover:border-acid-lime transition-all cursor-pointer" onClick={() => setView('staff-stats')}>
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-acid-lime/10 rounded-lg text-deep-lime">
              <Wallet size={20} />
            </div>
            <span className="text-[10px] text-acid-lime font-bold">0%</span>
          </div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">FATURAMENTO HOJE</p>
          <h3 className="text-2xl font-black text-midnight">R$ {revenueToday.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</h3>
        </div>
        
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm group hover:border-acid-lime transition-all cursor-pointer" onClick={() => setView('staff-queue')}>
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
              <Car size={20} />
            </div>
            <span className="text-[10px] text-blue-600 font-bold">{activeCount} Ativos</span>
          </div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">VEÍCULOS NA FILA</p>
          <h3 className="text-2xl font-black text-midnight">{waitingCount.toString().padStart(2, '0')}</h3>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm group hover:border-acid-lime transition-all cursor-pointer" onClick={() => setView('customers')}>
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-purple-50 rounded-lg text-purple-600">
              <Users size={20} />
            </div>
            <span className="text-[10px] text-purple-600 font-bold">0 Novos</span>
          </div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">CLIENTES (MÊS)</p>
          <h3 className="text-2xl font-black text-midnight">0</h3>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm group hover:border-acid-lime transition-all cursor-pointer" onClick={() => setView('staff-management')}>
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-acid-lime/10 rounded-lg text-deep-lime">
              <UserPlus size={20} />
            </div>
            <span className="text-[10px] text-acid-lime font-bold">Gestão CLT</span>
          </div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">EQUIPE & CONTRATOS</p>
          <h3 className="text-2xl font-black text-midnight">Gerenciar</h3>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm group hover:border-acid-lime transition-all cursor-pointer" onClick={() => setView('settings')}>
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-slate-50 rounded-lg text-slate-600">
              <Settings size={20} />
            </div>
            <span className="text-[10px] text-slate-400 font-bold">Unidade</span>
          </div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">CONFIGURAÇÕES SAAS</p>
          <h3 className="text-2xl font-black text-midnight">Ajustar</h3>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Operational & Financial */}
        <div className="lg:col-span-8 space-y-8">
          {/* Real-time Queue Summary */}
          <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Zap size={20} className="text-acid-lime" />
                <h4 className="font-bold text-midnight">Operação em Tempo Real</h4>
              </div>
              <button onClick={() => setView('staff-queue')} className="text-xs font-bold text-deep-lime hover:underline">GERENCIAR FILA</button>
            </div>
            <div className="space-y-3">
              {queue.filter(item => item.status !== 'completed').slice(0, 3).map((item, i) => (
                <div key={item.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center text-midnight shadow-sm">
                      {item.vehicle === 'car' ? <Car size={20} /> : <Bike size={20} />}
                    </div>
                    <div>
                      <p className="font-bold text-sm uppercase">{item.customerName}</p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{item.plate}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2 justify-end">
                      <span className={`w-2 h-2 rounded-full ${item.status === 'washing' || item.status === 'finishing' ? 'bg-acid-lime animate-pulse' : 'bg-slate-300'}`}></span>
                      <p className="text-[10px] font-black uppercase text-midnight">
                        {item.status === 'waiting' ? 'Aguardando' : item.status === 'washing' ? 'Lavando' : 'Finalizando'}
                      </p>
                    </div>
                    <p className="text-xs font-bold text-slate-400 uppercase">{item.status === 'waiting' ? item.timeInQueue : 'BOX 01'}</p>
                  </div>
                </div>
              ))}
              {queue.filter(item => item.status !== 'completed').length === 0 && (
                <p className="text-center py-4 text-slate-400 text-xs font-bold uppercase tracking-widest">Nenhum veículo em operação</p>
              )}
            </div>
          </div>

          {/* Financial Quick Chart Placeholder */}
          <div className="bg-midnight text-white rounded-2xl p-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-acid-lime/5 to-transparent"></div>
            <div className="relative z-10 flex justify-between items-end mb-8">
              <div>
                <h4 className="text-xl font-bold mb-1">Desempenho Financeiro</h4>
                <p className="text-slate-400 text-xs">Faturamento bruto dos últimos 7 dias</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-black text-acid-lime">R$ 0,00</p>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">TOTAL SEMANA</p>
              </div>
            </div>
            <div className="relative z-10 flex items-end justify-between h-24 gap-2">
              {[0, 0, 0, 0, 0, 0, 0].map((h, i) => (
                <div key={i} className="flex-1 bg-white/5 rounded-t-md relative group h-full flex flex-col justify-end">
                  <div className="w-full bg-acid-lime/20 group-hover:bg-acid-lime/40 transition-all rounded-t-md" style={{ height: `${h}%` }}></div>
                </div>
              ))}
            </div>
            <div className="relative z-10 flex justify-between mt-2 px-1">
              {['S', 'T', 'Q', 'Q', 'S', 'S', 'D'].map((d, i) => (
                <span key={i} className="text-[9px] font-bold text-slate-600 w-full text-center">{d}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Staff & Quick Actions */}
        <div className="lg:col-span-4 space-y-8">
          {/* Staff Performance Summary */}
          <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <BadgeCheck size={20} className="text-acid-lime" />
                <h4 className="font-bold text-midnight">Equipe Destaque</h4>
              </div>
            </div>
            <div className="space-y-4">
              <p className="text-center py-4 text-slate-400 text-xs font-bold uppercase tracking-widest">Nenhum dado disponível</p>
            </div>
            <button onClick={() => setView('staff-stats')} className="w-full mt-6 py-3 border border-slate-100 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-400 hover:bg-slate-50 transition-all">
              VER RANKING COMPLETO
            </button>
          </div>

          {/* Quick Actions Panel */}
          <div className="bg-midnight rounded-2xl p-6 text-white shadow-xl">
            <h4 className="font-bold mb-4 flex items-center gap-2">
              <Settings size={18} className="text-acid-lime" />
              Ações Rápidas
            </h4>
            <div className="grid grid-cols-1 gap-2">
              <div className="flex gap-2">
                <button 
                  onClick={() => copyLink('staff', 'staff-queue', 'staff')}
                  className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all text-left px-4 flex items-center justify-between group ${copied === 'staff' ? 'bg-acid-lime text-midnight' : 'bg-white/5 hover:bg-white/10'}`}
                >
                  {copied === 'staff' ? 'Link Copiado!' : 'Copiar Link Equipe'}
                  {copied === 'staff' ? <CheckCircle size={14} /> : <Copy size={14} className="group-hover:translate-x-1 transition-transform" />}
                </button>
                <button 
                  onClick={() => setView('share')}
                  className="p-3 bg-white/5 hover:bg-white/10 rounded-xl text-acid-lime transition-all"
                  title="Ver QR Code"
                >
                  <QrCode size={16} />
                </button>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => copyLink('customer', 'queue', 'customer')}
                  className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all text-left px-4 flex items-center justify-between group ${copied === 'customer' ? 'bg-acid-lime text-midnight' : 'bg-white/5 hover:bg-white/10'}`}
                >
                  {copied === 'customer' ? 'Link Copiado!' : 'Copiar Link Cliente'}
                  {copied === 'customer' ? <CheckCircle size={14} /> : <Copy size={14} className="group-hover:translate-x-1 transition-transform" />}
                </button>
                <button 
                  onClick={() => setView('share')}
                  className="p-3 bg-white/5 hover:bg-white/10 rounded-xl text-acid-lime transition-all"
                  title="Ver QR Code"
                >
                  <QrCode size={16} />
                </button>
              </div>
              <button className="w-full py-3 bg-white/5 hover:bg-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all text-left px-4 flex items-center justify-between group">
                Gerar Relatório PDF
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="w-full py-3 bg-acid-lime text-midnight rounded-xl text-[10px] font-black uppercase tracking-widest transition-all text-left px-4 flex items-center justify-between mt-2">
                Suporte Técnico
                <BadgeCheck size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const ProfileView: React.FC<{ role: UserRole, setRole: (r: UserRole) => void, setView: (v: View) => void, isSimulation: boolean, setIsSimulation: (s: boolean) => void, currentStaff: StaffMember | null }> = ({ role, setRole, setView, isSimulation, setIsSimulation, currentStaff }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 1.05 }}
    className="pt-24 pb-32 px-6 max-w-2xl mx-auto space-y-8"
  >
    <section className="flex flex-col items-center text-center">
      <div className="relative mb-4">
        <div className="w-24 h-24 rounded-full bg-midnight p-1 shadow-xl flex items-center justify-center">
          {currentStaff?.photo ? (
            <img 
              src={currentStaff.photo} 
              alt="Profile" 
              className="w-full h-full rounded-full object-cover"
              referrerPolicy="no-referrer"
            />
          ) : (
            <User size={48} className="text-acid-lime" />
          )}
        </div>
        <button className="absolute bottom-0 right-0 p-2 bg-acid-lime text-midnight rounded-full shadow-lg">
          <Settings size={16} />
        </button>
      </div>
      <h2 className="text-2xl font-black text-midnight">{currentStaff?.name || "Usuário"}</h2>
      <p className="text-slate-400 text-sm font-medium">{currentStaff?.role === 'manager' ? 'Gerente' : currentStaff?.role === 'detailer' ? 'Detailer' : 'Colaborador'}</p>
    </section>

    <section className="grid grid-cols-2 gap-4">
      <div className="bg-midnight p-5 rounded-2xl text-white">
        <p className="text-[10px] font-bold uppercase tracking-widest text-acid-lime mb-1">SERVIÇOS HOJE</p>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-black">{currentStaff?.completedToday || 0}</span>
          <CheckCircle size={16} className="text-acid-lime" />
        </div>
      </div>
      <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">AVALIAÇÃO</p>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-black text-midnight">{currentStaff?.rating || '5.0'}</span>
          <Star size={16} className="text-acid-lime" fill="currentColor" />
        </div>
      </div>
    </section>

    <section className="space-y-3">
      <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 px-2">CONFIGURAÇÕES</h3>
      <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
        <button className="w-full flex items-center justify-between p-4 hover:bg-slate-50 transition-colors border-b border-slate-50">
          <div className="flex items-center gap-3">
            <Car size={20} className="text-slate-400" />
            <span className="font-bold text-sm text-midnight">Meus Veículos</span>
          </div>
          <ArrowRight size={16} className="text-slate-300" />
        </button>
        <button className="w-full flex items-center justify-between p-4 hover:bg-slate-50 transition-colors border-b border-slate-50">
          <div className="flex items-center gap-3">
            <Wallet size={20} className="text-slate-400" />
            <span className="font-bold text-sm text-midnight">Métodos de Pagamento</span>
          </div>
          <ArrowRight size={16} className="text-slate-300" />
        </button>
        <button className="w-full flex items-center justify-between p-4 hover:bg-slate-50 transition-colors">
          <div className="flex items-center gap-3">
            <Bell size={20} className="text-slate-400" />
            <span className="font-bold text-sm text-midnight">Notificações</span>
          </div>
          <ArrowRight size={16} className="text-slate-300" />
        </button>
      </div>
    </section>

    <section className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
      {role === 'admin' ? (
        <div className="flex items-center justify-between mb-4">
          <div>
            <h4 className="font-black text-midnight text-sm uppercase tracking-tight">SIMULAR PERFIL</h4>
            <p className="text-[10px] text-slate-500 font-medium">Alterne entre as visões para testar o app</p>
          </div>
          <div className="bg-midnight p-1 rounded-xl flex gap-1 flex-wrap justify-center">
            <button 
              onClick={() => {
                setRole('customer');
                setView('queue');
                setIsSimulation(true);
              }}
              className="px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all text-white hover:text-acid-lime"
            >
              Cliente
            </button>
            <button 
              onClick={() => {
                setRole('staff');
                setView('staff-queue');
                setIsSimulation(true);
              }}
              className="px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all text-white hover:text-acid-lime"
            >
              Equipe
            </button>
            <button 
              onClick={() => {
                setRole('admin');
                setView('dashboard');
                setIsSimulation(false);
              }}
              className="px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all bg-acid-lime text-midnight"
            >
              Admin
            </button>
          </div>
        </div>
      ) : isSimulation ? (
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-black text-midnight text-sm uppercase tracking-tight">MODO DE TESTE</h4>
            <p className="text-[10px] text-slate-500 font-medium">Visualizando como {role === 'staff' ? 'Equipe' : 'Cliente'}</p>
          </div>
          <button 
            onClick={() => {
              setRole('admin');
              setView('dashboard');
              setIsSimulation(false);
            }}
            className="bg-acid-lime text-midnight px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-lg shadow-acid-lime/20"
          >
            Voltar para Admin
          </button>
        </div>
      ) : null}
    </section>

    <button className="w-full py-4 text-red-500 font-bold text-sm uppercase tracking-widest border-2 border-red-500/10 rounded-2xl hover:bg-red-500/5 transition-colors">
      Sair da Conta
    </button>
  </motion.div>
);

const QueueEntryView: React.FC<{ 
  onBack: () => void, 
  onAddQueueItem: (item: QueueItem) => void, 
  services: Service[], 
  queue: QueueItem[],
  customers: Customer[],
  onUpdateCustomers: (c: Customer[]) => void
}> = ({ onBack, onAddQueueItem, services, queue, customers, onUpdateCustomers }) => {
  const waitingQueue = queue.filter(item => item.status === 'waiting');
  
  const totalMinutes = waitingQueue.reduce((acc, item) => {
    // Find the service in the services list to get its configured time
    const service = services.find(s => s.name === item.service);
    // If found, parse the time (handles "30min" -> 30), otherwise default to 15
    const serviceTime = service ? parseInt(service.time) || 15 : 15;
    return acc + serviceTime;
  }, 0);

  const estimatedTime = totalMinutes;
  const [step, setStep] = useState(1);
  const [vehicle, setVehicle] = useState<VehicleType>('car');
  const [serviceId, setServiceId] = useState<string>(services[0]?.id || '');
  const [selectedCustomer, setSelectedCustomer] = useState<any>(null);
  const [plate, setPlate] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddingCustomer, setIsAddingCustomer] = useState(false);
  const [newCustomerData, setNewCustomerData] = useState({ name: '', plate: '', phone: '' });

  const handleAddCustomer = () => {
    if (!newCustomerData.name || !newCustomerData.plate) return;
    const newC = {
      id: Date.now(),
      ...newCustomerData,
      points: 0,
      email: `${newCustomerData.name.toLowerCase().replace(/\s+/g, '.')}@example.com`,
      vehicle: 'car' // Default
    } as Customer;
    
    onUpdateCustomers([newC, ...customers]);
    setSelectedCustomer(newC);
    setPlate(newCustomerData.plate);
    setIsAddingCustomer(false);
    setStep(2);
  };

  const handleFinish = () => {
    if (!selectedCustomer || !plate) return;
    
    const selectedService = services.find(s => s.id === serviceId);

    const newItem: QueueItem = {
      id: Date.now().toString(),
      customerName: selectedCustomer.name,
      plate: plate,
      vehicle: vehicle,
      service: selectedService?.name || 'Serviço',
      status: 'waiting',
      timeInQueue: '0min'
    };

    onAddQueueItem(newItem);
    onBack();
  };

  const filteredCustomers = customers.filter((c: any) => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.plate.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <motion.div 
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 100 }}
      className="pt-20 pb-32 px-4 md:px-8 max-w-lg mx-auto space-y-8"
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <button 
              onClick={onBack}
              className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400 transition-colors"
              title="Voltar"
            >
              <ArrowRight size={16} className="rotate-180" />
            </button>
            <span className="text-[10px] font-bold uppercase tracking-widest text-acid-lime bg-midnight px-2 py-0.5 rounded-full inline-block w-fit">Passo 0{step}/03</span>
          </div>
          <h1 className="text-2xl font-black tracking-tight text-midnight">ENTRAR NA FILA</h1>
        </div>
        <div className="flex items-center gap-1">
          <div className={`h-1.5 w-8 rounded-full transition-all ${step >= 1 ? 'bg-acid-lime' : 'bg-slate-200'}`}></div>
          <div className={`h-1.5 w-8 rounded-full transition-all ${step >= 2 ? 'bg-acid-lime' : 'bg-slate-200'}`}></div>
          <div className={`h-1.5 w-8 rounded-full transition-all ${step >= 3 ? 'bg-acid-lime' : 'bg-slate-200'}`}></div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {step === 1 ? (
          <motion.div 
            key="step1"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="space-y-6"
          >
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400">IDENTIFICAÇÃO DO CLIENTE</h2>
                <button 
                  onClick={() => setIsAddingCustomer(true)}
                  className="text-xs font-bold text-acid-lime bg-midnight px-3 py-1.5 rounded-lg flex items-center gap-1.5 active:scale-95 transition-all"
                >
                  <Plus size={14} />
                  NOVO CLIENTE
                </button>
              </div>

              {isAddingCustomer ? (
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
                  <div className="space-y-4">
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 block">Nome Completo</label>
                      <input 
                        type="text" 
                        value={newCustomerData.name}
                        onChange={(e) => setNewCustomerData({...newCustomerData, name: e.target.value})}
                        className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-acid-lime outline-none"
                        placeholder="Ex: João Silva"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 block">Placa</label>
                        <input 
                          type="text" 
                          value={newCustomerData.plate}
                          onChange={(e) => setNewCustomerData({...newCustomerData, plate: e.target.value.toUpperCase()})}
                          className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-acid-lime outline-none"
                          placeholder="ABC-1234"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 block">Telefone</label>
                        <input 
                          type="text" 
                          value={newCustomerData.phone}
                          onChange={(e) => setNewCustomerData({...newCustomerData, phone: e.target.value})}
                          className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-acid-lime outline-none"
                          placeholder="(11) 9..."
                        />
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 pt-2">
                    <button 
                      onClick={() => setIsAddingCustomer(false)}
                      className="flex-1 py-3 rounded-xl font-bold text-xs text-slate-400 bg-slate-50"
                    >
                      CANCELAR
                    </button>
                    <button 
                      onClick={handleAddCustomer}
                      className="flex-1 py-3 rounded-xl font-bold text-xs text-midnight bg-acid-lime"
                    >
                      SALVAR E CONTINUAR
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                    <input 
                      type="text" 
                      placeholder="Buscar por nome ou placa..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full bg-white border-none rounded-2xl pl-12 pr-4 py-4 text-sm shadow-sm focus:ring-2 focus:ring-acid-lime outline-none"
                    />
                  </div>

                  <div className="space-y-2 max-h-[300px] overflow-y-auto no-scrollbar">
                    {filteredCustomers.map((c: any) => (
                      <button 
                        key={c.id}
                        onClick={() => {
                          setSelectedCustomer(c);
                          setPlate(c.plate || '');
                          setStep(2);
                        }}
                        className={`w-full flex items-center justify-between p-4 rounded-2xl border-2 transition-all ${selectedCustomer?.id === c.id ? 'border-acid-lime bg-acid-lime/5' : 'border-transparent bg-white hover:border-slate-100'}`}
                      >
                        <div className="flex items-center gap-3 text-left">
                          <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-midnight font-bold">
                            {c.name.charAt(0)}
                          </div>
                          <div>
                            <p className="font-bold text-midnight text-sm">{c.name}</p>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{c.plate}</p>
                          </div>
                        </div>
                        <ArrowRight size={16} className="text-slate-300" />
                      </button>
                    ))}
                    {filteredCustomers.length === 0 && (
                      <div className="text-center py-8 bg-white rounded-2xl border-2 border-dashed border-slate-100">
                        <UserPlus size={32} className="mx-auto text-slate-200 mb-2" />
                        <p className="text-xs font-medium text-slate-400">Nenhum cliente encontrado</p>
                        <button 
                          onClick={() => setIsAddingCustomer(true)}
                          className="mt-2 text-xs font-bold text-acid-lime underline"
                        >
                          Cadastrar novo cliente
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </section>
          </motion.div>
        ) : step === 2 ? (
          <motion.div 
            key="step2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="space-y-8"
          >
            <div className="bg-midnight rounded-2xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-acid-lime flex items-center justify-center text-midnight font-bold text-xs">
                  {selectedCustomer?.name.charAt(0)}
                </div>
                <div>
                  <p className="text-white text-xs font-bold">{selectedCustomer?.name}</p>
                  <p className="text-acid-lime text-[10px] font-bold uppercase tracking-widest">{plate || 'Sem Placa'}</p>
                </div>
              </div>
              <button 
                onClick={() => setStep(1)}
                className="text-[10px] font-bold text-slate-400 uppercase tracking-widest hover:text-white transition-colors"
              >
                Alterar
              </button>
            </div>

            <section className="space-y-4">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400">ESCOLHA SEU VEÍCULO</h2>
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => setVehicle('car')}
                  className={`relative flex flex-col items-center justify-center p-6 rounded-xl border-2 transition-all active:scale-95 ${vehicle === 'car' ? 'border-acid-lime bg-acid-lime/5 text-midnight' : 'border-transparent bg-white text-slate-400'}`}
                >
                  <Car size={40} fill={vehicle === 'car' ? 'currentColor' : 'none'} className="mb-2" />
                  <span className="text-xs font-bold tracking-widest uppercase">Carro</span>
                  {vehicle === 'car' && (
                    <div className="absolute top-2 right-2 h-4 w-4 rounded-full bg-acid-lime flex items-center justify-center">
                      <CheckCircle size={12} className="text-midnight" />
                    </div>
                  )}
                </button>
                <button 
                  onClick={() => setVehicle('moto')}
                  className={`relative flex flex-col items-center justify-center p-6 rounded-xl border-2 transition-all active:scale-95 ${vehicle === 'moto' ? 'border-acid-lime bg-acid-lime/5 text-midnight' : 'border-transparent bg-white text-slate-400'}`}
                >
                  <Bike size={40} fill={vehicle === 'moto' ? 'currentColor' : 'none'} className="mb-2" />
                  <span className="text-xs font-bold tracking-widest uppercase">Moto</span>
                  {vehicle === 'moto' && (
                    <div className="absolute top-2 right-2 h-4 w-4 rounded-full bg-acid-lime flex items-center justify-center">
                      <CheckCircle size={12} className="text-midnight" />
                    </div>
                  )}
                </button>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400">INFORME A PLACA</h2>
              <input 
                type="text" 
                placeholder="ABC-1234"
                value={plate}
                onChange={(e) => setPlate(e.target.value.toUpperCase())}
                required
                className="w-full bg-white border border-slate-100 p-5 rounded-xl font-black text-xl tracking-widest text-center focus:ring-2 focus:ring-acid-lime outline-none uppercase"
              />
            </section>

            <button 
              onClick={() => {
                if (plate.trim()) {
                  setStep(3);
                } else {
                  alert('Por favor, informe a placa do veículo.');
                }
              }}
              className="w-full py-5 bg-midnight text-acid-lime font-black rounded-2xl shadow-xl active:scale-95 transition-all uppercase tracking-widest text-sm"
            >
              Continuar
            </button>
          </motion.div>
        ) : (
          <motion.div 
            key="step3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="space-y-8"
          >
            <div className="bg-midnight rounded-2xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-acid-lime flex items-center justify-center text-midnight font-bold text-xs">
                  {selectedCustomer?.name.charAt(0)}
                </div>
                <div>
                  <p className="text-white text-xs font-bold">{selectedCustomer?.name} • {vehicle === 'car' ? 'Carro' : 'Moto'}</p>
                  <p className="text-acid-lime text-[10px] font-bold uppercase tracking-widest">{plate}</p>
                </div>
              </div>
              <button 
                onClick={() => setStep(2)}
                className="text-[10px] font-bold text-slate-400 uppercase tracking-widest hover:text-white transition-colors"
              >
                Alterar
              </button>
            </div>

            <section className="space-y-4">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400">SELECIONE O SERVIÇO</h2>
              <div className="space-y-3">
                {services.map((s) => (
                  <button 
                    key={s.id}
                    onClick={() => setServiceId(s.id)}
                    className={`w-full text-left p-5 rounded-xl transition-all active:scale-[0.98] relative overflow-hidden flex items-center justify-between ${serviceId === s.id ? 'bg-midnight text-white shadow-xl' : 'bg-white text-midnight border border-slate-100'}`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`h-12 w-12 rounded-lg flex items-center justify-center ${serviceId === s.id ? 'bg-white/10 text-acid-lime' : 'bg-slate-50 text-acid-lime'}`}>
                        <Zap size={24} />
                      </div>
                      <div>
                        <p className="font-bold">{s.name}</p>
                        <p className={`text-[10px] font-medium tracking-tight uppercase ${serviceId === s.id ? 'text-acid-lime/80' : 'text-slate-400'}`}>{s.time} • {s.points}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`font-black ${serviceId === s.id ? 'text-acid-lime' : 'text-midnight'}`}>{s.price}</p>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-acid-lime/10 p-4 rounded-xl">
          <span className="text-[10px] font-bold uppercase text-deep-lime block mb-1">FILA ATUAL</span>
          <p className="text-xl font-black text-midnight">{waitingQueue.length} Veículos</p>
        </div>
        <div className="bg-midnight/5 p-4 rounded-xl">
          <span className="text-[10px] font-bold uppercase text-slate-400 block mb-1">ESPERA ESTIMADA</span>
          <p className="text-xl font-black text-midnight">~{estimatedTime} min</p>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 w-full p-6 bg-white/80 backdrop-blur-xl border-t border-slate-100 z-50 flex gap-3">
        <button 
          onClick={() => {
            if (step === 3) setStep(2);
            else if (step === 2) setStep(1);
            else onBack();
          }}
          className="w-20 h-14 bg-slate-100 rounded-xl flex items-center justify-center text-midnight active:scale-95 transition-transform"
        >
          <ArrowRight size={20} className="rotate-180" />
        </button>
        <button 
          onClick={() => {
            if (step === 1) {
              if (selectedCustomer) setStep(2);
            } else if (step === 2) {
              setStep(3);
            } else {
              handleFinish();
            }
          }}
          className="turbo-gradient flex-1 py-4 rounded-xl flex items-center justify-center gap-3 transition-transform active:scale-95 group"
        >
          <span className="text-midnight font-black uppercase tracking-widest text-sm">
            {step === 3 ? 'Finalizar e Entrar' : 'Próximo Passo'}
          </span>
          <ArrowRight size={18} className="text-midnight group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </motion.div>
  );
};

const StaffManagementView: React.FC<{ onBack: () => void, staff: StaffMember[], onUpdateStaff: (newStaff: StaffMember[]) => void }> = ({ onBack, staff, onUpdateStaff }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [editingStaff, setEditingStaff] = useState<StaffMember | null>(null);
  const [formData, setFormData] = useState<Partial<StaffMember>>({
    role: 'washer',
    status: 'offline',
    completedToday: 0,
    rating: 5.0,
    bankDetails: { bank: '', agency: '', account: '', type: 'corrente' },
    emergencyContact: { name: '', phone: '' }
  });

  const handleSave = () => {
    if (!formData.name || !formData.cpf) {
      alert('Nome e CPF são obrigatórios para conformidade legal.');
      return;
    }

    if (editingStaff) {
      const updated = staff.map(s => s.id === editingStaff.id ? { ...s, ...formData } as StaffMember : s);
      onUpdateStaff(updated);
    } else {
      const newStaff: StaffMember = {
        ...formData,
        id: `s${Date.now()}`,
        photo: `https://picsum.photos/seed/${Date.now()}/100/100`,
        startTime: '-',
        authorized: true
      } as StaffMember;
      onUpdateStaff([...staff, newStaff]);
    }
    setIsAdding(false);
    setEditingStaff(null);
    setFormData({ role: 'washer', status: 'offline', completedToday: 0, rating: 5.0 });
  };

  const pendingStaff = staff.filter(s => s.authorized === false);
  const authorizedStaff = staff.filter(s => s.authorized !== false);

  const handleAuthorize = (id: string) => {
    const updated = staff.map(s => s.id === id ? { ...s, authorized: true, status: 'offline' as const } : s);
    onUpdateStaff(updated);
  };

  const handleReject = (id: string) => {
    const updated = staff.filter(s => s.id !== id);
    onUpdateStaff(updated);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="pt-20 pb-32 px-4 md:px-8 max-w-6xl mx-auto space-y-8"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-xl text-slate-400 transition-colors">
            <ArrowRight size={20} className="rotate-180" />
          </button>
          <div>
            <h2 className="text-3xl font-black tracking-tight text-midnight uppercase italic">GESTÃO DE EQUIPE (CLT/SaaS)</h2>
            <p className="text-slate-400 text-sm font-medium">Cadastro profissional e conformidade legal</p>
          </div>
        </div>
        <button 
          onClick={() => { setIsAdding(true); setEditingStaff(null); }}
          className="bg-midnight text-white px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 shadow-lg hover:bg-black transition-all active:scale-95"
        >
          <UserPlus size={18} />
          Contratar Funcionário
        </button>
      </div>

      {/* Pending Approvals Section */}
      {pendingStaff.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></div>
            <h3 className="text-sm font-black uppercase tracking-widest text-amber-600">Solicitações Pendentes ({pendingStaff.length})</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pendingStaff.map(member => (
              <div key={member.id} className="bg-amber-50 border border-amber-100 rounded-3xl p-6 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-amber-600 shadow-sm">
                    <User size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-midnight">{member.name}</h4>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{member.role} • CPF: {member.cpf}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => handleReject(member.id)}
                    className="p-2.5 bg-white text-slate-400 hover:text-red-500 rounded-xl transition-all shadow-sm"
                    title="Recusar"
                  >
                    <X size={18} />
                  </button>
                  <button 
                    onClick={() => handleAuthorize(member.id)}
                    className="p-2.5 bg-midnight text-acid-lime rounded-xl transition-all shadow-lg active:scale-90"
                    title="Autorizar Acesso"
                  >
                    <Check size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {isAdding || editingStaff ? (
        <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl space-y-8">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold">{editingStaff ? 'Editar Registro' : 'Novo Contrato Profissional'}</h3>
            <button onClick={() => { setIsAdding(false); setEditingStaff(null); }} className="text-slate-400 hover:text-midnight">Cancelar</button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-4">
              <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-acid-lime bg-midnight px-3 py-1 rounded w-fit">Dados Pessoais</h4>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 block">Nome Completo</label>
                <input type="text" value={formData.name || ''} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-acid-lime outline-none" placeholder="Nome do colaborador" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 block">CPF</label>
                  <input type="text" value={formData.cpf || ''} onChange={e => setFormData({...formData, cpf: e.target.value})} className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-acid-lime outline-none" placeholder="000.000.000-00" />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 block">RG</label>
                  <input type="text" value={formData.rg || ''} onChange={e => setFormData({...formData, rg: e.target.value})} className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-acid-lime outline-none" placeholder="00.000.000-0" />
                </div>
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 block">Data de Nascimento</label>
                <input type="date" value={formData.birthDate || ''} onChange={e => setFormData({...formData, birthDate: e.target.value})} className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-acid-lime outline-none" />
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-acid-lime bg-midnight px-3 py-1 rounded w-fit">Contrato & Cargo</h4>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 block">Cargo / Função</label>
                <select value={formData.role || 'washer'} onChange={e => setFormData({...formData, role: e.target.value as any})} className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-acid-lime outline-none">
                  <option value="washer">Lavador</option>
                  <option value="detailer">Detailer / Polidor</option>
                  <option value="manager">Gerente de Pátio</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 block">Salário Base (R$)</label>
                <input type="number" value={formData.salary || ''} onChange={e => setFormData({...formData, salary: Number(e.target.value)})} className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-acid-lime outline-none" placeholder="1800.00" />
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 block">Comissão (%)</label>
                <input type="number" value={formData.commission || ''} onChange={e => setFormData({...formData, commission: Number(e.target.value)})} className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-acid-lime outline-none" placeholder="10" />
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 block">Data de Admissão</label>
                <input type="date" value={formData.hireDate || ''} onChange={e => setFormData({...formData, hireDate: e.target.value})} className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-acid-lime outline-none" />
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-acid-lime bg-midnight px-3 py-1 rounded w-fit">Dados Bancários</h4>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 block">Banco</label>
                <input type="text" value={formData.bankDetails?.bank || ''} onChange={e => setFormData({...formData, bankDetails: {...formData.bankDetails!, bank: e.target.value}})} className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-acid-lime outline-none" placeholder="Ex: Nubank" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 block">Agência</label>
                  <input type="text" value={formData.bankDetails?.agency || ''} onChange={e => setFormData({...formData, bankDetails: {...formData.bankDetails!, agency: e.target.value}})} className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-acid-lime outline-none" placeholder="0001" />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 block">Conta</label>
                  <input type="text" value={formData.bankDetails?.account || ''} onChange={e => setFormData({...formData, bankDetails: {...formData.bankDetails!, account: e.target.value}})} className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-acid-lime outline-none" placeholder="12345-6" />
                </div>
              </div>
              <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100">
                <div className="flex gap-2 items-start">
                  <ShieldCheck size={16} className="text-blue-600 mt-0.5" />
                  <p className="text-[9px] text-blue-800 leading-tight">Os dados acima são protegidos pela LGPD e serão utilizados exclusivamente para fins de folha de pagamento e obrigações trabalhistas.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 flex justify-end gap-4">
            <button onClick={() => { setIsAdding(false); setEditingStaff(null); }} className="px-6 py-3 rounded-xl font-bold text-sm text-slate-400 hover:bg-slate-50 transition-all">Descartar</button>
            <button onClick={handleSave} className="bg-acid-lime text-midnight px-10 py-3 rounded-xl font-black text-sm shadow-lg hover:shadow-acid-lime/20 transition-all active:scale-95 uppercase tracking-widest">Salvar Registro</button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {authorizedStaff.map(member => (
            <div key={member.id} className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-md transition-all group">
              <div className="p-6">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <img src={member.photo} className="w-14 h-14 rounded-2xl object-cover border-2 border-slate-50" alt={member.name} referrerPolicy="no-referrer" />
                    <div>
                      <h4 className="font-bold text-midnight">{member.name}</h4>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{member.role === 'manager' ? 'Gerente' : member.role === 'detailer' ? 'Detailer' : 'Lavador'}</p>
                    </div>
                  </div>
                  <button onClick={() => { setEditingStaff(member); setFormData(member); }} className="p-2 hover:bg-slate-50 rounded-lg text-slate-300 hover:text-midnight transition-colors">
                    <Settings size={16} />
                  </button>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                    <span className="text-slate-400">CPF</span>
                    <span className="text-midnight">{member.cpf || 'Não informado'}</span>
                  </div>
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                    <span className="text-slate-400">Admissão</span>
                    <span className="text-midnight">{member.hireDate || '-'}</span>
                  </div>
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                    <span className="text-slate-400">Salário</span>
                    <span className="text-midnight">R$ {member.salary?.toLocaleString('pt-BR', { minimumFractionDigits: 2 }) || '0,00'}</span>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-slate-50 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${member.status === 'online' ? 'bg-acid-lime animate-pulse' : 'bg-slate-300'}`}></div>
                    <span className="text-[9px] font-black uppercase text-slate-400">{member.status}</span>
                    {member.authorized && (
                      <span className="text-[8px] bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded font-black uppercase ml-2">Autorizado</span>
                    )}
                  </div>
                  <div className="flex items-center gap-1">
                    <Star size={10} className="text-acid-lime" fill="currentColor" />
                    <span className="text-[10px] font-black">{member.rating}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
};

const SettingsView: React.FC<{ 
  onBack: () => void, 
  services: Service[], 
  setServices: (s: Service[]) => void,
  settings: any,
  setSettings: (s: any) => void
}> = ({ onBack, services, setServices, settings, setSettings }) => {
  const [activeTab, setActiveTab] = useState<'general' | 'services' | 'billing'>('general');
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [isAdding, setIsAdding] = useState(false);

  const handleSaveGeneral = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget as HTMLFormElement);
    const newSettings = {
      ...settings,
      name: formData.get('name') as string,
      cnpj: formData.get('cnpj') as string,
      address: formData.get('address') as string,
    };
    setSettings(newSettings);
    await supabaseService.saveSettings({ general: newSettings, services });
    console.log('Configurações salvas com sucesso!');
  };

  const handleToggleSetting = async (key: string) => {
    const newSettings = { ...settings, [key]: !settings[key] };
    setSettings(newSettings);
    await supabaseService.saveSettings({ general: newSettings, services });
  };

  const handleSaveService = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget as HTMLFormElement);
    const serviceData: Service = {
      id: editingService?.id || `service_${Date.now()}`,
      name: formData.get('name') as string,
      price: formData.get('price') as string,
      time: formData.get('time') as string,
      points: formData.get('points') as string,
    };

    let newServices;
    if (editingService) {
      newServices = services.map(s => s.id === editingService.id ? serviceData : s);
    } else {
      newServices = [...services, serviceData];
    }

    setServices(newServices);
    await supabaseService.saveSettings({ general: settings, services: newServices });
    setEditingService(null);
    setIsAdding(false);
  };

  const handleDeleteService = async (id: string) => {
    if (confirm('Tem certeza que deseja excluir este serviço?')) {
      const newServices = services.filter(s => s.id !== id);
      setServices(newServices);
      await supabaseService.saveSettings({ general: settings, services: newServices });
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      className="pt-20 pb-32 px-4 md:px-8 max-w-5xl mx-auto space-y-8"
    >
      <div className="flex items-center gap-4">
        <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-xl text-slate-400 transition-colors">
          <ArrowRight size={20} className="rotate-180" />
        </button>
        <div>
          <h2 className="text-3xl font-black tracking-tight text-midnight uppercase italic">CONFIGURAÇÕES SAAS</h2>
          <p className="text-slate-400 text-sm font-medium">Personalize sua unidade e regras de negócio</p>
        </div>
      </div>

      <div className="flex gap-2 p-1 bg-slate-100 rounded-2xl w-fit">
        {(['general', 'services', 'billing'] as const).map(tab => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === tab ? 'bg-white text-midnight shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
          >
            {tab === 'general' ? 'Geral' : tab === 'services' ? 'Serviços' : 'Faturamento'}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
        {activeTab === 'general' && (
          <form onSubmit={handleSaveGeneral} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="text-sm font-bold border-b pb-2">Identidade do Atelier</h4>
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 block">Nome Fantasia</label>
                  <input name="name" type="text" defaultValue={settings.name} className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-acid-lime outline-none" />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 block">CNPJ (Obrigatório SaaS)</label>
                  <input name="cnpj" type="text" defaultValue={settings.cnpj} placeholder="00.000.000/0001-00" className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-acid-lime outline-none" />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 block">Endereço da Unidade</label>
                  <textarea name="address" rows={3} defaultValue={settings.address} className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-acid-lime outline-none resize-none" />
                </div>
              </div>
              <div className="space-y-4">
                <h4 className="text-sm font-bold border-b pb-2">Preferências de Sistema</h4>
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                  <div>
                    <p className="text-xs font-bold">Notificações WhatsApp</p>
                    <p className="text-[10px] text-slate-400">Avisar cliente quando pronto</p>
                  </div>
                  <button 
                    type="button"
                    onClick={() => handleToggleSetting('whatsappNotifications')}
                    className={`w-10 h-5 rounded-full relative transition-colors ${settings.whatsappNotifications ? 'bg-acid-lime' : 'bg-slate-200'}`}
                  >
                    <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${settings.whatsappNotifications ? 'right-1' : 'left-1'}`}></div>
                  </button>
                </div>
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                  <div>
                    <p className="text-xs font-bold">Modo Noturno Automático</p>
                    <p className="text-[10px] text-slate-400">Baseado no horário local</p>
                  </div>
                  <button 
                    type="button"
                    onClick={() => handleToggleSetting('darkMode')}
                    className={`w-10 h-5 rounded-full relative transition-colors ${settings.darkMode ? 'bg-acid-lime' : 'bg-slate-200'}`}
                  >
                    <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${settings.darkMode ? 'right-1' : 'left-1'}`}></div>
                  </button>
                </div>
              </div>
            </div>
            <div className="pt-4 border-t">
              <button type="submit" className="px-8 py-3 bg-midnight text-acid-lime rounded-xl font-black text-xs uppercase tracking-widest shadow-lg active:scale-95 transition-all">
                Salvar Alterações
              </button>
            </div>
          </form>
        )}

        {activeTab === 'services' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h4 className="text-sm font-bold">Catálogo de Serviços & Preços</h4>
              <button 
                onClick={() => { setIsAdding(true); setEditingService(null); }}
                className="text-xs font-bold text-acid-lime bg-midnight px-3 py-1.5 rounded-lg"
              >
                + NOVO SERVIÇO
              </button>
            </div>

            {(isAdding || editingService) && (
              <form onSubmit={handleSaveService} className="p-6 bg-slate-50 rounded-2xl border border-slate-100 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 block">Nome do Serviço</label>
                    <input name="name" type="text" required defaultValue={editingService?.name} className="w-full bg-white border-none rounded-xl px-4 py-2 text-sm outline-none" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 block">Preço (Ex: R$ 60,00)</label>
                    <input name="price" type="text" required defaultValue={editingService?.price} className="w-full bg-white border-none rounded-xl px-4 py-2 text-sm outline-none" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 block">Tempo Estimado (Ex: 40 min)</label>
                    <input name="time" type="text" required defaultValue={editingService?.time} className="w-full bg-white border-none rounded-xl px-4 py-2 text-sm outline-none" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 block">Pontos Fidelidade (Ex: 1 pt)</label>
                    <input name="points" type="text" required defaultValue={editingService?.points} className="w-full bg-white border-none rounded-xl px-4 py-2 text-sm outline-none" />
                  </div>
                </div>
                <div className="flex gap-2 justify-end pt-2">
                  <button 
                    type="button" 
                    onClick={() => { setIsAdding(false); setEditingService(null); }}
                    className="px-4 py-2 text-xs font-bold text-slate-400 hover:text-slate-600"
                  >
                    Cancelar
                  </button>
                  <button type="submit" className="px-6 py-2 bg-midnight text-acid-lime rounded-lg text-xs font-bold">
                    {editingService ? 'Atualizar' : 'Adicionar'}
                  </button>
                </div>
              </form>
            )}

            <div className="space-y-2">
              {services.map((s) => (
                <div key={s.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-all group">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center text-midnight shadow-sm">
                      <Zap size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-bold">{s.name}</p>
                      <p className="text-[10px] text-slate-400 font-medium">{s.time} • {s.points}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-black text-midnight">{s.price}</span>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => setEditingService(s)}
                        className="p-2 hover:bg-white rounded-lg text-slate-400 hover:text-midnight transition-colors"
                      >
                        <Settings size={14} />
                      </button>
                      <button 
                        onClick={() => handleDeleteService(s.id)}
                        className="p-2 hover:bg-white rounded-lg text-slate-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'billing' && (
          <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
            <div className="w-20 h-20 bg-acid-lime/10 rounded-full flex items-center justify-center text-acid-lime">
              <Wallet size={40} />
            </div>
            <div>
              <h4 className="text-xl font-bold">Plano de Assinatura</h4>
              <p className="text-slate-400 text-sm max-w-xs">Gerencie suas informações de faturamento e planos aqui.</p>
            </div>
            <button className="px-8 py-3 bg-midnight text-white rounded-xl font-bold text-xs uppercase tracking-widest">Ver Planos</button>
          </div>
        )}
      </div>
    </motion.div>
  );
};

const StaffMonitoringView: React.FC<{ staff: StaffMember[], queue: QueueItem[], onBack: () => void }> = ({ staff, queue, onBack }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="pt-20 pb-32 px-4 md:px-8 max-w-7xl mx-auto space-y-8"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2 hover:bg-slate-100 rounded-xl text-slate-400 transition-colors"
          >
            <ArrowRight size={20} className="rotate-180" />
          </button>
          <div>
            <h2 className="text-2xl font-black tracking-tight text-midnight uppercase italic">MONITORAMENTO EQUIPE</h2>
            <p className="text-slate-400 text-sm font-medium">Acompanhamento em tempo real dos colaboradores</p>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-acid-lime/10 px-4 py-2 rounded-xl">
          <div className="w-2 h-2 rounded-full bg-acid-lime animate-pulse"></div>
          <span className="text-[10px] font-black text-midnight uppercase tracking-widest">AO VIVO</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {staff.map((member) => {
          const currentService = queue.find(q => q.id === member.currentServiceId);
          
          return (
            <div key={member.id} className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden group hover:border-acid-lime transition-all">
              <div className="p-6 space-y-6">
                {/* Header: Photo & Status */}
                <div className="flex items-start justify-between">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-slate-50">
                      <img src={member.photo} alt={member.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-4 border-white flex items-center justify-center ${
                      member.status === 'online' ? 'bg-acid-lime' : member.status === 'break' ? 'bg-amber-400' : 'bg-slate-300'
                    }`}>
                      {member.status === 'online' && <Zap size={8} className="text-midnight" fill="currentColor" />}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`text-[8px] font-black uppercase tracking-tighter px-2 py-1 rounded-lg ${
                      member.status === 'online' ? 'bg-acid-lime/10 text-deep-lime' : 'bg-slate-100 text-slate-400'
                    }`}>
                      {member.status === 'online' ? 'Em Atividade' : member.status === 'break' ? 'Em Pausa' : 'Offline'}
                    </span>
                    <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-widest">Início: {member.startTime}</p>
                  </div>
                </div>

                {/* Info */}
                <div>
                  <h4 className="font-black text-midnight text-lg leading-tight">{member.name}</h4>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{member.role === 'detailer' ? 'Detailer Especialista' : 'Auxiliar de Lavagem'}</p>
                </div>

                {/* Current Task */}
                <div className={`p-4 rounded-2xl border ${currentService ? 'bg-midnight text-white border-midnight' : 'bg-slate-50 border-slate-100'}`}>
                  <p className="text-[9px] font-black uppercase tracking-widest opacity-50 mb-2">Tarefa Atual</p>
                  {currentService ? (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <p className="font-bold text-xs truncate max-w-[120px]">{currentService.customerName}</p>
                        <span className="text-[9px] font-black text-acid-lime uppercase">{currentService.plate}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: '65%' }}
                            className="h-full bg-acid-lime"
                          />
                        </div>
                        <span className="text-[8px] font-bold">65%</span>
                      </div>
                    </div>
                  ) : (
                    <p className="text-xs font-bold text-slate-400 italic">Disponível para serviço</p>
                  )}
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="space-y-1">
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Concluídos</p>
                    <div className="flex items-center gap-1.5">
                      <CheckCircle size={14} className="text-acid-lime" />
                      <span className="text-sm font-black text-midnight">{member.completedToday}</span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Avaliação</p>
                    <div className="flex items-center gap-1.5">
                      <Star size={14} className="text-amber-400" fill="currentColor" />
                      <span className="text-sm font-black text-midnight">{member.rating}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-between items-center">
                <button className="text-[10px] font-black text-midnight uppercase tracking-widest hover:text-acid-lime transition-colors">Ver Detalhes</button>
                <MoreVertical size={16} className="text-slate-300" />
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
};

const StaffSetupView: React.FC<{ staff: StaffMember[], onSelect: (member: StaffMember) => void }> = ({ staff, onSelect }) => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredStaff = staff.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="min-h-screen bg-midnight flex flex-col items-center justify-center p-6"
    >
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-2">
          <div className="w-20 h-20 bg-acid-lime rounded-3xl mx-auto flex items-center justify-center text-midnight shadow-[0_0_40px_rgba(191,255,0,0.3)]">
            <UserPlus size={40} />
          </div>
          <h2 className="text-3xl font-black text-white italic uppercase tracking-tighter pt-4">CONFIGURAR DISPOSITIVO</h2>
          <p className="text-slate-400 text-sm font-medium">Selecione o colaborador para este aparelho</p>
        </div>

        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
          <input 
            type="text"
            placeholder="Buscar por nome ou cargo..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-slate-600 focus:outline-none focus:border-acid-lime transition-all"
          />
        </div>

        <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
          {filteredStaff.map((member) => (
            <button
              key={member.id}
              onClick={() => onSelect(member)}
              className="w-full group bg-white/5 hover:bg-acid-lime border border-white/10 hover:border-acid-lime p-4 rounded-2xl flex items-center gap-4 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl overflow-hidden border-2 border-white/10 group-hover:border-midnight/20">
                <img src={member.photo} alt={member.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="flex-1 text-left">
                <p className="text-white group-hover:text-midnight font-bold">{member.name}</p>
                <p className="text-slate-500 group-hover:text-midnight/60 text-[10px] font-black uppercase tracking-widest">
                  {member.role === 'detailer' ? 'Detailer Especialista' : member.role === 'washer' ? 'Auxiliar de Lavagem' : 'Gerente'}
                </p>
              </div>
              <div className="w-10 h-10 rounded-full bg-white/5 group-hover:bg-midnight/10 flex items-center justify-center text-white group-hover:text-midnight">
                <ArrowRight size={18} />
              </div>
            </button>
          ))}
          {filteredStaff.length === 0 && (
            <div className="text-center py-8 text-slate-500">
              <p>Nenhum colaborador encontrado.</p>
            </div>
          )}
        </div>

        <p className="text-center text-[10px] text-slate-600 font-bold uppercase tracking-[0.2em]">
          Atelier Precision Detailing • Sistema de Gestão
        </p>
      </div>
    </motion.div>
  );
};

// --- Main App ---

export default function App() {
  const [queue, setQueue] = useState<QueueItem[]>([]);
  const [staff, setStaff] = useState<StaffMember[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [settings, setSettings] = useState<any>({
    name: 'Meu Atelier',
    cnpj: '',
    address: '',
    whatsappNotifications: true,
    darkMode: false
  });
  const [currentStaff, setCurrentStaff] = useState<StaffMember | null>(() => {
    const saved = localStorage.getItem('atelier_current_staff');
    return saved ? JSON.parse(saved) : null;
  });
  const [dbStatus, setDbStatus] = useState<{ success: boolean; message: string } | null>(null);

  // Supabase Fetching & Real-time
  useEffect(() => {
    const fetchData = async () => {
      const status = await supabaseService.testConnection();
      setDbStatus(status);

      try {
        const [q, s, c, settingsData] = await Promise.all([
          supabaseService.getQueue(),
          supabaseService.getStaff(),
          supabaseService.getCustomers(),
          supabaseService.getSettings()
        ]);
        
        if (settingsData) {
          setSettings(settingsData.general || settings);
          setServices(settingsData.services || []);
        } else {
          setServices([]);
        }

        if (q.length > 0) {
          setQueue(q);
        }

        if (s.length > 0) {
          setStaff(s);
        }

        if (c.length > 0) {
          setCustomers(c);
        }
      } catch (error) {
        console.error('Error initializing data from Supabase:', error);
      }
    };

    fetchData();

    let queueSub: any = null;
    let staffSub: any = null;
    let customersSub: any = null;

    try {
      queueSub = supabaseService.subscribeToQueue(() => {
        supabaseService.getQueue().then(setQueue);
      });

      staffSub = supabaseService.subscribeToStaff(() => {
        supabaseService.getStaff().then(setStaff);
      });

      customersSub = supabaseService.subscribeToCustomers(() => {
        supabaseService.getCustomers().then(setCustomers);
      });
    } catch (error) {
      console.warn('Real-time subscriptions failed (likely missing Supabase config):', error);
    }

    return () => {
      if (queueSub) queueSub.unsubscribe();
      if (staffSub) staffSub.unsubscribe();
      if (customersSub) customersSub.unsubscribe();
    };
  }, []);

  const [view, setView] = useState<View>(() => {
    const params = new URLSearchParams(window.location.search);
    const urlView = params.get('view') as View;
    const urlRole = params.get('role') as UserRole;
    const isSetup = params.get('setup') === 'staff';

    if (isSetup) return 'staff-setup';
    
    // Restriction logic
    if (urlRole === 'customer') {
      if (urlView && ['queue', 'fidelity', 'checkin'].includes(urlView)) return urlView;
      return 'queue';
    }
    if (urlRole === 'staff') {
      if (urlView && ['staff-queue', 'customers', 'entry', 'history', 'staff-setup', 'staff-registration'].includes(urlView)) return urlView;
      return 'staff-queue';
    }

    if (urlView) return urlView;
    
    const saved = localStorage.getItem('atelier_view');
    return (saved as View) || 'dashboard';
  });

  const [role, setRole] = useState<UserRole>(() => {
    const params = new URLSearchParams(window.location.search);
    const urlRole = params.get('role') as UserRole;
    if (urlRole) return urlRole;

    const saved = localStorage.getItem('atelier_role');
    return (saved as UserRole) || 'admin';
  });

  useEffect(() => {
    localStorage.setItem('atelier_queue', JSON.stringify(queue));
  }, [queue]);

  useEffect(() => {
    localStorage.setItem('atelier_staff', JSON.stringify(staff));
  }, [staff]);

  useEffect(() => {
    // Role-based view restrictions
    if (role === 'customer' && !['queue', 'fidelity', 'checkin'].includes(view)) {
      setView('queue');
    } else if (role === 'staff' && !['staff-queue', 'customers', 'entry', 'history', 'staff-registration', 'staff-setup'].includes(view)) {
      setView('staff-queue');
    }
  }, [role, view]);

  useEffect(() => {
    localStorage.setItem('atelier_customers', JSON.stringify(customers));
  }, [customers]);

  const addQueueItem = async (item: QueueItem) => {
    // Check if plate is already in queue (not completed)
    const isDuplicate = queue.some(q => q.plate === item.plate && q.status !== 'completed');
    if (isDuplicate) {
      alert(`O veículo com placa ${item.plate} já está na fila!`);
      return;
    }
    setQueue([...queue, item]);
    try {
      await supabaseService.saveQueueItem(item);
    } catch (error) {
      console.error('Failed to save to Supabase:', error);
    }
  };

  const updateQueue = async (newQueue: QueueItem[]) => {
    // Find deleted items
    const deletedItems = queue.filter(q => !newQueue.some(nq => nq.id === q.id));
    for (const item of deletedItems) {
      try {
        await supabaseService.deleteQueueItem(item.id);
      } catch (error) {
        console.error('Failed to delete from Supabase:', error);
      }
    }

    setQueue(newQueue);
    // Find changed items and sync them
    for (const item of newQueue) {
      try {
        await supabaseService.saveQueueItem(item);
      } catch (error) {
        console.error('Failed to update in Supabase:', error);
      }
    }
  };

  const updateStaff = async (newStaff: StaffMember[]) => {
    // Find deleted members
    const deletedMembers = staff.filter(s => !newStaff.some(ns => ns.id === s.id));
    for (const member of deletedMembers) {
      try {
        await supabaseService.deleteStaffMember(member.id);
      } catch (error) {
        console.error('Failed to delete staff from Supabase:', error);
      }
    }

    setStaff(newStaff);
    for (const member of newStaff) {
      try {
        await supabaseService.saveStaffMember(member);
      } catch (error) {
        console.error('Failed to update staff in Supabase:', error);
      }
    }
  };

  const updateCustomers = async (newCustomers: Customer[]) => {
    // Find deleted customers
    const deletedCustomers = customers.filter(c => !newCustomers.some(nc => nc.id === c.id));
    for (const customer of deletedCustomers) {
      try {
        await supabaseService.deleteCustomer(customer.id);
      } catch (error) {
        console.error('Failed to delete customer from Supabase:', error);
      }
    }

    setCustomers(newCustomers);
    // Find changed customers and sync them
    for (const customer of newCustomers) {
      try {
        await supabaseService.saveCustomer(customer);
      } catch (error) {
        console.error('Failed to update customer in Supabase:', error);
      }
    }
  };

  useEffect(() => {
    // Clear URL params after initial load to keep it clean, but only if they were present
    const params = new URLSearchParams(window.location.search);
    if (params.get('role') || params.get('view')) {
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('atelier_view', view);
  }, [view]);

  useEffect(() => {
    localStorage.setItem('atelier_role', role);
  }, [role]);

  const [isSimulation, setIsSimulation] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('role')) return false;
    const saved = localStorage.getItem('atelier_is_simulation');
    return saved === 'true';
  });

  const [currentStaffId, setCurrentStaffId] = useState<string | null>(() => {
    return localStorage.getItem('atelier_current_staff_id');
  });

  useEffect(() => {
    if (currentStaffId && staff.length > 0) {
      const member = staff.find(s => s.id === currentStaffId);
      if (member) {
        setCurrentStaff(member);
        localStorage.setItem('atelier_current_staff', JSON.stringify(member));
      }
    }
  }, [currentStaffId, staff]);

  useEffect(() => {
    if (currentStaffId) {
      localStorage.setItem('atelier_current_staff_id', currentStaffId);
    } else {
      localStorage.removeItem('atelier_current_staff_id');
    }
  }, [currentStaffId]);

  const isAuthorized = () => {
    if (role !== 'staff') return true;
    if (!currentStaffId) return false;
    const member = staff.find(s => s.id === currentStaffId);
    return member?.authorized !== false;
  };

  useEffect(() => {
    localStorage.setItem('atelier_is_simulation', isSimulation.toString());
  }, [isSimulation]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('role')) {
      setIsSimulation(false);
    }
  }, [role]);

  const handleStaffSelect = (member: StaffMember) => {
    setCurrentStaffId(member.id);
    setCurrentStaff(member);
    setRole('staff');
    setView('staff-queue');
    localStorage.setItem('atelier_current_staff_id', member.id);
    localStorage.setItem('atelier_current_staff', JSON.stringify(member));
    localStorage.setItem('atelier_role', 'staff');
    // Clean URL
    window.history.replaceState({}, '', window.location.pathname);
  };

  return (
    <div className="min-h-[100dvh] bg-surface-light selection:bg-acid-lime/30 overflow-x-hidden relative">
      <Header 
        title={role === 'staff' ? `${settings.name} EQUIPE` : role === 'admin' ? `${settings.name} ADMIN` : settings.name} 
        role={role} 
        setView={setView}
        setRole={setRole}
        isSimulation={isSimulation}
        setIsSimulation={setIsSimulation}
        currentStaff={currentStaff}
      />
      
      <main className={`no-scrollbar transition-all duration-300 min-h-[100dvh] relative z-0 ${role !== 'customer' ? 'lg:pl-72' : ''}`}>
        <AnimatePresence mode="wait">
          {view === 'staff-setup' && <StaffSetupView key="staff-setup" staff={staff} onSelect={handleStaffSelect} />}
          {view === 'queue' && <QueueStatusView key="queue" onJoinQueue={() => setView('entry')} queue={queue} role={role} staff={staff} services={services} />}
          {view === 'fidelity' && <FidelityView key="fidelity" onBack={() => setView('queue')} />}
          {view === 'history' && <HistoryView key="history" onBack={() => setView(role === 'customer' ? 'queue' : 'staff-queue')} queue={queue} role={role} />}
          {view === 'profile' && <ProfileView key="profile" role={role} setRole={setRole} setView={setView} isSimulation={isSimulation} setIsSimulation={setIsSimulation} currentStaff={currentStaff} />}
          {view === 'staff-queue' && (
            isAuthorized() ? (
              <AdminHUDView key="staff-queue" setView={setView} queue={queue} onUpdateQueue={updateQueue} role={role} />
            ) : (
              <motion.div 
                key="unauthorized"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="min-h-[100dvh] flex items-center justify-center p-6 bg-slate-50"
              >
                <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl text-center space-y-6 max-w-md border border-slate-100">
                  <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center text-amber-600 mx-auto">
                    <ShieldAlert size={40} />
                  </div>
                  <h2 className="text-3xl font-black text-midnight italic uppercase leading-tight">ACESSO RESTRITO</h2>
                  <p className="text-slate-500 font-medium">
                    {!currentStaffId 
                      ? "Você precisa selecionar seu perfil ou solicitar um novo cadastro para acessar esta área." 
                      : "Seu cadastro está aguardando aprovação do administrador."}
                  </p>
                  <div className="pt-4 flex flex-col gap-3">
                    {!currentStaffId ? (
                      <>
                        <button 
                          onClick={() => setView('staff-setup')}
                          className="w-full py-4 bg-acid-lime text-midnight font-black text-sm rounded-xl shadow-lg active:scale-95 transition-all uppercase tracking-widest"
                        >
                          Selecionar Meu Perfil
                        </button>
                        <button 
                          onClick={() => setView('staff-registration')}
                          className="w-full py-4 bg-midnight text-white font-black text-sm rounded-xl shadow-lg active:scale-95 transition-all uppercase tracking-widest"
                        >
                          Solicitar Novo Cadastro
                        </button>
                      </>
                    ) : (
                      <div className="bg-amber-50 p-4 rounded-xl border border-amber-100">
                        <p className="text-xs text-amber-800 font-medium">Fale com o gerente para liberar seu acesso.</p>
                      </div>
                    )}
                    <button 
                      onClick={() => { setRole('customer'); setView('queue'); }}
                      className="text-slate-400 font-bold text-xs uppercase tracking-widest hover:text-midnight"
                    >
                      Voltar para Visão Cliente
                    </button>
                  </div>
                </div>
              </motion.div>
            )
          )}
          {view === 'staff-stats' && <AnalyticsView key="staff-stats" setView={setView} queue={queue} />}
          {view === 'customers' && <CustomersView key="customers" customers={customers} onUpdateCustomers={updateCustomers} onBack={() => setView(role === 'admin' ? 'dashboard' : 'queue')} />}
          {view === 'share' && <ShareView key="share" onBack={() => setView(role === 'admin' ? 'dashboard' : 'queue')} />}
          {view === 'dashboard' && <DashboardAdmin key="dashboard" setView={setView} queue={queue} />}
          {view === 'staff-monitoring' && <StaffMonitoringView key="staff-monitoring" staff={staff} queue={queue} onBack={() => setView('dashboard')} />}
          {view === 'staff-management' && <StaffManagementView key="staff-management" staff={staff} onUpdateStaff={updateStaff} onBack={() => setView('dashboard')} />}
          {view === 'staff-registration' && <StaffRegistrationView key="staff-registration" onComplete={(member) => { updateStaff([...staff, member]); setCurrentStaffId(member.id); }} />}
          {view === 'settings' && (
            <SettingsView 
              key="settings" 
              onBack={() => setView('dashboard')} 
              services={services}
              setServices={setServices}
              settings={settings}
              setSettings={setSettings}
            />
          )}
          {view === 'entry' && <QueueEntryView key="entry" onBack={() => setView(role === 'admin' ? 'dashboard' : 'queue')} onAddQueueItem={addQueueItem} services={services} queue={queue} customers={customers} onUpdateCustomers={updateCustomers} />}
          {view === 'checkin' && <CheckinView key="checkin" onProceed={() => setView('queue')} />}
        </AnimatePresence>
      </main>

      {view !== 'entry' && <BottomNav activeView={view} setView={setView} role={role} />}
      
      {/* Desktop Sidebar (Optional, for larger screens) */}
      <aside className={`fixed left-0 top-16 h-[calc(100vh-64px)] w-72 bg-black z-40 transition-transform duration-300 ${role === 'customer' ? 'hidden' : 'hidden lg:flex flex-col gap-2 p-4'}`}>
        <div className="py-4 px-2 mb-4">
          <p className="text-acid-lime font-black text-xs tracking-widest uppercase">PAINEL DE CONTROLE</p>
        </div>
        {role === 'customer' ? (
          <>
            <button 
              onClick={() => setView('queue')}
              className={`flex items-center gap-4 px-4 py-3 rounded-r-full transition-all duration-300 ${view === 'queue' ? 'bg-acid-lime text-midnight font-bold' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
            >
              <LayoutList size={20} />
              <span className="text-sm font-medium">Fila Principal</span>
            </button>
            <button 
              onClick={() => setView('fidelity')}
              className={`flex items-center gap-4 px-4 py-3 rounded-r-full transition-all duration-300 ${view === 'fidelity' ? 'bg-acid-lime text-midnight font-bold' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
            >
              <Star size={20} />
              <span className="text-sm font-medium">Fidelidade</span>
            </button>
            <button 
              onClick={() => setView('profile')}
              className={`flex items-center gap-4 px-4 py-3 rounded-r-full transition-all duration-300 ${view === 'profile' ? 'bg-acid-lime text-midnight font-bold' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
            >
              <User size={20} />
              <span className="text-sm font-medium">Meu Perfil</span>
            </button>
          </>
        ) : role === 'staff' ? (
          <>
            <button 
              onClick={() => setView('staff-queue')}
              className={`flex items-center gap-4 px-4 py-3 rounded-r-full transition-all duration-300 ${view === 'staff-queue' ? 'bg-acid-lime text-midnight font-bold' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
            >
              <Zap size={20} />
              <span className="text-sm font-medium">Operação Fila</span>
            </button>
            <button 
              onClick={() => setView('customers')}
              className={`flex items-center gap-4 px-4 py-3 rounded-r-full transition-all duration-300 ${view === 'customers' ? 'bg-acid-lime text-midnight font-bold' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
            >
              <Users size={20} />
              <span className="text-sm font-medium">Clientes</span>
            </button>
            <button 
              onClick={() => setView('history')}
              className={`flex items-center gap-4 px-4 py-3 rounded-r-full transition-all duration-300 ${view === 'history' ? 'bg-acid-lime text-midnight font-bold' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
            >
              <History size={20} />
              <span className="text-sm font-medium">Histórico de Lavagens</span>
            </button>
            <button 
              onClick={() => setView('profile')}
              className={`flex items-center gap-4 px-4 py-3 rounded-r-full transition-all duration-300 ${view === 'profile' ? 'bg-acid-lime text-midnight font-bold' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
            >
              <User size={20} />
              <span className="text-sm font-medium">Configurações</span>
            </button>
          </>
        ) : (
          <>
            <button 
              onClick={() => setView('dashboard')}
              className={`flex items-center gap-4 px-4 py-3 rounded-r-full transition-all duration-300 ${view === 'dashboard' ? 'bg-acid-lime text-midnight font-bold' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
            >
              <LayoutDashboard size={20} />
              <span className="text-sm font-medium">Painel Admin</span>
            </button>
            <button 
              onClick={() => setView('staff-stats')}
              className={`flex items-center gap-4 px-4 py-3 rounded-r-full transition-all duration-300 ${view === 'staff-stats' ? 'bg-acid-lime text-midnight font-bold' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
            >
              <Wallet size={20} />
              <span className="text-sm font-medium">Financeiro</span>
            </button>
            <button 
              onClick={() => setView('staff-queue')}
              className={`flex items-center gap-4 px-4 py-3 rounded-r-full transition-all duration-300 ${view === 'staff-queue' ? 'bg-acid-lime text-midnight font-bold' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
            >
              <Zap size={20} />
              <span className="text-sm font-medium">Gestão de Fila</span>
            </button>
            <button 
              onClick={() => setView('staff-monitoring')}
              className={`flex items-center gap-4 px-4 py-3 rounded-r-full transition-all duration-300 ${view === 'staff-monitoring' ? 'bg-acid-lime text-midnight font-bold' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
            >
              <BadgeCheck size={20} />
              <span className="text-sm font-medium">Monitorar Equipe</span>
            </button>
            <button 
              onClick={() => setView('staff-management')}
              className={`flex items-center gap-4 px-4 py-3 rounded-r-full transition-all duration-300 ${view === 'staff-management' ? 'bg-acid-lime text-midnight font-bold' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
            >
              <Users size={20} />
              <span className="text-sm font-medium">Gestão de Equipe</span>
            </button>
            <button 
              onClick={() => setView('settings')}
              className={`flex items-center gap-4 px-4 py-3 rounded-r-full transition-all duration-300 ${view === 'settings' ? 'bg-acid-lime text-midnight font-bold' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
            >
              <Settings size={20} />
              <span className="text-sm font-medium">Configurações SaaS</span>
            </button>
            <button 
              onClick={() => setView('share')}
              className={`flex items-center gap-4 px-4 py-3 rounded-r-full transition-all duration-300 ${view === 'share' ? 'bg-acid-lime text-midnight font-bold' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
            >
              <QrCode size={20} />
              <span className="text-sm font-medium">Compartilhar App</span>
            </button>
          </>
        )}
        {role !== 'staff' && (
          <div className="mt-auto pt-4 border-t border-white/10">
            <button 
              onClick={() => setView('profile')}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-r-full transition-all duration-300 ${view === 'profile' ? 'bg-acid-lime text-midnight font-bold' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
            >
              <User size={20} />
              <span className="text-sm font-medium">Perfil & Ajustes</span>
            </button>
          </div>
        )}
      </aside>
      {/* Connection Status Indicator */}
      {dbStatus && (
        <div className={`fixed bottom-4 right-4 z-50 px-4 py-2 rounded-full text-xs font-medium shadow-lg flex items-center gap-2 ${
          dbStatus.success ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
        }`}>
          <div className={`w-2 h-2 rounded-full ${dbStatus.success ? 'bg-green-500' : 'bg-red-500'} animate-pulse`} />
          {dbStatus.message}
          <button onClick={() => setDbStatus(null)} className="ml-2 hover:opacity-70">
            <X size={14} />
          </button>
        </div>
      )}
    </div>
  );
}
