import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FileText, 
  PlusCircle, 
  LogOut, 
  ShieldCheck,
  UserCircle,
  BarChart3,
  Users
} from 'lucide-react';
import { User } from '../types';

interface LayoutProps {
  currentUser: User;
  onLogout: () => void;
  onSwitchUser: () => void;
}

const Layout: React.FC<LayoutProps> = ({ currentUser, onLogout, onSwitchUser }) => {
  const isAdminOrSupervisor = currentUser.role === 'ADMIN' || currentUser.role === 'SUPERVISOR';

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-slate-200 flex flex-col shadow-xl z-20">
        <div className="p-6 border-b border-slate-800 flex items-center space-x-3">
          <div className="bg-blue-600 p-2 rounded-lg">
            <ShieldCheck size={24} className="text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white tracking-tight">HR GovSys</h1>
            <p className="text-xs text-slate-400">Governança Operacional</p>
          </div>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          {isAdminOrSupervisor && (
            <NavLink 
              to="/" 
              className={({ isActive }) => `flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-blue-600 text-white shadow-lg' : 'hover:bg-slate-800 text-slate-300'}`}
            >
              <LayoutDashboard size={20} />
              <span className="font-medium">Dashboard</span>
            </NavLink>
          )}

          <NavLink 
            to="/demandas" 
            className={({ isActive }) => `flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-blue-600 text-white shadow-lg' : 'hover:bg-slate-800 text-slate-300'}`}
          >
            <FileText size={20} />
            <span className="font-medium">Demandas</span>
          </NavLink>

          <NavLink 
            to="/nova-demanda" 
            className={({ isActive }) => `flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-blue-600 text-white shadow-lg' : 'hover:bg-slate-800 text-slate-300'}`}
          >
            <PlusCircle size={20} />
            <span className="font-medium">Nova Demanda</span>
          </NavLink>

          {isAdminOrSupervisor && (
            <>
              <NavLink 
                to="/relatorios" 
                className={({ isActive }) => `flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-blue-600 text-white shadow-lg' : 'hover:bg-slate-800 text-slate-300'}`}
              >
                <BarChart3 size={20} />
                <span className="font-medium">Relatórios</span>
              </NavLink>

              <NavLink 
                to="/equipe" 
                className={({ isActive }) => `flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-blue-600 text-white shadow-lg' : 'hover:bg-slate-800 text-slate-300'}`}
              >
                <Users size={20} />
                <span className="font-medium">Gestão de Equipe</span>
              </NavLink>
            </>
          )}
        </nav>

        <div className="p-4 border-t border-slate-800 bg-slate-900">
          <div className="flex items-center space-x-3 mb-4">
            <img src={currentUser.avatar} alt={currentUser.name} className="w-10 h-10 rounded-full border-2 border-blue-500" />
            <div>
              <p className="text-sm font-semibold text-white">{currentUser.name}</p>
              <p className="text-xs text-blue-400 font-medium">{currentUser.role}</p>
            </div>
          </div>
          <button 
            onClick={onSwitchUser}
            className="w-full flex items-center justify-center space-x-2 text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 py-2 rounded-md mb-2 transition-colors"
          >
            <UserCircle size={14} />
            <span>Trocar Perfil (Demo)</span>
          </button>
          <button 
            onClick={onLogout}
            className="w-full flex items-center justify-center space-x-2 text-xs text-red-400 hover:text-red-300 py-2 transition-colors"
          >
            <LogOut size={14} />
            <span>Sair do Sistema</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto relative">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-10">
          <div className="flex items-center text-slate-500 text-sm">
             <span className="font-medium text-slate-800">Ambiente Crítico</span>
             <span className="mx-2">•</span>
             <span>Todas as ações são monitoradas e auditadas.</span>
          </div>
          <div className="flex items-center space-x-4">
            <div className="px-3 py-1 bg-amber-50 text-amber-700 border border-amber-200 rounded-full text-xs font-semibold flex items-center">
              <span className="w-2 h-2 bg-amber-500 rounded-full mr-2 animate-pulse"></span>
              Sistema Operacional
            </div>
          </div>
        </header>
        <div className="p-8 max-w-7xl mx-auto pb-24">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;
