import { useState } from 'react';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import DashboardExecutivo from './components/panels/DashboardExecutivo';
import PainelMestre from './components/panels/PainelMestre';
import PainelObrigacoes from './components/panels/PainelObrigacoes';
import PainelCaminhoCritico from './components/panels/PainelCaminhoCritico';
import PainelRiscos from './components/panels/PainelRiscos';
import PainelFatorD from './components/panels/PainelFatorD';
import PainelReequilibrios from './components/panels/PainelReequilibrios';
import PainelANTT from './components/panels/PainelANTT';
import PainelMunicipios from './components/panels/PainelMunicipios';
import PainelInterferencias from './components/panels/PainelInterferencias';
import PainelMarginais from './components/panels/PainelMarginais';
import PainelTarifario from './components/panels/PainelTarifario';
import PainelObrigacoesOp from './components/panels/PainelObrigacoesOp';
import PainelEvidencias from './components/panels/PainelEvidencias';
import PainelAlteracoes from './components/panels/PainelAlteracoes';
import PainelDecisoes from './components/panels/PainelDecisoes';
import PainelPrecedentes from './components/panels/PainelPrecedentes';
import PainelAlertas from './components/panels/PainelAlertas';
import PainelConfiguracoes from './components/panels/PainelConfiguracoes';

const panelConfig: Record<string, { title: string; subtitle: string }> = {
  executivo: {
    title: 'DASHBOARD EXECUTIVO',
    subtitle: 'Centro de Inteligência Regulatória – Visão Diretoria – Concessão WAY-262',
  },
  mestre: {
    title: 'PAINEL MESTRE DE OBRIGAÇÕES E OBRAS',
    subtitle: 'Visão integrada de prazos, liberações, riscos e marcos contratuais – Concessão WAY-262',
  },
  obras: {
    title: 'OBRAS / PER – VISÃO GERAL E MARCOS',
    subtitle: 'Obrigações e marcos críticos, visão analítica de riscos',
  },
  caminhoCritico: {
    title: 'CAMINHO CRÍTICO',
    subtitle: 'LP → LI → DUP → Interferências → Projeto Executivo → Liberação → Obra',
  },
  riscos: {
    title: 'MATRIZ DE RISCOS REGULATÓRIOS',
    subtitle: 'Impacto, probabilidade, severidade, mitigação e tendência',
  },
  fatorD: {
    title: 'PAINEL FATOR D',
    subtitle: 'Obras afetadas, exposição tarifária, defesa regulatória e excludentes',
  },
  reequilibrios: {
    title: 'REEQUILÍBRIOS ECONÔMICO-FINANCEIROS',
    subtitle: 'Eventos, tese, valor estimado, impacto, status e estratégia',
  },
  antt: {
    title: 'PROCESSOS ANTT / SEI',
    subtitle: 'Acompanhamento regulatório, processos, ofícios e notas técnicas',
  },
  municipios: {
    title: 'MUNICÍPIOS / RELAÇÕES INSTITUCIONAIS',
    subtitle: 'Municípios críticos, dependências, reuniões e estratégia institucional',
  },
  interferencias: {
    title: 'INTERFERÊNCIAS',
    subtitle: 'Copasa, Cemig, fibra, drenagem – status, prazos e riscos',
  },
  marginais: {
    title: 'MARGINAIS / SEGMENTOS NÃO ARROLADOS',
    subtitle: 'Arrolamento, municipalização, integração funcional e risco de assunção',
  },
  tarifario: {
    title: 'TARIFA / ECONÔMICO-FINANCEIRO',
    subtitle: 'Tarifa, reajuste, Fator C/D, banda de demanda e impacto financeiro',
  },
  obrigacoesOp: {
    title: 'OBRIGAÇÕES OPERACIONAIS',
    subtitle: 'SAU, BSO, ambulância, guincho, pesagem, IRI, conectividade e monitoramento',
  },
  evidencias: {
    title: 'EVIDÊNCIAS',
    subtitle: 'Documentos, protocolos, atas, laudos, ofícios e status evidencial',
  },
  alteracoes: {
    title: 'ALTERAÇÕES CONTRATUAIS',
    subtitle: 'Termos aditivos, revisões, postergações, sandbox e seguros',
  },
  decisoes: {
    title: 'DECISÕES E HISTÓRICO',
    subtitle: 'Decisões, premissas, impactos, justificativas e trilha de auditoria',
  },
  precedentes: {
    title: 'PRECEDENTES REGULATÓRIOS E PREMISSAS',
    subtitle: 'Precedentes ANTT, TCU, concessões análogas e premissas contratuais',
  },
  alertas: {
    title: 'ALERTAS E PRIORIDADES',
    subtitle: 'Alertas inteligentes, ranking de criticidade e priorização automática',
  },
  configuracoes: {
    title: 'CONFIGURAÇÕES E PARÂMETROS',
    subtitle: 'Fatores, pesos, criticidade, regras de semáforo, fórmulas e RACI',
  },
};

function App() {
  const [activePanel, setActivePanel] = useState('executivo');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const config = panelConfig[activePanel] || panelConfig.executivo;

  const renderPanel = () => {
    switch (activePanel) {
      case 'executivo': return <DashboardExecutivo />;
      case 'mestre': return <PainelMestre />;
      case 'obras': return <PainelObrigacoes />;
      case 'caminhoCritico': return <PainelCaminhoCritico />;
      case 'riscos': return <PainelRiscos />;
      case 'fatorD': return <PainelFatorD />;
      case 'reequilibrios': return <PainelReequilibrios />;
      case 'antt': return <PainelANTT />;
      case 'municipios': return <PainelMunicipios />;
      case 'interferencias': return <PainelInterferencias />;
      case 'marginais': return <PainelMarginais />;
      case 'tarifario': return <PainelTarifario />;
      case 'obrigacoesOp': return <PainelObrigacoesOp />;
      case 'evidencias': return <PainelEvidencias />;
      case 'alteracoes': return <PainelAlteracoes />;
      case 'decisoes': return <PainelDecisoes />;
      case 'precedentes': return <PainelPrecedentes />;
      case 'alertas': return <PainelAlertas />;
      case 'configuracoes': return <PainelConfiguracoes />;
      default: return <DashboardExecutivo />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar
        activePanel={activePanel}
        onPanelChange={setActivePanel}
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      <main className={`flex-1 transition-all duration-300 ${sidebarCollapsed ? 'ml-16' : 'ml-60'}`}>
        <Header title={config.title} subtitle={config.subtitle} />
        <div className="p-4">
          {renderPanel()}
        </div>
      </main>
    </div>
  );
}

export default App;
