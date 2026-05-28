// ============ ALERT ENGINE - Intelligent Alerts & Predictions ============

export interface AlertaInteligente {
  id: string;
  tipo: 'critico' | 'urgente' | 'atencao' | 'info';
  categoria: 'prazo' | 'fatorD' | 'risco' | 'evidencia' | 'antt' | 'financeiro' | 'operacional' | 'municipio';
  titulo: string;
  descricao: string;
  entidadeId: string;
  modulo: string;
  dataGeracao: string;
  prazoAcao?: string;
  responsavel: string;
  acaoSugerida: string;
  lido: boolean;
  scoreCriticidade: number;
}

export const alertasInteligentes: AlertaInteligente[] = [
  {
    id: 'ALT-001', tipo: 'critico', categoria: 'prazo',
    titulo: 'PONTO DE NÃO RETORNO – LI Marginal Sete Lagoas',
    descricao: 'A data-limite para obtenção da LI está em 15 dias. Sem LI, o marco Ano 4 (2027) será descumprido com risco direto de Fator D.',
    entidadeId: '001', modulo: 'Obras', dataGeracao: '2025-05-28',
    prazoAcao: '15/06/2025', responsavel: 'Meio Ambiente',
    acaoSugerida: 'Escalar urgência ao órgão ambiental e agendar reunião com secretário',
    lido: false, scoreCriticidade: 9.5,
  },
  {
    id: 'ALT-002', tipo: 'critico', categoria: 'fatorD',
    titulo: 'Exposição Fator D acumulada acima do limite',
    descricao: 'A exposição acumulada de Fator D atingiu R$ 236,4 MM. 8 obras atrasadas contribuem para este valor.',
    entidadeId: 'FD-2025', modulo: 'Fator D', dataGeracao: '2025-05-28',
    responsavel: 'Regulatório',
    acaoSugerida: 'Protocolar defesa com evidências de excludentes para todas as 8 obras',
    lido: false, scoreCriticidade: 9.0,
  },
  {
    id: 'ALT-003', tipo: 'urgente', categoria: 'prazo',
    titulo: 'DUP km 410 (Passarela) – Risco de Judicialização',
    descricao: 'Negociação amigável esgotada. DUP em risco de judicialização, impactando prazo de 6-12 meses.',
    entidadeId: '006', modulo: 'Obras', dataGeracao: '2025-05-27',
    prazoAcao: '10/06/2025', responsavel: 'Fundiário',
    acaoSugerida: 'Iniciar procedimento de desapropriação judicial e comunicar ANTT',
    lido: false, scoreCriticidade: 8.5,
  },
  {
    id: 'ALT-004', tipo: 'urgente', categoria: 'antt',
    titulo: 'Processo SEI – Disputa Fator D vence em 30 dias',
    descricao: 'O prazo para apresentação de memoriais e evidências no processo de disputa do Fator D 2024 vence em 31/08/2025.',
    entidadeId: 'P03', modulo: 'ANTT', dataGeracao: '2025-05-28',
    prazoAcao: '31/08/2025', responsavel: 'Regulatório',
    acaoSugerida: 'Consolidar evidências documentais e preparar memorial técnico-jurídico',
    lido: false, scoreCriticidade: 8.0,
  },
  {
    id: 'ALT-005', tipo: 'atencao', categoria: 'risco',
    titulo: 'Interferências Copasa km 518 – Atraso progressivo',
    descricao: 'Tendência de atraso identificada. Previsão de impacto no cronograma de 4 meses se não resolvido.',
    entidadeId: '002', modulo: 'Interferências', dataGeracao: '2025-05-26',
    prazoAcao: '30/06/2025', responsavel: 'Implantação',
    acaoSugerida: 'Reunião de escalação com diretoria Copasa e notificação formal',
    lido: true, scoreCriticidade: 7.5,
  },
  {
    id: 'ALT-006', tipo: 'atencao', categoria: 'operacional',
    titulo: 'Guincho – SLA acima do limite contratual',
    descricao: 'Tempo médio de resposta do guincho (27,1 min) excede meta contratual (≤ 25 min). Risco de penalidade.',
    entidadeId: 'OP-004', modulo: 'Obrigações', dataGeracao: '2025-05-25',
    responsavel: 'Operações',
    acaoSugerida: 'Revisar posicionamento de bases e avaliar necessidade de equipe adicional',
    lido: true, scoreCriticidade: 6.5,
  },
  {
    id: 'ALT-007', tipo: 'atencao', categoria: 'municipio',
    titulo: 'Reunião Prefeitura Sete Lagoas – Pendência crítica',
    descricao: 'Reunião agendada para 22/05 não resultou em acordo. Nova rodada necessária para avançar marginais.',
    entidadeId: 'MUN-001', modulo: 'Municípios', dataGeracao: '2025-05-23',
    prazoAcao: '05/06/2025', responsavel: 'Institucional',
    acaoSugerida: 'Agendar nova reunião com secretário de obras e apresentar proposta revisada',
    lido: true, scoreCriticidade: 6.0,
  },
  {
    id: 'ALT-008', tipo: 'atencao', categoria: 'evidencia',
    titulo: 'Evidências incompletas – 3 pleitos sem documentação',
    descricao: 'Os pleitos P02, P04 e P05 possuem documentação evidencial incompleta para defesa junto à ANTT.',
    entidadeId: 'EV-GEN', modulo: 'Evidências', dataGeracao: '2025-05-22',
    responsavel: 'Regulatório',
    acaoSugerida: 'Solicitar documentos pendentes às áreas responsáveis e consolidar pasta SharePoint',
    lido: false, scoreCriticidade: 5.5,
  },
  {
    id: 'ALT-009', tipo: 'info', categoria: 'financeiro',
    titulo: 'Seguro RC com vencimento em 60 dias',
    descricao: 'Seguro de Responsabilidade Civil vence em 15/03/2025. Necessário iniciar renovação.',
    entidadeId: 'SEG-003', modulo: 'Seguros', dataGeracao: '2025-05-20',
    prazoAcao: '15/07/2025', responsavel: 'Financeiro',
    acaoSugerida: 'Iniciar cotação para renovação com pelo menos 3 seguradoras',
    lido: true, scoreCriticidade: 4.0,
  },
  {
    id: 'ALT-010', tipo: 'info', categoria: 'prazo',
    titulo: 'Revisão Ordinária – Preparação para Ano 6',
    descricao: 'A Revisão Ordinária está prevista para o Ano 6 (2028). Necessário iniciar preparação com 18 meses de antecedência.',
    entidadeId: 'REV-01', modulo: 'Tarifa', dataGeracao: '2025-05-18',
    prazoAcao: '06/2027', responsavel: 'Regulatório',
    acaoSugerida: 'Iniciar levantamento de dados e contratação de consultoria especializada',
    lido: true, scoreCriticidade: 3.5,
  },
];

export function getAlertasPorTipo(tipo: AlertaInteligente['tipo']): AlertaInteligente[] {
  return alertasInteligentes.filter(a => a.tipo === tipo).sort((a, b) => b.scoreCriticidade - a.scoreCriticidade);
}

export function getAlertasNaoLidos(): AlertaInteligente[] {
  return alertasInteligentes.filter(a => !a.lido).sort((a, b) => b.scoreCriticidade - a.scoreCriticidade);
}

export function getAlertasPorCategoria(categoria: AlertaInteligente['categoria']): AlertaInteligente[] {
  return alertasInteligentes.filter(a => a.categoria === categoria).sort((a, b) => b.scoreCriticidade - a.scoreCriticidade);
}

export function getTotalAlertasPorTipo(): Record<string, number> {
  return {
    critico: alertasInteligentes.filter(a => a.tipo === 'critico').length,
    urgente: alertasInteligentes.filter(a => a.tipo === 'urgente').length,
    atencao: alertasInteligentes.filter(a => a.tipo === 'atencao').length,
    info: alertasInteligentes.filter(a => a.tipo === 'info').length,
  };
}
