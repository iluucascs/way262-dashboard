import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer,
  BarChart, Bar, CartesianGrid, LabelList, Area, AreaChart,
} from 'recharts';
import SectionCard from '../common/SectionCard';
import { resumoTarifario, receitasData, trafego, impactoFatorD } from '../../data/mockData';
import { evolucaoTarifaria, fluxoReceita } from '../../data/extraData';
import { calcTarifaReajustada, calcBandaDemanda, calcCompartilhamentoRisco } from '../../data/calculations';

const tarifaReajustada = calcTarifaReajustada(11.80, 3.69, 0.98, 0.03);
const bandaDemanda = calcBandaDemanda(130, 115);
const compartilhamento = calcCompartilhamentoRisco(130, 115, 680000000);

export default function PainelTarifario() {
  return (
    <div className="space-y-4">
      <div className="bg-[#1a2744] text-white rounded-lg p-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold">PAINEL TARIFÁRIO / ECONÔMICO-FINANCEIRO – CONCESSÃO WAY-262</h2>
            <p className="text-sm text-gray-300 mt-1">Tarifa, reajuste, Fator C/D, banda de demanda, compartilhamento e impacto financeiro</p>
          </div>
          <div className="flex gap-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400">R$ {tarifaReajustada}</div>
              <div className="text-[9px] text-gray-400">TARIFA CALCULADA</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-400">{bandaDemanda.desvio}%</div>
              <div className="text-[9px] text-gray-400">DESVIO DEMANDA</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-400">{bandaDemanda.faixa}</div>
              <div className="text-[9px] text-gray-400">BANDA</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* Resumo Tarifário */}
        <SectionCard title="Resumo Tarifário" number="1">
          <table className="data-table">
            <thead><tr><th>Item</th><th>Valor</th><th>Período</th></tr></thead>
            <tbody>
              {resumoTarifario.map((r, i) => (
                <tr key={i}>
                  <td className="text-[10px]">{r.item}</td>
                  <td className="text-[10px] font-bold text-center">{r.valorIndice}</td>
                  <td className="text-[10px] text-center">{r.dataPeriodo}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-2 p-2 bg-blue-50 border border-blue-200 rounded text-[10px]">
            <b>Fórmula:</b> Tarifa = P0 × (1 + IPCA) × Fator C × (1 - Fator D)
          </div>
        </SectionCard>

        {/* Evolução Tarifária */}
        <SectionCard title="Evolução Tarifária" number="2">
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={evolucaoTarifaria}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="ano" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 10 }} domain={[9, 15]} />
              <Tooltip />
              <Line type="monotone" dataKey="tarifa" stroke="#2563eb" strokeWidth={2} name="Tarifa (R$)" />
              <Line type="monotone" dataKey="fatorD" stroke="#dc2626" strokeWidth={2} name="Fator D" yAxisId="right" />
            </LineChart>
          </ResponsiveContainer>
        </SectionCard>

        {/* Receita */}
        <SectionCard title="Receita – Real vs Orçado" number="3">
          <table className="data-table">
            <thead><tr><th>Fonte</th><th>YTD</th><th>Orçado</th><th>%</th></tr></thead>
            <tbody>
              {receitasData.map((r, i) => (
                <tr key={i}>
                  <td className="text-[10px]">{r.fonte}</td>
                  <td className="text-right text-[10px]">{r.ytd2024.toFixed(1)}</td>
                  <td className="text-right text-[10px]">{r.orcado2024.toFixed(1)}</td>
                  <td className="text-center text-[10px] font-bold">{r.pctRealizado}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </SectionCard>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Fluxo de Receita */}
        <SectionCard title="Fluxo Mensal de Receita (R$ MM)" number="4">
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={fluxoReceita}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="mes" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip />
              <Area type="monotone" dataKey="orcado" stroke="#94a3b8" fill="#e2e8f0" name="Orçado" />
              <Area type="monotone" dataKey="real" stroke="#2563eb" fill="#93c5fd" name="Real" />
            </AreaChart>
          </ResponsiveContainer>
        </SectionCard>

        {/* Tráfego e Banda */}
        <SectionCard title="Tráfego e Banda de Demanda" number="5">
          <ResponsiveContainer width="100%" height={150}>
            <BarChart data={trafego}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="ano" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip />
              <Bar dataKey="veiculosEquivalentes" fill="#2563eb" name="Veículos Eq. (mil)" radius={[4, 4, 0, 0]}>
                <LabelList dataKey="veiculosEquivalentes" position="top" fontSize={10} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-2 p-2 bg-gray-50 rounded text-[10px] space-y-1">
            <div><b>Desvio:</b> {bandaDemanda.desvio}% — <b>{bandaDemanda.faixa}</b></div>
            <div><b>Compartilhamento:</b> {compartilhamento.tipo} — R$ {compartilhamento.compartilhamento.toLocaleString('pt-BR')}</div>
          </div>
        </SectionCard>
      </div>

      {/* Impacto Fator D */}
      <SectionCard title="Impacto do Fator D na Tarifa" number="6">
        <div className="grid grid-cols-2 gap-4">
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
          <div className="space-y-2">
            {evolucaoTarifaria.map(e => (
              <div key={e.ano} className="flex items-center justify-between p-1.5 bg-gray-50 rounded text-[10px]">
                <span className="font-bold">{e.ano}</span>
                <span>Tarifa: R$ {e.tarifa.toFixed(2)}</span>
                <span>Fator D: {e.fatorD.toFixed(2)}</span>
                <span>Fator C: {e.fatorC.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>
      </SectionCard>
    </div>
  );
}
