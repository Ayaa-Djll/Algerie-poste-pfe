import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Search, Eye, Download } from 'lucide-react';
import { exportOperationDetailsToExcel, exportToExcel } from '../../services/excelService';
import { Pagination } from '../../components/common/Pagination';

export const FichiersPage: React.FC = () => {
  const { fichiers, viewFichierDetail, showToast } = useApp();
  const [nomFilter, setNomFilter] = useState('09000');
  const [bureauFilter, setBureauFilter] = useState('Tous');
  const [dateDu, setDateDu] = useState('01/11/2026');
  const [dateAu, setDateAu] = useState('13/11/2026');
  const [activePage, setActivePage] = useState(1);

  const [activeQuery, setActiveQuery] = useState({
    nom: '09000',
    bureau: 'Tous',
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveQuery({
      nom: nomFilter.trim(),
      bureau: bureauFilter,
    });
    setActivePage(1);
    showToast('Recherche effectuée.', 'info');
  };

  const filteredFichiers = fichiers.filter((f) => {
    const matchesNom =
      !activeQuery.nom || f.nomFichier.toLowerCase().includes(activeQuery.nom.toLowerCase());
    const matchesBureau = activeQuery.bureau === 'Tous' || f.bureau === activeQuery.bureau;
    return matchesNom && matchesBureau;
  });

  const itemsPerPage = 4;
  const totalPages = Math.max(1, Math.ceil(filteredFichiers.length / itemsPerPage));
  const displayedFichiers = filteredFichiers.slice(
    (activePage - 1) * itemsPerPage,
    activePage * itemsPerPage
  );

  const handleDownload = (fichier: typeof fichiers[0]) => {
    if (fichier.sections) {
      exportOperationDetailsToExcel(fichier.bureau, fichier.journeeComptable, fichier.sections);
    } else {
      exportToExcel(
        [
          {
            Fichier: fichier.nomFichier,
            Bureau: fichier.bureau,
            'Journée Comptable': fichier.journeeComptable,
            'Date Import': fichier.importeLe,
            'Total Opérations': fichier.totalOperations,
            'Montant Total': fichier.totalMontant,
          },
        ],
        fichier.nomFichier.replace('.xlsx', '')
      );
    }
    showToast(`Téléchargement de ${fichier.nomFichier} lancé.`, 'success');
  };

  return (
    <div className="space-y-6">
      {/* Title matching screenshot 1795466688107_ce9de8a6.png */}
      <div>
        <h1 className="text-2xl font-black text-gray-900 tracking-tight">Fichiers</h1>
        <p className="text-xs text-gray-500 mt-0.5">Rechercher par nom, bureau et date</p>
      </div>

      {/* Filter Form Card */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-6">
        <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 items-end">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              Nom du fichier
            </label>
            <input
              type="text"
              value={nomFilter}
              onChange={(e) => setNomFilter(e.target.value)}
              placeholder="09000"
              className="w-full px-3.5 py-2 text-xs bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">Bureau</label>
            <select
              value={bureauFilter}
              onChange={(e) => setBureauFilter(e.target.value)}
              className="w-full px-3.5 py-2 text-xs bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="Tous">Tous</option>
              <option value="BLIDA-RP">BLIDA-RP</option>
              <option value="BOUFARIK-RP">BOUFARIK-RP</option>
              <option value="MEFTAH">MEFTAH</option>
              <option value="BOUGARA">BOUGARA</option>
              <option value="MOUZAIA">MOUZAIA</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">Du</label>
            <input
              type="text"
              value={dateDu}
              onChange={(e) => setDateDu(e.target.value)}
              placeholder="01/11/2026"
              className="w-full px-3.5 py-2 text-xs bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">Au</label>
            <input
              type="text"
              value={dateAu}
              onChange={(e) => setDateAu(e.target.value)}
              placeholder="13/11/2026"
              className="w-full px-3.5 py-2 text-xs bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div>
            <button
              type="submit"
              className="w-full py-2 px-4 bg-[#fbb016] hover:bg-[#e29d0f] text-gray-900 font-bold text-xs rounded-lg shadow-xs flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Rechercher</span>
            </button>
          </div>
        </form>
      </div>

      {/* Files Table Card matching screenshot */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-6 overflow-hidden">
        <div className="mb-4">
          <p className="text-xs font-semibold text-gray-600">
            {filteredFichiers.length} fichiers trouvés
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-gray-100 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                <th className="py-3 px-4">NOM DU FICHIER</th>
                <th className="py-3 px-4">BUREAU</th>
                <th className="py-3 px-4">JOURNÉE COMPTABLE</th>
                <th className="py-3 px-4">IMPORTÉ LE</th>
                <th className="py-3 px-4 text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100/70 text-xs">
              {displayedFichiers.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-gray-400">
                    Aucun fichier ne correspond aux critères.
                  </td>
                </tr>
              ) : (
                displayedFichiers.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3.5 px-4 font-mono font-medium text-gray-800">
                      {row.nomFichier}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-gray-800">{row.bureau}</td>
                    <td className="py-3.5 px-4 text-gray-700">{row.journeeComptable}</td>
                    <td className="py-3.5 px-4 text-gray-700">{row.importeLe}</td>
                    <td className="py-3.5 px-4 text-right space-x-2">
                      <button
                        onClick={() => viewFichierDetail(row.id)}
                        className="px-3.5 py-1.5 bg-white border border-gray-200 hover:bg-blue-50 hover:text-blue-700 text-gray-700 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 shadow-xs cursor-pointer transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5 text-gray-600" />
                        <span>Ouvrir</span>
                      </button>
                      <button
                        onClick={() => handleDownload(row)}
                        className="px-3.5 py-1.5 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 shadow-xs cursor-pointer transition-colors"
                      >
                        <Download className="w-3.5 h-3.5 text-gray-500" />
                        <span>Télécharger</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="pt-2">
            <Pagination
              currentPage={activePage}
              totalPages={totalPages}
              onPageChange={(page) => setActivePage(page)}
            />
          </div>
        )}
      </div>
    </div>
  );
};
