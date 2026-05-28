import SectionCard from '../common/SectionCard';
import StatusBadge from '../common/StatusBadge';
import RiskBadge from '../common/RiskBadge';
import {
  pleitosData, processosANTT, stakeholders, evidencias,
  riscosAuto, municipiosCriticos, assuncoesTacitas,
  top5Alertas, prioridades4Semanas,
} from '../../data/mockData';

export default function PainelComplementar1() {
  return (
    <div className="space-y-4">
      <div className="bg-[#1a2744] text-white rounded-lg p-5">
        <h2 className="text-xl font-bold">PAINÉIS COMPLEMENTARES – GOVERNANÇA REGULATÓRIA E GESTÃO DE RISCOS</h2>
        <p className="text-sm text-gray-300 mt-1">Visões adicionais para gestão estratégica, defesa contratual, relacionamento institucional e controle de evidências</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* 4. Pipeline de Pleitos */}
        <SectionCard title="Pipeline de Pleitos e Reequilíbrios" number="4">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Evento Gerador</th>
                  <th>Base Contratual</th>
                  <th>Risco Alocado</th>
                  <th>Valor Est. (R$)</th>
                  <th>Impacto (Tarifa)</th>
                  <th>Estratégia</th>
                  <th>Status</th>
                  <th>Próximos Passos</th>
                </tr>
              </thead>
              <tbody>
                {pleitosData.map((p) => (
                  <tr key={p.id}>
                    <td className="font-bold text-blue-700">{p.id}</td>
                    <td className="text-[10px] max-w-[120px] truncate">{p.eventoGerador}</td>
                    <td className="text-[10px]">{p.baseContratual}</td>
                    <td className="text-[10px]">{p.riscoAlocado}</td>
                    <td className="text-right font-medium">{p.valorEstimado.replace(/\B(?=(\d{3})+(?!\d))/g, '.')}</td>
                    <td className="text-center">{p.impactoTarifa}</td>
                    <td className="text-[10px]">{p.estrategia}</td>
                    <td><StatusBadge status={p.status} /></td>
                    <td className="text-[10px] max-w-[100px] truncate">{p.proximosPassos}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-3 p-2 bg-gray-50 rounded text-[10px] grid grid-cols-4 gap-4">
            <div><span className="font-bold text-gray-600">RESUMO FINANCEIRO</span></div>
            <div><span className="font-bold">TOTAL ESTIMADO:</span> R$ 37.250.000</div>
            <div><span className="font-bold">IMPACTO TARIFÁRIO:</span> 1,66%</div>
            <div><span className="font-bold">PLEITOS PROTOCOLADOS:</span> 0 | <span className="font-bold">EM PREPARAÇÃO:</span> 3 | <span className="font-bold">MONITORAMENTO:</span> 2</div>
          </div>
          <div className="flex gap-3 mt-2 text-[9px] text-gray-500">
            <span className="font-bold">SENSIBILIDADE:</span>
            {[
              { label: 'Muito Alta', color: 'bg-red-600' },
              { label: 'Alta', color: 'bg-red-400' },
              { label: 'Média', color: 'bg-yellow-500' },
              { label: 'Baixa', color: 'bg-green-400' },
              { label: 'Muito Baixa', color: 'bg-green-300' },
            ].map((l) => (
              <span key={l.label} className="flex items-center gap-1">
                <span className={`w-2 h-2 rounded-full ${l.color}`} />{l.label}
              </span>
            ))}
          </div>
        </SectionCard>

        {/* 5. Processos ANTT */}
        <SectionCard title="Processos ANTT / Acompanhamento Regulatório (SEI)" number="5">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Tema</th>
                  <th>Nº Processo SEI</th>
                  <th>Área ANTT</th>
                  <th>Sensibilidade</th>
                  <th>Prazo / Marco</th>
                  <th>Próxima Ação</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {processosANTT.map((p) => (
                  <tr key={p.id}>
                    <td className="font-bold text-blue-700">{p.id}</td>
                    <td className="text-[10px] max-w-[120px] truncate">{p.tema}</td>
                    <td className="text-[10px] font-mono">{p.nProcesso}</td>
                    <td>{p.areaResponsavel}</td>
                    <td><RiskBadge level={p.sensibilidade} /></td>
                    <td className="text-[10px]">{p.prazoMarco}</td>
                    <td className="text-[10px] max-w-[120px] truncate">{p.proximaAcao}</td>
                    <td><StatusBadge status={p.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* 6. Stakeholders */}
        <SectionCard title="Relações Institucionais e Stakeholders Críticos" number="6">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Órgão / Entidade</th>
                  <th>Tema Principal</th>
                  <th>Nível Risco</th>
                  <th>Impacto</th>
                  <th>Resp.</th>
                  <th>Status</th>
                  <th>Próxima Ação</th>
                </tr>
              </thead>
              <tbody>
                {stakeholders.map((s, i) => (
                  <tr key={i}>
                    <td className="font-medium text-[10px]">{s.orgao}</td>
                    <td className="text-[10px] max-w-[100px] truncate">{s.temaPrincipal}</td>
                    <td><RiskBadge level={s.nivelRisco} /></td>
                    <td className="text-[10px] max-w-[90px] truncate">{s.impactoConcessao}</td>
                    <td className="text-[10px]">{s.responsavel}</td>
                    <td><StatusBadge status={s.statusRelacionamento} /></td>
                    <td className="text-[10px]">{s.proximaAcao}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>

        {/* 7. Assunções Tácitas */}
        <SectionCard title="Controle de Assunções Tácitas e Segmentos Não Arrolados" number="7">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Trecho / Segmento</th>
                  <th>Situação</th>
                  <th>Operação</th>
                  <th>Risco</th>
                  <th>Impacto Potencial</th>
                  <th>Estratégia</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {assuncoesTacitas.map((a, i) => (
                  <tr key={i}>
                    <td className="text-[10px] max-w-[100px] truncate">{a.trecho}</td>
                    <td className="text-[10px]">{a.situacaoArrolamento}</td>
                    <td className="text-[10px]">{a.operacao}</td>
                    <td><RiskBadge level={a.riscoAssuncao} /></td>
                    <td className="text-[10px] max-w-[80px] truncate">{a.impactoPotencial}</td>
                    <td className="text-[10px] max-w-[80px] truncate">{a.estrategia}</td>
                    <td><StatusBadge status={a.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>

        {/* 8. Municípios Críticos */}
        <SectionCard title="Municípios Críticos" number="8">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Município</th>
                  <th>Principais Temas</th>
                  <th>Nível Risco</th>
                  <th>Dependência</th>
                  <th>Estratégia</th>
                  <th>Próxima Ação</th>
                </tr>
              </thead>
              <tbody>
                {municipiosCriticos.map((m, i) => (
                  <tr key={i}>
                    <td className="font-medium">{m.municipio}</td>
                    <td className="text-[10px] max-w-[100px] truncate">{m.principaisTemas}</td>
                    <td><RiskBadge level={m.nivelRisco} /></td>
                    <td><RiskBadge level={m.dependencia} /></td>
                    <td className="text-[10px]">{m.estrategia}</td>
                    <td className="text-[10px]">{m.proximaAcao}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* 9. Evidence Control */}
        <SectionCard title="Controle de Evidências e Documentação" number="9">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Evento / Assunto</th>
                  <th>Tipo de Evidência</th>
                  <th>Local / Pasta</th>
                  <th>Data Atualiz.</th>
                  <th>Qualidade</th>
                  <th>Resp.</th>
                  <th>Próx. Revisão</th>
                </tr>
              </thead>
              <tbody>
                {evidencias.map((e, i) => (
                  <tr key={i}>
                    <td className="text-[10px] max-w-[100px] truncate font-medium">{e.evento}</td>
                    <td className="text-[10px] max-w-[100px] truncate">{e.tipoEvidencia}</td>
                    <td className="text-[10px] max-w-[100px] truncate">{e.local}</td>
                    <td className="text-[10px]">{e.dataAtualizacao}</td>
                    <td><StatusBadge status={e.qualidade} /></td>
                    <td className="text-[10px]">{e.responsavel}</td>
                    <td className="text-[10px]">{e.proximaRevisao}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>

        {/* 10. Infraction Risk */}
        <SectionCard title="Risco de Auto de Infração / Sanções" number="10">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Evento Gerador</th>
                  <th>Prob.</th>
                  <th>Exposição</th>
                  <th>Penalidade</th>
                  <th>Defesa / Estratégia</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {riscosAuto.map((r, i) => (
                  <tr key={i}>
                    <td className="text-[10px] max-w-[100px] truncate">{r.eventoGerador}</td>
                    <td><RiskBadge level={r.probabilidade} /></td>
                    <td><RiskBadge level={r.exposicaoPotencial} /></td>
                    <td className="text-[10px] max-w-[70px] truncate">{r.penalidade}</td>
                    <td className="text-[10px] max-w-[100px] truncate">{r.defesaEstrategia}</td>
                    <td><StatusBadge status={r.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>

        {/* 11. Executive Radar */}
        <SectionCard title="Radar Executivo – Alertas e Prioridades" number="11">
          <div className="space-y-3">
            <div>
              <h4 className="text-[10px] font-bold text-red-600 uppercase mb-2 bg-red-50 px-2 py-1 rounded">TOP 5 ALERTAS</h4>
              <div className="space-y-1.5">
                {top5Alertas.map((a, i) => (
                  <div key={i} className="flex items-start gap-2 text-[11px]">
                    <span className="w-2 h-2 mt-1 rounded-full bg-red-500 shrink-0" />
                    <span>{a}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-[10px] font-bold text-blue-700 uppercase mb-2 bg-blue-50 px-2 py-1 rounded">PRIORIDADES DAS PRÓXIMAS 4 SEMANAS</h4>
              <div className="space-y-1.5">
                {prioridades4Semanas.map((p, i) => (
                  <div key={i} className="flex items-start gap-2 text-[11px]">
                    <span className="text-blue-700 font-bold text-[10px]">{i + 1}</span>
                    <span>{p}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </SectionCard>
      </div>

      {/* Footer */}
      <div className="bg-[#1a2744] text-white rounded-lg p-4 text-center">
        <p className="text-xs">
          <strong>OBJETIVO CENTRAL:</strong> Antecipar riscos, garantir cumprimento contratual, preservar direito a excludentes e reequilíbrios, assegurar evidências e fortalecer relacionamento institucional.
        </p>
        <div className="flex justify-center gap-8 mt-3 text-[10px]">
          <span className="font-bold">FREQUÊNCIA DE ATUALIZAÇÃO RECOMENDADA:</span>
          <span>📋 Semanal</span>
          <span>📋 Quinzenal</span>
          <span>📋 Mensal</span>
          <span>📋 Contínuo</span>
        </div>
      </div>
    </div>
  );
}
