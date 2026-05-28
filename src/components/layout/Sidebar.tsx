import {
  LayoutDashboard,
  ClipboardList,
  BarChart3,
  MapPin,
  Shield,
  Settings,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

interface SidebarProps {
  activePanel: string;
  onPanelChange: (panel: string) => void;
  collapsed: boolean;
  onToggle: () => void;
}

const menuItems = [
  { id: 'mestre', label: 'Painel Mestre', sublabel: 'Obrigações e Obras', icon: LayoutDashboard },
  { id: 'obrigacoes', label: 'Painel 1', sublabel: 'Obrigações e Marcos', icon: ClipboardList },
  { id: 'analitico', label: 'Painel 2', sublabel: 'Visão Analítica', icon: BarChart3 },
  { id: 'espacial', label: 'Painel 3', sublabel: 'Visão Espacial', icon: MapPin },
  { id: 'complementar1', label: 'Complementar', sublabel: 'Gestão de Riscos', icon: Shield },
  { id: 'complementar2', label: 'Complementar', sublabel: 'Gov. Completa', icon: Settings },
];

export default function Sidebar({ activePanel, onPanelChange, collapsed, onToggle }: SidebarProps) {
  return (
    <aside className={`fixed left-0 top-0 h-full bg-[#0f1729] text-white z-50 transition-all duration-300 flex flex-col ${collapsed ? 'w-16' : 'w-60'}`}>
      <div className="flex items-center justify-between p-4 border-b border-white/10">
        {!collapsed && (
          <div>
            <h1 className="text-lg font-bold tracking-tight">WAY-262</h1>
            <p className="text-[10px] text-gray-400 uppercase tracking-wider">Governança Regulatória</p>
          </div>
        )}
        <button onClick={onToggle} className="p-1 hover:bg-white/10 rounded">
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      <nav className="flex-1 py-2 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePanel === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onPanelChange(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors ${
                isActive
                  ? 'bg-blue-600/30 border-r-3 border-blue-400 text-white'
                  : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
              title={collapsed ? `${item.label} – ${item.sublabel}` : undefined}
            >
              <Icon size={20} className="shrink-0" />
              {!collapsed && (
                <div>
                  <div className="text-sm font-medium">{item.label}</div>
                  <div className="text-[10px] text-gray-500">{item.sublabel}</div>
                </div>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/10 text-[10px] text-gray-500">
        {!collapsed && (
          <>
            <p>Concessão BR-262/MG</p>
            <p>Contrato nº 3/2025</p>
          </>
        )}
      </div>
    </aside>
  );
}
