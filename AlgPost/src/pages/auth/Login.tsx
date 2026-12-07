import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ArrowRight, Lock, User, Eye, EyeOff, ShieldCheck, Shield } from 'lucide-react';
import { Role } from '../../types';

export const Login: React.FC = () => {
  const { login, setCurrentPage } = useApp();
  const [username, setUsername] = useState('Moha B.');
  const [password, setPassword] = useState('••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState<Role>('Super Administrateur');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(username, selectedRole);
  };

  return (
    <div className="min-h-screen bg-[#071d49] relative flex items-center justify-center p-4 overflow-hidden select-none">
      {/* Background Graphic Elements & Constellation Grid */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e40af1a_1px,transparent_1px),linear-gradient(to_bottom,#1e40af1a_1px,transparent_1px)] bg-[size:40px_40px]" />
        <svg className="w-full h-48 absolute top-0 left-0" viewBox="0 0 1000 200" fill="none">
          <path
            d="M50,150 L200,80 L350,120 L500,40 L650,90 L800,30 L950,100"
            stroke="#3b82f6"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <circle cx="50" cy="150" r="4" fill="#fbbf24" />
          <circle cx="200" cy="80" r="4" fill="#60a5fa" />
          <circle cx="350" cy="120" r="4" fill="#fbbf24" />
          <circle cx="500" cy="40" r="5" fill="#ffffff" />
          <circle cx="650" cy="90" r="4" fill="#fbbf24" />
          <circle cx="800" cy="30" r="4" fill="#60a5fa" />
        </svg>
      </div>

      {/* Floating Translucent Data Cards in background */}
      <div className="hidden xl:block absolute top-24 left-16 w-72 h-44 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 p-4 shadow-2xl pointer-events-none">
        <div className="flex items-center justify-between mb-3">
          <div className="w-16 h-2 rounded bg-white/20" />
          <div className="w-6 h-2 rounded bg-white/20" />
        </div>
        <svg className="w-full h-24" viewBox="0 0 200 80">
          <path
            d="M10,65 Q50,45 80,50 T140,25 T190,15"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="3"
          />
          <circle cx="190" cy="15" r="4" fill="#fbbf24" />
        </svg>
      </div>

      <div className="hidden xl:block absolute top-20 right-20 w-80 h-48 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 p-5 shadow-2xl pointer-events-none">
        <div className="flex items-center gap-6 h-full">
          <div className="relative w-24 h-24 shrink-0">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-blue-900"
                strokeWidth="4"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-amber-400"
                strokeDasharray="65, 100"
                strokeWidth="4"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
          </div>
          <div className="space-y-2 flex-1">
            <div className="w-full h-2 rounded bg-white/20" />
            <div className="w-3/4 h-2 rounded bg-white/20" />
            <div className="w-1/2 h-2 rounded bg-white/10" />
          </div>
        </div>
      </div>

      <div className="hidden xl:block absolute bottom-16 left-24 w-64 h-36 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 p-5 shadow-2xl pointer-events-none flex items-center justify-center">
        <div className="w-20 h-14 rounded-lg border-2 border-white/30 flex items-center justify-center">
          <svg className="w-10 h-10 text-white/40" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <rect width="20" height="16" x="2" y="4" rx="2" strokeWidth="1.5" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" strokeWidth="1.5" />
          </svg>
        </div>
      </div>

      <div className="hidden xl:block absolute bottom-14 right-16 w-80 h-44 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 p-5 shadow-2xl pointer-events-none">
        <div className="flex items-end gap-3 h-28 pt-4">
          <div className="w-6 h-12 bg-white/20 rounded-t" />
          <div className="w-6 h-16 bg-white/20 rounded-t" />
          <div className="w-6 h-20 bg-white/20 rounded-t" />
          <div className="w-6 h-24 bg-white/20 rounded-t" />
          <div className="w-6 h-28 bg-[#f59e0b] rounded-t shadow-lg" />
        </div>
      </div>

      {/* Main Login Card */}
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 sm:p-10 z-10 relative border border-gray-100">
        {/* Algérie Poste Logo */}
        <div className="text-center mb-6">
          <div className="flex justify-center mb-2">
            <div className="flex items-center gap-3">
              <img
                src="/logo-white.png"
                alt="Algérie Poste"
                className="h-14 w-auto filter invert brightness-50"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <div className="text-left">
                <span className="block text-xs font-black tracking-wider text-blue-900 uppercase">
                  ALGÉRIE POSTE
                </span>
                <span className="block text-sm font-bold text-blue-800">
                  بريد الجزائر
                </span>
              </div>
            </div>
          </div>
          <p className="text-xs text-gray-500 font-medium">Statistiques des bureaux de poste</p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Nom utilisateur
            </label>
            <div className="relative">
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Ex. Moha B."
                required
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-colors"
              />
              <User className="absolute right-3 top-3 w-4 h-4 text-gray-400" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Mot de passe
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Role selector for demo convenience */}
          <div>
            <label className="block text-[11px] font-semibold text-gray-500 mb-1">
              Profil de connexion
            </label>
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value as Role)}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-gray-200 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-600 font-medium"
            >
              <option value="Super Administrateur">👑 Administrateur 1 (Super Administrateur - Accès total)</option>
              <option value="Administrateur limité">🛡️ Administrateur 2 (Administrateur limité - Consultation)</option>
              <option value="Directeur">Directeur (Consultation & stats)</option>
              <option value="Analyste">Analyste (Import, stats & export)</option>
              <option value="Agent de bureau">Agent de bureau (MEFTAH)</option>
            </select>
          </div>

          {/* Yellow Action Button */}
          <button
            type="submit"
            className="w-full py-3 px-4 bg-[#fbb016] hover:bg-[#e29d0f] text-gray-900 font-bold text-sm rounded-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 mt-2 cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
            <span>Se connecter</span>
          </button>

          {/* Forgot password link */}
          <div className="text-center pt-2">
            <button
              type="button"
              onClick={() => setCurrentPage('forgot-password')}
              className="text-xs text-blue-600 hover:text-blue-800 hover:underline cursor-pointer"
            >
              Mot de passe oublié ?
            </button>
          </div>
        </form>

        {/* Demo Credentials Quick-Pill */}
        <div className="mt-6 pt-5 border-t border-gray-100">
          <div className="text-[11px] text-gray-400 text-center mb-2 flex items-center justify-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
            Sélection rapide des profils
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setUsername('Moha B.');
                setSelectedRole('Super Administrateur');
              }}
              className="px-2 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-800 rounded-lg text-[11px] font-bold text-left transition-colors cursor-pointer border border-blue-200/60"
            >
              👑 Admin 1 : Super Admin
            </button>
            <button
              type="button"
              onClick={() => {
                setUsername('Amina K.');
                setSelectedRole('Administrateur limité');
              }}
              className="px-2 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-[11px] font-bold text-left transition-colors cursor-pointer border border-slate-300/70"
            >
              🛡️ Admin 2 : Admin Limité
            </button>
            <button
              type="button"
              onClick={() => {
                setUsername('M. le Directeur');
                setSelectedRole('Directeur');
              }}
              className="px-2 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-lg text-[11px] font-semibold text-left transition-colors cursor-pointer"
            >
              📊 Directeur : M. Larbi
            </button>
            <button
              type="button"
              onClick={() => {
                setUsername('Karim B.');
                setSelectedRole('Agent de bureau');
              }}
              className="px-2 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-800 rounded-lg text-[11px] font-semibold text-left transition-colors cursor-pointer"
            >
              🏢 Agent : Meftah
            </button>
          </div>

          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={() => setCurrentPage('register')}
              className="text-xs text-gray-500 hover:text-gray-900 cursor-pointer"
            >
              Pas encore de compte ? <span className="font-semibold text-blue-600">S'inscrire</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
