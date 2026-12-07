import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  ShieldAlert,
  AlertTriangle,
  Clock,
  Copy,
  CheckCircle2,
  FileSpreadsheet,
  Download,
  Building,
} from 'lucide-react';
import { exportToExcel } from '../../services/excelService';

export const QualitePage: React.FC = () => {
  const { showToast, setCurrentPage } = useApp();

  const [alerts, setAlerts] = useState([
    {
      id: 'alt-1',
      type: 'retard',
      titre: 'Bureau CHIFFA (09005) - 3 jours sans fichier',
      detail: 'Dernière transmission le 10/11/2026. 3 journées comptables manquantes.',
      statut: 'Non résolu',
      date: '13/11/2026',
    },
    {
      id: 'alt-2',
      type: 'retard',
      titre: 'Bureau HAMMAM MELOUANE (09006) - 3 jours sans fichier',
      detail: 'Dernière transmission le 10/11/2026. Aucune confirmation reçue.',
      statut: 'Non résolu',
      date: '13/11/2026',
    },
    {
      id: 'alt-3',
      type: 'doublon',
      titre: 'Doublon détecté - 09012_2026-11-12.xlsx',
      detail: 'Le fichier comptable a déjà été validé par un autre agent.',
      statut: 'En révision',
      date: '12/11/2026',
    },
    {
      id: 'alt-4',
      type: 'inconnu',
      titre: 'Bureau inconnu - 09077_2026-11-12.xlsx',
      detail: 'Le code postal 09077 ne figure pas dans le répertoire de la wilaya de Blida.',
      statut: 'À régulariser',
      date: '12/11/2026',
    },
  ]);

  const resolveAlert = (id: string) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
    showToast('Alerte traitée et clôturée.', 'success');
  };

  const exportRapportQualite = () => {
    exportToExcel(alerts, 'rapport_qualite_reseau_blida');
    showToast('Rapport de contrôle qualité exporté.', 'success');
  };

  return (
    <div className="space-y-6">
      {/* Title & Action */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">
            Contrôle Qualité & Conformité Réseau
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Audit des transmissions, anomalies et respect des journées comptables
          </p>
        </div>

        <button
          onClick={exportRapportQualite}
          className="px-4 py-2 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 text-xs font-semibold rounded-lg shadow-xs flex items-center gap-2 self-start sm:self-auto cursor-pointer"
        >
          <Download className="w-3.5 h-3.5 text-gray-500" />
          <span>Exporter le rapport</span>
        </button>
      </div>

      {/* KPI Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-gray-100 shadow-[0_1px_3px_rgba(0,0,0,0.04)] p-5">
          <div className="flex items-center gap-2 text-amber-700 mb-1">
            <Clock className="w-4 h-4 text-amber-500" />
            <span className="text-xs font-semibold">Fichiers à rattraper</span>
          </div>
          <div className="text-2xl font-black text-gray-900 tracking-tight">6</div>
          <p className="text-[11px] text-gray-500 mt-1">Fichiers en retard de transmission</p>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 shadow-[0_1px_3px_rgba(0,0,0,0.04)] p-5">
          <div className="flex items-center gap-2 text-rose-700 mb-1">
            <Building className="w-4 h-4 text-rose-500" />
            <span className="text-xs font-semibold">Bureaux silencieux</span>
          </div>
          <div className="text-2xl font-black text-gray-900 tracking-tight">3</div>
          <p className="text-[11px] text-gray-500 mt-1">Sans transmission depuis 3 jours</p>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 shadow-[0_1px_3px_rgba(0,0,0,0.04)] p-5">
          <div className="flex items-center gap-2 text-blue-700 mb-1">
            <Copy className="w-4 h-4 text-blue-500" />
            <span className="text-xs font-semibold">Doublons isolés</span>
          </div>
          <div className="text-2xl font-black text-gray-900 tracking-tight">6</div>
          <p className="text-[11px] text-gray-500 mt-1">Tentatives de réimportation détectées</p>
        </div>
      </div>

      {/* Active Alerts List */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-[0_1px_3px_rgba(0,0,0,0.04)] p-6 space-y-4">
        <h3 className="text-sm font-bold text-gray-900">Anomalies nécessitant une action</h3>

        <div className="space-y-3">
          {alerts.length === 0 ? (
            <div className="py-8 text-center text-gray-400 text-xs">
              Toutes les anomalies et alertes de conformité ont été traitées.
            </div>
          ) : (
            alerts.map((al) => (
              <div
                key={al.id}
                className="p-4 rounded-xl border border-gray-100 bg-slate-50/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 hover:bg-blue-50/30 transition-colors"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                        al.type === 'retard'
                          ? 'bg-amber-100 text-amber-800'
                          : al.type === 'doublon'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      {al.type.toUpperCase()}
                    </span>
                    <h4 className="text-xs font-bold text-gray-900">{al.titre}</h4>
                  </div>
                  <p className="text-xs text-gray-600">{al.detail}</p>
                  <p className="text-[11px] text-gray-400">Date d'alerte : {al.date}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => setCurrentPage('import')}
                    className="px-3 py-1.5 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 rounded-lg text-xs font-semibold cursor-pointer"
                  >
                    Aller aux imports
                  </button>
                  <button
                    onClick={() => resolveAlert(al.id)}
                    className="px-3 py-1.5 bg-[#1657c9] hover:bg-blue-800 text-white rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Régulariser</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
