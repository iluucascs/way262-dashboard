import SectionCard from '../common/SectionCard';
import RiskBadge from '../common/RiskBadge';
import StatusBadge from '../common/StatusBadge';
import { municipiosCriticos, stakeholders } from '../../data/mockData';

const reunioesMunicipais = [
  { municipio: 'Sete Lagoas', data: '22/05/2025', pauta: 'Marginais urbanas e acessos', resultado: 'Sem acordo – nova rodada', status: 'Pendente', proximaReuniao: '05/06/2025' },
  { municipio: 'Paraopeba', data: '27/05/2025', pauta: 'Interferências e licenças', resultado: 'Alinhamento parcial', status: 'Em andamento', proximaReuniao: '10/06/2025' },
  { municipio: 'Betim', data: '15/05/2025', pauta: 'OAE e drenagem', resultado: 'Aprovações em análise', status: 'Aguardando', proximaReuniao: '-' },
  { municipio: 'Igarapé', data: '20/05/2025', pauta: 'Desapropriações e uso do solo', resultado: 'Acordo parcial', status: 'Em andamento', proximaReuniao: '12/06/2025' },
];

export default function PainelMunicipios() {
  return (
    <div className="space-y-4">
      <div className="bg-[#1a2744] text-white rounded-lg p-5">
        <h2 className="text-xl font-bold">PAINEL MUNICÍPIOS / RELAÇÕES INSTITUCIONAIS – CONCESSÃO WAY-262</h2>
        <p className="text-sm text-gray-300 mt-1">Municípios críticos, dependências, reuniões, conflitos e estratégia institucional</p>
      </div>

      <SectionCard title="Municípios Críticos" number="1">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr><th>Município</th><th>Principais Temas</th><th>Risco</th><th>Dependência</th><th>Estratégia</th><th>Próx. Ação</th></tr>
            </thead>
            <tbody>
              {municipiosCriticos.map((m, i) => (
                <tr key={i}>
                  <td className="font-bold text-blue-700">{m.municipio}</td>
                  <td className="text-[10px] max-w-[180px] truncate">{m.principaisTemas}</td>
                  <td><RiskBadge level={m.nivelRisco} /></td>
                  <td><RiskBadge level={m.dependencia} /></td>
                  <td className="text-[10px]">{m.estrategia}</td>
                  <td className="text-[10px]">{m.proximaAcao}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      <SectionCard title="Histórico de Reuniões Municipais" number="2">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr><th>Município</th><th>Data</th><th>Pauta</th><th>Resultado</th><th>Status</th><th>Próx. Reunião</th></tr>
            </thead>
            <tbody>
              {reunioesMunicipais.map((r, i) => (
                <tr key={i}>
                  <td className="font-medium text-[10px]">{r.municipio}</td>
                  <td className="text-[10px]">{r.data}</td>
                  <td className="text-[10px] max-w-[140px] truncate">{r.pauta}</td>
                  <td className="text-[10px] max-w-[120px] truncate">{r.resultado}</td>
                  <td><StatusBadge status={r.status} /></td>
                  <td className="text-[10px]">{r.proximaReuniao}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      <SectionCard title="Stakeholders Institucionais" number="3">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr><th>Órgão</th><th>Tema</th><th>Risco</th><th>Impacto</th><th>Resp.</th><th>Status</th><th>Próx. Ação</th></tr>
            </thead>
            <tbody>
              {stakeholders.filter(s => s.orgao.includes('Prefeitura') || s.orgao.includes('Comunidade') || s.orgao.includes('DNIT')).map((s, i) => (
                <tr key={i}>
                  <td className="font-medium text-[10px]">{s.orgao}</td>
                  <td className="text-[10px] max-w-[140px] truncate">{s.temaPrincipal}</td>
                  <td><RiskBadge level={s.nivelRisco} /></td>
                  <td className="text-[10px] max-w-[120px] truncate">{s.impactoConcessao}</td>
                  <td className="text-[10px]">{s.responsavel}</td>
                  <td><StatusBadge status={s.statusRelacionamento} /></td>
                  <td className="text-[10px] max-w-[100px] truncate">{s.proximaAcao}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </div>
  );
}
