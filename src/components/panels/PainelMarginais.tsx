import SectionCard from '../common/SectionCard';
import StatusBadge from '../common/StatusBadge';
import RiskBadge from '../common/RiskBadge';
import { assuncoesTacitas } from '../../data/mockData';

export default function PainelMarginais() {
  return (
    <div className="space-y-4">
      <div className="bg-[#1a2744] text-white rounded-lg p-5">
        <h2 className="text-xl font-bold">PAINEL MARGINAIS / SEGMENTOS NÃO ARROLADOS – CONCESSÃO WAY-262</h2>
        <p className="text-sm text-gray-300 mt-1">Arrolamento, operação, municipalização, integração funcional e risco de assunção</p>
      </div>

      <SectionCard title="Segmentos Não Arrolados e Assunções Tácitas" number="1">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr><th>Trecho</th><th>Arrolamento</th><th>Operação Atual</th><th>Risco Assunção</th><th>Impacto Potencial</th><th>Estratégia</th><th>Status</th></tr>
            </thead>
            <tbody>
              {assuncoesTacitas.map((a, i) => (
                <tr key={i}>
                  <td className="font-medium text-[10px] max-w-[160px] truncate">{a.trecho}</td>
                  <td><StatusBadge status={a.situacaoArrolamento} /></td>
                  <td className="text-[10px]">{a.operacao}</td>
                  <td><RiskBadge level={a.riscoAssuncao} /></td>
                  <td className="text-[10px] max-w-[140px] truncate">{a.impactoPotencial}</td>
                  <td className="text-[10px] max-w-[120px] truncate">{a.estrategia}</td>
                  <td><StatusBadge status={a.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      <div className="grid grid-cols-2 gap-4">
        <SectionCard title="Resumo por Situação" number="2">
          <div className="space-y-3">
            {[
              { label: 'Não Arrolados', count: assuncoesTacitas.filter(a => a.situacaoArrolamento === 'Não arrolado').length, color: 'bg-red-500', desc: 'Segmentos sem previsão contratual operados pela WAY-262' },
              { label: 'Parcialmente Arrolados', count: assuncoesTacitas.filter(a => a.situacaoArrolamento === 'Parcialmente arrolado').length, color: 'bg-yellow-500', desc: 'Segmentos com arrolamento parcial em discussão' },
              { label: 'Operação Municipal', count: assuncoesTacitas.filter(a => a.operacao === 'Município').length, color: 'bg-blue-500', desc: 'Segmentos sob responsabilidade municipal' },
              { label: 'Operação WAY-262 (fato)', count: assuncoesTacitas.filter(a => a.operacao.includes('WAY-262')).length, color: 'bg-orange-500', desc: 'Segmentos operados de fato pela concessionária' },
            ].map(s => (
              <div key={s.label} className="flex items-center gap-3 p-2 bg-gray-50 rounded">
                <span className={`w-8 h-8 rounded-lg ${s.color} text-white flex items-center justify-center font-bold text-lg`}>{s.count}</span>
                <div>
                  <div className="text-xs font-bold">{s.label}</div>
                  <div className="text-[10px] text-gray-500">{s.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Estratégia Regulatória" number="3">
          <div className="space-y-2">
            {[
              { acao: 'Formalizar pleito junto à ANTT para inclusão de segmentos operados de fato', prazo: '30/06/2025', resp: 'Regulatório', status: 'Em elaboração' },
              { acao: 'Documentar custos de operação e manutenção dos segmentos não arrolados', prazo: '15/06/2025', resp: 'Financeiro', status: 'Em andamento' },
              { acao: 'Negociar municipalização de segmentos sob responsabilidade municipal', prazo: '30/07/2025', resp: 'Institucional', status: 'Em negociação' },
              { acao: 'Consolidar precedentes regulatórios favoráveis (BR-040, Eco-101)', prazo: '20/06/2025', resp: 'Jurídico', status: 'Em andamento' },
            ].map((a, i) => (
              <div key={i} className="p-2 bg-gray-50 rounded border-l-3 border-blue-500">
                <div className="text-[11px]">{a.acao}</div>
                <div className="flex justify-between mt-1 text-[9px] text-gray-500">
                  <span>Prazo: {a.prazo}</span>
                  <span>Resp: {a.resp}</span>
                  <StatusBadge status={a.status} />
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
