import SectionCard from '../common/SectionCard';
import StatusBadge from '../common/StatusBadge';
import RiskBadge from '../common/RiskBadge';
import {
  obrigacoesMarcos, caminhoCriticoData, riskMatrixData, riskExamples,
  riscosReequilibrio, resumoPorStatus, top5Criticas, pontosNaoRetorno,
  dependenciasExternas,
} from '../../data/mockData';
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
} from 'recharts';

const riskCellColor = (prob: number, imp: number): string => {
  const score = prob * imp;
  if (score >= 16) return '#dc2626';
  if (score >= 9) return '#f97316';
  if (score >= 4) return '#eab308';
  return '#22c55e';
};

export default function PainelObrigacoes() {
  return (
    <div className="space-y-4">
      <div className="bg-[#1a2744] text-white rounded-lg p-5">
        <h2 className="text-xl font-bold">PAINEL 1 – VISÃO GERAL DAS OBRIGAÇÕES E MARCOS CRÍTICOS</h2>
      </div>

      <SectionCard title="Visão Geral das Obrigações e Marcos Críticos" number="1">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th rowSpan={2}>ID</th>
                <th rowSpan={2}>Tipo</th>
                <th rowSpan={2}>Obra / Obrigação</th>
                <th rowSpan={2}>Trecho</th>
                <th rowSpan={2}>Município</th>
                <th rowSpan={2}>Ano PER</th>
                <th rowSpan={2}>Marco</th>
                <th colSpan={6} className="text-center">Marcos e Liberações (Prazos)</th>
                <th colSpan={4} className="text-center">Riscos e Responsabilidades</th>
                <th colSpan={3} className="text-center">Defesa e Regulação</th>
              </tr>
              <tr>
                <th>LP</th>
                <th>LI</th>
                <th>DUP</th>
                <th>Desaprop.</th>
                <th>Proj. Exec.</th>
                <th>Interf.</th>
                <th>Liberação</th>
                <th>Crit.</th>
                <th>Risco</th>
                <th>Fator D</th>
                <th>Dep. Ext.</th>
                <th>Resp.</th>
                <th>Excludente</th>
                <th>Ação Reg.</th>
                <th>Data ANTT</th>
                <th>Evidência</th>
              </tr>
            </thead>
            <tbody>
              {obrigacoesMarcos.map((o) => (
                <tr key={o.id}>
                  <td className="font-bold text-blue-700">{o.id}</td>
                  <td>⚠️ {o.tipo}</td>
                  <td className="font-medium max-w-[140px] truncate">{o.obra}</td>
                  <td className="text-[10px]">{o.trecho}</td>
                  <td>{o.municipio}</td>
                  <td className="text-center">{o.anoPer}</td>
                  <td className="text-center">{o.marcoContratual}</td>
                  <td><StatusBadge status={o.lp.status} /></td>
                  <td><StatusBadge status={o.li.status} /></td>
                  <td><StatusBadge status={o.dup.status} /></td>
                  <td><StatusBadge status={o.desapropriacao.status} /></td>
                  <td><StatusBadge status={o.projetoExec.status} /></td>
                  <td><StatusBadge status={o.interferencias.status} /></td>
                  <td><StatusBadge status={o.liberacao.status} /></td>
                  <td className="text-center font-bold">{o.criticidade}</td>
                  <td><RiskBadge level={o.riscoGeral} /></td>
                  <td><RiskBadge level={o.riscoFatorD} /></td>
                  <td className="text-[10px]">{o.dependenciaExterna}</td>
                  <td>{o.responsavelLider}</td>
                  <td className="text-[10px] max-w-[100px] truncate">{o.excludente}</td>
                  <td className="text-[10px]">{o.acaoRegulatoria}</td>
                  <td className="text-[10px]">{o.dataLimiteANTT}</td>
                  <td><StatusBadge status={o.statusEvidencia} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex gap-4 mt-3 text-[9px] text-gray-500">
          <span className="font-bold">LEGENDA STATUS:</span>
          {[
            { label: 'Concluído', color: 'bg-green-500' },
            { label: 'Em andamento', color: 'bg-blue-500' },
            { label: 'Em análise / aguardando', color: 'bg-yellow-500' },
            { label: 'Atrasado / Risco', color: 'bg-red-500' },
            { label: 'Não iniciado', color: 'bg-gray-400' },
            { label: 'Dispensado', color: 'bg-gray-300' },
          ].map((l) => (
            <span key={l.label} className="flex items-center gap-1">
              <span className={`w-2 h-2 rounded-full ${l.color}`} />{l.label}
            </span>
          ))}
        </div>
      </SectionCard>

      <div className="grid grid-cols-2 gap-4">
        {/* Panel 2 - Analytical */}
        <div className="space-y-4">
          <div className="bg-[#2c5282] text-white rounded-lg p-3">
            <h3 className="text-base font-bold">PAINEL 2 – VISÃO ANALÍTICA E DE RISCOS</h3>
          </div>

          {/* 2.1 Critical Path */}
          <SectionCard title="Caminho Crítico por Obra" number="2.1" variant="secondary">
            <div className="space-y-2">
              {caminhoCriticoData.map((obra) => (
                <div key={obra.id} className="flex items-center gap-2 text-[10px]">
                  <span className="w-32 font-medium truncate">{obra.id} – {obra.obra}</span>
                  <div className="flex-1 flex gap-0.5 h-4">
                    {[2024, 2025, 2026, 2027, 2028, 2029].map((y) => {
                      const etapa = obra.etapas.find((e) => e.inicio <= y && e.inicio + e.duracao > y);
                      const statusColor: Record<string, string> = {
                        'concluido': 'bg-green-500',
                        'emAndamento': 'bg-blue-500',
                        'atrasado': 'bg-red-500 bg-stripes',
                        'naoIniciado': 'bg-gray-300',
                      };
                      return (
                        <div key={y} className={`flex-1 rounded-sm ${etapa ? statusColor[etapa.status] || 'bg-gray-200' : 'bg-gray-100'}`} title={etapa?.nome || ''} />
                      );
                    })}
                  </div>
                </div>
              ))}
              <div className="flex gap-2 text-[8px] text-gray-500 mt-1">
                {[2024, 2025, 2026, 2027, 2028, 2029].map((y) => (
                  <span key={y} className="flex-1 text-center">{y}</span>
                ))}
              </div>
              <div className="flex gap-3 mt-1 text-[8px] text-gray-500">
                <span className="flex items-center gap-1"><span className="w-2 h-2 bg-green-500 rounded" />LP</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 bg-blue-500 rounded" />LI</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 bg-yellow-500 rounded" />DUP/Desap.</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 bg-purple-500 rounded" />Projeto Exec.</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 bg-orange-500 rounded" />Interferências</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 bg-cyan-500 rounded" />Liberação</span>
              </div>
            </div>
          </SectionCard>

          {/* 2.2 Risk Matrix */}
          <SectionCard title="Matriz de Risco (Impacto × Probabilidade)" number="2.2" variant="secondary">
            <div className="flex gap-4">
              <div className="flex-1">
                <div className="relative">
                  <div className="text-[9px] text-gray-500 mb-1 text-center font-bold">PRINCIPAIS RISCOS</div>
                  <div className="ml-4">
                    {[5, 4, 3, 2, 1].map((imp) => (
                      <div key={imp} className="flex">
                        <span className="w-5 text-[8px] text-gray-500 flex items-center">{['', 'Muito Baixo', 'Baixo', 'Médio', 'Alto', 'Muito Alto'][imp]}</span>
                        {[1, 2, 3, 4, 5].map((prob) => {
                          const point = riskMatrixData.find((r) => r.probabilidade === prob && r.impacto === imp);
                          return (
                            <div key={`${imp}-${prob}`} className="w-8 h-8 border border-white/50 flex items-center justify-center text-[8px] font-bold text-white rounded-sm" style={{ backgroundColor: riskCellColor(prob, imp) }}>
                              {point && <span className="bg-white/30 rounded-full w-6 h-6 flex items-center justify-center">{point.label}</span>}
                            </div>
                          );
                        })}
                      </div>
                    ))}
                    <div className="flex ml-5 mt-0.5">
                      {['Muito Baixa', 'Baixa', 'Média', 'Alta', 'Muito Alta'].map((p) => (
                        <span key={p} className="w-8 text-center text-[7px] text-gray-500">{p}</span>
                      ))}
                    </div>
                    <div className="text-center text-[8px] text-gray-500 mt-0.5 font-bold">PROBABILIDADE</div>
                  </div>
                </div>
              </div>
              <div className="w-36">
                <div className="space-y-1">
                  {riskExamples.map((r) => (
                    <div key={r.label} className="flex items-center gap-1.5 text-[10px]">
                      <span>{r.icon}</span>
                      <span>{r.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SectionCard>

          <div className="grid grid-cols-2 gap-4">
            {/* 2.3 Financial Risk */}
            <SectionCard title="Risco de Reequilíbrio Econômico-Financeiro" number="2.3" variant="secondary">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Evento</th>
                    <th>Prob.</th>
                    <th>Sever.</th>
                    <th>Pleito</th>
                  </tr>
                </thead>
                <tbody>
                  {riscosReequilibrio.map((r, i) => (
                    <tr key={i}>
                      <td className="text-[10px] max-w-[100px] truncate">{r.eventoGerador}</td>
                      <td><RiskBadge level={r.probabilidade} /></td>
                      <td><RiskBadge level={r.severidade} /></td>
                      <td className="text-[9px] max-w-[80px] truncate">{r.potencialPleito}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </SectionCard>

            {/* 2.4 Status Summary */}
            <SectionCard title="Resumo por Status" number="2.4" variant="secondary">
              <ResponsiveContainer width="100%" height={140}>
                <PieChart>
                  <Pie data={resumoPorStatus} cx="50%" cy="50%" innerRadius={30} outerRadius={55} dataKey="count" paddingAngle={2}>
                    {resumoPorStatus.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="text-center text-xs font-bold text-gray-700">TOTAL: 25 OBRIGAÇÕES</div>
              <div className="flex flex-wrap gap-1 justify-center mt-1">
                {resumoPorStatus.map((s) => (
                  <span key={s.status} className="flex items-center gap-0.5 text-[8px]">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: s.color }} />
                    {s.status}
                  </span>
                ))}
              </div>
            </SectionCard>
          </div>

          {/* 2.5 Top 5 Critical */}
          <SectionCard title="Top 5 Obrigações Mais Críticas" number="2.5" variant="secondary">
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Obra</th>
                  <th>Risco Fator D</th>
                  <th>Próximo Marco</th>
                  <th>Data Crítico</th>
                </tr>
              </thead>
              <tbody>
                {top5Criticas.map((c) => (
                  <tr key={c.id}>
                    <td className="font-bold text-blue-700">{c.id}</td>
                    <td>{c.obra}</td>
                    <td className="text-center">
                      <span className={`inline-block w-6 h-6 rounded-full text-white text-[10px] font-bold flex items-center justify-center ${c.riscoFatorD >= 4 ? 'bg-red-500' : c.riscoFatorD >= 3 ? 'bg-orange-500' : 'bg-yellow-500'}`}>
                        {c.riscoFatorD}
                      </span>
                    </td>
                    <td>{c.proximoMarco}</td>
                    <td className="font-medium">{c.dataCritico}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </SectionCard>
        </div>

        {/* Panel 3 - Spatial */}
        <div className="space-y-4">
          <div className="bg-[#2c5282] text-white rounded-lg p-3">
            <h3 className="text-base font-bold">PAINEL 3 – VISÃO ESPACIAL, DEPENDÊNCIAS E GOVERNANÇA</h3>
          </div>

          {/* 3.1 Map */}
          <SectionCard title="Mapa de Localização e Criticidade" number="3.1" variant="secondary">
            <div className="bg-gradient-to-r from-green-100 to-blue-100 rounded-lg p-4 relative h-52">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-full h-full">
                  <div className="absolute top-[25%] left-[15%] text-xs text-gray-600 font-medium">Betim</div>
                  <div className="absolute top-[35%] left-[30%] text-xs text-gray-600 font-medium">Igarapé</div>
                  <div className="absolute top-[20%] left-[50%] text-xs text-gray-600 font-medium">Ibirité</div>
                  <div className="absolute top-[55%] left-[35%] text-xs text-gray-600 font-medium">Paraopeba</div>
                  <div className="absolute top-[15%] right-[10%] text-xs text-gray-600 font-medium">Sete Lagoas</div>
                  
                  {/* BR-262 line */}
                  <div className="absolute top-[30%] left-[10%] right-[5%] h-1 bg-gray-700 rounded" />
                  <span className="absolute top-[26%] right-[8%] text-[10px] font-bold bg-gray-700 text-white px-1 rounded">BR-262</span>
                  
                  {/* Project markers */}
                  <div className="absolute top-[22%] left-[22%]">
                    <div className="w-6 h-6 rounded-full bg-orange-500 text-white text-[8px] font-bold flex items-center justify-center border-2 border-white shadow" title="004 - Restauração">004</div>
                  </div>
                  <div className="absolute top-[38%] left-[45%]">
                    <div className="w-6 h-6 rounded-full bg-orange-500 text-white text-[8px] font-bold flex items-center justify-center border-2 border-white shadow" title="005 - Macrodrenagem">005</div>
                  </div>
                  <div className="absolute top-[15%] left-[55%]">
                    <div className="w-6 h-6 rounded-full bg-yellow-500 text-white text-[8px] font-bold flex items-center justify-center border-2 border-white shadow" title="003 - Viaduto X">003</div>
                  </div>
                  <div className="absolute top-[48%] left-[55%]">
                    <div className="w-6 h-6 rounded-full bg-red-500 text-white text-[8px] font-bold flex items-center justify-center border-2 border-white shadow" title="002 - Retorno km 518">002</div>
                  </div>
                  <div className="absolute top-[10%] right-[12%]">
                    <div className="w-7 h-7 rounded-full bg-red-600 text-white text-[8px] font-bold flex items-center justify-center border-2 border-white shadow animate-pulse" title="001 - Marginal Sete Lagoas">001</div>
                  </div>
                </div>
              </div>
              <div className="absolute bottom-2 right-2 text-[8px] bg-white/80 p-1.5 rounded">
                <div className="font-bold mb-1">CRITICIDADE</div>
                <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-600" /> Muito Alta</div>
                <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-500" /> Alta</div>
                <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-orange-500" /> Média</div>
                <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-500" /> Baixa</div>
              </div>
            </div>
          </SectionCard>

          {/* 3.2 Dependencies */}
          <SectionCard title="Dependências Externas" number="3.2" variant="secondary">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Órgão / Entidade</th>
                  <th>Obras</th>
                  <th>Atividade</th>
                  <th>R</th>
                  <th>A</th>
                  <th>C</th>
                  <th>I</th>
                </tr>
              </thead>
              <tbody>
                {dependenciasExternas.map((d, i) => (
                  <tr key={i}>
                    <td className="font-medium">{d.orgao}</td>
                    <td className="text-[10px]">{d.obrasImpactadas}</td>
                    <td className="text-[10px]">{d.atividade}</td>
                    <td className="text-center text-blue-700 font-bold">{d.r}</td>
                    <td className="text-center text-green-700 font-bold">{d.a}</td>
                    <td className="text-center text-orange-700 font-bold">{d.c}</td>
                    <td className="text-center text-gray-400">{d.i}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </SectionCard>

          {/* 3.5 Points of No Return */}
          <SectionCard title="Alertas e Pontos de Não Retorno" number="3.5" variant="accent">
            <div className="space-y-2">
              {pontosNaoRetorno.map((p, i) => (
                <div key={i} className="bg-red-50 border-l-4 border-red-500 p-2 text-[11px] text-red-800 rounded-r">
                  {p}
                </div>
              ))}
            </div>
            <p className="text-[9px] text-gray-500 mt-3 border-t pt-2">
              ⚠️ ATENÇÃO: Monitorar continuamente os marcos críticos e acionar ANTT dentro dos prazos definidos para preservar o direito às excludentes e ao equilíbrio econômico-financeiro.
            </p>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
