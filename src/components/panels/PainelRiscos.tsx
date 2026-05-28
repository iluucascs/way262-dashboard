import SectionCard from '../common/SectionCard';
import RiskBadge from '../common/RiskBadge';
import StatusBadge from '../common/StatusBadge';
import {
  riskMatrixData, riskExamples, riscosRegulatorios, riscosAuto, passivosData,
} from '../../data/mockData';
import { calcRiskScore, calcRiskColor } from '../../data/calculations';

const riskCellColor = (prob: number, imp: number): string => calcRiskColor(calcRiskScore(prob, imp));

export default function PainelRiscos() {
  const fmt = (v: string) => Number(v.replace(/\./g, '')).toLocaleString('pt-BR');

  return (
    <div className="space-y-4">
      <div className="bg-[#1a2744] text-white rounded-lg p-5">
        <h2 className="text-xl font-bold">MATRIZ DE RISCOS REGULATÓRIOS – CONCESSÃO WAY-262</h2>
        <p className="text-sm text-gray-300 mt-1">Impacto, Probabilidade, Severidade, Mitigação e Tendência</p>
        <div className="flex gap-8 mt-3">
          {[
            { label: 'RISCOS CRÍTICOS', value: riscosRegulatorios.filter(r => r.nivel === 'Crítico').length, color: 'text-red-400' },
            { label: 'RISCOS ALTOS', value: riscosRegulatorios.filter(r => r.nivel === 'Alto').length, color: 'text-orange-400' },
            { label: 'RISCOS MÉDIOS', value: riscosRegulatorios.filter(r => r.nivel === 'Médio' || r.nivel === 'Média').length, color: 'text-yellow-400' },
            { label: 'AUTO POTENCIAL', value: riscosAuto.length, color: 'text-purple-400' },
          ].map(s => (
            <div key={s.label} className="text-center">
              <div className={`text-2xl font-bold ${s.color}`}>{s.value}</div>
              <div className="text-[9px] text-gray-400 uppercase">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Heatmap */}
        <SectionCard title="Heatmap de Riscos – Probabilidade x Impacto" number="1">
          <div className="flex gap-6">
            <div className="flex-1">
              <div className="relative w-full max-w-[280px] mx-auto">
                <div className="text-[9px] text-gray-500 absolute left-0 top-1/2 -translate-y-1/2 -rotate-90 origin-center whitespace-nowrap">IMPACTO</div>
                <div className="ml-8">
                  {[5, 4, 3, 2, 1].map((imp) => (
                    <div key={imp} className="flex">
                      <span className="w-7 text-[10px] text-gray-500 flex items-center justify-center font-medium">{imp}</span>
                      {[1, 2, 3, 4, 5].map((prob) => {
                        const points = riskMatrixData.filter(r => r.probabilidade === prob && r.impacto === imp);
                        return (
                          <div key={`${imp}-${prob}`}
                            className="w-11 h-11 border border-white flex items-center justify-center text-[9px] font-bold text-white"
                            style={{ backgroundColor: riskCellColor(prob, imp) }}>
                            {points.map(p => p.label).join(',')}
                          </div>
                        );
                      })}
                    </div>
                  ))}
                  <div className="flex ml-7">
                    {[1, 2, 3, 4, 5].map(p => (
                      <span key={p} className="w-11 text-center text-[10px] text-gray-500 font-medium">{p}</span>
                    ))}
                  </div>
                  <div className="text-center text-[9px] text-gray-500 mt-1">PROBABILIDADE</div>
                </div>
              </div>
              <div className="flex gap-3 mt-3 text-[9px] justify-center">
                {[
                  { label: 'Crítico (≥16)', color: '#dc2626' },
                  { label: 'Alto (≥9)', color: '#f97316' },
                  { label: 'Médio (≥4)', color: '#eab308' },
                  { label: 'Baixo (<4)', color: '#22c55e' },
                ].map(l => (
                  <span key={l.label} className="flex items-center gap-1">
                    <span className="w-3 h-3 rounded" style={{ backgroundColor: l.color }} />
                    {l.label}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex-1">
              <h4 className="text-[10px] font-bold text-gray-600 mb-2 uppercase">Categorias de Risco</h4>
              <div className="space-y-1.5">
                {riskExamples.map(r => (
                  <div key={r.label} className="flex items-center gap-2 text-xs">
                    <span>{r.icon}</span><span>{r.label}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 p-2 bg-gray-50 rounded text-[10px]">
                <div className="font-bold text-gray-600 mb-1">Fórmulas:</div>
                <div>Score = Prob. × Impacto</div>
                <div>Severidade = (Prob.×0.4 + Imp.×0.4 + Urg.×0.2)</div>
              </div>
            </div>
          </div>
        </SectionCard>

        {/* Riscos Regulatórios */}
        <SectionCard title="Riscos Regulatórios Detalhados" number="2">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr><th>Risco</th><th>Causa Raiz</th><th>Prob.</th><th>Imp.</th><th>Nível</th><th>Mitigação</th><th>Resp.</th></tr>
              </thead>
              <tbody>
                {riscosRegulatorios.map((r, i) => (
                  <tr key={i}>
                    <td className="text-[10px] font-medium max-w-[100px] truncate">{r.risco}</td>
                    <td className="text-[10px] max-w-[100px] truncate">{r.causaRaiz}</td>
                    <td><RiskBadge level={r.probabilidade} /></td>
                    <td><RiskBadge level={r.impacto} /></td>
                    <td><RiskBadge level={r.nivel} /></td>
                    <td className="text-[10px] max-w-[120px] truncate">{r.acaoMitigadora}</td>
                    <td className="text-[10px]">{r.responsavel}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Risco de Autuação */}
        <SectionCard title="Risco de Autuação ANTT" number="3">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr><th>Evento Gerador</th><th>Prob.</th><th>Exposição</th><th>Penalidade</th><th>Defesa</th><th>Status</th></tr>
              </thead>
              <tbody>
                {riscosAuto.map((r, i) => (
                  <tr key={i}>
                    <td className="text-[10px] max-w-[130px] truncate">{r.eventoGerador}</td>
                    <td><RiskBadge level={r.probabilidade} /></td>
                    <td><RiskBadge level={r.exposicaoPotencial} /></td>
                    <td className="text-[10px] max-w-[100px] truncate">{r.penalidade}</td>
                    <td className="text-[10px] max-w-[120px] truncate">{r.defesaEstrategia}</td>
                    <td><StatusBadge status={r.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>

        {/* Passivos e Contingências */}
        <SectionCard title="Passivos e Contingências" number="4">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr><th>Categoria</th><th>Descrição</th><th>Valor Est.</th><th>Prob.</th><th>Imp.</th><th>Provisão</th><th>Status</th></tr>
              </thead>
              <tbody>
                {passivosData.map((p, i) => (
                  <tr key={i}>
                    <td className="font-medium text-[10px]">{p.categoria}</td>
                    <td className="text-[10px] max-w-[100px] truncate">{p.descricao}</td>
                    <td className="text-right text-[10px]">R$ {fmt(p.valorEstimado)}</td>
                    <td><RiskBadge level={p.probabilidade} /></td>
                    <td><RiskBadge level={p.impacto} /></td>
                    <td className="text-right text-[10px]">R$ {fmt(p.provisaoContabil)}</td>
                    <td><StatusBadge status={p.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-2 p-2 bg-gray-50 rounded text-[10px] flex gap-6">
            <span><b>Total Estimado:</b> R$ {passivosData.reduce((a, p) => a + Number(p.valorEstimado.replace(/\./g, '')), 0).toLocaleString('pt-BR')}</span>
            <span><b>Total Provisão:</b> R$ {passivosData.reduce((a, p) => a + Number(p.provisaoContabil.replace(/\./g, '')), 0).toLocaleString('pt-BR')}</span>
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
