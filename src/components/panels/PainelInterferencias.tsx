import SectionCard from '../common/SectionCard';
import StatusBadge from '../common/StatusBadge';
import RiskBadge from '../common/RiskBadge';
import { interferenciasData } from '../../data/extraData';

const custoTotal = interferenciasData.reduce((a, i) => a + Number(i.custoEstimado.replace(/\./g, '')), 0);

export default function PainelInterferencias() {
  return (
    <div className="space-y-4">
      <div className="bg-[#1a2744] text-white rounded-lg p-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold">PAINEL DE INTERFERÊNCIAS – CONCESSÃO WAY-262</h2>
            <p className="text-sm text-gray-300 mt-1">Copasa, Cemig, fibra, drenagem, utilidades – status, prazos e riscos</p>
          </div>
          <div className="flex gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-400">{interferenciasData.length}</div>
              <div className="text-[9px] text-gray-400">INTERFERÊNCIAS</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-400">{interferenciasData.filter(i => i.criticidade === 'Muito Alta' || i.criticidade === 'Alta').length}</div>
              <div className="text-[9px] text-gray-400">CRÍTICAS</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-400">R$ {(custoTotal / 1000000).toFixed(1)} MM</div>
              <div className="text-[9px] text-gray-400">CUSTO ESTIMADO</div>
            </div>
          </div>
        </div>
      </div>

      <SectionCard title="Interferências Detalhadas" number="1">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th><th>Concessionária</th><th>Tipo</th><th>Trecho</th><th>Obra Impactada</th>
                <th>Status</th><th>Prazo</th><th>Criticidade</th><th>Impacto</th><th>Custo Est.</th>
                <th>Resp.</th><th>Evidência</th>
              </tr>
            </thead>
            <tbody>
              {interferenciasData.map(i => (
                <tr key={i.id}>
                  <td className="font-bold text-blue-700">{i.id}</td>
                  <td className="font-medium text-[10px]">{i.concessionaria}</td>
                  <td className="text-[10px] max-w-[100px] truncate">{i.tipo}</td>
                  <td className="text-[10px]">{i.trecho}</td>
                  <td className="text-[10px]">{i.obraImpactada}</td>
                  <td><StatusBadge status={i.status} /></td>
                  <td className="text-[10px]">{i.prazo}</td>
                  <td><RiskBadge level={i.criticidade} /></td>
                  <td className="text-[10px] max-w-[100px] truncate">{i.impactoObra}</td>
                  <td className="text-right text-[10px]">R$ {Number(i.custoEstimado.replace(/\./g, '')).toLocaleString('pt-BR')}</td>
                  <td className="text-[10px]">{i.responsavel}</td>
                  <td><StatusBadge status={i.evidencia} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      <div className="grid grid-cols-2 gap-4">
        <SectionCard title="Por Concessionária" number="2">
          <div className="space-y-2">
            {['COPASA', 'CEMIG', 'Fibra Óptica (Operadoras)', 'Prefeitura (Drenagem)'].map(c => {
              const items = interferenciasData.filter(i => i.concessionaria === c);
              const custo = items.reduce((a, i) => a + Number(i.custoEstimado.replace(/\./g, '')), 0);
              return (
                <div key={c} className="p-2 bg-gray-50 rounded flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold">{c}</div>
                    <div className="text-[10px] text-gray-500">{items.length} interferência(s)</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-bold">R$ {(custo / 1000000).toFixed(1)} MM</div>
                    <div className="text-[10px] text-gray-500">
                      {items.filter(i => i.criticidade === 'Muito Alta' || i.criticidade === 'Alta').length} crítica(s)
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </SectionCard>

        <SectionCard title="Impacto no Cronograma" number="3">
          <div className="space-y-2">
            {interferenciasData.filter(i => i.impactoObra !== '-').map(i => (
              <div key={i.id} className={`p-2 rounded border-l-4 ${
                i.criticidade === 'Muito Alta' ? 'border-red-600 bg-red-50' :
                i.criticidade === 'Alta' ? 'border-orange-500 bg-orange-50' :
                'border-yellow-500 bg-yellow-50'
              }`}>
                <div className="flex justify-between items-center">
                  <span className="text-[11px] font-medium">{i.obraImpactada}</span>
                  <RiskBadge level={i.criticidade} />
                </div>
                <div className="text-[10px] text-gray-600 mt-0.5">{i.concessionaria}: {i.impactoObra}</div>
                <div className="text-[10px] text-gray-500">Prazo: {i.prazo}</div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
