import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
} from 'recharts';
import SectionCard from '../common/SectionCard';
import RiskBadge from '../common/RiskBadge';
import { obrigacoesOperacionais } from '../../data/mockData';

const situacaoColor: Record<string, string> = {
  'OK': 'text-green-600', 'Atenção': 'text-orange-500', 'Crítico': 'text-red-600',
};

const slaData = obrigacoesOperacionais.map(o => ({
  name: o.servico.split('–')[0].trim().substring(0, 12),
  meta: parseFloat(o.metaContratual.replace(/[^\d.,]/g, '')) || 0,
  atual: parseFloat(o.desempenhoAtual.replace(/[^\d.,]/g, '')) || 0,
}));

export default function PainelObrigacoesOp() {
  const ok = obrigacoesOperacionais.filter(o => o.situacao === 'OK').length;
  const atencao = obrigacoesOperacionais.filter(o => o.situacao === 'Atenção').length;
  const critico = obrigacoesOperacionais.filter(o => o.situacao === 'Crítico').length;

  return (
    <div className="space-y-4">
      <div className="bg-[#1a2744] text-white rounded-lg p-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold">PAINEL DE OBRIGAÇÕES OPERACIONAIS – CONCESSÃO WAY-262</h2>
            <p className="text-sm text-gray-300 mt-1">SAU, BSO, ambulância, guincho, pesagem, IRI, conectividade e monitoramento</p>
          </div>
          <div className="flex gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400">{ok}</div>
              <div className="text-[9px] text-gray-400">OK</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-400">{atencao}</div>
              <div className="text-[9px] text-gray-400">ATENÇÃO</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-400">{critico}</div>
              <div className="text-[9px] text-gray-400">CRÍTICO</div>
            </div>
          </div>
        </div>
      </div>

      <SectionCard title="Obrigações Operacionais – Detalhamento" number="1">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr><th>Serviço</th><th>Indicador</th><th>Meta Contratual</th><th>Desempenho Atual</th><th>Situação</th><th>Risco</th><th>Resp.</th></tr>
            </thead>
            <tbody>
              {obrigacoesOperacionais.map((o, i) => (
                <tr key={i}>
                  <td className="text-[10px] font-medium max-w-[120px] truncate">{o.servico}</td>
                  <td className="text-[10px] max-w-[100px] truncate">{o.indicador}</td>
                  <td className="text-[10px] text-center font-bold">{o.metaContratual}</td>
                  <td className="text-[10px] text-center font-bold">{o.desempenhoAtual}</td>
                  <td>
                    <span className={`font-bold text-[10px] ${situacaoColor[o.situacao] || ''}`}>
                      {o.situacao === 'OK' && '🟢'}{o.situacao === 'Atenção' && '🟡'}{o.situacao === 'Crítico' && '🔴'}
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
      </SectionCard>

      <div className="grid grid-cols-2 gap-4">
        <SectionCard title="Desempenho vs Meta" number="2">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={slaData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" tick={{ fontSize: 9 }} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 9 }} width={80} />
              <Tooltip />
              <Bar dataKey="meta" fill="#94a3b8" name="Meta" />
              <Bar dataKey="atual" fill="#2563eb" name="Atual" />
            </BarChart>
          </ResponsiveContainer>
        </SectionCard>

        <SectionCard title="Ações Corretivas" number="3">
          <div className="space-y-2">
            {obrigacoesOperacionais.filter(o => o.situacao !== 'OK').map((o, i) => (
              <div key={i} className={`p-2 rounded border-l-4 ${o.situacao === 'Crítico' ? 'border-red-600 bg-red-50' : 'border-yellow-500 bg-yellow-50'}`}>
                <div className="flex justify-between items-center">
                  <span className="text-[11px] font-medium">{o.servico}</span>
                  <RiskBadge level={o.risco} />
                </div>
                <div className="text-[10px] text-gray-600 mt-0.5">
                  Meta: {o.metaContratual} | Atual: {o.desempenhoAtual}
                </div>
                <div className="text-[10px] text-gray-500">
                  {o.situacao === 'Crítico' ? 'Ação corretiva imediata necessária' : 'Monitorar e ajustar operação'}
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
