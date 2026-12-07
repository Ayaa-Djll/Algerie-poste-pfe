import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Plus, Edit2, Trash2, X, Lock, Info } from 'lucide-react';
import type { User, Role } from '../../types';
import { RoleBadge } from '../../components/common/Badge';

export const UtilisateursPage: React.FC = () => {
  const { users, addUser, updateUser, deleteUser, canPerform, showToast } = useApp();

  const [editingUser, setEditingUser] = useState<User | null>(null);

  // Form State
  const [name, setName] = useState('Karim B.');
  const [email, setEmail] = useState('karim@exemple.dz');
  const [role, setRole] = useState<Role>('Visiteur');

  const handleOpenEditForm = (u: User) => {
    if (!canPerform.editUser) {
      showToast('Accès refusé : Seul le Super Administrateur peut modifier un utilisateur.', 'error');
      return;
    }
    setEditingUser(u);
    setName(u.name);
    setEmail(u.email);
    setRole(u.role);
    window.scrollTo({ top: 250, behavior: 'smooth' });
  };

  const handleCancel = () => {
    setEditingUser(null);
    setName('');
    setEmail('');
    setRole('Visiteur');
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) {
      showToast("Le nom et l'e-mail sont requis.", 'error');
      return;
    }

    if (editingUser) {
      const ok = updateUser({
        ...editingUser,
        name,
        email,
        role,
        bureau: 'Tous',
      });
      if (ok) setEditingUser(null);
    } else {
      const ok = addUser({
        name,
        email,
        role,
        bureau: 'Tous',
      });
      if (ok) {
        setName('');
        setEmail('');
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Title and Top Right Action */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">
            Utilisateurs et rôles
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">Qui peut voir et faire quoi</p>
        </div>

        {canPerform.addUser ? (
          <button
            onClick={() => {
              setEditingUser(null);
              setName('');
              setEmail('');
              window.scrollTo({ top: 250, behavior: 'smooth' });
            }}
            className="px-4 py-2 bg-[#fbb016] hover:bg-[#e29d0f] text-gray-900 font-bold text-xs rounded-xl shadow-xs flex items-center gap-1.5 self-start sm:self-auto cursor-pointer transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>+ Ajouter un utilisateur</span>
          </button>
        ) : (
          <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 border border-slate-200 rounded-xl text-xs text-gray-600 font-medium">
            <Lock className="w-3.5 h-3.5 text-amber-600" />
            <span>Ajout réservé au Super Administrateur</span>
          </div>
        )}
      </div>

      {/* Role Definition Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl border-2 border-blue-100 shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-5 relative overflow-hidden">
          <div className="flex items-center justify-between mb-1">
            <h4 className="text-sm font-bold text-blue-900 flex items-center gap-1.5">
              <span>👑</span> Super Administrateur
            </h4>
          </div>
          <p className="text-xs text-gray-600">
            Accès complet : import des fichiers, bureaux, utilisateurs, permissions et paramètres
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-5">
          <div className="flex items-center justify-between mb-1">
            <h4 className="text-sm font-bold text-gray-900 flex items-center gap-1.5">
              <span>👁️</span> Visiteur
            </h4>
          </div>
          <p className="text-xs text-gray-500">
            Consultation seule : tableau de bord, statistiques, fichiers, opérations et qualité. Pas d'import.
          </p>
        </div>
      </div>

      {/* Information Banner pour Visiteur */}
      {!canPerform.addUser && (
        <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 flex items-start gap-3 text-xs text-amber-900">
          <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold">Mode consultation : </span>
            Seul le <span className="font-bold">Super Administrateur</span> est autorisé à ajouter des utilisateurs, modifier les profils ou attribuer des permissions.
          </div>
        </div>
      )}

      {/* Form Card */}
      {canPerform.addUser && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-gray-900">
              {editingUser ? "Modifier l'utilisateur" : 'Nouvel utilisateur'}
            </h3>
            {editingUser && (
              <button
                onClick={handleCancel}
                className="text-xs text-gray-500 hover:text-gray-800 flex items-center gap-1 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>Annuler la modification</span>
              </button>
            )}
          </div>

          <form onSubmit={handleSave} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end">
            <div className="lg:col-span-3">
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">Nom</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Karim B."
                required
                className="w-full px-3.5 py-2 text-xs bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div className="lg:col-span-4">
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">E-mail</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="karim@exemple.dz"
                required
                className="w-full px-3.5 py-2 text-xs bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div className="lg:col-span-3">
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">Rôle</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as Role)}
                className="w-full px-3.5 py-2 text-xs bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                <option value="Super Administrateur">Super Administrateur</option>
                <option value="Visiteur">Visiteur</option>
              </select>
            </div>

            <div className="lg:col-span-2">
              <button
                type="submit"
                className="w-full py-2 px-4 bg-[#fbb016] hover:bg-[#e29d0f] text-gray-900 font-bold text-xs rounded-lg shadow-xs flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
              >
                <span>{editingUser ? 'Enregistrer' : 'Créer'}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Users List Table Card */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-6 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="border-b border-gray-100 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                <th className="py-3 px-4">NOM</th>
                <th className="py-3 px-4">E-MAIL</th>
                <th className="py-3 px-4">RÔLE</th>
                <th className="py-3 px-4">BUREAU</th>
                <th className="py-3 px-4 text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100/70 text-xs">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="py-3.5 px-4 font-semibold text-gray-900">{u.name}</td>
                  <td className="py-3.5 px-4 text-gray-600">{u.email}</td>
                  <td className="py-3.5 px-4">
                    <RoleBadge role={u.role} />
                  </td>
                  <td className="py-3.5 px-4 text-gray-700">{u.bureau}</td>
                  <td className="py-3.5 px-4 text-right space-x-2">
                    {canPerform.editUser ? (
                      <>
                        <button
                          onClick={() => handleOpenEditForm(u)}
                          className="px-3.5 py-1.5 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 shadow-xs cursor-pointer transition-colors"
                        >
                          <Edit2 className="w-3.5 h-3.5 text-gray-500" />
                          <span>Modifier</span>
                        </button>
                        {u.role !== 'Super Administrateur' && (
                          <button
                            onClick={() => deleteUser(u.id)}
                            className="px-2.5 py-1.5 bg-white border border-gray-200 hover:bg-rose-50 hover:text-rose-700 text-gray-400 rounded-lg text-xs font-semibold inline-flex items-center shadow-xs cursor-pointer transition-colors"
                            title="Supprimer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </>
                    ) : (
                      <span className="text-[11px] text-gray-400 italic">Lecture seule</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};