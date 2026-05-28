import SectionCard from '../common/SectionCard';
import { parametrosConfig, raciExpandido } from '../../data/extraData';

const raciColors: Record<string, string> = {
  R: 'bg-blue-600 text-white',
  A: 'bg-green-600 text-white',
  C: 'bg-yellow-500 text-white',
  I: 'bg-gray-300 text-gray-700',
};

export default function PainelConfiguracoes() {
  const grupos = [...new Set(parametrosConfig.map(p => p.grupo))];

  return (
    <div className="space-y-4">
      <div className="bg-[#1a2744] text-white rounded-lg p-5">
        <h2 className="text-xl font-bold">CONFIGURAÇÕES E PARÂMETROS – CONCESSÃO WAY-262</h2>
        <p className="text-sm text-gray-300 mt-1">Fatores, pesos, criticidade, regras de semáforo, fórmulas e RACI</p>
      </div>

      {/* Parâmetros por Grupo */}
      {grupos.map(grupo => (
        <SectionCard key={grupo} title={`Parâmetros – ${grupo}`} number={grupo.substring(0, 3).toUpperCase()}>
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr><th>ID</th><th>Parâmetro</th><th>Valor</th><th>Unidade</th><th>Descrição</th><th>Editável</th></tr>
              </thead>
              <tbody>
                {parametrosConfig.filter(p => p.grupo === grupo).map(p => (
                  <tr key={p.id}>
                    <td className="font-bold text-[10px]">{p.id}</td>
                    <td className="text-[10px] font-medium">{p.parametro}</td>
                    <td className="text-center font-bold">{p.valor}</td>
                    <td className="text-[10px] text-center">{p.unidade}</td>
                    <td className="text-[10px] max-w-[200px] truncate">{p.descricao}</td>
                    <td className="text-center">{p.editavel ? '✏️' : '🔒'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>
      ))}

      {/* RACI Matrix */}
      <SectionCard title="Matriz RACI – Responsabilidades" number="RACI">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Atividade</th>
                <th>Engenharia</th>
                <th>Meio Ambiente</th>
                <th>Fundiário</th>
                <th>Jurídico</th>
                <th>Regulatório</th>
                <th>Implantação</th>
                <th>Financeiro</th>
                <th>Diretoria</th>
              </tr>
            </thead>
            <tbody>
              {raciExpandido.map(r => (
                <tr key={r.id}>
                  <td className="text-[10px] font-medium max-w-[180px] truncate">{r.atividade}</td>
                  {[r.engenharia, r.meioAmbiente, r.fundiario, r.juridico, r.regulatorio, r.implantacao, r.financeiro, r.diretoria].map((val, i) => (
                    <td key={i} className="text-center">
                      <span className={`inline-block w-6 h-6 rounded text-[10px] font-bold leading-6 text-center ${raciColors[val] || 'bg-gray-100 text-gray-400'}`}>
                        {val}
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex gap-4 mt-3 text-[9px]">
          <span className="flex items-center gap-1"><span className="w-4 h-4 rounded bg-blue-600 text-white text-center text-[9px] font-bold leading-4">R</span> Responsável</span>
          <span className="flex items-center gap-1"><span className="w-4 h-4 rounded bg-green-600 text-white text-center text-[9px] font-bold leading-4">A</span> Aprovador</span>
          <span className="flex items-center gap-1"><span className="w-4 h-4 rounded bg-yellow-500 text-white text-center text-[9px] font-bold leading-4">C</span> Consultado</span>
          <span className="flex items-center gap-1"><span className="w-4 h-4 rounded bg-gray-300 text-gray-700 text-center text-[9px] font-bold leading-4">I</span> Informado</span>
        </div>
      </SectionCard>

      {/* Regras de Semáforo */}
      <SectionCard title="Regras de Semáforo e Cálculos" number="SEM">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <h4 className="text-xs font-bold text-gray-600 mb-2">REGRAS DE SEMÁFORO</h4>
            <div className="space-y-2">
              {[
                { color: '🟢 Verde', regra: 'Dentro do prazo, sem riscos significativos' },
                { color: '🟡 Amarelo', regra: 'Atenção – menos de 90 dias para o prazo' },
                { color: '🔴 Vermelho', regra: 'Atraso ou risco crítico identificado' },
                { color: '⚪ Cinza', regra: 'Não iniciado ou dispensado' },
              ].map(s => (
                <div key={s.color} className="flex items-center gap-2 p-1.5 bg-gray-50 rounded text-[10px]">
                  <span className="font-bold w-24">{s.color}</span>
                  <span>{s.regra}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-xs font-bold text-gray-600 mb-2">FÓRMULAS IMPLEMENTADAS</h4>
            <div className="space-y-2 text-[10px]">
              {[
                'Score Risco = Probabilidade × Impacto',
                'Severidade = (Prob×0.4 + Imp×0.4 + Urg×0.2)',
                'Fator D = (Obras Atrasadas/Total×0.4) + ((1-Inv.Real/Prev)×0.4) + (Dias/365×0.2)',
                'Tarifa = P0 × (1+IPCA) × Fator C × (1-Fator D)',
                'Impacto Tarifário = Valor Pleito / Receita Anual × 100',
                'Criticidade = RiscoFD×0.35 + Atraso×0.25 + Dep×0.20 + Fin×0.20',
                'Completude = Completos / Total × 100',
              ].map((f, i) => (
                <div key={i} className="p-1.5 bg-blue-50 rounded font-mono">{f}</div>
              ))}
            </div>
          </div>
        </div>
      </SectionCard>
    </div>
  );
}
