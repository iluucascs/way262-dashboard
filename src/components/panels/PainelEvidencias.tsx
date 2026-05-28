import SectionCard from '../common/SectionCard';
import StatusBadge from '../common/StatusBadge';
import { evidencias } from '../../data/mockData';
import { calcCompletude } from '../../data/calculations';

const completos = evidencias.filter(e => e.qualidade === 'Completa').length;
const parciais = evidencias.filter(e => e.qualidade === 'Parcial').length;
const incompletos = evidencias.filter(e => e.qualidade === 'Incompleta').length;
const pctCompletude = calcCompletude(evidencias.length, completos);

export default function PainelEvidencias() {
  return (
    <div className="space-y-4">
      <div className="bg-[#1a2744] text-white rounded-lg p-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold">PAINEL DE EVIDÊNCIAS – CONCESSÃO WAY-262</h2>
            <p className="text-sm text-gray-300 mt-1">Documentos, protocolos, atas, laudos, ofícios, registros e status evidencial</p>
          </div>
          <div className="flex gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400">{completos}</div>
              <div className="text-[9px] text-gray-400">COMPLETAS</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-400">{parciais}</div>
              <div className="text-[9px] text-gray-400">PARCIAIS</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-400">{incompletos}</div>
              <div className="text-[9px] text-gray-400">INCOMPLETAS</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-400">{pctCompletude}%</div>
              <div className="text-[9px] text-gray-400">COMPLETUDE</div>
            </div>
          </div>
        </div>
      </div>

      <SectionCard title="Controle de Evidências" number="1">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr><th>Evento</th><th>Tipo de Evidência</th><th>Local</th><th>Atualização</th><th>Qualidade</th><th>Resp.</th><th>Próx. Revisão</th></tr>
            </thead>
            <tbody>
              {evidencias.map((e, i) => (
                <tr key={i}>
                  <td className="font-medium text-[10px] max-w-[160px] truncate">{e.evento}</td>
                  <td className="text-[10px] max-w-[160px] truncate">{e.tipoEvidencia}</td>
                  <td className="text-[10px] max-w-[180px] truncate">{e.local}</td>
                  <td className="text-[10px] text-center">{e.dataAtualizacao}</td>
                  <td><StatusBadge status={e.qualidade} /></td>
                  <td className="text-[10px]">{e.responsavel}</td>
                  <td className="text-[10px] text-center">{e.proximaRevisao}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      <div className="grid grid-cols-2 gap-4">
        <SectionCard title="Status de Completude Evidencial" number="2">
          <div className="space-y-3">
            {[
              { label: 'Completa', count: completos, color: 'bg-green-500', pct: calcCompletude(evidencias.length, completos) },
              { label: 'Parcial', count: parciais, color: 'bg-yellow-500', pct: calcCompletude(evidencias.length, parciais) },
              { label: 'Incompleta', count: incompletos, color: 'bg-red-500', pct: calcCompletude(evidencias.length, incompletos) },
            ].map(s => (
              <div key={s.label}>
                <div className="flex justify-between text-xs mb-1">
                  <span>{s.label}: {s.count}</span>
                  <span className="font-bold">{s.pct}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className={`${s.color} h-3 rounded-full`} style={{ width: `${s.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Ações de Evidências Pendentes" number="3">
          <div className="space-y-2">
            {evidencias.filter(e => e.qualidade !== 'Completa').map((e, i) => (
              <div key={i} className={`p-2 rounded border-l-4 ${e.qualidade === 'Incompleta' ? 'border-red-600 bg-red-50' : 'border-yellow-500 bg-yellow-50'}`}>
                <div className="text-[11px] font-medium">{e.evento}</div>
                <div className="text-[10px] text-gray-600">{e.tipoEvidencia}</div>
                <div className="flex justify-between mt-1 text-[9px] text-gray-500">
                  <span>Resp: {e.responsavel}</span>
                  <span>Revisão: {e.proximaRevisao}</span>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
