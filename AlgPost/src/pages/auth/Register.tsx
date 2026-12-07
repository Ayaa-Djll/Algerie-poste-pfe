import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ArrowLeft, UserPlus, Shield } from 'lucide-react';
import { Role } from '../../types';

export const Register: React.FC = () => {
  const { setCurrentPage, addUser, showToast } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<Role>('Agent de bureau');
  const [bureau, setBureau] = useState('BLIDA-RP');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) {
      showToast('Veuillez remplir tous les champs.', 'error');
      return;
    }
    addUser({
      name,
      email,
      role,
      bureau: role === 'Agent de bureau' ? bureau : 'Tous',
    });
    showToast('Compte créé avec succès ! Vous pouvez vous connecter.', 'success');
    setCurrentPage('login');
  };

  return (
    <div className="min-h-screen bg-[#071d49] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 border border-gray-100">
        <div className="flex items-center gap-2 mb-6">
          <button
            onClick={() => setCurrentPage('login')}
            className="p-1 text-gray-500 hover:text-gray-800 rounded-lg hover:bg-gray-100"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Créer un compte</h2>
            <p className="text-xs text-gray-500">Portail Algérie Poste - Wilaya de Blida</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Nom complet</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex. Karim Benali"
              required
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Adresse e-mail</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="karim@exemple.dz"
              required
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Mot de passe</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Rôle</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as Role)}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none"
              >
                <option value="Agent de bureau">Agent de bureau</option>
                <option value="Analyste">Analyste</option>
                <option value="Directeur">Directeur</option>
                <option value="Administrateur limité">Administrateur limité (Admin 2)</option>
                <option value="Super Administrateur">Super Administrateur (Admin 1)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Bureau assigné</label>
              <select
                value={bureau}
                onChange={(e) => setBureau(e.target.value)}
                disabled={role !== 'Agent de bureau'}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none disabled:bg-gray-100 disabled:text-gray-400"
              >
                <option value="BLIDA-RP">BLIDA-RP</option>
                <option value="BOUFARIK-RP">BOUFARIK-RP</option>
                <option value="MEFTAH">MEFTAH</option>
                <option value="BOUGARA">BOUGARA</option>
                <option value="MOUZAIA">MOUZAIA</option>
                <option value="Tous">Tous les bureaux</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 px-4 bg-[#f59e0b] hover:bg-[#d97706] text-gray-900 font-bold text-sm rounded-lg shadow transition-all flex items-center justify-center gap-2 mt-4 cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            <span>S'inscrire</span>
          </button>
        </form>

        <div className="mt-6 text-center text-xs text-gray-500">
          Vous avez déjà un compte ?{' '}
          <button
            onClick={() => setCurrentPage('login')}
            className="text-blue-600 font-semibold hover:underline"
          >
            Se connecter
          </button>
        </div>
      </div>
    </div>
  );
};
