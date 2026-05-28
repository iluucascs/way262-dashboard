import SectionCard from '../common/SectionCard';
import { alertasInteligentes, getTotalAlertasPorTipo } from '../../data/alertEngine';

const tipoAlertaColor: Record<string, { bg: string; border: string; text: string }> = {
  critico: { bg: 'bg-red-50', border: 'border-red-600', text: 'bg-red-600' },
  urgente: { bg: 'bg-orange-50', border: 'border-orange-500', text: 'bg-orange-500' },
  atencao: { bg: 'bg-yellow-50', border: 'border-yellow-500', text: 'bg-yellow-500' },
  info: { bg: 'bg-blue-50', border: 'border-blue-400', text: 'bg-blue-400' },
};

const categoriaLabels: Record<string, string> = {
  prazo: 'Prazo', fatorD: 'Fator D', risco: 'Risco', evidencia: 'Evidência',
  antt: 'ANTT', financeiro: 'Financeiro', operacional: 'Operacional', municipio: 'Município',
};

export default function PainelAlertas() {
  const totals = getTotalAlertasPorTipo();
  const naoLidos = alertasInteligentes.filter(a => !a.lido).length;

  return (
    <div className="space-y-4">
      <div className="bg-[#1a2744] text-white rounded-lg p-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold">PAINEL DE ALERTAS E PRIORIDADES – CONCESSÃO WAY-262</h2>
            <p className="text-sm text-gray-300 mt-1">Alertas inteligentes, ranking de criticidade e priorização automática</p>
          </div>
          <div className="flex gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-red-400">{totals.critico}</div>
              <div className="text-[9px] text-gray-400">CRÍTICOS</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-400">{totals.urgente}</div>
              <div className="text-[9px] text-gray-400">URGENTES</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-400">{totals.atencao}</div>
              <div className="text-[9px] text-gray-400">ATENÇÃO</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-400">{totals.info}</div>
              <div className="text-[9px] text-gray-400">INFO</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">{naoLidos}</div>
              <div className="text-[9px] text-gray-400">NÃO LIDOS</div>
            </div>
          </div>
        </div>
      </div>

      {/* All Alerts Sorted by Criticality */}
      <SectionCard title="Ranking de Alertas por Criticidade" number="1">
        <div className="space-y-2">
          {alertasInteligentes.sort((a, b) => b.scoreCriticidade - a.scoreCriticidade).map((a, idx) => {
            const colors = tipoAlertaColor[a.tipo];
            return (
              <div key={a.id} className={`p-3 rounded border-l-4 ${colors.border} ${colors.bg} ${!a.lido ? 'ring-1 ring-blue-300' : ''}`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-gray-500">#{idx + 1}</span>
                    <span className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded text-white ${colors.text}`}>{a.tipo}</span>
                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-gray-200 text-gray-600">{categoriaLabels[a.categoria]}</span>
                    {!a.lido && <span className="text-[9px] px-1.5 py-0.5 rounded bg-blue-500 text-white">NOVO</span>}
                  </div>
                  <div className="flex items-center gap-3 text-[9px] text-gray-500">
                    <span>Score: <b className="text-gray-700">{a.scoreCriticidade}</b></span>
                    <span>{a.responsavel}</span>
                    {a.prazoAcao && <span>Prazo: <b>{a.prazoAcao}</b></span>}
                  </div>
                </div>
                <div className="text-[12px] font-medium mt-1">{a.titulo}</div>
                <div className="text-[10px] text-gray-600 mt-0.5">{a.descricao}</div>
                <div className="text-[10px] text-blue-700 mt-1 font-medium">Ação sugerida: {a.acaoSugerida}</div>
              </div>
            );
          })}
        </div>
      </SectionCard>

      <div className="grid grid-cols-2 gap-4">
        <SectionCard title="Alertas por Categoria" number="2">
          <div className="space-y-2">
            {Object.entries(categoriaLabels).map(([key, label]) => {
              const count = alertasInteligentes.filter(a => a.categoria === key).length;
              const criticos = alertasInteligentes.filter(a => a.categoria === key && (a.tipo === 'critico' || a.tipo === 'urgente')).length;
              return (
                <div key={key} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                  <span className="text-xs font-medium">{label}</span>
                  <div className="flex items-center gap-2">
                    {criticos > 0 && <span className="text-[9px] px-1.5 py-0.5 rounded bg-red-100 text-red-700">{criticos} crítico(s)</span>}
                    <span className="text-xs font-bold">{count}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </SectionCard>

        <SectionCard title="Prioridades de Ação Imediata" number="3">
          <div className="space-y-2">
            {alertasInteligentes
              .filter(a => a.tipo === 'critico' || a.tipo === 'urgente')
              .sort((a, b) => b.scoreCriticidade - a.scoreCriticidade)
              .map((a, i) => (
                <div key={a.id} className="p-2 bg-gray-50 rounded border-l-3 border-red-500">
                  <div className="flex justify-between items-center">
                    <span className="text-[11px] font-bold">#{i + 1} {a.titulo.substring(0, 50)}...</span>
                    <span className="text-[9px] text-gray-500">{a.responsavel}</span>
                  </div>
                  <div className="text-[10px] text-blue-700 mt-0.5">{a.acaoSugerida}</div>
                </div>
              ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
