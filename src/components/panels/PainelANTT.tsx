import SectionCard from '../common/SectionCard';
import StatusBadge from '../common/StatusBadge';
import RiskBadge from '../common/RiskBadge';
import { processosANTT, processosPoder, stakeholders } from '../../data/mockData';

export default function PainelANTT() {
  return (
    <div className="space-y-4">
      <div className="bg-[#1a2744] text-white rounded-lg p-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold">PAINEL ANTT / PROCESSOS SEI – CONCESSÃO WAY-262</h2>
            <p className="text-sm text-gray-300 mt-1">Acompanhamento regulatório, processos, ofícios, notas técnicas e relações institucionais</p>
          </div>
          <div className="flex gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-400">{processosANTT.length}</div>
              <div className="text-[9px] text-gray-400">PROCESSOS ATIVOS</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-400">{processosANTT.filter(p => p.sensibilidade === 'Muito Alta' || p.sensibilidade === 'Alta').length}</div>
              <div className="text-[9px] text-gray-400">ALTA SENSIBILIDADE</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-400">{processosPoder.length}</div>
              <div className="text-[9px] text-gray-400">PODER CONCEDENTE</div>
            </div>
          </div>
        </div>
      </div>

      {/* Processos ANTT */}
      <SectionCard title="Processos ANTT / Acompanhamento Regulatório (SEI)" number="1">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr><th>ID</th><th>Tema</th><th>Nº Processo SEI</th><th>Área ANTT</th><th>Sensibilidade</th><th>Prazo</th><th>Próxima Ação</th><th>Status</th></tr>
            </thead>
            <tbody>
              {processosANTT.map(p => (
                <tr key={p.id}>
                  <td className="font-bold text-blue-700">{p.id}</td>
                  <td className="text-[10px] max-w-[140px] truncate">{p.tema}</td>
                  <td className="text-[10px] font-mono">{p.nProcesso}</td>
                  <td className="text-[10px]">{p.areaResponsavel}</td>
                  <td><RiskBadge level={p.sensibilidade} /></td>
                  <td className="text-[10px]">{p.prazoMarco}</td>
                  <td className="text-[10px] max-w-[140px] truncate">{p.proximaAcao}</td>
                  <td><StatusBadge status={p.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      {/* Poder Concedente / TCU / MP */}
      <SectionCard title="Poder Concedente / TCU / MP" number="2">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr><th>Origem</th><th>Tipo</th><th>Tema</th><th>Risco</th><th>Status</th><th>Próxima Ação</th></tr>
            </thead>
            <tbody>
              {processosPoder.map((p, i) => (
                <tr key={i}>
                  <td className="font-medium text-[10px]">{p.origem}</td>
                  <td className="text-[10px]">{p.tipo}</td>
                  <td className="text-[10px] max-w-[180px] truncate">{p.tema}</td>
                  <td><RiskBadge level={p.risco} /></td>
                  <td><StatusBadge status={p.status} /></td>
                  <td className="text-[10px] max-w-[140px] truncate">{p.proximaAcao}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      {/* Stakeholders */}
      <SectionCard title="Stakeholders e Relações Institucionais" number="3">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr><th>Órgão</th><th>Tema Principal</th><th>Risco</th><th>Impacto</th><th>Resp.</th><th>Relacionamento</th><th>Próx. Ação</th></tr>
            </thead>
            <tbody>
              {stakeholders.map((s, i) => (
                <tr key={i}>
                  <td className="font-medium text-[10px]">{s.orgao}</td>
                  <td className="text-[10px] max-w-[140px] truncate">{s.temaPrincipal}</td>
                  <td><RiskBadge level={s.nivelRisco} /></td>
                  <td className="text-[10px] max-w-[120px] truncate">{s.impactoConcessao}</td>
                  <td className="text-[10px]">{s.responsavel}</td>
                  <td><StatusBadge status={s.statusRelacionamento} /></td>
                  <td className="text-[10px] max-w-[110px] truncate">{s.proximaAcao}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </div>
  );
}
