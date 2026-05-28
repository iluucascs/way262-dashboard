import SectionCard from '../common/SectionCard';
import StatusBadge from '../common/StatusBadge';
import {
  caminhoCriticoData, pontosNaoRetorno, cronogramaReverso,
} from '../../data/mockData';
import { calcCronogramaReverso } from '../../data/calculations';

const statusColor: Record<string, string> = {
  concluido: 'bg-green-500',
  emAndamento: 'bg-blue-500',
  atrasado: 'bg-red-500',
  naoIniciado: 'bg-gray-300',
};

const yearRange = [2024, 2025, 2026, 2027, 2028];

export default function PainelCaminhoCritico() {
  const cronReversoCalc = [
    { obra: 'Marginal Sete Lagoas', marco: 2027, ...calcCronogramaReverso(2027) },
    { obra: 'Retorno km 518', marco: 2026, ...calcCronogramaReverso(2026) },
    { obra: 'Viaduto X', marco: 2028, ...calcCronogramaReverso(2028) },
    { obra: 'Macrodrenagem Córrego Y', marco: 2027, ...calcCronogramaReverso(2027) },
  ];

  return (
    <div className="space-y-4">
      <div className="bg-[#1a2744] text-white rounded-lg p-5">
        <h2 className="text-xl font-bold">PAINEL CAMINHO CRÍTICO – CONCESSÃO WAY-262</h2>
        <p className="text-sm text-gray-300 mt-1">LP → LI → DUP → Interferências → Projeto Executivo → Liberação → Obra</p>
      </div>

      {/* Gantt-like Critical Path */}
      <SectionCard title="Caminho Crítico por Obra – Visão Gantt" number="1">
        <div className="overflow-x-auto">
          <table className="w-full text-[10px]">
            <thead>
              <tr>
                <th className="text-left px-2 py-1.5 bg-[#1a2744] text-white w-48">Obra</th>
                <th className="text-left px-2 py-1.5 bg-[#1a2744] text-white w-28">Etapa</th>
                <th className="px-1 py-1.5 bg-[#1a2744] text-white text-center">Status</th>
                {yearRange.map(y => (
                  <th key={y} className="px-2 py-1.5 bg-[#1a2744] text-white text-center w-20">{y}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {caminhoCriticoData.map((obra) =>
                obra.etapas.map((etapa, ei) => (
                  <tr key={`${obra.id}-${ei}`} className="border-b border-gray-100">
                    {ei === 0 && (
                      <td rowSpan={obra.etapas.length} className="px-2 py-1.5 font-bold text-blue-700 border-r border-gray-200 align-top">
                        {obra.id} – {obra.obra}
                      </td>
                    )}
                    <td className="px-2 py-1.5">{etapa.nome}</td>
                    <td className="px-1 py-1.5 text-center">
                      <span className={`inline-block w-2.5 h-2.5 rounded-full ${statusColor[etapa.status]}`} />
                    </td>
                    {yearRange.map(y => (
                      <td key={y} className="px-1 py-1.5">
                        {y >= etapa.inicio && y < etapa.inicio + etapa.duracao && (
                          <div className={`h-4 rounded ${statusColor[etapa.status]}`} />
                        )}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
          <div className="flex gap-4 mt-2 text-[9px] text-gray-500">
            {Object.entries({ 'Concluído': 'bg-green-500', 'Em andamento': 'bg-blue-500', 'Atrasado': 'bg-red-500', 'Não iniciado': 'bg-gray-300' }).map(([k, v]) => (
              <span key={k} className="flex items-center gap-1"><span className={`w-2 h-2 rounded ${v}`} />{k}</span>
            ))}
          </div>
        </div>
      </SectionCard>

      <div className="grid grid-cols-2 gap-4">
        {/* Cronograma Reverso Contratual */}
        <SectionCard title="Cronograma Reverso – Marcos Contratuais" number="2">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr><th>Marco</th><th>Obra</th><th>Prazo Contratual</th><th>Data Limite</th><th>Status</th><th>Resp.</th></tr>
              </thead>
              <tbody>
                {cronogramaReverso.map((m, i) => (
                  <tr key={i}>
                    <td className="font-medium text-[10px]">{m.marco}</td>
                    <td className="text-[10px]">{m.obra}</td>
                    <td className="text-[10px] text-center">{m.prazoContratual}</td>
                    <td className="text-[10px] text-center font-bold">{m.dataLimite}</td>
                    <td><StatusBadge status={m.status} /></td>
                    <td className="text-[10px]">{m.responsavel}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>

        {/* Cronograma Reverso Calculado */}
        <SectionCard title="Cronograma Reverso – Datas-Limite Calculadas" number="3">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr><th>Obra</th><th>Marco</th><th>LP</th><th>LI</th><th>DUP</th><th>Interf.</th><th>Proj.</th><th>Início</th></tr>
              </thead>
              <tbody>
                {cronReversoCalc.map((c, i) => (
                  <tr key={i}>
                    <td className="font-medium text-[10px]">{c.obra}</td>
                    <td className="text-center">{c.marco}</td>
                    <td className="text-[10px] text-center">{c.dataLimiteLP}</td>
                    <td className="text-[10px] text-center">{c.dataLimiteLI}</td>
                    <td className="text-[10px] text-center">{c.dataLimiteDUP}</td>
                    <td className="text-[10px] text-center">{c.dataLimiteInterferencias}</td>
                    <td className="text-[10px] text-center">{c.dataLimiteProjetoExec}</td>
                    <td className="text-[10px] text-center font-bold">{c.dataLimiteInicioObra}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-2 p-2 bg-yellow-50 border border-yellow-200 rounded text-[10px]">
            <span className="font-bold text-yellow-700">⚠️ Atenção:</span> Datas calculadas automaticamente com base no marco contratual e duração padrão de 24 meses de obra.
          </div>
        </SectionCard>
      </div>

      {/* Pontos de Não Retorno */}
      <SectionCard title="Pontos de Não Retorno" number="4">
        <div className="space-y-2">
          {pontosNaoRetorno.map((p, i) => (
            <div key={i} className={`p-3 rounded border-l-4 ${i < 2 ? 'border-red-600 bg-red-50' : 'border-orange-500 bg-orange-50'}`}>
              <div className="flex items-center gap-2">
                <span className={`text-xs font-bold ${i < 2 ? 'text-red-600' : 'text-orange-600'}`}>
                  {i < 2 ? '🔴 CRÍTICO' : '🟡 ATENÇÃO'}
                </span>
              </div>
              <p className="text-[11px] mt-1">{p}</p>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
