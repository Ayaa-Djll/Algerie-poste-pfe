import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Download, Search } from 'lucide-react';
import { exportOperationDetailsToExcel } from '../../services/excelService';

export const ContenuFichierPage: React.FC = () => {
  const { selectedFichierId, fichiers, setCurrentPage, showToast } = useApp();

  const fichier =
    fichiers.find((f) => f.id === selectedFichierId) || fichiers[0];

  const [operationQuery, setOperationQuery] = useState('retrait');
  const [sectionFilter, setSectionFilter] = useState('Toutes');
  const [hideZero, setHideZero] = useState(false);

  const handleExport = () => {
    if (fichier && fichier.sections) {
      exportOperationDetailsToExcel(fichier.bureau, fichier.journeeComptable, fichier.sections);
      showToast(`Téléchargement de ${fichier.nomFichier} lancé.`, 'success');
    }
  };

  const sectionsList = fichier.sections || [];

  const filteredSections = sectionsList
    .map((sec) => {
      if (sectionFilter !== 'Toutes' && sec.titre !== sectionFilter) {
        return null;
      }
      const ops = sec.operations.filter((op) => {
        const matchesName =
          !operationQuery || op.nom.toLowerCase().includes(operationQuery.toLowerCase());
        const matchesZero = !hideZero || op.nombre > 0 || op.montant > 0;
        return matchesName && matchesZero;
      });
      return {
        ...sec,
        operations: ops,
      };
    })
    .filter((sec): sec is typeof sectionsList[0] => sec !== null && sec.operations.length > 0);

  const formatDA = (val: number) => {
    if (val === 0) return '-';
    return val.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  return (
    <div className="space-y-6">
      {/* Breadcrumb matching screenshot 1795466607781_6f3f3e6e.png */}
      <div className="flex items-center gap-1.5 text-xs text-blue-600 font-medium">
        <button
          onClick={() => setCurrentPage('fichiers')}
          className="hover:underline cursor-pointer"
        >
          Fichiers
        </button>
        <span className="text-gray-400">/</span>
        <span className="font-mono text-gray-700">{fichier.nomFichier}</span>
      </div>

      {/* Header and Download Button matching screenshot */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">
            {fichier.bureau}, journée du {fichier.journeeComptable}
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">Contenu du fichier Excel</p>
        </div>

        <button
          onClick={handleExport}
          className="px-4 py-2 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 text-xs font-semibold rounded-lg shadow-xs flex items-center gap-2 self-start sm:self-auto cursor-pointer transition-colors"
        >
          <Download className="w-3.5 h-3.5 text-gray-500" />
          <span>Télécharger l'Excel</span>
        </button>
      </div>

      {/* Filter Bar Card matching screenshot */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5 items-center">
          <div className="lg:col-span-4">
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              Rechercher une opération
            </label>
            <input
              type="text"
              value={operationQuery}
              onChange={(e) => setOperationQuery(e.target.value)}
              placeholder="retrait"
              className="w-full px-3.5 py-2 text-xs bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div className="lg:col-span-3">
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">Section</label>
            <select
              value={sectionFilter}
              onChange={(e) => setSectionFilter(e.target.value)}
              className="w-full px-3.5 py-2 text-xs bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="Toutes">Toutes</option>
              <option value="Chèques postaux">Chèques postaux</option>
              <option value="Encaissements conventionnés">Encaissements conventionnés</option>
              <option value="Opérations monétiques">Opérations monétiques</option>
              <option value="Mandats">Mandats</option>
              <option value="Opérations CNEP">Opérations CNEP</option>
              <option value="Divers">Divers</option>
            </select>
          </div>

          <div className="lg:col-span-3 flex items-center gap-2 pt-5">
            <input
              type="checkbox"
              id="hideZero"
              checked={hideZero}
              onChange={(e) => setHideZero(e.target.checked)}
              className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500 cursor-pointer"
            />
            <label htmlFor="hideZero" className="text-xs font-medium text-gray-700 cursor-pointer select-none">
              Masquer les opérations à zéro
            </label>
          </div>

          <div className="lg:col-span-2 pt-5">
            <button
              onClick={() => showToast('Filtre appliqué', 'info')}
              className="w-full py-2 px-4 bg-[#fbb016] hover:bg-[#e29d0f] text-gray-900 font-bold text-xs rounded-lg shadow-xs flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Rechercher</span>
            </button>
          </div>
        </div>
      </div>

      {/* Grouped Table matching screenshot 1795466607781_6f3f3e6e.png */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_1px_3px_rgba(0,0,0,0.03)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[650px]">
            <thead>
              <tr className="border-b border-gray-100 text-[11px] font-bold text-gray-400 uppercase tracking-wider bg-white">
                <th className="py-3 px-6 w-1/2">OPÉRATION</th>
                <th className="py-3 px-6 text-center w-1/4">NOMBRE</th>
                <th className="py-3 px-6 text-right w-1/4">MONTANT (DA)</th>
              </tr>
            </thead>
            <tbody className="text-xs divide-y divide-gray-100/70">
              {filteredSections.length === 0 ? (
                <tr>
                  <td colSpan={3} className="py-8 text-center text-gray-400">
                    Aucune opération ne correspond à vos filtres.
                  </td>
                </tr>
              ) : (
                filteredSections.map((sec) => (
                  <React.Fragment key={sec.titre}>
                    {/* Category Header Row in light soft blue matching screenshot */}
                    <tr className="bg-[#eaf1fb] border-y border-blue-100/70">
                      <td colSpan={3} className="py-2.5 px-6 font-bold text-gray-900 text-xs">
                        {sec.titre}
                      </td>
                    </tr>

                    {/* Operation rows */}
                    {sec.operations.map((op) => (
                      <tr key={op.id} className="hover:bg-slate-50/60 transition-colors">
                        <td className="py-3 px-6 text-gray-800 font-medium pl-8">{op.nom}</td>
                        <td className="py-3 px-6 text-center font-bold text-gray-900">
                          {op.nombre > 0 ? op.nombre : '-'}
                        </td>
                        <td className="py-3 px-6 text-right font-medium text-gray-800 font-mono">
                          {formatDA(op.montant)}
                        </td>
                      </tr>
                    ))}
                  </React.Fragment>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
