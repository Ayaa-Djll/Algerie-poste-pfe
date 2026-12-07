import React, { useState } from 'react';
import { useApp, type PageId } from '../../context/AppContext' ;
import { LogOut, ChevronDown, Menu, X, Check } from 'lucide-react';
import { Role } from '../../types';

export const Navbar: React.FC = () => {
  const { currentUser, currentPage, setCurrentPage, logout, switchRole } = useApp();
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const allNavLinks: { id: PageId; label: string }[] = [
    { id: 'dashboard', label: 'Tableau de bord' },
    { id: 'statistiques', label: 'Statistiques' },
    { id: 'import', label: 'Import' },
    { id: 'fichiers', label: 'Fichiers' },
    { id: 'operations', label: 'Opérations' },
    { id: 'bureaux', label: 'Bureaux' },
    { id: 'qualite', label: 'Qualité' },
    { id: 'utilisateurs', label: 'Utilisateurs' },
  ];

  // Le Visiteur ne voit pas Import, Bureaux, Utilisateurs
  const hiddenForVisiteur: PageId[] = ['import', 'bureaux', 'utilisateurs'];
  const navLinks =
    currentUser?.role === 'Visiteur'
      ? allNavLinks.filter((link) => !hiddenForVisiteur.includes(link.id))
      : allNavLinks;

  const handleNavClick = (id: PageId) => {
    setCurrentPage(id);
    setMobileMenuOpen(false);
  };

  const getInitials = (name?: string) => {
    if (!name) return 'AK';
    const parts = name.split(' ');
    if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    return name.slice(0, 2).toUpperCase();
  };

  // Liste des rôles : Super Administrateur et Visiteur
  const rolesList: { role: Role; label: string; desc: string; icon: string }[] = [
    {
      role: 'Super Administrateur',
      label: 'Super Administrateur',
      desc: 'Accès complet (Import, Bureaux, Utilisateurs, Permissions)',
      icon: '👑',
    },
    {
      role: 'Visiteur',
      label: 'Visiteur',
      desc: 'Consultation seule (pas d\'import)',
      icon: '👁️',
    },
  ];

  return (
    <header className="bg-[#1557cd] text-white shadow-md sticky top-0 z-40">
      <div className="w-full max-w-[1560px] mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[66px]">
          {/* Left: Brand Identity with Modern Interactive Hover */}
          <div
            className="group flex items-center gap-2.5 sm:gap-3 cursor-pointer select-none shrink-0 transition-transform duration-200 hover:-translate-y-0.5"
            onClick={() => setCurrentPage('dashboard')}
          >
            {/* Algerian Post Emblem Logo */}
            <div className="w-9 h-9 rounded-xl bg-white/10 group-hover:bg-white/20 group-hover:border-white/40 group-hover:scale-105 transition-all duration-300 border border-white/20 shadow-xs flex items-center justify-center p-1">
              <img
                src="/logo-white.png"
                alt="Logo"
                className="w-full h-full object-contain filter brightness-200"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            </div>

            <div className="flex flex-col justify-center">
              <span className="bg-[#f59e0b] text-[#0f172a] text-[10px] sm:text-[11px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded-[4px] leading-tight w-max shadow-xs group-hover:shadow-[0_0_12px_rgba(245,158,11,0.6)] transition-shadow duration-300">
                WILAYA DE BLIDA
              </span>
              <span className="text-[11px] font-normal text-blue-100 tracking-tight leading-tight mt-0.5 group-hover:text-white transition-colors duration-200">
                Analyse comptable & réseau
              </span>
            </div>
          </div>

          {/* Center Navigation Links - Desktop with Modern, Fluid & Professional Hover */}
          <nav className="hidden xl:flex items-center space-x-1 lg:space-x-1.5">
            {navLinks.map((link) => {
              const isActive =
                currentPage === link.id ||
                (link.id === 'fichiers' && currentPage === 'fichier-detail');
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`group relative px-3.5 py-2 text-xs font-semibold rounded-xl transition-all duration-200 ease-out cursor-pointer flex items-center justify-center overflow-hidden ${
                    isActive
                      ? 'bg-[#0f4098] text-white shadow-sm ring-1 ring-white/20'
                      : 'text-blue-100/90 hover:text-white hover:bg-white/12 hover:shadow-[0_2px_8px_rgba(0,0,0,0.12)] hover:-translate-y-0.5 active:translate-y-0'
                  }`}
                >
                  <span className="relative z-10">{link.label}</span>

                  {/* Active bottom glowing indicator */}
                  {isActive && (
                    <span className="absolute bottom-0 left-2.5 right-2.5 h-[2.5px] bg-[#f59e0b] rounded-full shadow-[0_0_8px_rgba(245,158,11,0.85)]" />
                  )}

                  {/* Modern fluid hover sliding underline for inactive buttons */}
                  {!isActive && (
                    <span className="absolute bottom-0 left-2.5 right-2.5 h-[2px] bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-250 ease-out origin-center opacity-85" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right: User Profile & Logout with Modern Fluid Hover */}
          <div className="hidden sm:flex items-center space-x-3 shrink-0">
            {/* User Profile dropdown */}
            <div className="relative">
              <button
                onClick={() => setRoleMenuOpen(!roleMenuOpen)}
                className="group flex items-center gap-2 px-2.5 py-1.5 rounded-xl hover:bg-white/15 hover:shadow-sm transition-all duration-200 border border-transparent hover:border-white/20 text-left cursor-pointer"
                title="Changer de profil ou rôle"
              >
                {/* Yellow circle avatar with initials */}
                <div className="w-8 h-8 rounded-full bg-[#f59e0b] text-[#111827] font-black flex items-center justify-center text-xs shadow-xs shrink-0 group-hover:scale-105 group-hover:ring-2 group-hover:ring-amber-300 transition-all duration-200">
                  {getInitials(currentUser?.name)}
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-white leading-tight">
                      {currentUser?.name || 'Moha B.'}
                    </span>
                    {currentUser?.role === 'Super Administrateur' && (
                      <span className="text-[10px]" title="Super Administrateur">👑</span>
                    )}
                    {currentUser?.role === 'Visiteur' && (
                      <span className="text-[10px]" title="Visiteur">👁️</span>
                    )}
                  </div>
                  <span className="text-[10px] text-blue-200 leading-tight">
                    {currentUser?.role || 'Super Administrateur'}
                  </span>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-blue-200 ml-0.5 group-hover:text-white transition-colors" />
              </button>

              {roleMenuOpen && (
                <div
                  className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-2xl border border-gray-100 py-2 text-gray-800 z-50 animate-in fade-in zoom-in-95 duration-150"
                  onMouseLeave={() => setRoleMenuOpen(false)}
                >
                  <div className="px-4 py-2.5 border-b border-gray-100 bg-slate-50/50 rounded-t-2xl">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-bold text-gray-900">{currentUser?.name}</p>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-blue-100 text-blue-800">
                        {currentUser?.role}
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-500 truncate mt-0.5">{currentUser?.email}</p>
                    <p className="text-[10px] text-gray-400 mt-0.5">
                      Bureau : <span className="font-semibold text-gray-700">{currentUser?.bureau || 'Tous'}</span>
                    </p>
                  </div>

                  <div className="px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-gray-400 flex items-center justify-between">
                    <span>Changer de rôle (Test)</span>
                  </div>

                  <div className="space-y-1 px-1.5">
                    {rolesList.map((item) => {
                      const isSelected = currentUser?.role === item.role;
                      return (
                        <button
                          key={item.role}
                          onClick={() => {
                            switchRole(item.role);
                            setRoleMenuOpen(false);
                          }}
                          className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-start gap-2.5 transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-blue-50/90 text-blue-900 font-bold border border-blue-200/80 shadow-2xs'
                              : 'hover:bg-slate-50 text-gray-700 hover:text-gray-900'
                          }`}
                        >
                          <span className="text-sm shrink-0 mt-0.5">{item.icon}</span>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <span className="leading-tight">{item.label}</span>
                              {isSelected && <Check className="w-3.5 h-3.5 text-blue-600 shrink-0" />}
                            </div>
                            <span className="text-[10px] text-gray-400 font-normal block leading-tight mt-0.5">
                              {item.desc}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Logout button with Modern Hover Effect */}
            <button
              onClick={logout}
              className="group flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-white/35 bg-white/5 text-xs font-semibold text-white hover:bg-red-700/80 hover:border-red-400 hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5 group-hover:scale-110 transition-transform duration-200" />
              <span>Déconnexion</span>
            </button>
          </div>

          {/* Mobile hamburger menu toggle */}
          <div className="flex xl:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl hover:bg-white/15 text-white cursor-pointer focus:outline-none transition-colors"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu with modern fluid layout */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-blue-500/40 bg-[#1249b0] px-4 pt-3 pb-5 space-y-2 shadow-2xl animate-in slide-in-from-top-2 duration-150">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3">
            {navLinks.map((link) => {
              const isActive =
                currentPage === link.id ||
                (link.id === 'fichiers' && currentPage === 'fichier-detail');
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold text-center transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#0f4098] text-white ring-2 ring-[#f59e0b] shadow-xs'
                      : 'text-blue-100 hover:bg-white/15 hover:text-white'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-blue-400/30 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#f59e0b] text-[#111827] font-black flex items-center justify-center text-xs shadow-xs">
                {getInitials(currentUser?.name)}
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-white">{currentUser?.name}</span>
                <span className="text-[10px] text-blue-200">{currentUser?.role}</span>
              </div>
            </div>
            <button
              onClick={logout}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border border-white/40 bg-white/5 rounded-xl hover:bg-red-700/80 transition-all text-white"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Déconnexion</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};