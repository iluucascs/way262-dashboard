import SectionCard from '../common/SectionCard';
import RiskBadge from '../common/RiskBadge';
import { decisoesData } from '../../data/mockData';
import { getAuditLog } from '../../data/auditLog';

const auditEntries = getAuditLog();

export default function PainelDecisoes() {
  return (
    <div className="space-y-4">
      <div className="bg-[#1a2744] text-white rounded-lg p-5">
        <h2 className="text-xl font-bold">PAINEL DE DECISÕES E HISTÓRICO – CONCESSÃO WAY-262</h2>
        <p className="text-sm text-gray-300 mt-1">Decisões, premissas, impactos, justificativas e trilha de auditoria</p>
      </div>

      <SectionCard title="Registro de Decisões" number="1">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr><th>ID</th><th>Tema</th><th>Decisão</th><th>Data</th><th>Responsável</th><th>Premissas</th><th>Risco</th></tr>
            </thead>
            <tbody>
              {decisoesData.map(d => (
                <tr key={d.id}>
                  <td className="font-bold text-blue-700">{d.id}</td>
                  <td className="text-[10px] max-w-[120px] truncate">{d.tema}</td>
                  <td className="text-[10px] max-w-[160px] truncate">{d.decisaoTomada}</td>
                  <td className="text-[10px] text-center">{d.data}</td>
                  <td className="text-[10px]">{d.responsavel}</td>
                  <td className="text-[10px] max-w-[140px] truncate">{d.premissas}</td>
                  <td><RiskBadge level={d.riscoAssociado} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      <SectionCard title="Trilha de Auditoria" number="2">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr><th>ID</th><th>Data/Hora</th><th>Usuário</th><th>Módulo</th><th>Entidade</th><th>Campo</th><th>Anterior</th><th>Novo</th><th>Tipo</th></tr>
            </thead>
            <tbody>
              {auditEntries.slice(0, 10).map(e => (
                <tr key={e.id}>
                  <td className="font-bold text-[10px]">{e.id}</td>
                  <td className="text-[10px] font-mono">{e.timestamp}</td>
                  <td className="text-[10px]">{e.usuario}</td>
                  <td className="text-[10px]">{e.modulo}</td>
                  <td className="text-[10px]">{e.entidade} ({e.entidadeId})</td>
                  <td className="text-[10px]">{e.campo}</td>
                  <td className="text-[10px] text-red-600 max-w-[80px] truncate">{e.valorAnterior}</td>
                  <td className="text-[10px] text-green-600 max-w-[80px] truncate">{e.valorNovo}</td>
                  <td className="text-[10px]">
                    <span className={`px-1.5 py-0.5 rounded text-[9px] font-semibold ${
                      e.tipoAlteracao === 'criacao' ? 'bg-green-100 text-green-700' :
                      e.tipoAlteracao === 'atualizacao' ? 'bg-blue-100 text-blue-700' :
                      e.tipoAlteracao === 'decisao' ? 'bg-purple-100 text-purple-700' :
                      e.tipoAlteracao === 'upload' ? 'bg-cyan-100 text-cyan-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>{e.tipoAlteracao}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      <div className="grid grid-cols-2 gap-4">
        <SectionCard title="Timeline de Decisões" number="3">
          <div className="space-y-3">
            {decisoesData.map((d, i) => (
              <div key={d.id} className="flex gap-3 items-start">
                <div className="flex flex-col items-center">
                  <div className={`w-3 h-3 rounded-full ${
                    d.riscoAssociado === 'Alto' ? 'bg-red-500' : 'bg-yellow-500'
                  }`} />
                  {i < decisoesData.length - 1 && <div className="w-0.5 h-10 bg-gray-300" />}
                </div>
                <div className="flex-1 pb-2">
                  <div className="text-xs font-bold">{d.id} – {d.tema}</div>
                  <div className="text-[10px] text-gray-600">{d.decisaoTomada}</div>
                  <div className="text-[9px] text-gray-500">{d.data} | {d.responsavel} | Premissa: {d.premissas}</div>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Resumo de Alterações por Módulo" number="4">
          <div className="space-y-2">
            {['Obras', 'Riscos', 'Pleitos', 'Evidências', 'Decisões', 'Interferências', 'ANTT', 'Tarifa', 'Configurações'].map(m => {
              const count = auditEntries.filter(e => e.modulo === m).length;
              return (
                <div key={m} className="flex items-center justify-between p-1.5 bg-gray-50 rounded text-[10px]">
                  <span className="font-medium">{m}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${Math.min(count * 20, 100)}%` }} />
                    </div>
                    <span className="font-bold w-6 text-right">{count}</span>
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
