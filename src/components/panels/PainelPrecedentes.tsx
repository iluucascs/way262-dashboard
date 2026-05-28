import SectionCard from '../common/SectionCard';
import RiskBadge from '../common/RiskBadge';
import { precedentesData, premissasData } from '../../data/extraData';

export default function PainelPrecedentes() {
  return (
    <div className="space-y-4">
      <div className="bg-[#1a2744] text-white rounded-lg p-5">
        <h2 className="text-xl font-bold">PAINEL DE PRECEDENTES REGULATÓRIOS E PREMISSAS – CONCESSÃO WAY-262</h2>
        <p className="text-sm text-gray-300 mt-1">Precedentes ANTT, TCU, concessões análogas e premissas contratuais</p>
      </div>

      <SectionCard title="Precedentes Regulatórios" number="1">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr><th>ID</th><th>Origem</th><th>Referência</th><th>Tema</th><th>Decisão</th><th>Aplicabilidade</th><th>Tese Associada</th><th>Concessão Ref.</th><th>Relevância</th></tr>
            </thead>
            <tbody>
              {precedentesData.map(p => (
                <tr key={p.id}>
                  <td className="font-bold text-blue-700">{p.id}</td>
                  <td className="text-[10px] font-medium">{p.origem}</td>
                  <td className="text-[10px] font-mono max-w-[120px] truncate">{p.referencia}</td>
                  <td className="text-[10px] max-w-[140px] truncate">{p.tema}</td>
                  <td className="text-[10px] max-w-[180px] truncate">{p.decisao}</td>
                  <td><RiskBadge level={p.aplicabilidade} /></td>
                  <td className="text-[10px] max-w-[120px] truncate">{p.teseAssociada}</td>
                  <td className="text-[10px]">{p.concessaoReferencia}</td>
                  <td><RiskBadge level={p.relevancia} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      <SectionCard title="Controle de Premissas Contratuais" number="2">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr><th>ID</th><th>Categoria</th><th>Premissa Original</th><th>Situação Atual</th><th>Desvio</th><th>Impacto Regulatório</th><th>REEP?</th><th>Imp. Tarifário</th><th>Status</th></tr>
            </thead>
            <tbody>
              {premissasData.map(p => (
                <tr key={p.id}>
                  <td className="font-bold text-blue-700">{p.id}</td>
                  <td className="text-[10px] font-medium">{p.categoria}</td>
                  <td className="text-[10px] max-w-[130px] truncate">{p.premissaOriginal}</td>
                  <td className="text-[10px] max-w-[130px] truncate">{p.situacaoAtual}</td>
                  <td className="text-[10px] font-bold text-red-600">{p.desvio}</td>
                  <td className="text-[10px] max-w-[140px] truncate">{p.impactoRegulatorio}</td>
                  <td className="text-center">{p.potencialReequilibrio ? '✅' : '—'}</td>
                  <td className="text-[10px]">{p.impactoTarifario}</td>
                  <td>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                      p.status === 'Crítico' ? 'bg-red-600 text-white' :
                      p.status === 'Atenção' ? 'bg-yellow-500 text-white' :
                      'bg-green-500 text-white'
                    }`}>{p.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      <div className="grid grid-cols-2 gap-4">
        <SectionCard title="Resumo de Desvios de Premissas" number="3">
          <div className="space-y-2">
            {premissasData.map(p => (
              <div key={p.id} className={`p-2 rounded border-l-4 ${
                p.status === 'Crítico' ? 'border-red-600 bg-red-50' : 'border-yellow-500 bg-yellow-50'
              }`}>
                <div className="flex justify-between items-center">
                  <span className="text-[11px] font-medium">{p.categoria}: {p.premissaOriginal}</span>
                </div>
                <div className="text-[10px] text-gray-600 mt-0.5">Desvio: <b className="text-red-600">{p.desvio}</b></div>
                <div className="text-[10px] text-gray-500">{p.impactoRegulatorio}</div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Mapeamento de Precedentes por Tema" number="4">
          <div className="space-y-2">
            {['Fator D', 'Reequilíbrio', 'Desapropriação', 'Obrigações operacionais', 'Marginais'].map(tema => {
              const precs = precedentesData.filter(p => p.tema.toLowerCase().includes(tema.toLowerCase()) || p.teseAssociada.toLowerCase().includes(tema.toLowerCase()));
              return (
                <div key={tema} className="p-2 bg-gray-50 rounded">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold">{tema}</span>
                    <span className="text-[10px] text-gray-500">{precs.length} precedente(s)</span>
                  </div>
                  {precs.map(p => (
                    <div key={p.id} className="text-[10px] text-gray-600 mt-0.5">• {p.referencia} – {p.origem}</div>
                  ))}
                </div>
              );
            })}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
