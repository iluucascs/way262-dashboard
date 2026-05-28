// ============ CALCULATION ENGINE - Centro de Inteligência Regulatória WAY-262 ============

// --- Risk Score Calculations ---
export function calcRiskScore(probabilidade: number, impacto: number): number {
  return probabilidade * impacto;
}

export function calcRiskLevel(score: number): string {
  if (score >= 16) return 'Crítico';
  if (score >= 9) return 'Alto';
  if (score >= 4) return 'Médio';
  return 'Baixo';
}

export function calcRiskColor(score: number): string {
  if (score >= 16) return '#dc2626';
  if (score >= 9) return '#f97316';
  if (score >= 4) return '#eab308';
  return '#22c55e';
}

export function riskLevelToNumber(level: string): number {
  const map: Record<string, number> = {
    'Muito Alto': 5, 'Muito Alta': 5, 'Crítico': 5,
    'Alto': 4, 'Alta': 4,
    'Médio': 3, 'Média': 3,
    'Baixo': 2, 'Baixa': 2,
    'Muito Baixo': 1, 'Muito Baixa': 1,
  };
  return map[level] ?? 0;
}

// --- Fator D Calculations ---
export interface FatorDInput {
  obrasAtrasadas: number;
  obrasTotal: number;
  diasAtrasoMedio: number;
  investimentoPrevisto: number;
  investimentoRealizado: number;
}

export function calcFatorD(input: FatorDInput): number {
  const pctObrasAtrasadas = input.obrasTotal > 0 ? input.obrasAtrasadas / input.obrasTotal : 0;
  const pctInvestimento = input.investimentoPrevisto > 0
    ? input.investimentoRealizado / input.investimentoPrevisto : 1;
  const fatorAtraso = Math.min(input.diasAtrasoMedio / 365, 1);
  return Math.round((pctObrasAtrasadas * 0.4 + (1 - pctInvestimento) * 0.4 + fatorAtraso * 0.2) * 100) / 100;
}

export function calcExposicaoFatorD(tarifaBase: number, volumeTrafego: number, fatorD: number): number {
  return tarifaBase * volumeTrafego * fatorD * 365;
}

// --- Tariff Impact ---
export function calcImpactoTarifario(valorPleito: number, receitaAnual: number): number {
  return receitaAnual > 0 ? Math.round((valorPleito / receitaAnual) * 10000) / 100 : 0;
}

export function calcTarifaReajustada(tarifaBase: number, ipca: number, fatorC: number, fatorD: number): number {
  return Math.round(tarifaBase * (1 + ipca / 100) * fatorC * (1 - fatorD) * 100) / 100;
}

export function calcBandaDemanda(trafegoReal: number, trafegoProjetado: number): { dentro: boolean; desvio: number; faixa: string } {
  const desvio = trafegoProjetado > 0 ? ((trafegoReal - trafegoProjetado) / trafegoProjetado) * 100 : 0;
  const roundedDesvio = Math.round(desvio * 100) / 100;
  return {
    dentro: Math.abs(desvio) <= 10,
    desvio: roundedDesvio,
    faixa: roundedDesvio > 10 ? 'Acima da banda (+10%)' : roundedDesvio < -10 ? 'Abaixo da banda (-10%)' : 'Dentro da banda',
  };
}

// --- Deadline & Schedule Calculations ---
export function calcDiasRestantes(dataLimite: string): number {
  const parts = dataLimite.split('/');
  if (parts.length < 2) return 999;
  const target = new Date(parseInt(parts[1].length === 2 ? '20' + parts[1] : parts[1]),
    parseInt(parts[0]) - 1, parts.length > 2 ? parseInt(parts[2]) : 1);
  const now = new Date();
  return Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

export function calcStatusSemaforo(diasRestantes: number, percentualConcluido: number): 'verde' | 'amarelo' | 'vermelho' | 'cinza' {
  if (percentualConcluido >= 100) return 'verde';
  if (diasRestantes < 0) return 'vermelho';
  if (diasRestantes < 90) return 'amarelo';
  return 'verde';
}

export function calcCronogramaReverso(marcoContratualAno: number, duracaoMesesObra: number = 24): {
  dataLimiteLP: string;
  dataLimiteLI: string;
  dataLimiteDUP: string;
  dataLimiteInterferencias: string;
  dataLimiteProjetoExec: string;
  dataLimiteInicioObra: string;
} {
  const marcoDate = new Date(marcoContratualAno, 11, 31);
  const inicioObra = new Date(marcoDate.getTime() - duracaoMesesObra * 30 * 24 * 60 * 60 * 1000);
  const projetoExec = new Date(inicioObra.getTime() - 6 * 30 * 24 * 60 * 60 * 1000);
  const interferencias = new Date(inicioObra.getTime() - 8 * 30 * 24 * 60 * 60 * 1000);
  const dup = new Date(inicioObra.getTime() - 12 * 30 * 24 * 60 * 60 * 1000);
  const li = new Date(dup.getTime() - 6 * 30 * 24 * 60 * 60 * 1000);
  const lp = new Date(li.getTime() - 6 * 30 * 24 * 60 * 60 * 1000);

  const fmt = (d: Date) => `${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
  return {
    dataLimiteLP: fmt(lp),
    dataLimiteLI: fmt(li),
    dataLimiteDUP: fmt(dup),
    dataLimiteInterferencias: fmt(interferencias),
    dataLimiteProjetoExec: fmt(projetoExec),
    dataLimiteInicioObra: fmt(inicioObra),
  };
}

// --- Severity & Criticality ---
export function calcCriticidade(params: {
  riscoFatorD: number;
  diasAtraso: number;
  dependenciasExternas: number;
  impactoFinanceiro: number;
}): number {
  const w = { fatorD: 0.35, atraso: 0.25, dependencias: 0.2, financeiro: 0.2 };
  const score = params.riscoFatorD * w.fatorD +
    Math.min(params.diasAtraso / 180, 5) * w.atraso +
    Math.min(params.dependenciasExternas, 5) * w.dependencias +
    Math.min(params.impactoFinanceiro / 10000000, 5) * w.financeiro;
  return Math.min(Math.round(score * 10) / 10, 5);
}

export function calcSeveridade(probabilidade: number, impacto: number, urgencia: number = 3): number {
  return Math.round(((probabilidade * 0.4 + impacto * 0.4 + urgencia * 0.2)) * 10) / 10;
}

// --- Rebalancing ---
export function calcPotencialReequilibrio(valorEstimado: number, probabilidadeExito: number): number {
  return Math.round(valorEstimado * (probabilidadeExito / 100));
}

export function calcImpactoCapexOpex(capex: number, opex: number, anos: number): number {
  return capex + opex * anos;
}

// --- Penalty & Fine ---
export function calcMulta(receitaBruta: number, percentualMulta: number): number {
  return Math.round(receitaBruta * percentualMulta / 100);
}

// --- Consolidated Risk ---
export function calcRiscoConsolidadoObra(params: {
  riscoAmbiental: number;
  riscoFundiario: number;
  riscoMunicipio: number;
  riscoInterferencia: number;
  riscoFatorD: number;
  riscoOperacional: number;
}): { score: number; level: string } {
  const weights = {
    ambiental: 0.2, fundiario: 0.15, municipio: 0.15,
    interferencia: 0.15, fatorD: 0.25, operacional: 0.1,
  };
  const score = Math.round((
    params.riscoAmbiental * weights.ambiental +
    params.riscoFundiario * weights.fundiario +
    params.riscoMunicipio * weights.municipio +
    params.riscoInterferencia * weights.interferencia +
    params.riscoFatorD * weights.fatorD +
    params.riscoOperacional * weights.operacional
  ) * 10) / 10;
  return { score, level: calcRiskLevel(score * 5) };
}

// --- Predictive ---
export function calcTendenciaAtraso(datasHistoricas: { data: string; pct: number }[]): 'melhorando' | 'estavel' | 'piorando' {
  if (datasHistoricas.length < 2) return 'estavel';
  const last = datasHistoricas[datasHistoricas.length - 1].pct;
  const prev = datasHistoricas[datasHistoricas.length - 2].pct;
  const diff = last - prev;
  if (diff > 5) return 'melhorando';
  if (diff < -5) return 'piorando';
  return 'estavel';
}

export function calcScoreCriticidade(obra: {
  criticidade: number;
  fatorD: string;
  statusGeral: string;
  diasRestantes: number;
}): number {
  let score = obra.criticidade;
  if (obra.fatorD === 'Alto') score += 2;
  else if (obra.fatorD === 'Médio') score += 1;
  if (obra.statusGeral === 'Atrasado') score += 2;
  if (obra.diasRestantes < 0) score += 2;
  else if (obra.diasRestantes < 90) score += 1;
  return Math.min(score, 10);
}

// --- Evidence Completeness ---
export function calcCompletude(total: number, completos: number): number {
  return total > 0 ? Math.round((completos / total) * 100) : 0;
}

// --- Revenue Sharing ---
export function calcCompartilhamentoRisco(
  trafegoReal: number, trafegoProjetado: number, receitaBase: number
): { compartilhamento: number; tipo: string } {
  const desvio = (trafegoReal - trafegoProjetado) / trafegoProjetado;
  if (Math.abs(desvio) <= 0.1) return { compartilhamento: 0, tipo: 'Dentro da banda' };
  const excedente = Math.abs(desvio) - 0.1;
  const valor = Math.round(receitaBase * excedente * 0.5);
  return {
    compartilhamento: valor,
    tipo: desvio > 0 ? 'Compartilhamento positivo' : 'Compartilhamento negativo',
  };
}

// --- KPI Summary ---
export function calcKPIs(obras: Array<{ statusGeral: string; criticidade: number; fatorD: string }>) {
  const total = obras.length;
  const criticas = obras.filter(o => o.criticidade >= 4 || o.statusGeral === 'Atrasado').length;
  const atencao = obras.filter(o => o.criticidade === 3).length;
  const emAndamento = obras.filter(o => o.statusGeral === 'Em andamento').length;
  const concluidas = obras.filter(o => o.statusGeral === 'Concluído').length;
  const comFatorDAlto = obras.filter(o => o.fatorD === 'Alto').length;
  return { total, criticas, atencao, emAndamento, concluidas, comFatorDAlto };
}
