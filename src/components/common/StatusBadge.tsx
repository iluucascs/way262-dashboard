interface StatusBadgeProps {
  status: string;
  size?: 'sm' | 'md';
}

const statusColors: Record<string, string> = {
  'Concluído': 'bg-green-500 text-white',
  'Concluida': 'bg-green-500 text-white',
  'Concluída': 'bg-green-500 text-white',
  'OK': 'bg-green-500 text-white',
  'Em andamento': 'bg-blue-500 text-white',
  'Em elaboração': 'bg-blue-400 text-white',
  'Em instrução': 'bg-orange-500 text-white',
  'Em análise': 'bg-yellow-500 text-white',
  'Em análise interna': 'bg-yellow-600 text-white',
  'Em negociação': 'bg-yellow-500 text-white',
  'Em estudo': 'bg-purple-500 text-white',
  'Em preparação': 'bg-indigo-500 text-white',
  'Em levantamento': 'bg-cyan-500 text-white',
  'Em acompanhamento': 'bg-blue-400 text-white',
  'Monitoramento': 'bg-teal-500 text-white',
  'Atrasado': 'bg-red-600 text-white',
  'Atrasado / Risco': 'bg-red-600 text-white',
  'Crítico': 'bg-red-600 text-white',
  'Atenção': 'bg-orange-500 text-white',
  'Não iniciado': 'bg-gray-400 text-white',
  'Dispensado': 'bg-gray-300 text-gray-600',
  'Planejado': 'bg-gray-400 text-white',
  'Parcial': 'bg-yellow-500 text-white',
  'Completa': 'bg-green-500 text-white',
  'Incompleta': 'bg-red-500 text-white',
  'Em assinatura': 'bg-blue-400 text-white',
  'Ativo': 'bg-green-500 text-white',
};

export default function StatusBadge({ status, size = 'sm' }: StatusBadgeProps) {
  const colorClass = statusColors[status] || 'bg-gray-400 text-white';
  const sizeClass = size === 'sm' ? 'px-2 py-0.5 text-[10px]' : 'px-3 py-1 text-xs';

  return (
    <span className={`inline-block rounded-full font-semibold whitespace-nowrap ${colorClass} ${sizeClass}`}>
      {status}
    </span>
  );
}
