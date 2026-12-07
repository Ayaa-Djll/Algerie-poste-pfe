import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Home,
  FileText,
  Activity,
  Clock,
  Eye,
  Send,
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import { DASHBOARD_DAILY_STATS, DASHBOARD_RANKING } from '../../constants/mockData';

// Montant total viré aux bureaux de poste (en DA)
const MONTANT_VIRE = 3_240_000_000;
// Nombre de virements faits par la poste
const NOMBRE_OPERATIONS = 68_420;

export const DashboardPage: React.FC = () => {
  const { setCurrentPage, bureaux } = useApp();
  const [timeFilter, setTimeFilter] = useState<'7j' | '30j' | 'mois'>('7j');

  return (
    <div className="space-y-6">
      {/* Header and Time Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">Tableau de bord</h1>
          <p className="text-xs text-gray-500 mt-0.5">Wilaya de Blida, journée du 13/11/2026</p>
        </div>

        {/* Filter Pills matching screenshot */}
        <div className="inline-flex p-1 bg-white border border-gray-200/80 rounded-xl shadow-xs self-start sm:self-auto">
          <button
            onClick={() => setTimeFilter('7j')}
            className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              timeFilter === '7j'
                ? 'bg-[#1557cd] text-white shadow-xs'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            7 jours
          </button>
          <button
            onClick={() => setTimeFilter('30j')}
            className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              timeFilter === '30j'
                ? 'bg-[#1557cd] text-white shadow-xs'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            30 jours
          </button>
          <button
            onClick={() => setTimeFilter('mois')}
            className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              timeFilter === 'mois'
                ? 'bg-[#1557cd] text-white shadow-xs'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Ce mois
          </button>
        </div>
      </div>

      {/* Top 4 KPI Cards - Exact 104 Bureaux */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Bureaux actifs */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-5">
          <div className="flex items-center gap-2 text-gray-500 mb-1">
            <Home className="w-4 h-4 text-gray-400 stroke-[1.75]" />
            <span className="text-xs font-medium text-gray-500">Bureaux actifs</span>
          </div>
          <div className="text-3xl font-black text-gray-900 tracking-tight">{bureaux.length}</div>
          <p className="text-[11px] text-gray-400 mt-1">tous les bureaux</p>
        </div>

        {/* Card 2: Fichiers reçus (jour J) */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-5">
          <div className="flex items-center gap-2 text-gray-500 mb-1">
            <FileText className="w-4 h-4 text-gray-400 stroke-[1.75]" />
            <span className="text-xs font-medium text-gray-500">Fichiers reçus (jour J)</span>
          </div>
          <div className="text-3xl font-black text-emerald-600 tracking-tight">98 / {bureaux.length}</div>
          <p className="text-[11px] text-gray-400 mt-1">94 %</p>
        </div>

        {/* Card 3: Pavé */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-5">
          <div className="flex items-center gap-2 text-gray-500 mb-1">
            <Activity className="w-4 h-4 text-gray-400 stroke-[1.75]" />
            <span className="text-xs font-medium text-gray-500">Pavé</span>
          </div>
          <div className="text-3xl font-black text-gray-900 tracking-tight">
            {NOMBRE_OPERATIONS.toLocaleString('fr-FR')}
          </div>
          <p className="text-[11px] text-gray-400 mt-1">virements effectués</p>
        </div>

        {/* Card 4: Le montant total */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-5">
          <div className="flex items-center gap-2 text-gray-500 mb-1">
            <Send className="w-4 h-4 text-gray-400 stroke-[1.75]" />
            <span className="text-xs font-medium text-gray-500">Le montant total</span>
          </div>
          <div className="text-3xl font-black text-gray-900 tracking-tight">
            {MONTANT_VIRE.toLocaleString('fr-FR')} DA
          </div>
          <p className="text-[11px] text-gray-400 mt-1">vers les bureaux de poste</p>
        </div>
      </div>

      {/* Retards banner card */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-5">
        <div className="flex items-center gap-2 text-rose-600 mb-1">
          <Clock className="w-4 h-4 text-rose-500 stroke-[1.75]" />
          <span className="text-xs font-medium text-gray-700">Retards à rattraper</span>
        </div>
        <div className="text-3xl font-black text-rose-600 tracking-tight">6</div>
        <p className="text-[11px] text-gray-400 mt-0.5">fichiers anciens</p>
      </div>

      {/* Charts & Alerts Grid (2 Columns) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Opérations par jour (Line chart) */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-6 space-y-4">
          <h3 className="text-sm font-bold text-gray-900">
            Opérations par jour (tous les bureaux)
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={DASHBOARD_DAILY_STATS} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis
                  dataKey="displayDate"
                  axisLine={{ stroke: '#e2e8f0' }}
                  tickLine={false}
                  tick={{ fill: '#64748b', fontSize: 11 }}
                />
                <YAxis
                  domain={[0, 80]}
                  ticks={[0, 20, 40, 60, 80]}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#64748b', fontSize: 11 }}
                />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-white px-3 py-2 border rounded-lg shadow-md text-xs">
                          <p className="font-bold text-gray-900">{payload[0].payload.displayDate}/2026</p>
                          <p className="text-blue-600 font-semibold mt-0.5">
                            {payload[0].value} k opérations
                          </p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="operations"
                  stroke="#1557cd"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: '#1557cd', stroke: '#ffffff', strokeWidth: 2 }}
                  activeDot={{ r: 6, fill: '#f59e0b', stroke: '#ffffff', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <p className="text-[11px] text-gray-400">En milliers d'opérations</p>
        </div>

        {/* Right: Alertes card */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-gray-900 mb-5">Alertes</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs">
                <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 font-semibold">
                  6 fichiers
                </span>
                <span className="text-gray-700 font-medium">à rattraper</span>
              </div>

              <div className="flex items-center gap-2 text-xs">
                <span className="px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200 font-semibold">
                  3 bureaux
                </span>
                <span className="text-gray-700 font-medium">sans fichier depuis 3 jours</span>
              </div>

              <div className="flex items-center gap-2 text-xs">
                <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 font-semibold">
                  6 doublons
                </span>
                <span className="text-gray-700 font-medium">détectés</span>
              </div>
            </div>
          </div>

          <div className="pt-6">
            <button
              onClick={() => setCurrentPage('qualite')}
              className="w-full py-2.5 px-3 bg-white border border-gray-200 rounded-xl text-xs font-semibold text-gray-700 hover:bg-gray-50 flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5 text-gray-500" />
              <span>Voir la qualité</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Card: Classement des bureaux */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-6 space-y-5">
        <h3 className="text-sm font-bold text-gray-900">
          Classement des bureaux (opérations, 7 jours)
        </h3>

        <div className="space-y-3">
          {DASHBOARD_RANKING.map((item) => {
            const maxVal = 20000;
            const pct = Math.min(100, (item.operations / maxVal) * 100);
            return (
              <div key={item.name} className="flex items-center gap-4 text-xs">
                <span className="w-36 text-gray-800 font-semibold truncate shrink-0">
                  {item.name}
                </span>
                <div className="flex-1 bg-gray-100 rounded-full h-4 overflow-hidden relative">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${pct}%`,
                      backgroundColor: item.color === '#1d4ed8' ? '#1557cd' : '#9a3412',
                    }}
                  />
                </div>
                <span className="w-16 text-right font-bold text-gray-800 shrink-0">
                  {item.operations.toLocaleString('fr-FR')}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};