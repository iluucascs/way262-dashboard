import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line,
  CartesianGrid, LabelList,
} from 'recharts';
import SectionCard from '../common/SectionCard';
import StatusBadge from '../common/StatusBadge';
import RiskBadge from '../common/RiskBadge';
import {
  obrigacoesOperacionais, resumoTarifario, receitasData, processosPoder,
  alteracoesContratuais, segurosData, decisoesData, passivosData,
  cronogramaReverso, riscosRegulatorios, trafego, impactoFatorD,
  resumoExecutivo,
} from '../../data/mockData';

const situacaoColor: Record<string, string> = {
  'OK': 'text-green-600',
  'Atenção': 'text-orange-500',
  'Crítico': 'text-red-600',
};

export default function PainelComplementar2() {
  const fmt = (v: string) => Number(v.replace(/\./g, '')).toLocaleString('pt-BR');
  const totalPassivos = passivosData.reduce((acc, p) => acc + Number(p.valorEstimado.replace(/\./g, '')), 0);
  const totalProvisao = passivosData.reduce((acc, p) => acc + Number(p.provisaoContabil.replace(/\./g, '')), 0);

  return (
    <div className="space-y-4">
      <div className="bg-[#1a2744] text-white rounded-lg p-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold">PAINÉIS COMPLEMENTARES – GOVERNANÇA REGULATÓRIA COMPLETA</h2>
            <p className="text-sm text-gray-300 mt-1">Visões adicionais estratégicas para gestão de concessão, operação, tarifa, riscos institucionais e garantias</p>
          </div>
          <div className="flex gap-6">
            {[
              { label: 'RISCOS CRÍTICOS', sublabel: '(Alta/Muito Alta)', value: resumoExecutivo.riscosCriticos, icon: '⚠️' },
              { label: 'OBRAS CRÍTICAS', sublabel: 'com prazo em risco', value: resumoExecutivo.obrasCriticas, icon: '🏗️' },
              { label: 'EXPOSIÇÃO FATOR D', sublabel: 'estimado', value: resumoExecutivo.exposicaoFatorD, icon: '💰' },
              { label: 'PLEITOS ANDAMENTO', sublabel: `R$ 48,7 MM`, value: resumoExecutivo.pleitosAndamento, icon: '📋' },
              { label: 'PROCESSOS ANTT', sublabel: 'ativos', value: resumoExecutivo.processosANTT, icon: '🏛️' },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-lg font-bold">{s.value}</div>
                <div className="text-[9px] text-gray-400 uppercase">{s.label}</div>
                <div className="text-[8px] text-gray-500">{s.sublabel}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* 1. Operational Obligations */}
        <SectionCard title="Painel de Obrigações Operacionais" number="1">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Serviço</th>
                  <th>Indicador</th>
                  <th>Meta</th>
                  <th>Atual</th>
                  <th>Situação</th>
                  <th>Risco</th>
                  <th>Resp.</th>
                </tr>
              </thead>
              <tbody>
                {obrigacoesOperacionais.map((o, i) => (
                  <tr key={i}>
                    <td className="text-[10px] font-medium max-w-[90px] truncate">{o.servico}</td>
                    <td className="text-[10px] max-w-[80px] truncate">{o.indicador}</td>
                    <td className="text-[10px] text-center">{o.metaContratual}</td>
                    <td className="text-[10px] text-center font-bold">{o.desempenhoAtual}</td>
                    <td>
                      <span className={`font-bold text-[10px] ${situacaoColor[o.situacao] || ''}`}>
                        {o.situacao === 'OK' && '🟢'}
                        {o.situacao === 'Atenção' && '🟡'}
                        {o.situacao === 'Crítico' && '🔴'}
                        {' '}{o.situacao}
                      </span>
                    </td>
                    <td><RiskBadge level={o.risco} /></td>
                    <td className="text-[10px]">{o.responsavel}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex gap-4 mt-2 text-[8px] text-gray-500">
            <span>Legenda Situação: <span className="text-green-600">🟢 OK (verde)</span> <span className="text-orange-500">🟡 Atenção (amarelo)</span> <span className="text-red-600">🔴 Crítico (vermelho)</span></span>
          </div>
        </SectionCard>

        {/* 2. Tariff Panel */}
        <SectionCard title="Painel Tarifário / Receita" number="2">
          <div className="space-y-3">
            <div>
              <h4 className="text-[10px] font-bold text-gray-600 uppercase mb-1">Resumo Tarifário</h4>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Valor / Índice</th>
                    <th>Data / Período</th>
                  </tr>
                </thead>
                <tbody>
                  {resumoTarifario.map((t, i) => (
                    <tr key={i}>
                      <td className="text-[10px] font-medium">{t.item}</td>
                      <td className="text-[10px] text-center font-bold">{t.valorIndice}</td>
                      <td className="text-[10px] text-center">{t.dataPeriodo}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div>
              <h4 className="text-[10px] font-bold text-gray-600 uppercase mb-1">Receitas (R$ mm)</h4>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Fonte</th>
                    <th>2024 YTD</th>
                    <th>Orçado 2024</th>
                    <th>% Realizado</th>
                  </tr>
                </thead>
                <tbody>
                  {receitasData.map((r, i) => (
                    <tr key={i}>
                      <td className="text-[10px]">{r.fonte}</td>
                      <td className="text-right text-[10px]">{r.ytd2024.toFixed(1)}</td>
                      <td className="text-right text-[10px]">{r.orcado2024.toFixed(1)}</td>
                      <td className="text-center text-[10px] font-bold">{r.pctRealizado.toFixed(1)}%</td>
                    </tr>
                  ))}
                  <tr className="font-bold bg-gray-100">
                    <td className="text-[10px]">TOTAL</td>
                    <td className="text-right text-[10px]">{receitasData.reduce((a, r) => a + r.ytd2024, 0).toFixed(1)}</td>
                    <td className="text-right text-[10px]">{receitasData.reduce((a, r) => a + r.orcado2024, 0).toFixed(1)}</td>
                    <td className="text-center text-[10px]">{((receitasData.reduce((a, r) => a + r.ytd2024, 0) / receitasData.reduce((a, r) => a + r.orcado2024, 0)) * 100).toFixed(1)}%</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <h4 className="text-[9px] font-bold text-gray-600 uppercase mb-1 text-center">Evolução Tráfego</h4>
                <ResponsiveContainer width="100%" height={80}>
                  <BarChart data={trafego} margin={{ left: 0, right: 0 }}>
                    <XAxis dataKey="ano" tick={{ fontSize: 8 }} />
                    <YAxis hide />
                    <Tooltip />
                    <Bar dataKey="veiculosEquivalentes" fill="#2563eb" radius={[4, 4, 0, 0]} barSize={20}>
                      <LabelList dataKey="veiculosEquivalentes" position="top" style={{ fontSize: 8 }} />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div>
                <h4 className="text-[9px] font-bold text-gray-600 uppercase mb-1 text-center">Impacto Fator D na Tarifa</h4>
                <ResponsiveContainer width="100%" height={80}>
                  <LineChart data={impactoFatorD} margin={{ left: 5, right: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="ano" tick={{ fontSize: 8 }} />
                    <YAxis tick={{ fontSize: 8 }} />
                    <Tooltip />
                    <Line type="monotone" dataKey="impacto" stroke="#dc2626" strokeWidth={2} dot={{ r: 3 }}>
                      <LabelList dataKey="impacto" position="bottom" style={{ fontSize: 8 }} formatter={(v) => `${Number(v).toFixed(1)}%`} />
                    </Line>
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </SectionCard>

        {/* 3. Conceding Power */}
        <SectionCard title="Painel Poder Concedente / TCU / MP" number="3">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Origem</th>
                  <th>Tipo</th>
                  <th>Tema / Assunto</th>
                  <th>Risco</th>
                  <th>Status</th>
                  <th>Próxima Ação</th>
                </tr>
              </thead>
              <tbody>
                {processosPoder.map((p, i) => (
                  <tr key={i}>
                    <td className="font-medium text-[10px]">{p.origem}</td>
                    <td className="text-[10px]">{p.tipo}</td>
                    <td className="text-[10px] max-w-[100px] truncate">{p.tema}</td>
                    <td><RiskBadge level={p.risco} /></td>
                    <td><StatusBadge status={p.status} /></td>
                    <td className="text-[10px] max-w-[100px] truncate">{p.proximaAcao}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex gap-3 mt-2 text-[9px] text-gray-500">
            <span>Legenda Risco: <span className="text-green-600">🟢 Baixo</span> <span className="text-orange-500">🟡 Médio</span> <span className="text-red-600">🔴 Alto</span></span>
            <span>Legenda Status: 🔵 Em andamento | 🟡 Monitoramento | ✅ Concluído</span>
          </div>
        </SectionCard>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* 4. Contract Amendments */}
        <SectionCard title="Painel de Alterações Contratuais (TAs e Revisões)" number="4">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Instrumento</th>
                  <th>Tema</th>
                  <th>Impacto Contratual</th>
                  <th>Data Assinatura</th>
                  <th>Próxima Etapa</th>
                </tr>
              </thead>
              <tbody>
                {alteracoesContratuais.map((a) => (
                  <tr key={a.id}>
                    <td className="font-bold text-blue-700">{a.id}</td>
                    <td className="text-[10px] font-medium">{a.instrumento}</td>
                    <td className="text-[10px] max-w-[100px] truncate">{a.tema}</td>
                    <td className="text-[10px] max-w-[100px] truncate">{a.impactoContratual}</td>
                    <td className="text-[10px]"><StatusBadge status={a.dataAssinatura.includes('Em') ? a.dataAssinatura : 'OK'} /></td>
                    <td className="text-[10px]">{a.proximaEtapa}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[9px] text-gray-500 mt-2 flex items-center gap-1">
            ⚠️ Acompanhar todas as alterações contratuais, impactos e condicionantes associadas.
          </p>
        </SectionCard>

        {/* 5. Insurance */}
        <SectionCard title="Painel de Seguros e Garantias" number="5">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Tipo</th>
                  <th>Seguradora</th>
                  <th>Cobertura (R$)</th>
                  <th>Vigência</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {segurosData.map((s, i) => (
                  <tr key={i}>
                    <td className="text-[10px] font-medium max-w-[80px] truncate">{s.item}</td>
                    <td className="text-[10px]">{s.tipo}</td>
                    <td className="text-[10px]">{s.seguradora}</td>
                    <td className="text-right text-[10px] font-medium">{fmt(s.cobertura)}</td>
                    <td className="text-[10px]">{s.vigencia}</td>
                    <td><StatusBadge status={s.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[9px] text-gray-500 mt-2 flex items-center gap-1">
            ⚠️ Atenção aos prazos de renovação e adequação das coberturas conforme contrato.
          </p>
        </SectionCard>

        {/* 6. Decisions */}
        <SectionCard title="Painel de Decisões e Aprovações" number="6">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Tema / Assunto</th>
                  <th>Decisão Tomada</th>
                  <th>Data</th>
                  <th>Resp.</th>
                  <th>Premissas</th>
                  <th>Risco</th>
                </tr>
              </thead>
              <tbody>
                {decisoesData.map((d) => (
                  <tr key={d.id}>
                    <td className="font-bold text-blue-700">{d.id}</td>
                    <td className="text-[10px] max-w-[80px] truncate">{d.tema}</td>
                    <td className="text-[10px] max-w-[100px] truncate">{d.decisaoTomada}</td>
                    <td className="text-[10px]">{d.data}</td>
                    <td className="text-[10px]">{d.responsavel}</td>
                    <td className="text-[10px] max-w-[80px] truncate">{d.premissas}</td>
                    <td><RiskBadge level={d.riscoAssociado} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[9px] text-gray-500 mt-2">
            📝 Registrar decisões relevantes para histórico, transparência e defesa futura.
          </p>
        </SectionCard>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* 7. Liabilities */}
        <SectionCard title="Painel de Passivos e Contingências" number="7">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Categoria</th>
                  <th>Descrição</th>
                  <th>Valor Est. (R$)</th>
                  <th>Prob.</th>
                  <th>Impacto</th>
                  <th>Status</th>
                  <th>Provisão (R$)</th>
                </tr>
              </thead>
              <tbody>
                {passivosData.map((p, i) => (
                  <tr key={i}>
                    <td className="font-medium text-[10px]">{p.categoria}</td>
                    <td className="text-[10px]">{p.descricao}</td>
                    <td className="text-right text-[10px]">{fmt(p.valorEstimado)}</td>
                    <td><RiskBadge level={p.probabilidade} /></td>
                    <td><RiskBadge level={p.impacto} /></td>
                    <td><StatusBadge status={p.status} /></td>
                    <td className="text-right text-[10px]">{fmt(p.provisaoContabil)}</td>
                  </tr>
                ))}
                <tr className="font-bold bg-gray-100">
                  <td className="text-[10px]" colSpan={2}>TOTAL</td>
                  <td className="text-right text-[10px]">{totalPassivos.toLocaleString('pt-BR')}</td>
                  <td colSpan={3}></td>
                  <td className="text-right text-[10px]">{totalProvisao.toLocaleString('pt-BR')}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-[9px] text-gray-500 mt-2">
            ⚠️ Atualizar periodicamente e alinhar com jurídico e condicionalidade.
          </p>
        </SectionCard>

        {/* 8. Reverse Schedule */}
        <SectionCard title="Cronograma Reverso – Marcos Críticos (Resumo)" number="8">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Marco / Entrega</th>
                  <th>Obra / Trecho</th>
                  <th>Prazo Contratual</th>
                  <th>Data Limite</th>
                  <th>Status</th>
                  <th>Responsável</th>
                </tr>
              </thead>
              <tbody>
                {cronogramaReverso.map((c, i) => (
                  <tr key={i}>
                    <td className="text-[10px] font-medium">{c.marco}</td>
                    <td className="text-[10px]">{c.obra}</td>
                    <td className="text-[10px]">{c.prazoContratual}</td>
                    <td className="text-[10px] font-bold">{c.dataLimite}</td>
                    <td><StatusBadge status={c.status} /></td>
                    <td className="text-[10px]">{c.responsavel}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[9px] text-gray-500 mt-2">
            📅 Controlar datas-limite internas para garantir cumprimento dos marcos contratuais.
          </p>
        </SectionCard>

        {/* 9. Regulatory Risk Matrix */}
        <SectionCard title="Matriz de Riscos Regulatórios (Resumo)" number="9">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Risco</th>
                  <th>Causa Raiz</th>
                  <th>Prob.</th>
                  <th>Impacto</th>
                  <th>Nível</th>
                  <th>Ação Mitigadora</th>
                  <th>Resp.</th>
                </tr>
              </thead>
              <tbody>
                {riscosRegulatorios.map((r, i) => (
                  <tr key={i}>
                    <td className="text-[10px] font-medium">{r.risco}</td>
                    <td className="text-[10px] max-w-[80px] truncate">{r.causaRaiz}</td>
                    <td><RiskBadge level={r.probabilidade} /></td>
                    <td><RiskBadge level={r.impacto} /></td>
                    <td><RiskBadge level={r.nivel} /></td>
                    <td className="text-[10px] max-w-[90px] truncate">{r.acaoMitigadora}</td>
                    <td className="text-[10px]">{r.responsavel}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>
      </div>

      {/* Footer */}
      <div className="bg-gray-50 rounded-lg p-4 border">
        <div className="grid grid-cols-3 gap-6">
          <div>
            <h4 className="text-xs font-bold text-gray-700 mb-2">LEGENDA GERAL</h4>
            <div className="grid grid-cols-2 gap-1 text-[9px]">
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-500" /> OK / Concluído</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-500" /> Em andamento</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-500" /> Crítico / Atrasado</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-yellow-500" /> Em análise</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-orange-500" /> Atenção</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-teal-500" /> Monitoramento</span>
            </div>
          </div>
          <div>
            <h4 className="text-xs font-bold text-gray-700 mb-2">FREQUÊNCIA DE ATUALIZAÇÃO</h4>
            <div className="grid grid-cols-2 gap-1 text-[9px]">
              <span>📊 Painel Executivo: <strong>Semanal</strong></span>
              <span>📋 Painéis Operacionais: <strong>Semanal</strong></span>
              <span>📈 Painéis Estratégicos: <strong>Mensal</strong></span>
              <span>🏛️ Painéis Regulatórios: <strong>Quinzenal</strong></span>
            </div>
          </div>
          <div>
            <h4 className="text-xs font-bold text-gray-700 mb-2">BOAS PRÁTICAS</h4>
            <div className="space-y-0.5 text-[9px]">
              <p>✔ Registrar evidências de tudo</p>
              <p>✔ Protocolar ANTT preventivamente</p>
              <p>✔ Manter histórico de decisões</p>
              <p>✔ Atualizar painéis com disciplina</p>
              <p>✔ Integrar áreas e compartilhar informações</p>
              <p>✔ Antecipar riscos e agir rapidamente</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
