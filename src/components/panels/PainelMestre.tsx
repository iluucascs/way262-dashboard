import {
  PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LabelList,
} from 'recharts';
import SectionCard from '../common/SectionCard';
import StatusBadge from '../common/StatusBadge';

import {
  obrasMestre, statusGeral, alertasCriticos, alertasAtencao, alertasAcompanhar,
  raciData, proximosPassos, obrasPorStatus,
  principaisGargalos, obrasPorAnoPer, riskMatrixData, riskExamples, timelineData,
} from '../../data/mockData';

const fatorDColor: Record<string, string> = {
  'Alto': 'text-red-600', 'Médio': 'text-orange-500', 'Baixo': 'text-green-600',
};



const timelineStatusColor: Record<string, string> = {
  'concluido': 'bg-green-500', 'emAndamento': 'bg-blue-500',
  'analise': 'bg-yellow-500', 'atrasado': 'bg-red-500', 'naoIniciado': 'bg-gray-300',
};

const riskCellColor = (prob: number, imp: number): string => {
  const score = prob * imp;
  if (score >= 16) return '#dc2626';
  if (score >= 9) return '#f97316';
  if (score >= 4) return '#eab308';
  return '#22c55e';
};

export default function PainelMestre() {
  return (
    <div className="space-y-4">
      {/* Title Bar */}
      <div className="bg-[#1a2744] text-white rounded-lg p-5">
        <h2 className="text-xl font-bold">PAINEL MESTRE DE OBRIGAÇÕES E OBRAS – CONCESSÃO WAY-262</h2>
        <p className="text-sm text-gray-300 mt-1">Visão integrada de prazos, liberações, riscos e marcos contratuais</p>
        <div className="flex gap-6 mt-4">
          {[
            { label: 'CRÍTICAS', value: statusGeral.criticas, color: 'bg-red-500' },
            { label: 'ATENÇÃO', value: statusGeral.atencao, color: 'bg-yellow-500' },
            { label: 'EM ANDAMENTO', value: statusGeral.emAndamento, color: 'bg-green-500' },
            { label: 'CONCLUÍDAS', value: statusGeral.concluidas, color: 'bg-blue-500' },
          ].map((s) => (
            <div key={s.label} className="flex items-center gap-2">
              <span className={`w-4 h-4 rounded-full ${s.color}`} />
              <div>
                <span className="text-2xl font-bold">{s.value}</span>
                <span className="text-[10px] uppercase ml-1 text-gray-300">{s.label}</span>
              </div>
            </div>
          ))}
          <div className="ml-auto flex items-center gap-4 text-xs">
            {[
              { label: 'Não iniciado', color: 'bg-gray-400' },
              { label: 'Em andamento', color: 'bg-blue-500' },
              { label: 'Em análise / aguardando', color: 'bg-yellow-500' },
              { label: 'Concluído', color: 'bg-green-500' },
              { label: 'Atrasado / Risco', color: 'bg-red-500' },
            ].map((l) => (
              <span key={l.label} className="flex items-center gap-1">
                <span className={`w-2.5 h-2.5 rounded-full ${l.color}`} />
                {l.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 1. Matriz Mestre */}
      <SectionCard title="Matriz Mestre – Visão Geral" number="1">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Tipo</th>
                <th>Obra / Obrigação</th>
                <th>Trecho</th>
                <th>Município</th>
                <th>Ano PER</th>
                <th>Marco</th>
                <th>Descrição</th>
                <th>LP</th>
                <th>LI</th>
                <th>DUP</th>
                <th>Projeto</th>
                <th>Interf.</th>
                <th>Liberação</th>
                <th>Fator D</th>
                <th>Crit.</th>
                <th>Resp.</th>
                <th>Status</th>
                <th>Obs.</th>
              </tr>
            </thead>
            <tbody>
              {obrasMestre.map((o) => (
                <tr key={o.id}>
                  <td className="font-bold text-blue-700">{o.id}</td>
                  <td>{o.tipoIcon} {o.tipo}</td>
                  <td className="font-medium max-w-[160px] truncate">{o.obra}</td>
                  <td className="text-[10px]">{o.trecho}</td>
                  <td>{o.municipio}</td>
                  <td className="text-center">{o.anoPer}</td>
                  <td className="text-center">{o.marcoContratual}</td>
                  <td className="max-w-[140px] truncate text-[10px]">{o.descricaoResumida}</td>
                  <td><StatusBadge status={o.lp.status} /></td>
                  <td><StatusBadge status={o.li.status} /></td>
                  <td><StatusBadge status={o.dup.status} /></td>
                  <td><StatusBadge status={o.projeto.status} /></td>
                  <td><StatusBadge status={o.interferencias.status} /></td>
                  <td><StatusBadge status={o.liberacao.status} /></td>
                  <td className={`font-bold ${fatorDColor[o.fatorD]}`}>{o.fatorD}</td>
                  <td className="text-center font-bold">{o.criticidade}</td>
                  <td>{o.responsavel}</td>
                  <td><StatusBadge status={o.statusGeral} /></td>
                  <td className="max-w-[120px] truncate text-[10px]">{o.observacoes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      <div className="grid grid-cols-3 gap-4">
        {/* 2. Timeline */}
        <SectionCard title="Linha do Tempo – Marcos Contratuais e Liberações" number="2">
          <div className="overflow-x-auto">
            <table className="w-full text-[10px]">
              <thead>
                <tr>
                  <th className="text-left px-1 py-1 bg-[#1a2744] text-white">Etapas / Marcos</th>
                  <th className="px-1 py-1 bg-[#1a2744] text-white text-center">Fase Atual</th>
                  {['2024', '2025', '2026', '2027', '2028', '2029+'].map((y) => (
                    <th key={y} className="px-1 py-1 bg-[#1a2744] text-white text-center">{y}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {timelineData.map((t) => (
                  <tr key={t.etapa} className="border-b border-gray-100">
                    <td className="px-1 py-1.5 font-medium">{t.etapa}</td>
                    <td className="text-center">
                      {t.faseAtual && <span className="inline-block w-2 h-2 bg-blue-500 rounded-full" />}
                    </td>
                    {['2024', '2025', '2026', '2027', '2028', '2029+'].map((y) => (
                      <td key={y} className="px-1 py-1.5 text-center">
                        {t.anos[y] && (
                          <span className={`inline-block w-full h-4 rounded ${timelineStatusColor[t.anos[y]] || ''}`} />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="flex gap-3 mt-2 text-[9px] text-gray-500">
              {Object.entries({ 'Concluído': 'bg-green-500', 'Em andamento': 'bg-blue-500', 'Em análise / aguardando': 'bg-yellow-500', 'Atrasado / Risco': 'bg-red-500', 'Não iniciado': 'bg-gray-300' }).map(([k, v]) => (
                <span key={k} className="flex items-center gap-1"><span className={`w-2 h-2 rounded ${v}`} />{k}</span>
              ))}
            </div>
          </div>
        </SectionCard>

        {/* 3. Risk Matrix */}
        <SectionCard title="Matriz de Riscos e Criticidade" number="3">
          <div className="flex gap-4">
            <div className="flex-1">
              <div className="relative w-full aspect-square max-w-[220px] mx-auto">
                <div className="text-[9px] text-gray-500 absolute left-0 top-1/2 -translate-y-1/2 -rotate-90 origin-center whitespace-nowrap">IMPACTO</div>
                <div className="ml-6">
                  {[5, 4, 3, 2, 1].map((imp) => (
                    <div key={imp} className="flex">
                      <span className="w-6 text-[9px] text-gray-500 flex items-center justify-center">{imp}</span>
                      {[1, 2, 3, 4, 5].map((prob) => {
                        const point = riskMatrixData.find((r) => r.probabilidade === prob && r.impacto === imp);
                        return (
                          <div
                            key={`${imp}-${prob}`}
                            className="w-9 h-9 border border-white flex items-center justify-center text-[9px] font-bold text-white"
                            style={{ backgroundColor: riskCellColor(prob, imp) }}
                          >
                            {point?.label}
                          </div>
                        );
                      })}
                    </div>
                  ))}
                  <div className="flex ml-6">
                    {[1, 2, 3, 4, 5].map((p) => (
                      <span key={p} className="w-9 text-center text-[9px] text-gray-500">{p}</span>
                    ))}
                  </div>
                  <div className="text-center text-[9px] text-gray-500 mt-1">PROBABILIDADE</div>
                </div>
              </div>
            </div>
            <div className="flex-1">
              <h4 className="text-[10px] font-bold text-gray-600 mb-2 uppercase">Exemplos de Riscos</h4>
              <div className="space-y-1.5">
                {riskExamples.map((r) => (
                  <div key={r.label} className="flex items-center gap-2 text-xs">
                    <span>{r.icon}</span>
                    <span>{r.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </SectionCard>

        {/* 4. Alerts */}
        <SectionCard title="Painel de Alertas – Foco Gerencial" number="4">
          <div className="space-y-3">
            <div>
              <h4 className="text-[10px] font-bold text-red-600 uppercase mb-1">Alertas Críticos (Ação Imediata)</h4>
              {alertasCriticos.map((a) => (
                <div key={a.id} className="flex items-start gap-2 text-[11px] py-1 border-b border-gray-50">
                  <span className="w-2 h-2 mt-1 rounded-full bg-red-500 shrink-0" />
                  <div><span className="font-bold text-gray-700">{a.id}</span> <span className="text-gray-500">{a.obra}</span> — {a.descricao}</div>
                </div>
              ))}
            </div>
            <div>
              <h4 className="text-[10px] font-bold text-orange-500 uppercase mb-1">Alertas de Atenção</h4>
              {alertasAtencao.map((a) => (
                <div key={a.id} className="flex items-start gap-2 text-[11px] py-1 border-b border-gray-50">
                  <span className="w-2 h-2 mt-1 rounded-full bg-orange-400 shrink-0" />
                  <div><span className="font-bold text-gray-700">{a.id}</span> <span className="text-gray-500">{a.obra}</span> — {a.descricao}</div>
                </div>
              ))}
            </div>
            <div>
              <h4 className="text-[10px] font-bold text-green-600 uppercase mb-1">Acompanhar</h4>
              {alertasAcompanhar.map((a) => (
                <div key={a.id} className="flex items-start gap-2 text-[11px] py-1 border-b border-gray-50">
                  <span className="w-2 h-2 mt-1 rounded-full bg-green-500 shrink-0" />
                  <div><span className="font-bold text-gray-700">{a.id}</span> <span className="text-gray-500">{a.obra}</span> — {a.descricao}</div>
                </div>
              ))}
            </div>
          </div>
        </SectionCard>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* 5. Summary Charts */}
        <SectionCard title="Gráficos Resumo" number="5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="text-[10px] font-bold text-gray-600 uppercase mb-1 text-center">Obras por Status</h4>
              <ResponsiveContainer width="100%" height={120}>
                <PieChart>
                  <Pie data={obrasPorStatus} cx="50%" cy="50%" innerRadius={25} outerRadius={45} dataKey="value" paddingAngle={2}>
                    {obrasPorStatus.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex flex-wrap gap-1 justify-center">
                {obrasPorStatus.map((s) => (
                  <span key={s.name} className="flex items-center gap-0.5 text-[8px]">
                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: s.color }} />
                    {s.name}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-[10px] font-bold text-gray-600 uppercase mb-1 text-center">Principais Gargalos</h4>
              <ResponsiveContainer width="100%" height={140}>
                <BarChart data={principaisGargalos} layout="vertical" margin={{ left: 0, right: 10 }}>
                  <XAxis type="number" hide />
                  <YAxis type="category" dataKey="name" width={100} tick={{ fontSize: 9 }} />
                  <Tooltip />
                  <Bar dataKey="count" fill="#2563eb" radius={[0, 4, 4, 0]} barSize={12}>
                    <LabelList dataKey="count" position="right" style={{ fontSize: 9 }} />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="col-span-2">
              <h4 className="text-[10px] font-bold text-gray-600 uppercase mb-1 text-center">Obras por Ano PER</h4>
              <ResponsiveContainer width="100%" height={100}>
                <BarChart data={obrasPorAnoPer} margin={{ left: 0, right: 0 }}>
                  <XAxis dataKey="ano" tick={{ fontSize: 9 }} />
                  <YAxis hide />
                  <Tooltip />
                  <Bar dataKey="count" fill="#1a2744" radius={[4, 4, 0, 0]} barSize={20}>
                    <LabelList dataKey="count" position="top" style={{ fontSize: 9 }} />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </SectionCard>

        {/* 6. RACI */}
        <SectionCard title="Responsabilidades (RACI Simplificado)" number="6">
          <table className="data-table">
            <thead>
              <tr>
                <th>Atividade</th>
                <th className="text-center">ENG</th>
                <th className="text-center">Meio Amb.</th>
                <th className="text-center">Fundiário</th>
                <th className="text-center">Jurídico</th>
                <th className="text-center">Regulatório</th>
                <th className="text-center">Implant.</th>
              </tr>
            </thead>
            <tbody>
              {raciData.map((r) => (
                <tr key={r.atividade}>
                  <td className="font-medium">{r.atividade}</td>
                  {[r.eng, r.meioAmbiente, r.fundiario, r.juridico, r.regulatorio, r.implantacao].map((v, i) => (
                    <td key={i} className={`text-center font-bold ${
                      v === 'R' ? 'text-blue-700 bg-blue-50' :
                      v === 'A' ? 'text-green-700 bg-green-50' :
                      v === 'C' ? 'text-orange-700 bg-orange-50' :
                      'text-gray-400'
                    }`}>{v}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <div className="flex gap-4 mt-2 text-[9px] text-gray-500">
            <span><strong className="text-blue-700">R</strong> = Responsável</span>
            <span><strong className="text-green-700">A</strong> = Aprova</span>
            <span><strong className="text-orange-700">C</strong> = Consulta</span>
            <span><strong className="text-gray-400">I</strong> = Informado</span>
          </div>
        </SectionCard>

        {/* 7. Next Steps */}
        <SectionCard title="Próximos Passos (Próximos 90 dias)" number="7">
          <div className="space-y-2">
            {proximosPassos.map((p, i) => (
              <div key={i} className="flex items-start gap-2 text-xs border-b border-gray-100 pb-2">
                <input type="checkbox" className="mt-0.5 shrink-0" />
                <div className="flex-1">
                  <p className="font-medium text-gray-800">{p.acao}</p>
                  <div className="flex gap-3 mt-0.5 text-[10px] text-gray-500">
                    <span>📅 {p.prazo}</span>
                    <span>👤 {p.responsavel}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="text-[9px] text-gray-400 mt-3 border-t pt-2">
            Este painel deve ser atualizado periodicamente (semanal/mensal) e servir como ferramenta de gestão integrada entre as áreas.
          </p>
        </SectionCard>
      </div>
    </div>
  );
}
