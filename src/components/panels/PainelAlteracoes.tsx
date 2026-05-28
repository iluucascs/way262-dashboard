import SectionCard from '../common/SectionCard';
import StatusBadge from '../common/StatusBadge';
import { alteracoesContratuais, segurosData } from '../../data/mockData';

export default function PainelAlteracoes() {
  return (
    <div className="space-y-4">
      <div className="bg-[#1a2744] text-white rounded-lg p-5">
        <h2 className="text-xl font-bold">PAINEL DE ALTERAÇÕES CONTRATUAIS – CONCESSÃO WAY-262</h2>
        <p className="text-sm text-gray-300 mt-1">Termos aditivos, revisões, postergações, sandbox e obrigações modificadas</p>
      </div>

      <SectionCard title="Alterações Contratuais" number="1">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr><th>ID</th><th>Instrumento</th><th>Tema</th><th>Impacto Contratual</th><th>Data Assinatura</th><th>Próxima Etapa</th></tr>
            </thead>
            <tbody>
              {alteracoesContratuais.map(a => (
                <tr key={a.id}>
                  <td className="font-bold text-blue-700">{a.id}</td>
                  <td className="text-[10px] font-medium">{a.instrumento}</td>
                  <td className="text-[10px] max-w-[180px] truncate">{a.tema}</td>
                  <td className="text-[10px] max-w-[160px] truncate">{a.impactoContratual}</td>
                  <td className="text-[10px] text-center"><StatusBadge status={a.dataAssinatura} /></td>
                  <td className="text-[10px]">{a.proximaEtapa}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      <div className="grid grid-cols-2 gap-4">
        <SectionCard title="Timeline de Alterações" number="2">
          <div className="space-y-3">
            {alteracoesContratuais.map((a, i) => (
              <div key={a.id} className="flex gap-3 items-start">
                <div className="flex flex-col items-center">
                  <div className={`w-3 h-3 rounded-full ${
                    a.dataAssinatura.includes('/') ? 'bg-green-500' :
                    a.dataAssinatura.includes('Em') ? 'bg-yellow-500' :
                    'bg-gray-400'
                  }`} />
                  {i < alteracoesContratuais.length - 1 && <div className="w-0.5 h-8 bg-gray-300" />}
                </div>
                <div className="flex-1 pb-2">
                  <div className="text-xs font-bold">{a.instrumento}</div>
                  <div className="text-[10px] text-gray-600">{a.tema}</div>
                  <div className="text-[9px] text-gray-500">{a.dataAssinatura} → {a.proximaEtapa}</div>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Seguros e Garantias" number="3">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr><th>Item</th><th>Seguradora</th><th>Cobertura</th><th>Vigência</th><th>Status</th></tr>
              </thead>
              <tbody>
                {segurosData.map((s, i) => (
                  <tr key={i}>
                    <td className="text-[10px] font-medium max-w-[120px] truncate">{s.item}</td>
                    <td className="text-[10px]">{s.seguradora}</td>
                    <td className="text-right text-[10px]">R$ {Number(s.cobertura.replace(/\./g, '')).toLocaleString('pt-BR')}</td>
                    <td className="text-[10px] max-w-[120px] truncate">{s.vigencia}</td>
                    <td><StatusBadge status={s.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
