interface RiskBadgeProps {
  level: string;
  variant?: 'dot' | 'badge';
}

const riskColors: Record<string, { bg: string; dot: string }> = {
  'Muito Alta': { bg: 'bg-red-600 text-white', dot: 'bg-red-600' },
  'Muito Alto': { bg: 'bg-red-600 text-white', dot: 'bg-red-600' },
  'Alta': { bg: 'bg-red-500 text-white', dot: 'bg-red-500' },
  'Alto': { bg: 'bg-red-500 text-white', dot: 'bg-red-500' },
  'Crítico': { bg: 'bg-red-700 text-white', dot: 'bg-red-700' },
  'Média': { bg: 'bg-orange-500 text-white', dot: 'bg-orange-500' },
  'Médio': { bg: 'bg-orange-500 text-white', dot: 'bg-orange-500' },
  'Baixa': { bg: 'bg-green-500 text-white', dot: 'bg-green-500' },
  'Baixo': { bg: 'bg-green-500 text-white', dot: 'bg-green-500' },
  'Muito Baixa': { bg: 'bg-green-400 text-white', dot: 'bg-green-400' },
};

export default function RiskBadge({ level, variant = 'badge' }: RiskBadgeProps) {
  const colors = riskColors[level] || { bg: 'bg-gray-400 text-white', dot: 'bg-gray-400' };

  if (variant === 'dot') {
    return (
      <span className="inline-flex items-center gap-1.5">
        <span className={`w-2.5 h-2.5 rounded-full ${colors.dot}`} />
        <span className="text-xs">{level}</span>
      </span>
    );
  }

  return (
    <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold ${colors.bg}`}>
      {level}
    </span>
  );
}
