import React, { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Download, Plus, X } from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import { PRESTATIONS } from '../../constants/prestations';
import { exportToExcel } from '../../services/excelService';

type Periode = '1s' | '1m' | '1a';
type ClasseId = 'R1' | 'R2' | 'R3' | 'R4';
type Indicator = "Nombre d'opérations" | 'Montant total (DA)' | 'Moyenne par jour';

const CLASSES: ClasseId[] = ['R1', 'R2', 'R3', 'R4'];

// ⚠️ Classe de chaque bureau : ZID/ BEDDEL hna les bureaux ta3ek (classe réelle)
const CLASSE_BUREAU: Record<string, ClasseId> = {
  'Blida RP': 'R1',
  'Boufarik RP': 'R1',
  'Meftah': 'R2',
  'BOUGARA': 'R2',
  'MOUZAIA': 'R3',
  'CHIFFA': 'R3',
  'LARBAA': 'R3',
  'EL AFFROUN': 'R4',
};

const ALL_BUREAUX = Object.keys(CLASSE_BUREAU);
const DEFAULT_BUREAUX = ['Blida RP', 'Boufarik RP', 'Meftah'];

const BASE_OPS: Record<string, number> = {
  'Blida RP': 760,
  'Boufarik RP': 650,
  'Meftah': 560,
};

const PERIODES: { id: Periode; label: string }[] = [
  { id: '1s', label: '1 semaine' },
  { id: '1m', label: '1 mois' },
  { id: '1a', label: '1 an' },
];

const POINTS: Record<Periode, number> = { '1s': 7, '1m': 30, '1a': 12 };
const JOURS: Record<Periode, number> = { '1s': 7, '1m': 30, '1a': 312 };
const JOURS_OUVRES = 26;
const MONTANT_MOYEN = 47000; // DA par opération (simulation)

const COLORS = ['#1557cd', '#b45309', '#059669', '#7c3aed', '#db2777', '#0891b2'];
const DASHES = ['0', '4 4', '2 2', '6 3', '1 4', '8 2'];

const END_DATE = new Date(2026, 10, 13);

const hash = (s: string): number => {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 100000;
  return h;
};

const labelFor = (periode: Periode, i: number, count: number): string => {
  if (periode === '1a') {
    const d = new Date(END_DATE.getFullYear(), END_DATE.getMonth() - (count - 1 - i), 1);
    return d.toLocaleDateString('fr-FR', { month: 'short', year: '2-digit' });
  }
  const d = new Date(END_DATE);
  d.setDate(END_DATE.getDate() - (count - 1 - i));
  return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`;
};

const fmt = (n: number) => n.toLocaleString('fr-FR');

const pillClass = (active: boolean) =>
  `px-3 py-1 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
    active ? 'bg-[#1557cd] text-white shadow-xs' : 'text-gray-600 hover:text-gray-900'
  }`;

export const StatistiquesPage: React.FC = () => {
  const { showToast } = useApp();
  const [periode, setPeriode] = useState<Periode>('1s');
  const [classe, setClasse] = useState<ClasseId | 'Toutes'>('Toutes');
  const [indicator, setIndicator] = useState<Indicator>("Nombre d'opérations");
  const [prestationId, setPrestationId] = useState('');
  const [operation, setOperation] = useState('');
  const [selectedBureaux, setSelectedBureaux] = useState<string[]>(DEFAULT_BUREAUX);
  const [showAddBureauModal, setShowAddBureauModal] = useState(false);

  const prestation = PRESTATIONS.find((p) => p.id === prestationId);

  // Part simulée de la prestation / opération dans le total
  const factor = useMemo(() => {
    if (!prestation) return 1;
    const fp = 0.08 + (hash(prestation.id) % 30) / 100;
    if (!operation) return fp;
    return fp * (0.05 + (hash(operation) % 25) / 100);
  }, [prestation, operation]);

  // Série de base : nombre d'opérations
  const opsSeries = useMemo(() => {
    const count = POINTS[periode];
    const mult = periode === '1a' ? JOURS_OUVRES : 1;
    return Array.from({ length: count }, (_, i) => {
      const row: Record<string, number | string> = { label: labelFor(periode, i, count) };
      selectedBureaux.forEach((b) => {
        const base = BASE_OPS[b] ?? 350 + (hash(b) % 300);
        const wave = 1 + 0.12 * Math.sin(i / 2 + (hash(b) % 7));
        row[b] = Math.round(base * wave * factor * mult);
      });
      return row;
    });
  }, [periode, selectedBureaux, factor]);

  // Série du graphique selon l'indicateur
  const chartData = opsSeries.map((row) => {
    const out: Record<string, number | string> = { label: row.label };
    selectedBureaux.forEach((b) => {
      const v = Number(row[b]);
      if (indicator === 'Montant total (DA)') {
        out[b] = v * MONTANT_MOYEN;
      } else if (indicator === 'Moyenne par jour' && periode === '1a') {
        out[b] = Math.round(v / JOURS_OUVRES);
      } else {
        out[b] = v;
      }
    });
    return out;
  });

  const unit = indicator === 'Montant total (DA)' ? 'DA' : 'ops';

  // Tableau détaillé
  const baseRows = selectedBureaux.map((b) => {
    const values = opsSeries.map((r) => Number(r[b]));
    const total = values.reduce((a, c) => a + c, 0);
    return {
      bureau: b,
      classe: CLASSE_BUREAU[b] ?? '-',
      total,
      montant: total * MONTANT_MOYEN,
      moyenne: Math.round(total / JOURS[periode]),
      meilleur: Math.max(...values),
    };
  });
  const avgTotal = baseRows.length
    ? baseRows.reduce((a, r) => a + r.total, 0) / baseRows.length
    : 0;
  const rows = baseRows.map((r) => ({
    ...r,
    pct: avgTotal ? Math.round(((r.total - avgTotal) / avgTotal) * 100) : 0,
  }));
  const maxTotal = rows.length ? Math.max(...rows.map((r) => r.total)) : 0;
  const topBureau = rows.find((r) => r.total === maxTotal);
  const lowBureau = rows.length
    ? rows.reduce((a, r) => (r.total < a.total ? r : a), rows[0])
    : undefined;
    const peak = opsSeries.reduce<{ s: number; label: string }>(
    (best, row) => {
      const s = selectedBureaux.reduce((a, b) => a + Number(row[b]), 0);
      return s > best.s ? { s, label: String(row.label) } : best;
    },
    { s: -1, label: '-' }
  );

  const periodeLabel = PERIODES.find((p) => p.id === periode)?.label ?? '';
  const scopeLabel = prestation
    ? `${prestation.nom}${operation ? ' › ' + operation : ''}`
    : 'Toutes les prestations';

  const handleExport = () => {
    const dataToExport = rows.map((r) => ({
      Bureau: r.bureau,
      Classe: r.classe,
      Période: periodeLabel,
      Prestation: prestation ? prestation.nom : 'Toutes',
      Opération: operation || 'Toutes',
      Opérations: r.total,
      'Montant (DA)': r.montant,
      'Moyenne / Jour': r.moyenne,
      [periode === '1a' ? 'Meilleur Mois' : 'Meilleur Jour']: r.meilleur,
      'Écart à la Moyenne (%)': r.pct,
    }));
    exportToExcel(dataToExport, 'statistiques_comparaison_algerieposte');
    showToast('Exportation Excel réussie !', 'success');
  };

  const changeClasse = (c: ClasseId | 'Toutes') => {
    setClasse(c);
    if (c === 'Toutes') {
      setSelectedBureaux(DEFAULT_BUREAUX);
    } else {
      setSelectedBureaux(ALL_BUREAUX.filter((b) => CLASSE_BUREAU[b] === c).slice(0, 3));
    }
  };

  const changePrestation = (id: string) => {
    setPrestationId(id);
    setOperation('');
  };

  const removeBureau = (bureau: string) => {
    if (selectedBureaux.length <= 1) {
      showToast('Conservez au moins un bureau pour la comparaison.', 'error');
      return;
    }
    setSelectedBureaux((prev) => prev.filter((b) => b !== bureau));
  };

  const addBureau = (bureauName: string) => {
    if (!selectedBureaux.includes(bureauName)) {
      setSelectedBureaux((prev) => [...prev, bureauName]);
      showToast(`Bureau ${bureauName} ajouté.`, 'info');
    }
    setShowAddBureauModal(false);
  };

  const availableBureaux = ALL_BUREAUX.filter(
    (b) => !selectedBureaux.includes(b) && (classe === 'Toutes' || CLASSE_BUREAU[b] === classe)
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">
            Statistiques et comparaison
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">Choisissez la période, la classe et la prestation</p>
        </div>

        <button
          onClick={handleExport}
          className="px-4 py-2 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 text-xs font-semibold rounded-lg shadow-xs flex items-center gap-2 self-start sm:self-auto cursor-pointer transition-colors"
        >
          <Download className="w-3.5 h-3.5 text-gray-500" />
          <span>Exporter en Excel</span>
        </button>
      </div>

      {/* Filtres */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Période */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-2">Période</label>
            <div className="inline-flex flex-wrap p-1 bg-gray-50 border border-gray-200/80 rounded-xl gap-1">
              {PERIODES.map((p) => (
                <button key={p.id} onClick={() => setPeriode(p.id)} className={pillClass(periode === p.id)}>
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Classe */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-2">Classe</label>
            <div className="inline-flex flex-wrap p-1 bg-gray-50 border border-gray-200/80 rounded-xl gap-1">
              <button onClick={() => changeClasse('Toutes')} className={pillClass(classe === 'Toutes')}>
                Toutes
              </button>
              {CLASSES.map((c) => (
                <button key={c} onClick={() => changeClasse(c)} className={pillClass(classe === c)}>
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Indicateur */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-2">Indicateur</label>
            <select
              value={indicator}
              onChange={(e) => setIndicator(e.target.value as Indicator)}
              className="w-full px-3.5 py-1.5 text-xs bg-white border border-gray-200 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="Nombre d'opérations">Nombre d'opérations</option>
              <option value="Montant total (DA)">Montant total (DA)</option>
              <option value="Moyenne par jour">Moyenne par jour</option>
            </select>
          </div>

          {/* Prestation */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-2">Prestation</label>
            <select
              value={prestationId}
              onChange={(e) => changePrestation(e.target.value)}
              className="w-full px-3.5 py-1.5 text-xs bg-white border border-gray-200 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="">Toutes les prestations</option>
              {PRESTATIONS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.nom}
                </option>
              ))}
            </select>
          </div>

          {/* Opération (apparaît après choix d'une prestation) */}
          {prestation && (
            <div className="sm:col-span-2 lg:col-span-2">
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Opération ({prestation.nom})
              </label>
              <select
                value={operation}
                onChange={(e) => setOperation(e.target.value)}
                className="w-full px-3.5 py-1.5 text-xs bg-white border border-gray-200 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                <option value="">Toutes les opérations de cette prestation</option>
                {prestation.operations.map((op) => (
                  <option key={op} value={op}>
                    {op}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Bureaux à comparer */}
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-2">
            Bureaux à comparer{classe !== 'Toutes' ? ` (classe ${classe})` : ''}
          </label>
          <div className="flex flex-wrap items-center gap-2">
            {selectedBureaux.map((b, idx) => (
              <span
                key={b}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border bg-white shadow-xs"
                style={{ borderColor: COLORS[idx % COLORS.length], color: COLORS[idx % COLORS.length] }}
              >
                {b}
                {CLASSE_BUREAU[b] && (
                  <span className="text-[10px] px-1.5 rounded bg-gray-100 text-gray-600">
                    {CLASSE_BUREAU[b]}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => removeBureau(b)}
                  className="text-gray-400 hover:text-red-500 cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}

            <button
              type="button"
              onClick={() => setShowAddBureauModal(true)}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold border border-gray-300 bg-white text-gray-600 hover:bg-gray-50 cursor-pointer transition-colors"
            >
              <Plus className="w-3 h-3" />
              <span>Ajouter un bureau</span>
            </button>
          </div>
          {selectedBureaux.length === 0 && (
            <p className="text-xs text-amber-700 mt-2">Aucun bureau dans cette classe. Ajoutez-en un.</p>
          )}
        </div>
      </div>

      {/* Graphique */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-gray-900">
              {indicator} {periode === '1a' ? 'par mois' : 'par jour'}
            </h3>
            <p className="text-[11px] text-gray-400 mt-0.5">
              {periodeLabel} · {scopeLabel}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
            {selectedBureaux.map((b, idx) => (
              <div key={b} className="flex items-center gap-1.5" style={{ color: COLORS[idx % COLORS.length] }}>
                <span
                  className="w-5 h-0.5 inline-block"
                  style={{ backgroundColor: COLORS[idx % COLORS.length] }}
                />
                {b}
              </div>
            ))}
          </div>
        </div>

        {selectedBureaux.length > 0 ? (
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 10, right: 20, left: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis
                  dataKey="label"
                  axisLine={{ stroke: '#e2e8f0' }}
                  tickLine={false}
                  tick={{ fill: '#64748b', fontSize: 11 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#64748b', fontSize: 11 }}
                  tickFormatter={(v: number) =>
                    v >= 1_000_000_000
                      ? `${(v / 1_000_000_000).toFixed(1)} Md`
                      : v >= 1_000_000
                      ? `${(v / 1_000_000).toFixed(1)} M`
                      : v >= 10_000
                      ? `${Math.round(v / 1000)} k`
                      : String(v)
                  }
                />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-white p-3 border rounded-xl shadow-lg text-xs space-y-1">
                          <p className="font-bold text-gray-900 border-b pb-1">
                            {payload[0].payload.label}
                          </p>
                          {payload.map((p, i) => (
                            <div
                              key={i}
                              className="flex justify-between gap-4 font-medium"
                              style={{ color: p.color }}
                            >
                              <span>{p.name}:</span>
                              <span className="font-bold">
                                {fmt(Number(p.value))} {unit}
                              </span>
                            </div>
                          ))}
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                {selectedBureaux.map((b, idx) => (
                  <Line
                    key={b}
                    type="monotone"
                    dataKey={b}
                    name={b}
                    stroke={COLORS[idx % COLORS.length]}
                    strokeWidth={2.5}
                    strokeDasharray={DASHES[idx % DASHES.length]}
                    dot={{ r: periode === '1m' ? 2 : 4, fill: COLORS[idx % COLORS.length], stroke: '#ffffff', strokeWidth: 2 }}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="h-72 flex items-center justify-center text-xs text-gray-400">
            Sélectionnez au moins un bureau.
          </div>
        )}
      </div>

      {/* Total sur la période & Lecture rapide */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-6">
          <h3 className="text-sm font-bold text-gray-900 mb-5">Total sur la période</h3>
          <div className="space-y-4 text-xs">
            {rows.map((r, idx) => (
              <div key={r.bureau}>
                <div className="flex justify-between font-semibold mb-1">
                  <span className="text-gray-800">{r.bureau}</span>
                  <span className="font-bold text-gray-900">{fmt(r.total)}</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-3.5">
                  <div
                    className="h-3.5 rounded-full"
                    style={{
                      width: `${maxTotal ? (r.total / maxTotal) * 100 : 0}%`,
                      backgroundColor: COLORS[idx % COLORS.length],
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-6">
          <h3 className="text-sm font-bold text-gray-900 mb-5">Lecture rapide</h3>
          {rows.length > 0 ? (
            <ul className="space-y-3.5 text-xs text-gray-700">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                <span>
                  <strong className="text-gray-900">{topBureau?.bureau}</strong> est le bureau le plus actif.
                </span>
              </li>
              {lowBureau && lowBureau.pct < 0 && (
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-gray-900">{lowBureau.bureau}</strong> est{' '}
                    {Math.abs(lowBureau.pct)} % sous la moyenne des {rows.length} bureaux.
                  </span>
                </li>
              )}
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                <span>
                  Pic d'activité : <strong className="text-gray-900">{peak.label}</strong> pour l'ensemble des bureaux.
                </span>
              </li>
            </ul>
          ) : (
            <p className="text-xs text-gray-400">Aucune donnée.</p>
          )}
        </div>
      </div>

      {/* Détail par bureau */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-6 overflow-hidden">
        <h3 className="text-sm font-bold text-gray-900 mb-4">Détail par bureau</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[720px]">
            <thead>
              <tr className="border-b border-gray-100 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                <th className="py-3 px-4">BUREAU</th>
                <th className="py-3 px-4">CLASSE</th>
                <th className="py-3 px-4">OPÉRATIONS</th>
                <th className="py-3 px-4">MONTANT (DA)</th>
                <th className="py-3 px-4">MOYENNE / JOUR</th>
                <th className="py-3 px-4">{periode === '1a' ? 'MEILLEUR MOIS' : 'MEILLEUR JOUR'}</th>
                <th className="py-3 px-4">ÉCART À LA MOYENNE</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100/70 text-xs">
              {rows.map((row) => (
                <tr key={row.bureau} className="hover:bg-slate-50/60 transition-colors">
                  <td className="py-3.5 px-4 font-semibold text-gray-900">{row.bureau}</td>
                  <td className="py-3.5 px-4 text-gray-700">{row.classe}</td>
                  <td className="py-3.5 px-4 text-gray-700">{fmt(row.total)}</td>
                  <td className="py-3.5 px-4 text-gray-700">{fmt(row.montant)}</td>
                  <td className="py-3.5 px-4 text-gray-700">{fmt(row.moyenne)}</td>
                  <td className="py-3.5 px-4 text-gray-700">{fmt(row.meilleur)}</td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`inline-flex px-2 py-0.5 rounded-full font-bold text-[11px] ${
                        row.pct > 0
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : row.pct < 0
                          ? 'bg-rose-50 text-rose-700 border border-rose-200'
                          : 'bg-blue-50 text-blue-700 border border-blue-200'
                      }`}
                    >
                      {row.pct > 0 ? '+' : ''}
                      {row.pct} %
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal ajout bureau */}
      {showAddBureauModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-100">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl">
            <h3 className="text-base font-bold text-gray-900 mb-3">
              Ajouter un bureau{classe !== 'Toutes' ? ` (classe ${classe})` : ''}
            </h3>
            <div className="space-y-2 mb-4">
              {availableBureaux.length > 0 ? (
                availableBureaux.map((b) => (
                  <button
                    key={b}
                    onClick={() => addBureau(b)}
                    className="w-full text-left px-3.5 py-2 rounded-lg border border-gray-200 hover:bg-blue-50 hover:border-blue-300 text-xs font-semibold text-gray-800 transition-colors cursor-pointer"
                  >
                    + {b} <span className="text-gray-400 font-normal">({CLASSE_BUREAU[b]})</span>
                  </button>
                ))
              ) : (
                <p className="text-xs text-gray-500">Aucun autre bureau disponible.</p>
              )}
            </div>
            <button
              onClick={() => setShowAddBureauModal(false)}
              className="w-full py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold rounded-lg cursor-pointer"
            >
              Fermer
            </button>
          </div>
        </div>
      )}
    </div>
  );
};