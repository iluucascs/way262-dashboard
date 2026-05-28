import {
  PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LabelList,
} from 'recharts';
import SectionCard from '../common/SectionCard';
import RiskBadge from '../common/RiskBadge';
import {
  obrasMestre, statusGeral, alertasCriticos,
  obrasPorStatus, principaisGargalos, obrasPorAnoPer,
  resumoExecutivo, top5Alertas, prioridades4Semanas,
  riscosRegulatorios, municipiosCriticos,
} from '../../data/mockData';
import { alertasInteligentes, getTotalAlertasPorTipo } from '../../data/alertEngine';
import { calcKPIs } from '../../data/calculations';

const kpis = calcKPIs(obrasMestre);
const alertTotals = getTotalAlertasPorTipo();

const tipoAlertaColor: Record<string, string> = {
  critico: 'bg-red-600', urgente: 'bg-orange-500', atencao: 'bg-yellow-500', info: 'bg-blue-400',
};

export default function DashboardExecutivo() {
  return (
    <div className="space-y-4">
      {/* KPI Bar */}
      <div className="bg-[#1a2744] text-white rounded-lg p-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold">DASHBOARD EXECUTIVO – CONCESSÃO WAY-262</h2>
            <p className="text-sm text-gray-300 mt-1">Centro de Inteligência Regulatória – Visão Diretoria</p>
          </div>
          <div className="flex gap-8">
            {[
              { label: 'OBRAS CRÍTICAS', value: resumoExecutivo.obrasCriticas, icon: '🏗️', color: 'text-red-400' },
              { label: 'RISCOS CRÍTICOS', value: resumoExecutivo.riscosCriticos, icon: '⚠️', color: 'text-orange-400' },
              { label: 'EXPOSIÇÃO FATOR D', value: resumoExecutivo.exposicaoFatorD, icon: '💰', color: 'text-yellow-400' },
              { label: 'PLEITOS', value: resumoExecutivo.pleitosAndamento, icon: '📋', color: 'text-blue-400' },
              { label: 'PROCESSOS ANTT', value: resumoExecutivo.processosANTT, icon: '🏛️', color: 'text-purple-400' },
              { label: 'ALERTAS', value: alertTotals.critico + alertTotals.urgente, icon: '🔔', color: 'text-red-400' },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className={`text-2xl font-bold ${s.color}`}>{s.value}</div>
                <div className="text-[9px] text-gray-400 uppercase">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex gap-4 mt-4">
          {[
            { label: 'CRÍTICAS', value: statusGeral.criticas, color: 'bg-red-500' },
            { label: 'ATENÇÃO', value: statusGeral.atencao, color: 'bg-yellow-500' },
            { label: 'EM ANDAMENTO', value: statusGeral.emAndamento, color: 'bg-green-500' },
            { label: 'CONCLUÍDAS', value: statusGeral.concluidas, color: 'bg-blue-500' },
          ].map((s) => (
            <div key={s.label} className="flex items-center gap-2">
              <span className={`w-3 h-3 rounded-full ${s.color}`} />
              <span className="text-lg font-bold">{s.value}</span>
              <span className="text-[9px] uppercase text-gray-400">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* Alertas Inteligentes */}
        <SectionCard title="Alertas Prioritários" number="1">
          <div className="space-y-2">
            {alertasInteligentes.filter(a => a.tipo === 'critico' || a.tipo === 'urgente').slice(0, 5).map((a) => (
              <div key={a.id} className={`p-2 rounded border-l-4 ${
                a.tipo === 'critico' ? 'border-red-600 bg-red-50' : 'border-orange-500 bg-orange-50'
              }`}>
                <div className="flex items-center justify-between">
                  <span className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded text-white ${tipoAlertaColor[a.tipo]}`}>{a.tipo}</span>
                  <span className="text-[9px] text-gray-500">{a.responsavel}</span>
                </div>
                <div className="text-[11px] font-medium mt-1">{a.titulo}</div>
                <div className="text-[9px] text-gray-500 mt-0.5">{a.acaoSugerida}</div>
              </div>
            ))}
          </div>
        </SectionCard>

        {/* Obras por Status */}
        <SectionCard title="Distribuição de Obras" number="2">
          <div className="flex items-center gap-4">
            <div className="w-40 h-40">
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={obrasPorStatus} dataKey="value" cx="50%" cy="50%" outerRadius={65} innerRadius={30}>
                    {obrasPorStatus.map((e, i) => <Cell key={i} fill={e.color} />)}
                    <LabelList dataKey="value" position="inside" fill="#fff" fontSize={11} fontWeight="bold" />
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2">
              {obrasPorStatus.map((s) => (
                <div key={s.name} className="flex items-center gap-2 text-xs">
                  <span className="w-3 h-3 rounded" style={{ backgroundColor: s.color }} />
                  <span>{s.name}: <b>{s.value}</b></span>
                </div>
              ))}
              <div className="mt-2 pt-2 border-t text-xs">
                <div><b>Total:</b> {obrasPorStatus.reduce((a, b) => a + b.value, 0)}</div>
                <div><b>Com Fator D Alto:</b> {kpis.comFatorDAlto}</div>
              </div>
            </div>
          </div>
        </SectionCard>

        {/* Gargalos */}
        <SectionCard title="Principais Gargalos" number="3">
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={principaisGargalos} layout="vertical">
              <XAxis type="number" tick={{ fontSize: 10 }} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 9 }} width={120} />
              <Tooltip />
              <Bar dataKey="count" fill="#dc2626" radius={[0, 4, 4, 0]}>
                <LabelList dataKey="count" position="right" fontSize={10} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </SectionCard>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* Riscos Regulatórios Top */}
        <SectionCard title="Riscos Regulatórios Críticos" number="4">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr><th>Risco</th><th>Prob.</th><th>Imp.</th><th>Nível</th><th>Resp.</th></tr>
              </thead>
              <tbody>
                {riscosRegulatorios.slice(0, 5).map((r, i) => (
                  <tr key={i}>
                    <td className="text-[10px] max-w-[120px] truncate">{r.risco}</td>
                    <td><RiskBadge level={r.probabilidade} /></td>
                    <td><RiskBadge level={r.impacto} /></td>
                    <td><RiskBadge level={r.nivel} /></td>
                    <td className="text-[10px]">{r.responsavel}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>

        {/* Municípios Críticos */}
        <SectionCard title="Municípios Críticos" number="5">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr><th>Município</th><th>Risco</th><th>Dep.</th><th>Próx. Ação</th></tr>
              </thead>
              <tbody>
                {municipiosCriticos.map((m, i) => (
                  <tr key={i}>
                    <td className="font-medium text-[10px]">{m.municipio}</td>
                    <td><RiskBadge level={m.nivelRisco} /></td>
                    <td><RiskBadge level={m.dependencia} /></td>
                    <td className="text-[10px] max-w-[100px] truncate">{m.proximaAcao}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>

        {/* Obras por Ano PER */}
        <SectionCard title="Obras por Ano PER" number="6">
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={obrasPorAnoPer}>
              <XAxis dataKey="ano" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip />
              <Bar dataKey="count" fill="#2563eb" radius={[4, 4, 0, 0]}>
                <LabelList dataKey="count" position="top" fontSize={10} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </SectionCard>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Top 5 Alertas */}
        <SectionCard title="Radar Executivo – Top 5" number="7">
          <div className="space-y-2">
            {top5Alertas.map((a, i) => (
              <div key={i} className="flex items-start gap-2 p-2 bg-red-50 rounded border-l-3 border-red-500">
                <span className="text-red-600 font-bold text-xs">{i + 1}.</span>
                <span className="text-[11px]">{a}</span>
              </div>
            ))}
          </div>
        </SectionCard>

        {/* Prioridades */}
        <SectionCard title="Prioridades Próximas 4 Semanas" number="8">
          <div className="space-y-2">
            {prioridades4Semanas.map((p, i) => (
              <div key={i} className="flex items-start gap-2 p-2 bg-blue-50 rounded border-l-3 border-blue-500">
                <span className="text-blue-600 font-bold text-xs">{i + 1}.</span>
                <span className="text-[11px]">{p}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 p-2 bg-gray-50 rounded text-[10px]">
            <div className="flex gap-4">
              <span><b>Alertas Críticos:</b> <span className="text-red-600 font-bold">{alertTotals.critico}</span></span>
              <span><b>Urgentes:</b> <span className="text-orange-500 font-bold">{alertTotals.urgente}</span></span>
              <span><b>Atenção:</b> <span className="text-yellow-600 font-bold">{alertTotals.atencao}</span></span>
              <span><b>Info:</b> <span className="text-blue-500 font-bold">{alertTotals.info}</span></span>
            </div>
          </div>
        </SectionCard>
      </div>

      {/* Alertas Críticos da Obra */}
      <SectionCard title="Alertas Críticos de Obras" number="9">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr><th>ID</th><th>Obra</th><th>Descrição do Alerta</th><th>Tipo</th></tr>
            </thead>
            <tbody>
              {alertasCriticos.map((a) => (
                <tr key={a.id}>
                  <td className="font-bold text-red-600">{a.id}</td>
                  <td className="font-medium">{a.obra}</td>
                  <td className="text-[10px]">{a.descricao}</td>
                  <td><span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-red-600 text-white">{a.tipo}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </div>
  );
}
