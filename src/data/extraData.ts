// ============ EXTRA DATA - Additional panels data ============

// --- Interferências ---
export interface Interferencia {
  id: string;
  concessionaria: string;
  tipo: string;
  trecho: string;
  obraImpactada: string;
  status: string;
  prazo: string;
  criticidade: string;
  responsavel: string;
  impactoObra: string;
  custoEstimado: string;
  evidencia: string;
}

export const interferenciasData: Interferencia[] = [
  { id: 'INT-001', concessionaria: 'COPASA', tipo: 'Rede de água/esgoto', trecho: 'km 518+200 – 518+600', obraImpactada: 'Retorno km 518', status: 'Em andamento', prazo: '30/06/2025', criticidade: 'Muito Alta', responsavel: 'Implantação', impactoObra: 'Atraso de 4 meses', custoEstimado: '2.800.000', evidencia: 'Parcial' },
  { id: 'INT-002', concessionaria: 'CEMIG', tipo: 'Rede elétrica AT', trecho: 'km 470+500 – 471+000', obraImpactada: 'Marginal Sete Lagoas', status: 'Em negociação', prazo: '15/07/2025', criticidade: 'Alta', responsavel: 'Implantação', impactoObra: 'Atraso de 3 meses', custoEstimado: '1.500.000', evidencia: 'Incompleta' },
  { id: 'INT-003', concessionaria: 'COPASA', tipo: 'Adutora', trecho: 'km 350+300 – 350+600', obraImpactada: 'Macrodrenagem Córrego Y', status: 'Não iniciado', prazo: '30/09/2025', criticidade: 'Média', responsavel: 'Implantação', impactoObra: 'Atraso potencial 2 meses', custoEstimado: '950.000', evidencia: 'Não iniciado' },
  { id: 'INT-004', concessionaria: 'Fibra Óptica (Operadoras)', tipo: 'Dutos e cabos', trecho: 'km 300+000 – 310+000', obraImpactada: 'Restauração km 300-310', status: 'Concluído', prazo: '-', criticidade: 'Baixa', responsavel: 'Implantação', impactoObra: '-', custoEstimado: '320.000', evidencia: 'Completa' },
  { id: 'INT-005', concessionaria: 'CEMIG', tipo: 'Iluminação pública', trecho: 'km 123+400 – 123+680', obraImpactada: 'Viaduto X', status: 'Em levantamento', prazo: '30/08/2025', criticidade: 'Média', responsavel: 'Implantação', impactoObra: 'Atraso potencial 1 mês', custoEstimado: '680.000', evidencia: 'Parcial' },
  { id: 'INT-006', concessionaria: 'Prefeitura (Drenagem)', tipo: 'Drenagem pluvial', trecho: 'km 470+800 – 472+000', obraImpactada: 'Marginal Sete Lagoas', status: 'Em análise', prazo: '15/08/2025', criticidade: 'Alta', responsavel: 'Implantação', impactoObra: 'Dependência direta', custoEstimado: '1.200.000', evidencia: 'Parcial' },
];

// --- Precedentes Regulatórios ---
export interface Precedente {
  id: string;
  origem: string;
  referencia: string;
  tema: string;
  decisao: string;
  aplicabilidade: string;
  teseAssociada: string;
  concessaoReferencia: string;
  dataDecisao: string;
  relevancia: string;
}

export const precedentesData: Precedente[] = [
  { id: 'PREC-001', origem: 'ANTT', referencia: 'Delib. nº 1.234/2023', tema: 'Excludente de Fator D por atraso de LI', decisao: 'Reconhecido excludente por demora do órgão ambiental estadual', aplicabilidade: 'Alta', teseAssociada: 'Atraso LI – Marginal Sete Lagoas', concessaoReferencia: 'Eco-101 / ViaBahia', dataDecisao: '15/08/2023', relevancia: 'Muito Alta' },
  { id: 'PREC-002', origem: 'TCU', referencia: 'Acórdão 2.567/2022', tema: 'Reequilíbrio por interferências de terceiros', decisao: 'Determinou ANTT analisar pleito de reequilíbrio', aplicabilidade: 'Alta', teseAssociada: 'Interferências Copasa km 518', concessaoReferencia: 'Autopista Litoral Sul', dataDecisao: '10/11/2022', relevancia: 'Alta' },
  { id: 'PREC-003', origem: 'ANTT', referencia: 'NT nº 456/2024/GEGIR', tema: 'Desapropriações acima do previsto', decisao: 'Aceitou reequilíbrio por custos fundiários excedentes', aplicabilidade: 'Média', teseAssociada: 'Desapropriação km 410', concessaoReferencia: 'CCR NovaDutra', dataDecisao: '22/03/2024', relevancia: 'Alta' },
  { id: 'PREC-004', origem: 'TCU', referencia: 'Acórdão 890/2024', tema: 'Banda de demanda e compartilhamento de risco', decisao: 'Validou mecanismo de compartilhamento fora da banda', aplicabilidade: 'Média', teseAssociada: 'Tarifa / Banda de demanda', concessaoReferencia: 'Concessões 5ª rodada', dataDecisao: '05/06/2024', relevancia: 'Média' },
  { id: 'PREC-005', origem: 'ANTT', referencia: 'Resolução nº 5.893/2023', tema: 'Obrigações operacionais – flexibilização de SLA', decisao: 'Autorizada flexibilização temporária durante obras', aplicabilidade: 'Alta', teseAssociada: 'SLA durante obras PER', concessaoReferencia: 'Geral (norma)', dataDecisao: '18/12/2023', relevancia: 'Média' },
  { id: 'PREC-006', origem: 'ANTT', referencia: 'Delib. nº 789/2024', tema: 'Segmentos não arrolados e assunção tácita', decisao: 'Reconheceu direito a reequilíbrio por assunção de segmentos', aplicabilidade: 'Muito Alta', teseAssociada: 'Marginais não arroladas', concessaoReferencia: 'Concessão BR-040/MG', dataDecisao: '30/01/2024', relevancia: 'Muito Alta' },
];

// --- Premissas Contratuais ---
export interface Premissa {
  id: string;
  categoria: string;
  premissaOriginal: string;
  situacaoAtual: string;
  desvio: string;
  impactoRegulatorio: string;
  potencialReequilibrio: boolean;
  impactoTarifario: string;
  status: string;
}

export const premissasData: Premissa[] = [
  { id: 'PM-001', categoria: 'Tráfego', premissaOriginal: 'Crescimento de 3,5% a.a.', situacaoAtual: 'Crescimento de 2,1% a.a.', desvio: '-1,4 p.p.', impactoRegulatorio: 'Banda de demanda pode ser acionada', potencialReequilibrio: true, impactoTarifario: 'Compartilhamento negativo', status: 'Atenção' },
  { id: 'PM-002', categoria: 'Ambiental', premissaOriginal: 'LP obtida em 12 meses', situacaoAtual: 'LP obtida em 18 meses (média)', desvio: '+6 meses', impactoRegulatorio: 'Atraso em cadeia nas obras', potencialReequilibrio: true, impactoTarifario: 'Fator D', status: 'Crítico' },
  { id: 'PM-003', categoria: 'Fundiário', premissaOriginal: 'Custo médio desapropriação: R$ 50/m²', situacaoAtual: 'Custo real: R$ 85/m²', desvio: '+70%', impactoRegulatorio: 'Custo acima do previsto', potencialReequilibrio: true, impactoTarifario: 'CAPEX adicional', status: 'Atenção' },
  { id: 'PM-004', categoria: 'Operacional', premissaOriginal: '3 BSOs até Ano 3', situacaoAtual: '2 BSOs implantadas', desvio: '-1 BSO', impactoRegulatorio: 'Risco de penalidade', potencialReequilibrio: false, impactoTarifario: '-', status: 'Atenção' },
  { id: 'PM-005', categoria: 'Regulatória', premissaOriginal: 'Fator D = 0 até Ano 3', situacaoAtual: 'Fator D = 0,03', desvio: '+0,03', impactoRegulatorio: 'Desconto tarifário aplicado', potencialReequilibrio: true, impactoTarifario: '-R$ 7,1 MM/ano', status: 'Crítico' },
  { id: 'PM-006', categoria: 'Modelagem', premissaOriginal: 'CAPEX total: R$ 2,3 bi', situacaoAtual: 'CAPEX estimado: R$ 2,65 bi', desvio: '+R$ 350 MM (+15%)', impactoRegulatorio: 'Impacto no fluxo de caixa', potencialReequilibrio: true, impactoTarifario: 'Revisão ordinária', status: 'Atenção' },
];

// --- RACI Expandido ---
export interface RACIEntry {
  id: string;
  atividade: string;
  engenharia: string;
  meioAmbiente: string;
  fundiario: string;
  juridico: string;
  regulatorio: string;
  implantacao: string;
  financeiro: string;
  diretoria: string;
}

export const raciExpandido: RACIEntry[] = [
  { id: 'RACI-01', atividade: 'Licenciamento Ambiental (LP/LI)', engenharia: 'C', meioAmbiente: 'R', fundiario: 'I', juridico: 'I', regulatorio: 'A', implantacao: 'I', financeiro: 'I', diretoria: 'I' },
  { id: 'RACI-02', atividade: 'DUP / Desapropriação', engenharia: 'I', meioAmbiente: 'I', fundiario: 'R', juridico: 'A', regulatorio: 'C', implantacao: 'I', financeiro: 'C', diretoria: 'I' },
  { id: 'RACI-03', atividade: 'Interferências (Copasa/Cemig)', engenharia: 'R', meioAmbiente: 'I', fundiario: 'C', juridico: 'I', regulatorio: 'A', implantacao: 'R', financeiro: 'I', diretoria: 'I' },
  { id: 'RACI-04', atividade: 'Projeto Executivo', engenharia: 'R', meioAmbiente: 'C', fundiario: 'I', juridico: 'I', regulatorio: 'C', implantacao: 'A', financeiro: 'I', diretoria: 'I' },
  { id: 'RACI-05', atividade: 'Liberação Frente de Obra', engenharia: 'R', meioAmbiente: 'C', fundiario: 'C', juridico: 'I', regulatorio: 'A', implantacao: 'R', financeiro: 'I', diretoria: 'I' },
  { id: 'RACI-06', atividade: 'Acompanhamento Fator D', engenharia: 'I', meioAmbiente: 'I', fundiario: 'I', juridico: 'C', regulatorio: 'R', implantacao: 'I', financeiro: 'C', diretoria: 'A' },
  { id: 'RACI-07', atividade: 'Pleitos de Reequilíbrio', engenharia: 'C', meioAmbiente: 'C', fundiario: 'C', juridico: 'R', regulatorio: 'A', implantacao: 'I', financeiro: 'R', diretoria: 'A' },
  { id: 'RACI-08', atividade: 'Processos ANTT/SEI', engenharia: 'I', meioAmbiente: 'I', fundiario: 'I', juridico: 'C', regulatorio: 'R', implantacao: 'I', financeiro: 'I', diretoria: 'I' },
  { id: 'RACI-09', atividade: 'Relações Municipais', engenharia: 'C', meioAmbiente: 'I', fundiario: 'C', juridico: 'I', regulatorio: 'R', implantacao: 'C', financeiro: 'I', diretoria: 'A' },
  { id: 'RACI-10', atividade: 'Gestão de Seguros', engenharia: 'I', meioAmbiente: 'I', fundiario: 'I', juridico: 'C', regulatorio: 'I', implantacao: 'I', financeiro: 'R', diretoria: 'A' },
  { id: 'RACI-11', atividade: 'Obrigações Operacionais (SAU/BSO)', engenharia: 'I', meioAmbiente: 'I', fundiario: 'I', juridico: 'I', regulatorio: 'C', implantacao: 'I', financeiro: 'I', diretoria: 'A' },
  { id: 'RACI-12', atividade: 'Gestão de Evidências', engenharia: 'C', meioAmbiente: 'C', fundiario: 'C', juridico: 'C', regulatorio: 'R', implantacao: 'C', financeiro: 'I', diretoria: 'I' },
];

// --- Configurações e Parâmetros ---
export interface Parametro {
  id: string;
  grupo: string;
  parametro: string;
  valor: string;
  unidade: string;
  descricao: string;
  editavel: boolean;
}

export const parametrosConfig: Parametro[] = [
  { id: 'CFG-001', grupo: 'Risco', parametro: 'Peso Risco Fator D', valor: '0.35', unidade: 'fator', descricao: 'Peso do risco de Fator D no cálculo consolidado', editavel: true },
  { id: 'CFG-002', grupo: 'Risco', parametro: 'Peso Risco Ambiental', valor: '0.20', unidade: 'fator', descricao: 'Peso do risco ambiental no cálculo consolidado', editavel: true },
  { id: 'CFG-003', grupo: 'Risco', parametro: 'Peso Risco Fundiário', valor: '0.15', unidade: 'fator', descricao: 'Peso do risco fundiário no cálculo consolidado', editavel: true },
  { id: 'CFG-004', grupo: 'Risco', parametro: 'Peso Risco Municipal', valor: '0.15', unidade: 'fator', descricao: 'Peso do risco municipal no cálculo consolidado', editavel: true },
  { id: 'CFG-005', grupo: 'Risco', parametro: 'Peso Risco Operacional', valor: '0.10', unidade: 'fator', descricao: 'Peso do risco operacional no cálculo consolidado', editavel: true },
  { id: 'CFG-006', grupo: 'Semáforo', parametro: 'Limite Amarelo (dias)', valor: '90', unidade: 'dias', descricao: 'Dias restantes para ativar semáforo amarelo', editavel: true },
  { id: 'CFG-007', grupo: 'Semáforo', parametro: 'Limite Vermelho (dias)', valor: '0', unidade: 'dias', descricao: 'Dias restantes para ativar semáforo vermelho', editavel: true },
  { id: 'CFG-008', grupo: 'Tarifa', parametro: 'Tarifa Básica (P0)', valor: '11.80', unidade: 'R$', descricao: 'Tarifa básica de pedágio', editavel: false },
  { id: 'CFG-009', grupo: 'Tarifa', parametro: 'IPCA Acumulado', valor: '3.69', unidade: '%', descricao: 'Índice de reajuste anual', editavel: false },
  { id: 'CFG-010', grupo: 'Tarifa', parametro: 'Fator C', valor: '0.98', unidade: 'fator', descricao: 'Fator de eficiência', editavel: false },
  { id: 'CFG-011', grupo: 'Tarifa', parametro: 'Fator D Atual', valor: '0.03', unidade: 'fator', descricao: 'Fator de desconto por desempenho', editavel: false },
  { id: 'CFG-012', grupo: 'Tarifa', parametro: 'Banda Superior', valor: '10', unidade: '%', descricao: 'Limite superior da banda de demanda', editavel: true },
  { id: 'CFG-013', grupo: 'Tarifa', parametro: 'Banda Inferior', valor: '-10', unidade: '%', descricao: 'Limite inferior da banda de demanda', editavel: true },
  { id: 'CFG-014', grupo: 'Multas', parametro: 'Multa Máxima (% Receita)', valor: '2.0', unidade: '%', descricao: 'Percentual máximo de multa sobre receita bruta', editavel: false },
  { id: 'CFG-015', grupo: 'Cronograma', parametro: 'Meses Obra Padrão', valor: '24', unidade: 'meses', descricao: 'Duração padrão de obra para cronograma reverso', editavel: true },
  { id: 'CFG-016', grupo: 'Cronograma', parametro: 'Meses LP-LI', valor: '6', unidade: 'meses', descricao: 'Prazo padrão entre LP e LI', editavel: true },
];

// --- Evolução Tarifária ---
export const evolucaoTarifaria = [
  { ano: '2023', tarifa: 10.20, fatorD: 0, fatorC: 1.00, reajuste: 0 },
  { ano: '2024', tarifa: 11.80, fatorD: 0.03, fatorC: 0.98, reajuste: 3.69 },
  { ano: '2025e', tarifa: 12.24, fatorD: 0.05, fatorC: 0.97, reajuste: 4.20 },
  { ano: '2026e', tarifa: 12.71, fatorD: 0.07, fatorC: 0.96, reajuste: 3.80 },
  { ano: '2027e', tarifa: 13.15, fatorD: 0.04, fatorC: 0.95, reajuste: 3.50 },
  { ano: '2028e', tarifa: 13.60, fatorD: 0.02, fatorC: 0.94, reajuste: 3.40 },
];

// --- Fluxo de Receita ---
export const fluxoReceita = [
  { mes: 'Jan', real: 28.5, orcado: 30.0 },
  { mes: 'Fev', real: 26.1, orcado: 28.0 },
  { mes: 'Mar', real: 31.2, orcado: 30.5 },
  { mes: 'Abr', real: 29.8, orcado: 30.0 },
  { mes: 'Mai', real: 32.1, orcado: 31.0 },
  { mes: 'Jun', real: 30.5, orcado: 31.5 },
  { mes: 'Jul', real: 33.2, orcado: 32.0 },
  { mes: 'Ago', real: 34.1, orcado: 32.5 },
  { mes: 'Set', real: 31.8, orcado: 31.0 },
  { mes: 'Out', real: 32.5, orcado: 32.0 },
  { mes: 'Nov', real: 33.8, orcado: 33.0 },
  { mes: 'Dez', real: 28.5, orcado: 29.0 },
];
