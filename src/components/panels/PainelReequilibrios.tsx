import SectionCard from '../common/SectionCard';
import StatusBadge from '../common/StatusBadge';
import RiskBadge from '../common/RiskBadge';
import { pleitosData, riscosReequilibrio } from '../../data/mockData';
import { calcImpactoTarifario, calcPotencialReequilibrio } from '../../data/calculations';

const receitaAnual = 680000000;

export default function PainelReequilibrios() {
  const totalPleitos = pleitosData.reduce((a, p) => a + Number(p.valorEstimado.replace(/\./g, '')), 0);
  const impactoTotal = calcImpactoTarifario(totalPleitos, receitaAnual);

  return (
    <div className="space-y-4">
      <div className="bg-[#1a2744] text-white rounded-lg p-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold">PAINEL DE REEQUILÍBRIOS – CONCESSÃO WAY-262</h2>
            <p className="text-sm text-gray-300 mt-1">Eventos, tese, valor estimado, impacto, status e estratégia</p>
          </div>
          <div className="flex gap-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-400">R$ {(totalPleitos / 1000000).toFixed(1)} MM</div>
              <div className="text-[9px] text-gray-400">TOTAL ESTIMADO</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-400">{impactoTotal}%</div>
              <div className="text-[9px] text-gray-400">IMPACTO TARIFÁRIO</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-400">{pleitosData.length}</div>
              <div className="text-[9px] text-gray-400">PLEITOS TOTAL</div>
            </div>
          </div>
        </div>
      </div>

      {/* Pipeline de Pleitos */}
      <SectionCard title="Pipeline de Pleitos e Reequilíbrios" number="1">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th><th>Evento Gerador</th><th>Base Contratual</th><th>Risco Alocado</th>
                <th>Valor Est. (R$)</th><th>Imp. Tarifa</th><th>Potencial REEP</th>
                <th>Estratégia</th><th>Status</th><th>Próx. Passos</th>
              </tr>
            </thead>
            <tbody>
              {pleitosData.map(p => {
                const valor = Number(p.valorEstimado.replace(/\./g, ''));
                const potencial = calcPotencialReequilibrio(valor, 70);
                return (
                  <tr key={p.id}>
                    <td className="font-bold text-blue-700">{p.id}</td>
                    <td className="text-[10px] max-w-[130px] truncate">{p.eventoGerador}</td>
                    <td className="text-[10px]">{p.baseContratual}</td>
                    <td className="text-[10px]">{p.riscoAlocado}</td>
                    <td className="text-right font-medium">R$ {valor.toLocaleString('pt-BR')}</td>
                    <td className="text-center">{p.impactoTarifa}</td>
                    <td className="text-right text-[10px]">R$ {potencial.toLocaleString('pt-BR')}</td>
                    <td className="text-[10px]">{p.estrategia}</td>
                    <td><StatusBadge status={p.status} /></td>
                    <td className="text-[10px] max-w-[110px] truncate">{p.proximosPassos}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="mt-3 p-2 bg-gray-50 rounded text-[10px] grid grid-cols-4 gap-4">
          <div><span className="font-bold text-gray-600">RESUMO FINANCEIRO</span></div>
          <div><b>TOTAL:</b> R$ {totalPleitos.toLocaleString('pt-BR')}</div>
          <div><b>IMPACTO TARIFÁRIO:</b> {impactoTotal}%</div>
          <div><b>PROTOCOLADOS:</b> 0 | <b>PREPARAÇÃO:</b> 3 | <b>MONITORAMENTO:</b> 2</div>
        </div>
      </SectionCard>

      {/* Riscos de Reequilíbrio */}
      <SectionCard title="Riscos e Potencial de Reequilíbrio" number="2">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr><th>Evento Gerador</th><th>Impacto Potencial</th><th>Probabilidade</th><th>Severidade</th><th>Potencial de Pleito</th></tr>
            </thead>
            <tbody>
              {riscosReequilibrio.map((r, i) => (
                <tr key={i}>
                  <td className="text-[10px] max-w-[160px] truncate">{r.eventoGerador}</td>
                  <td><RiskBadge level={r.potencialImpacto} /></td>
                  <td><RiskBadge level={r.probabilidade} /></td>
                  <td><RiskBadge level={r.severidade} /></td>
                  <td className="text-[10px] max-w-[160px] truncate">{r.potencialPleito}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      {/* Estratégia e Evidências */}
      <div className="grid grid-cols-2 gap-4">
        <SectionCard title="Estratégia de Reequilíbrio" number="3">
          <div className="space-y-3">
            {[
              { fase: '1. Identificação', desc: 'Identificar evento gerador e enquadramento contratual', status: 'Em andamento' },
              { fase: '2. Instrução', desc: 'Consolidar evidências, laudos, cronogramas e correspondências', status: 'Em andamento' },
              { fase: '3. Valoração', desc: 'Calcular impacto financeiro e tarifário do evento', status: 'Em elaboração' },
              { fase: '4. Protocolo', desc: 'Protocolar pedido formal junto à ANTT', status: 'Não iniciado' },
              { fase: '5. Acompanhamento', desc: 'Acompanhar análise ANTT e responder diligências', status: 'Não iniciado' },
            ].map((f, i) => (
              <div key={i} className="flex items-center gap-3 p-2 bg-gray-50 rounded">
                <span className="text-xs font-bold text-blue-700 w-28 shrink-0">{f.fase}</span>
                <span className="text-[10px] flex-1">{f.desc}</span>
                <StatusBadge status={f.status} />
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Impacto Financeiro por Pleito" number="4">
          <div className="space-y-2">
            {pleitosData.map(p => {
              const valor = Number(p.valorEstimado.replace(/\./g, ''));
              const pct = totalPleitos > 0 ? (valor / totalPleitos) * 100 : 0;
              return (
                <div key={p.id} className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-blue-700 w-10">{p.id}</span>
                  <div className="flex-1">
                    <div className="flex justify-between text-[10px]">
                      <span className="truncate max-w-[160px]">{p.eventoGerador}</span>
                      <span className="font-bold">R$ {(valor / 1000000).toFixed(1)} MM</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-0.5">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
