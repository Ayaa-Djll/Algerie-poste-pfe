import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Search, Activity, Coins, Home, Download } from 'lucide-react';
import { OPERATIONS_SEARCH_RESULTS } from '../../constants/mockData';
import { exportToExcel } from '../../services/excelService';

export const OperationsPage: React.FC = () => {
  const { showToast } = useApp();
  const [operationName, setOperationName] = useState('Retrait espèces');
  const [bureauFilter, setBureauFilter] = useState('Tous');
  const [dateDu, setDateDu] = useState('01/10/2026');
  const [dateAu, setDateAu] = useState('31/10/2026');

  const [appliedFilters, setAppliedFilters] = useState({
    operation: 'Retrait espèces',
    bureau: 'Tous',
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setAppliedFilters({
      operation: operationName,
      bureau: bureauFilter,
    });
    showToast(`Recherche pour "${operationName}" effectuée.`, 'info');
  };

  const filteredResults = OPERATIONS_SEARCH_RESULTS.filter((r) => {
    if (appliedFilters.bureau !== 'Tous' && r.bureau !== appliedFilters.bureau) {
      return false;
    }
    return true;
  });

  const totalOps = filteredResults.reduce((acc, curr) => acc + curr.operations, 0);
  const totalMontant = filteredResults.reduce((acc, curr) => acc + curr.montant, 0);

  const handleExport = () => {
    const data = filteredResults.map((r) => ({
      Bureau: r.bureau,
      'Jours Actifs': r.joursActifs,
      Opérations: r.operations,
      'Montant (DA)': r.montant,
      'Moyenne / Jour': r.moyenneJour,
    }));
    exportToExcel(data, `recherche_${appliedFilters.operation.replace(/\s+/g, '_')}`);
    showToast('Résultats exportés avec succès en Excel.', 'success');
  };

  return (
    <div className="space-y-6">
      {/* Title matching screenshot 1795466532296_c7240bcc.png */}
      <div>
        <h1 className="text-2xl font-black text-gray-900 tracking-tight">
          Recherche par opération
        </h1>
        <p className="text-xs text-gray-500 mt-0.5">Retrouver une opération dans tous les fichiers</p>
      </div>

      {/* Filter Card matching screenshot */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-6">
        <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 items-end">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">Opération</label>
            <input
              type="text"
              value={operationName}
              onChange={(e) => setOperationName(e.target.value)}
              placeholder="Retrait espèces"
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
              placeholder="01/10/2026"
              className="w-full px-3.5 py-2 text-xs bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">Au</label>
            <input
              type="text"
              value={dateAu}
              onChange={(e) => setDateAu(e.target.value)}
              placeholder="31/10/2026"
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

      {/* 3 Metric Cards matching screenshot */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-6">
          <div className="flex items-center gap-1.5 text-gray-500 mb-2">
            <Activity className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-xs font-medium text-gray-500">Opérations</span>
          </div>
          <div className="text-3xl font-black text-gray-900 tracking-tight">
            {appliedFilters.bureau === 'Tous' ? '11 240' : totalOps.toLocaleString('fr-FR')}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-6">
          <div className="flex items-center gap-1.5 text-gray-500 mb-2">
            <Coins className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-xs font-medium text-gray-500">Montant total</span>
          </div>
          <div className="text-3xl font-black text-gray-900 tracking-tight">
            {appliedFilters.bureau === 'Tous' ? '412,6 M DA' : `${(totalMontant / 1000000).toFixed(1)} M DA`}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-6">
          <div className="flex items-center gap-1.5 text-gray-500 mb-2">
            <Home className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-xs font-medium text-gray-500">Bureaux concernés</span>
          </div>
          <div className="text-3xl font-black text-gray-900 tracking-tight">
            {appliedFilters.bureau === 'Tous' ? '104' : '1'}
          </div>
        </div>
      </div>

      {/* Results Table Card matching screenshot */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-6 space-y-4 overflow-hidden">
        <h3 className="text-sm font-bold text-gray-900">Résultat par bureau</h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="border-b border-gray-100 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                <th className="py-3 px-4">BUREAU</th>
                <th className="py-3 px-4">JOURS ACTIFS</th>
                <th className="py-3 px-4">OPÉRATIONS</th>
                <th className="py-3 px-4">MONTANT (DA)</th>
                <th className="py-3 px-4 text-right">MOYENNE / JOUR</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100/70 text-xs">
              {filteredResults.map((row) => (
                <tr key={row.bureau} className="hover:bg-slate-50/60 transition-colors">
                  <td className="py-3.5 px-4 font-semibold text-gray-900">{row.bureau}</td>
                  <td className="py-3.5 px-4 text-gray-700">{row.joursActifs}</td>
                  <td className="py-3.5 px-4 text-gray-700">{row.operations}</td>
                  <td className="py-3.5 px-4 font-mono font-medium text-gray-800">
                    {row.montant.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}
                  </td>
                  <td className="py-3.5 px-4 text-right font-bold text-gray-900">
                    {row.moyenneJour}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Bottom Export Button matching screenshot */}
        <div className="flex justify-end pt-4 border-t border-gray-100">
          <button
            onClick={handleExport}
            className="px-4 py-2 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 rounded-lg text-xs font-semibold flex items-center gap-2 shadow-xs cursor-pointer transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-gray-500" />
            <span>Exporter en Excel</span>
          </button>
        </div>
      </div>
    </div>
  );
};
