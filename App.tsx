import React, { useState } from 'react';
import { INITIAL_MATCHES, INITIAL_NOTICES, SPORTS_DATA } from './constants';
import { Match, Notice } from './types';
import { MatchList } from './components/MatchList';
import { NoticeBoard } from './components/NoticeBoard';
import { LayoutDashboard, Bell, Trophy, ShieldCheck, LogOut, Lock, User, KeyRound, Settings } from 'lucide-react';
import { updateBracketProgression } from './utils/bracketLogic';

// SEGURIDAD: Las credenciales ahora vienen de las variables de entorno del servidor
// Si no están configuradas (ej. en local), usa valores por defecto para pruebas
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@telecup.com";
const ADMIN_PASS = process.env.ADMIN_PASSWORD; 

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'matches' | 'notices'>('matches');
  const [matches, setMatches] = useState<Match[]>(INITIAL_MATCHES);
  const [notices, setNotices] = useState<Notice[]>(INITIAL_NOTICES);
  const [selectedSportId, setSelectedSportId] = useState<string>('all');
  
  // Admin & Login State
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [loginError, setLoginError] = useState('');

  // Match Handlers
  const handleAddMatch = (match: Match) => {
    setMatches(prev => [match, ...prev]);
  };

  const handleUpdateMatch = (updatedMatch: Match) => {
    // First update the match itself, then run bracket automation
    setMatches(prev => {
      return updateBracketProgression(prev, updatedMatch);
    });
  };

  const handleDeleteMatch = (id: string) => {
    if (confirm('¿Estás seguro de borrar este partido?')) {
      setMatches(prev => prev.filter(m => m.id !== id));
    }
  };

  // Notice Handlers
  const handleAddNotice = (newNotice: Notice) => {
    setNotices(prev => [newNotice, ...prev]);
  };

  const handleDeleteNotice = (id: string) => {
    if (confirm('¿Estás seguro de borrar este aviso?')) {
      setNotices(prev => prev.filter(n => n.id !== id));
    }
  };

  // Auth Handlers
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Verificación de seguridad
    if (!ADMIN_PASS) {
      setLoginError('Error de configuración: No hay contraseña definida en el servidor.');
      return;
    }

    if (loginEmail === ADMIN_EMAIL && loginPass === ADMIN_PASS) {
      setIsAdminMode(true);
      setIsLoginModalOpen(false);
      setLoginError('');
      setLoginEmail('');
      setLoginPass('');
    } else {
      setLoginError('Credenciales incorrectas. Intenta de nuevo.');
    }
  };

  const handleLogout = () => {
    setIsAdminMode(false);
  };

  return (
    <div className="min-h-screen flex bg-slate-950 text-slate-100 overflow-hidden relative selection:bg-indigo-500 selection:text-white">
      
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-600/10 blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-600/10 blur-[120px]"></div>
      </div>

      {/* Sidebar (Desktop) */}
      <aside className="hidden md:flex w-72 flex-col bg-slate-900/80 backdrop-blur-xl border-r border-slate-800 z-10 shadow-2xl">
        <div className="p-8 border-b border-slate-800 flex items-center gap-4">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
            <Trophy className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tight text-white leading-none">TELECUP</h1>
            <span className="text-xs font-bold text-blue-400 tracking-[0.2em]">2026</span>
          </div>
        </div>
        
        <nav className="flex-1 p-6 space-y-3">
          <button
            onClick={() => setActiveTab('matches')}
            className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all font-semibold group ${
              activeTab === 'matches' 
                ? 'bg-gradient-to-r from-blue-600/10 to-indigo-600/10 text-blue-400 border border-blue-500/20 shadow-inner' 
                : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'
            }`}
          >
            <LayoutDashboard className={`w-5 h-5 transition-colors ${activeTab === 'matches' ? 'text-blue-500' : 'group-hover:text-slate-200'}`} />
            Partidos
          </button>
          
          <button
            onClick={() => setActiveTab('notices')}
            className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all font-semibold group ${
              activeTab === 'notices' 
                ? 'bg-gradient-to-r from-blue-600/10 to-indigo-600/10 text-blue-400 border border-blue-500/20 shadow-inner' 
                : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'
            }`}
          >
            <Bell className={`w-5 h-5 transition-colors ${activeTab === 'notices' ? 'text-blue-500' : 'group-hover:text-slate-200'}`} />
            Avisos
            {notices.length > 0 && (
              <span className="ml-auto bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-lg shadow-blue-500/30">
                {notices.length}
              </span>
            )}
          </button>
        </nav>

        <div className="p-6 border-t border-slate-800 space-y-4 bg-slate-900/50">
          
          {/* Admin Login/Logout Desktop */}
          {isAdminMode ? (
            <div className="bg-slate-800/80 rounded-xl p-4 border border-slate-700/50 shadow-sm">
              <div className="flex items-center gap-2 mb-3 px-1">
                <div className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </div>
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Admin Activo</span>
              </div>
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 bg-slate-700 hover:bg-slate-600 text-slate-200 p-2.5 rounded-lg transition-all text-xs font-bold uppercase tracking-wide"
              >
                <LogOut className="w-4 h-4" />
                Cerrar Sesión
              </button>
            </div>
          ) : (
            <button
              onClick={() => setIsLoginModalOpen(true)}
              className="w-full flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white p-3.5 rounded-xl transition-all text-sm font-semibold border border-transparent hover:border-slate-600 hover:shadow-lg"
            >
              <ShieldCheck className="w-4 h-4" />
              Acceso Organizador
            </button>
          )}

          <div className="flex items-center justify-center gap-2 opacity-40 hover:opacity-100 transition-opacity">
            <span className="text-[10px] font-medium text-slate-500">Powered by</span>
            <span className="text-[10px] font-bold text-slate-300">Gemini AI</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative z-10">
        
        {/* Mobile Header (App Style) */}
        <div className="md:hidden flex items-center justify-between px-5 py-4 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 sticky top-0 z-30 shadow-2xl">
           <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
              <Trophy className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-black text-lg tracking-tight leading-none text-white">TELECUP</h1>
              <p className="text-[10px] font-bold text-blue-400 tracking-[0.15em] leading-none">2026</p>
            </div>
           </div>
           
           {/* Admin Icon Button on Mobile Header */}
           {isAdminMode ? (
             <button onClick={handleLogout} className="w-9 h-9 flex items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                <LogOut className="w-4 h-4" />
             </button>
           ) : (
             <button onClick={() => setIsLoginModalOpen(true)} className="w-9 h-9 flex items-center justify-center rounded-full bg-slate-800 text-slate-400 border border-slate-700 active:scale-95 transition-transform">
                <Settings className="w-5 h-5" />
             </button>
           )}
        </div>

        {/* Content Area - Extra padding bottom for mobile nav */}
        <div className="flex-1 overflow-hidden p-4 md:p-8 max-w-7xl mx-auto w-full pb-24 md:pb-8">
          {activeTab === 'matches' && (
            <div className="h-full flex flex-col animate-fade-in">
              <div className="mb-6 md:mb-8">
                <h2 className="text-2xl md:text-3xl font-black text-white mb-1 tracking-tight">Resultados</h2>
                <p className="text-slate-400 text-sm font-medium">Sigue el calendario y los marcadores en tiempo real.</p>
              </div>
              <MatchList 
                matches={matches} 
                sports={SPORTS_DATA} 
                selectedSportId={selectedSportId}
                onSelectSport={setSelectedSportId}
                isAdmin={isAdminMode}
                onAddMatch={handleAddMatch}
                onUpdateMatch={handleUpdateMatch}
                onDeleteMatch={handleDeleteMatch}
              />
            </div>
          )}

          {activeTab === 'notices' && (
            <div className="h-full flex flex-col animate-fade-in max-w-4xl mx-auto">
              <div className="mb-6 md:mb-8">
                <h2 className="text-2xl md:text-3xl font-black text-white mb-1 tracking-tight">Noticias</h2>
                <p className="text-slate-400 text-sm font-medium">Últimas novedades y comunicados oficiales.</p>
              </div>
              <NoticeBoard 
                notices={notices} 
                matches={matches} 
                onAddNotice={handleAddNotice}
                isAdmin={isAdminMode}
                onDeleteNotice={handleDeleteNotice}
              />
            </div>
          )}
        </div>

        {/* Mobile Bottom Navigation Bar */}
        <div className="md:hidden fixed bottom-0 left-0 w-full bg-slate-900/90 backdrop-blur-xl border-t border-slate-800 flex justify-around p-3 z-50 pb-[env(safe-area-inset-bottom,20px)] shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.5)]">
          <button
            onClick={() => setActiveTab('matches')}
            className={`flex-1 flex flex-col items-center gap-1.5 rounded-lg transition-all ${
              activeTab === 'matches' 
              ? 'text-blue-400' 
              : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <div className={`p-1.5 rounded-xl transition-all ${activeTab === 'matches' ? 'bg-blue-600/20' : 'bg-transparent'}`}>
               <LayoutDashboard className={`w-6 h-6 ${activeTab === 'matches' ? 'fill-current' : ''}`} />
            </div>
            <span className="text-[10px] font-bold tracking-wide">Partidos</span>
          </button>
          
          <button
            onClick={() => setActiveTab('notices')}
            className={`flex-1 flex flex-col items-center gap-1.5 rounded-lg transition-all ${
              activeTab === 'notices' 
              ? 'text-blue-400' 
              : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <div className={`p-1.5 rounded-xl transition-all relative ${activeTab === 'notices' ? 'bg-blue-600/20' : 'bg-transparent'}`}>
              <Bell className={`w-6 h-6 ${activeTab === 'notices' ? 'fill-current' : ''}`} />
              {notices.length > 0 && (
                <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-blue-500 rounded-full border-2 border-slate-900 animate-pulse"></span>
              )}
            </div>
            <span className="text-[10px] font-bold tracking-wide">
              Avisos
            </span>
          </button>
        </div>

      </main>

      {/* Login Modal */}
      {isLoginModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-slate-900 border border-slate-700/50 rounded-3xl w-full max-w-sm shadow-2xl overflow-hidden ring-1 ring-white/10">
            <div className="bg-slate-800/30 p-8 flex flex-col items-center border-b border-slate-800/50">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-blue-600/25 ring-4 ring-blue-900/20">
                <Lock className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-black text-2xl text-white tracking-tight">Acceso Admin</h3>
              <p className="text-slate-400 text-sm mt-1">Introduce tus credenciales</p>
            </div>
            
            <form onSubmit={handleLogin} className="p-6 space-y-5">
              {loginError && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-xs text-center font-bold flex items-center justify-center gap-2">
                  <ShieldCheck className="w-4 h-4" /> {loginError}
                </div>
              )}
              
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5 ml-1">
                  <User className="w-3 h-3" /> Email
                </label>
                <input 
                  type="email" 
                  required
                  className="w-full bg-slate-950/50 border border-slate-700/50 rounded-xl p-3.5 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-white transition-all placeholder:text-slate-600"
                  placeholder="admin@ejemplo.com"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                />
              </div>
              
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5 ml-1">
                  <KeyRound className="w-3 h-3" /> Contraseña
                </label>
                <input 
                  type="password" 
                  required
                  className="w-full bg-slate-950/50 border border-slate-700/50 rounded-xl p-3.5 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-white transition-all placeholder:text-slate-600"
                  placeholder="••••••••"
                  value={loginPass}
                  onChange={(e) => setLoginPass(e.target.value)}
                />
              </div>

              <div className="pt-2 flex gap-3">
                <button 
                  type="button" 
                  onClick={() => setIsLoginModalOpen(false)}
                  className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold py-3.5 rounded-xl transition-all text-sm border border-slate-700/50"
                >
                  Cancelar
                </button>
                <button 
                  type="submit" 
                  className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-blue-500/25 transition-all text-sm"
                >
                  Entrar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;