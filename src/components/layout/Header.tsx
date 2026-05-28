import { Bell, Calendar, RefreshCw } from 'lucide-react';

interface HeaderProps {
  title: string;
  subtitle: string;
}

export default function Header({ title, subtitle }: HeaderProps) {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-40">
      <div>
        <h1 className="text-xl font-bold text-[#1a2744]">{title}</h1>
        <p className="text-xs text-gray-500">{subtitle}</p>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <Calendar size={14} />
          <span>Atualizado em: {new Date().toLocaleDateString('pt-BR')}</span>
        </div>
        <button className="p-2 hover:bg-gray-100 rounded-full" title="Atualizar">
          <RefreshCw size={16} className="text-gray-500" />
        </button>
        <button className="p-2 hover:bg-gray-100 rounded-full relative" title="Notificações">
          <Bell size={16} className="text-gray-500" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
        </button>
      </div>
    </header>
  );
}
