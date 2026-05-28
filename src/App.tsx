import { useState } from 'react';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import PainelMestre from './components/panels/PainelMestre';
import PainelObrigacoes from './components/panels/PainelObrigacoes';
import PainelComplementar1 from './components/panels/PainelComplementar1';
import PainelComplementar2 from './components/panels/PainelComplementar2';

const panelConfig: Record<string, { title: string; subtitle: string }> = {
  mestre: {
    title: 'PAINEL MESTRE DE OBRIGAÇÕES E OBRAS',
    subtitle: 'Visão integrada de prazos, liberações, riscos e marcos contratuais – Concessão WAY-262',
  },
  obrigacoes: {
    title: 'PAINÉIS 1/2/3 – VISÃO GERAL, ANALÍTICA E ESPACIAL',
    subtitle: 'Obrigações e marcos críticos, visão analítica de riscos, visão espacial e dependências',
  },
  analitico: {
    title: 'PAINEL 2 – VISÃO ANALÍTICA E DE RISCOS',
    subtitle: 'Caminho crítico, matriz de risco, reequilíbrio econômico-financeiro',
  },
  espacial: {
    title: 'PAINEL 3 – VISÃO ESPACIAL, DEPENDÊNCIAS E GOVERNANÇA',
    subtitle: 'Mapa de localização, dependências externas, trilha de responsabilidade (RACI)',
  },
  complementar1: {
    title: 'PAINÉIS COMPLEMENTARES – GOVERNANÇA REGULATÓRIA E GESTÃO DE RISCOS',
    subtitle: 'Pleitos, processos ANTT, stakeholders, municípios, evidências e radar executivo',
  },
  complementar2: {
    title: 'PAINÉIS COMPLEMENTARES – GOVERNANÇA REGULATÓRIA COMPLETA',
    subtitle: 'Obrigações operacionais, tarifa, poder concedente, alterações, seguros, decisões e riscos',
  },
};

function App() {
  const [activePanel, setActivePanel] = useState('mestre');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const config = panelConfig[activePanel] || panelConfig.mestre;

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
          {activePanel === 'mestre' && <PainelMestre />}
          {(activePanel === 'obrigacoes' || activePanel === 'analitico' || activePanel === 'espacial') && <PainelObrigacoes />}
          {activePanel === 'complementar1' && <PainelComplementar1 />}
          {activePanel === 'complementar2' && <PainelComplementar2 />}
        </div>
      </main>
    </div>
  );
}

export default App;
