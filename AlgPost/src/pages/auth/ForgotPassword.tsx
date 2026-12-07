import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ArrowLeft, Mail, CheckCircle2 } from 'lucide-react';

export const ForgotPassword: React.FC = () => {
  const { setCurrentPage, showToast } = useApp();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      showToast('Veuillez saisir votre adresse e-mail', 'error');
      return;
    }
    setSubmitted(true);
    showToast('Lien de réinitialisation envoyé à votre adresse e-mail.', 'success');
  };

  return (
    <div className="min-h-screen bg-[#071d49] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 border border-gray-100">
        <button
          onClick={() => setCurrentPage('login')}
          className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-800 mb-6 font-medium cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Retour à la connexion</span>
        </button>

        {!submitted ? (
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Récupération de mot de passe</h2>
            <p className="text-xs text-gray-500 mb-6">
              Entrez l'adresse e-mail professionnelle associée à votre compte pour recevoir les
              instructions de réinitialisation.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Adresse e-mail
                </label>
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nom@algerieposte.dz"
                    required
                    className="w-full px-3.5 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                  <Mail className="absolute right-3 top-3 w-4 h-4 text-gray-400" />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 bg-[#f59e0b] hover:bg-[#d97706] text-gray-900 font-bold text-sm rounded-lg shadow transition-all cursor-pointer"
              >
                Envoyer le lien de réinitialisation
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center py-4">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-gray-900 mb-1">E-mail envoyé !</h3>
            <p className="text-xs text-gray-600 mb-6">
              Si un compte est associé à <span className="font-semibold text-gray-900">{email}</span>,
              un lien de sécurité a été envoyé.
            </p>
            <button
              onClick={() => setCurrentPage('login')}
              className="py-2 px-6 bg-[#1657c9] text-white font-semibold text-xs rounded-lg hover:bg-blue-800"
            >
              Retour à l'écran de connexion
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
