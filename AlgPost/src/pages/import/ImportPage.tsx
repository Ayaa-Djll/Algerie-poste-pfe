import React, { useState, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import {
  UploadCloud,
  Check,
  X,
  Trash2,
  Download,
  BarChart3,
  FileSpreadsheet,
} from 'lucide-react';
import { StatusBadge } from '../../components/common/Badge';
import { exportToExcel } from '../../services/excelService';

export const ImportPage: React.FC = () => {
  const {
    fichiersEnAttente,
    anomalies,
    fichiers,
    retirerFichierEnAttente,
    confirmerDateFichier,
    clearAllAttente,
    validerImport,
    addFichierEnAttente,
    setCurrentPage,
    showToast,
  } = useApp();

  const [historiqueFilter, setHistoriqueFilter] = useState<'Tous' | 'Jour J' | 'Anciens fichiers'>('Tous');
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const processFiles = (files: FileList) => {
    Array.from(files).forEach((file) => {
      const parts = file.name.replace('.xlsx', '').split('_');
      const code = parts[0] || '09000';
      const datePart = parts[1] || '2026-11-13';

      let officeName = 'BLIDA-RP';
      if (code === '09001') officeName = 'BOUFARIK-RP';
      else if (code === '09002') officeName = 'MEFTAH';
      else if (code === '09003') officeName = 'BOUGARA';
      else if (code.startsWith('099')) officeName = 'inconnu';

      const status =
        officeName === 'inconnu'
          ? 'Bureau inconnu'
          : datePart !== '2026-11-13'
          ? ("Date différente d'aujourd'hui" as const)
          : ('Prêt' as const);

      addFichierEnAttente({
        nomFichier: file.name,
        bureau: officeName,
        journeeComptable: datePart.split('-').reverse().join('/'),
        statut: status,
      });
    });
    showToast(`${files.length} fichier(s) prêt(s) pour validation.`, 'info');
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFiles(e.dataTransfer.files);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processFiles(e.target.files);
    }
  };

  const handleExportAnomalies = () => {
    const data = anomalies.map((a) => ({
      Fichier: a.fichier,
      Problème: a.probleme,
      Détail: a.detail,
    }));
    exportToExcel(data, 'anomalies_import_algerieposte');
    showToast('Anomalies exportées en CSV / Excel.', 'success');
  };

  const filteredHistory = fichiers.filter((f) => {
    if (historiqueFilter === 'Jour J') return f.statut === 'Jour J';
    if (historiqueFilter === 'Anciens fichiers') return f.statut === 'Rattrapage';
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Title matching screenshot 1795466562839_0807a099.png */}
      <div>
        <h1 className="text-2xl font-black text-gray-900 tracking-tight">Import des fichiers</h1>
        <p className="text-xs text-gray-500 mt-0.5">Un fichier = un bureau = une journée comptable</p>
      </div>

      {/* Drag & Drop Upload Zone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`bg-white rounded-2xl border-2 border-dashed transition-all p-8 sm:p-12 text-center flex flex-col items-center justify-center cursor-pointer shadow-xs ${
          isDragging
            ? 'border-blue-600 bg-blue-50/50 scale-[1.005]'
            : 'border-blue-200 hover:border-blue-400'
        }`}
        onClick={() => fileInputRef.current?.click()}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".xlsx, .xls, .csv"
          multiple
          className="hidden"
          onChange={handleFileInput}
        />
        <div className="text-blue-600 mb-2">
          <UploadCloud className="w-8 h-8 mx-auto stroke-[1.75]" />
        </div>
        <h3 className="text-sm font-bold text-gray-900 mb-0.5">Glissez les fichiers Excel ici</h3>
        <p className="text-xs text-gray-400 mb-4">.xlsx, plusieurs fichiers à la fois</p>
        <button
          type="button"
          className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-xs font-semibold text-gray-700 hover:bg-gray-50 flex items-center gap-2 shadow-xs cursor-pointer"
          onClick={(e) => {
            e.stopPropagation();
            fileInputRef.current?.click();
          }}
        >
          <FileSpreadsheet className="w-4 h-4 text-gray-500" />
          <span>Parcourir les fichiers</span>
        </button>
      </div>

      {/* Fichiers à importer (3) Card matching screenshot */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-6 space-y-4 overflow-hidden">
        <h3 className="text-sm font-bold text-gray-900">
          Fichiers à importer ({fichiersEnAttente.length})
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-gray-100 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                <th className="py-3 px-4">FICHIER</th>
                <th className="py-3 px-4">BUREAU</th>
                <th className="py-3 px-4">JOURNÉE COMPTABLE</th>
                <th className="py-3 px-4">STATUT</th>
                <th className="py-3 px-4 text-right">ACTION</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100/70 text-xs">
              {fichiersEnAttente.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-gray-400">
                    Aucun fichier en attente. Glissez vos fichiers ci-dessus pour les importer.
                  </td>
                </tr>
              ) : (
                fichiersEnAttente.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3.5 px-4 font-mono font-medium text-gray-800">
                      {row.nomFichier}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-gray-800">{row.bureau}</td>
                    <td className="py-3.5 px-4 text-gray-700">{row.journeeComptable}</td>
                    <td className="py-3.5 px-4">
                      <StatusBadge status={row.statut} />
                    </td>
                    <td className="py-3.5 px-4 text-right space-x-2">
                      {row.statut === "Date différente d'aujourd'hui" && (
                        <button
                          onClick={() => confirmerDateFichier(row.id)}
                          className="px-3.5 py-1.5 bg-white border border-gray-200 hover:bg-emerald-50 hover:text-emerald-700 text-gray-700 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 shadow-xs cursor-pointer transition-colors"
                        >
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Confirmer cette date</span>
                        </button>
                      )}
                      <button
                        onClick={() => retirerFichierEnAttente(row.id)}
                        className="px-3.5 py-1.5 bg-white border border-gray-200 hover:bg-rose-50 hover:text-rose-700 text-gray-700 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 shadow-xs cursor-pointer transition-colors"
                      >
                        <X className="w-3.5 h-3.5 text-rose-600" />
                        <span>Retirer</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Bottom Actions Row matching screenshot */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
          <button
            onClick={clearAllAttente}
            disabled={fichiersEnAttente.length === 0}
            className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-xs font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-40 flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            <Trash2 className="w-3.5 h-3.5 text-gray-500" />
            <span>Tout effacer</span>
          </button>
          <button
            onClick={validerImport}
            disabled={fichiersEnAttente.length === 0}
            className="px-5 py-2 bg-[#fbb016] hover:bg-[#e29d0f] text-gray-900 rounded-lg text-xs font-bold shadow-xs disabled:opacity-40 flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <Check className="w-4 h-4" />
            <span>Valider et importer</span>
          </button>
        </div>
      </div>

      {/* Résultat du dernier import Card matching screenshot */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-6 space-y-4 overflow-hidden">
        <h3 className="text-sm font-bold text-gray-900">Résultat du dernier import</h3>

        {/* Summary Badges */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-3 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            58 fichiers importés
          </span>
          <span className="px-3 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200">
            5 à vérifier
          </span>
          <span className="px-3 py-0.5 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200">
            2 refusés
          </span>
        </div>

        {/* Anomalies Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-gray-100 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                <th className="py-3 px-4">FICHIER</th>
                <th className="py-3 px-4">PROBLÈME</th>
                <th className="py-3 px-4">DÉTAIL</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100/70 text-xs">
              {anomalies.map((ano) => (
                <tr key={ano.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="py-3.5 px-4 font-mono font-medium text-gray-800">{ano.fichier}</td>
                  <td className="py-3.5 px-4">
                    <StatusBadge status={ano.probleme} />
                  </td>
                  <td className="py-3.5 px-4 text-gray-600">{ano.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            onClick={handleExportAnomalies}
            className="px-3.5 py-2 bg-white border border-gray-200 rounded-lg text-xs font-semibold text-gray-700 hover:bg-gray-50 flex items-center gap-2 cursor-pointer shadow-xs"
          >
            <Download className="w-3.5 h-3.5 text-gray-500" />
            <span>Exporter les anomalies (CSV)</span>
          </button>
          <button
            onClick={() => setCurrentPage('statistiques')}
            className="px-3.5 py-2 bg-white border border-gray-200 rounded-lg text-xs font-semibold text-gray-700 hover:bg-gray-50 flex items-center gap-2 cursor-pointer shadow-xs"
          >
            <BarChart3 className="w-3.5 h-3.5 text-gray-500" />
            <span>Voir les graphiques des bureaux importés</span>
          </button>
        </div>
      </div>

      {/* Historique des imports Card matching screenshot */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-6 space-y-4 overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <h3 className="text-sm font-bold text-gray-900">Historique des imports</h3>

          {/* Filter Pills matching screenshot: Tous (blue pill), Jour J, Anciens fichiers */}
          <div className="inline-flex p-1 bg-gray-50 border border-gray-200/80 rounded-xl self-start sm:self-auto">
            <button
              onClick={() => setHistoriqueFilter('Tous')}
              className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                historiqueFilter === 'Tous'
                  ? 'bg-[#1557cd] text-white shadow-xs'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Tous
            </button>
            <button
              onClick={() => setHistoriqueFilter('Jour J')}
              className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                historiqueFilter === 'Jour J'
                  ? 'bg-[#1557cd] text-white shadow-xs'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Jour J
            </button>
            <button
              onClick={() => setHistoriqueFilter('Anciens fichiers')}
              className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                historiqueFilter === 'Anciens fichiers'
                  ? 'bg-[#1557cd] text-white shadow-xs'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Anciens fichiers
            </button>
          </div>
        </div>

        {/* History Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-gray-100 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                <th className="py-3 px-4">FICHIER</th>
                <th className="py-3 px-4">BUREAU</th>
                <th className="py-3 px-4">JOURNÉE</th>
                <th className="py-3 px-4">IMPORTÉ LE</th>
                <th className="py-3 px-4">STATUT</th>
                <th className="py-3 px-4 text-right">GRAPHIQUES</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100/70 text-xs">
              {filteredHistory.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="py-3.5 px-4 font-mono font-medium text-gray-800">{item.nomFichier}</td>
                  <td className="py-3.5 px-4 font-semibold text-gray-800">{item.bureau}</td>
                  <td className="py-3.5 px-4 text-gray-700">{item.journeeComptable}</td>
                  <td className="py-3.5 px-4 text-gray-700">{item.importeLe}</td>
                  <td className="py-3.5 px-4">
                    <StatusBadge status={item.statut} />
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => setCurrentPage('statistiques')}
                      className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-semibold text-gray-700 hover:bg-gray-50 inline-flex items-center gap-1.5 shadow-xs cursor-pointer transition-colors"
                    >
                      <BarChart3 className="w-3.5 h-3.5 text-blue-600" />
                      <span>Voir les graphiques</span>
                    </button>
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
