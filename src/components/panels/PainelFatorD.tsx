import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line,
  CartesianGrid, LabelList,
} from 'recharts';
import SectionCard from '../common/SectionCard';
import RiskBadge from '../common/RiskBadge';
import StatusBadge from '../common/StatusBadge';
import { obrasMestre, impactoFatorD, resumoExecutivo } from '../../data/mockData';
import { calcFatorD, calcExposicaoFatorD } from '../../data/calculations';

const obrasComFatorD = obrasMestre.filter(o => o.fatorD === 'Alto' || o.fatorD === 'Médio');

const fatorDCalc = calcFatorD({
  obrasAtrasadas: 8, obrasTotal: 70, diasAtrasoMedio: 120,
  investimentoPrevisto: 2300000000, investimentoRealizado: 1800000000,
});

const exposicao = calcExposicaoFatorD(11.80, 15800, fatorDCalc);

const fatorDHistorico = [
  { periodo: '2023', fatorD: 0.00, exposicao: 0 },
  { periodo: '2024', fatorD: 0.03, exposicao: 64.3 },
  { periodo: '2025e', fatorD: 0.05, exposicao: 107.2 },
  { periodo: '2026e', fatorD: 0.07, exposicao: 150.1 },
  { periodo: '2027e', fatorD: 0.04, exposicao: 85.8 },
];

const excludentes = [
  { obra: 'Marginal Sete Lagoas', excludente: 'Atraso LI por pendência órgão ambiental estadual', base: 'Cláus. 28.2.1 (e)', status: 'Em elaboração', evidencia: 'Parcial' },
  { obra: 'Retorno km 518', excludente: 'Interferências de terceiros (Copasa/Cemig)', base: 'Cláus. 28.2.1 (d)', status: 'Em instrução', evidencia: 'Parcial' },
  { obra: 'Passarela km 410', excludente: 'DUP judicial em andamento', base: 'Cláus. 28.2.1 (b)', status: 'Em análise', evidencia: 'Incompleta' },
  { obra: 'Viaduto X', excludente: 'Dependência de autorização municipal', base: 'Cláus. 28.2.1 (c)', status: 'Monitoramento', evidencia: 'Completa' },
];

export default function PainelFatorD() {
  return (
    <div className="space-y-4">
      <div className="bg-[#1a2744] text-white rounded-lg p-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold">PAINEL FATOR D – CONCESSÃO WAY-262</h2>
            <p className="text-sm text-gray-300 mt-1">Obras afetadas, exposição tarifária, defesa regulatória e excludentes</p>
          </div>
          <div className="flex gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-red-400">{fatorDCalc.toFixed(2)}</div>
              <div className="text-[9px] text-gray-400">FATOR D CALCULADO</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-400">{resumoExecutivo.exposicaoFatorD}</div>
              <div className="text-[9px] text-gray-400">EXPOSIÇÃO ACUMULADA</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-400">{obrasComFatorD.length}</div>
              <div className="text-[9px] text-gray-400">OBRAS AFETADAS</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Obras com Fator D */}
        <SectionCard title="Obras com Exposição ao Fator D" number="1">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr><th>ID</th><th>Obra</th><th>Município</th><th>Fator D</th><th>Crit.</th><th>Status</th></tr>
              </thead>
              <tbody>
                {obrasComFatorD.map(o => (
                  <tr key={o.id}>
                    <td className="font-bold text-blue-700">{o.id}</td>
                    <td className="text-[10px] font-medium max-w-[130px] truncate">{o.obra}</td>
                    <td className="text-[10px]">{o.municipio}</td>
                    <td><RiskBadge level={o.fatorD} /></td>
                    <td className="text-center font-bold">{o.criticidade}</td>
                    <td><StatusBadge status={o.statusGeral} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>

        {/* Evolução Fator D */}
        <SectionCard title="Evolução e Projeção do Fator D" number="2">
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={fatorDHistorico}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="periodo" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip />
              <Line type="monotone" dataKey="fatorD" stroke="#dc2626" strokeWidth={2} dot={{ r: 4 }} name="Fator D" />
            </LineChart>
          </ResponsiveContainer>
          <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded text-[10px]">
            <b className="text-red-600">Fórmula Fator D:</b> FD = (Obras Atrasadas/Total × 0.4) + ((1 - Investimento Realizado/Previsto) × 0.4) + (Dias Atraso/365 × 0.2)
          </div>
        </SectionCard>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Excludentes */}
        <SectionCard title="Defesa Regulatória – Excludentes" number="3">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr><th>Obra</th><th>Excludente</th><th>Base Contratual</th><th>Status</th><th>Evidência</th></tr>
              </thead>
              <tbody>
                {excludentes.map((e, i) => (
                  <tr key={i}>
                    <td className="text-[10px] font-medium">{e.obra}</td>
                    <td className="text-[10px] max-w-[140px] truncate">{e.excludente}</td>
                    <td className="text-[10px]">{e.base}</td>
                    <td><StatusBadge status={e.status} /></td>
                    <td><StatusBadge status={e.evidencia} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>

        {/* Impacto Tarifário */}
        <SectionCard title="Impacto Tarifário do Fator D" number="4">
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={impactoFatorD}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="ano" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip />
              <Bar dataKey="impacto" fill="#dc2626" radius={[4, 4, 0, 0]}>
                <LabelList dataKey="impacto" position="top" fontSize={10} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-2 p-2 bg-gray-50 rounded text-[10px] space-y-1">
            <div><b>Exposição estimada Fator D:</b> R$ {Math.round(exposicao).toLocaleString('pt-BR')}</div>
            <div><b>Estratégia:</b> Documentar excludentes, protocolar defesa e preparar memoriais técnicos</div>
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
