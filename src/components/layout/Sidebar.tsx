import {
  LayoutDashboard,
  ClipboardList,
  BarChart3,
  MapPin,
  Shield,
  Settings,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
  DollarSign,
  Scale,
  Building2,
  Landmark,
  Zap,
  FileText,
  FileCheck2,
  Bell,
  History,
  BookOpen,
  Database,
  type LucideIcon,
} from 'lucide-react';

interface SidebarProps {
  activePanel: string;
  onPanelChange: (panel: string) => void;
  collapsed: boolean;
  onToggle: () => void;
}

interface MenuItem {
  id: string;
  label: string;
  sublabel: string;
  icon: LucideIcon;
  group?: string;
}

const menuItems: MenuItem[] = [
  { id: 'executivo', label: 'Dashboard Executivo', sublabel: 'Visão Diretoria', icon: LayoutDashboard, group: 'Executivo' },
  { id: 'mestre', label: 'Painel Mestre', sublabel: 'Obrigações e Obras', icon: Database, group: 'Base' },
  { id: 'obras', label: 'Obras / PER', sublabel: 'Visão Geral', icon: ClipboardList, group: 'Operacional' },
  { id: 'caminhoCritico', label: 'Caminho Crítico', sublabel: 'LP/LI/DUP/Prazos', icon: BarChart3, group: 'Operacional' },
  { id: 'riscos', label: 'Riscos Regulatórios', sublabel: 'Matriz e Heatmap', icon: AlertTriangle, group: 'Regulatório' },
  { id: 'fatorD', label: 'Fator D', sublabel: 'Exposição Tarifária', icon: DollarSign, group: 'Regulatório' },
  { id: 'reequilibrios', label: 'Reequilíbrios', sublabel: 'Pleitos e Teses', icon: Scale, group: 'Regulatório' },
  { id: 'antt', label: 'ANTT / SEI', sublabel: 'Processos', icon: Landmark, group: 'Regulatório' },
  { id: 'municipios', label: 'Municípios', sublabel: 'Relações Institucionais', icon: Building2, group: 'Institucional' },
  { id: 'interferencias', label: 'Interferências', sublabel: 'Copasa/Cemig/Util.', icon: Zap, group: 'Operacional' },
  { id: 'marginais', label: 'Marginais', sublabel: 'Seg. Não Arrolados', icon: MapPin, group: 'Regulatório' },
  { id: 'tarifario', label: 'Tarifa / Financeiro', sublabel: 'Econômico-Financeiro', icon: DollarSign, group: 'Financeiro' },
  { id: 'obrigacoesOp', label: 'Obrigações Operac.', sublabel: 'SAU/BSO/SLA', icon: Shield, group: 'Operacional' },
  { id: 'evidencias', label: 'Evidências', sublabel: 'Docs e Controle', icon: FileCheck2, group: 'Governança' },
  { id: 'alteracoes', label: 'Alterações Contrat.', sublabel: 'TAs e Revisões', icon: FileText, group: 'Governança' },
  { id: 'decisoes', label: 'Decisões / Auditoria', sublabel: 'Histórico e Log', icon: History, group: 'Governança' },
  { id: 'precedentes', label: 'Precedentes', sublabel: 'ANTT/TCU/Premissas', icon: BookOpen, group: 'Governança' },
  { id: 'alertas', label: 'Alertas', sublabel: 'Prioridades', icon: Bell, group: 'Executivo' },
  { id: 'configuracoes', label: 'Configurações', sublabel: 'Parâmetros/RACI', icon: Settings, group: 'Sistema' },
];

const groupColors: Record<string, string> = {
  'Executivo': 'border-blue-400',
  'Base': 'border-cyan-400',
  'Operacional': 'border-green-400',
  'Regulatório': 'border-red-400',
  'Institucional': 'border-purple-400',
  'Financeiro': 'border-yellow-400',
  'Governança': 'border-orange-400',
  'Sistema': 'border-gray-400',
};

const firstInGroup = new Set<string>();
(() => {
  const seen = new Set<string>();
  for (const item of menuItems) {
    if (item.group && !seen.has(item.group)) {
      seen.add(item.group);
      firstInGroup.add(item.id);
    }
  }
})();

export default function Sidebar({ activePanel, onPanelChange, collapsed, onToggle }: SidebarProps) {
  return (
    <aside className={`fixed left-0 top-0 h-full bg-[#0f1729] text-white z-50 transition-all duration-300 flex flex-col ${collapsed ? 'w-16' : 'w-60'}`}>
      <div className="flex items-center justify-between p-4 border-b border-white/10">
        {!collapsed && (
          <div>
            <h1 className="text-lg font-bold tracking-tight">WAY-262</h1>
            <p className="text-[9px] text-gray-400 uppercase tracking-wider">Centro de Inteligência Regulatória</p>
          </div>
        )}
        <button onClick={onToggle} className="p-1 hover:bg-white/10 rounded">
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      <nav className="flex-1 py-1 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePanel === item.id;
          const showGroupHeader = !collapsed && item.group && firstInGroup.has(item.id);
          const groupBorder = item.group ? groupColors[item.group] || 'border-gray-400' : '';

          return (
            <div key={item.id}>
              {showGroupHeader && (
                <div className="px-4 pt-2 pb-0.5">
                  <span className="text-[8px] uppercase tracking-wider text-gray-500 font-bold">{item.group}</span>
                </div>
              )}
              <button
                onClick={() => onPanelChange(item.id)}
                className={`w-full flex items-center gap-2.5 px-3 py-2 text-left transition-colors border-l-2 ${
                  isActive
                    ? `bg-blue-600/30 ${groupBorder} text-white`
                    : `border-transparent text-gray-400 hover:bg-white/5 hover:text-white`
                }`}
                title={collapsed ? `${item.label} – ${item.sublabel}` : undefined}
              >
                <Icon size={16} className="shrink-0" />
                {!collapsed && (
                  <div className="min-w-0">
                    <div className="text-[11px] font-medium truncate">{item.label}</div>
                    <div className="text-[8px] text-gray-500 truncate">{item.sublabel}</div>
                  </div>
                )}
              </button>
            </div>
          );
        })}
      </nav>

      <div className="p-3 border-t border-white/10 text-[9px] text-gray-500">
        {!collapsed && (
          <>
            <p>Concessão BR-262/MG</p>
            <p>Contrato nº 3/2025</p>
            <p className="mt-1 text-[8px] text-gray-600">v2.0 – Centro de Inteligência</p>
          </>
        )}
      </div>
    </aside>
  );
}
