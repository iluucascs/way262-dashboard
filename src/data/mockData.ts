// ============ PAINEL MESTRE ============
export interface ObraMestre {
  id: string;
  tipo: string;
  tipoIcon: string;
  obra: string;
  trecho: string;
  municipio: string;
  anoPer: number;
  marcoContratual: number;
  descricaoResumida: string;
  lp: { status: string; data?: string };
  li: { status: string; data?: string };
  dup: { status: string; data?: string; pct?: string };
  projeto: { status: string; data?: string; pct?: string };
  interferencias: { status: string; data?: string; pct?: string };
  liberacao: { status: string; data?: string; pct?: string };
  fatorD: string;
  criticidade: number;
  responsavel: string;
  statusGeral: string;
  observacoes: string;
}

export const obrasMestre: ObraMestre[] = [
  {
    id: '001', tipo: 'OAE', tipoIcon: '🔺', obra: 'Viaduto X',
    trecho: 'km 123+400 – 123+680', municipio: 'Betim/MG',
    anoPer: 5, marcoContratual: 2028, descricaoResumida: 'Implantação de viaduto e alças',
    lp: { status: 'Concluído', data: '12/23' },
    li: { status: 'Em análise', data: '08/24' },
    dup: { status: 'Em andamento', pct: '60%' },
    projeto: { status: 'Em andamento', pct: '70%' },
    interferencias: { status: 'Em andamento', pct: '50%' },
    liberacao: { status: 'Não iniciado' },
    fatorD: 'Alto', criticidade: 5, responsavel: 'Engenharia',
    statusGeral: 'Atrasado', observacoes: 'DUP judicial em andamento'
  },
  {
    id: '002', tipo: 'Marginal', tipoIcon: '⚠️', obra: 'Marginal Direita Sete Lagoas',
    trecho: 'km 470+000 – 473+200', municipio: 'Sete Lagoas/MG',
    anoPer: 4, marcoContratual: 2027, descricaoResumida: 'Implantação/adequação de marginal',
    lp: { status: 'Em andamento', data: '02/24' },
    li: { status: 'Não iniciado' },
    dup: { status: 'Em negociação', pct: '30%' },
    projeto: { status: 'Em levantamento', pct: '40%' },
    interferencias: { status: 'Não iniciado' },
    liberacao: { status: 'Não iniciado' },
    fatorD: 'Médio', criticidade: 4, responsavel: 'Implantação',
    statusGeral: 'Em andamento', observacoes: 'Aguardar diretriz municipal'
  },
  {
    id: '003', tipo: 'Dispositivo', tipoIcon: '⚠️', obra: 'Retorno em Nível km 518',
    trecho: 'km 518+300', municipio: 'Paraopeba/MG',
    anoPer: 3, marcoContratual: 2026, descricaoResumida: 'Implantação de retorno e ajustes de acessos',
    lp: { status: 'Concluído', data: '09/23' },
    li: { status: 'Concluído', data: '03/24' },
    dup: { status: 'Concluído', data: '12/23' },
    projeto: { status: 'Concluído', data: '01/24', pct: '70%' },
    interferencias: { status: 'Em andamento' },
    liberacao: { status: 'Não iniciado' },
    fatorD: 'Baixo', criticidade: 3, responsavel: 'Engenharia',
    statusGeral: 'Em andamento', observacoes: 'Interferências claro/energia ok'
  },
  {
    id: '004', tipo: 'Pavimentação', tipoIcon: '🔵', obra: 'Restauração km 300 ao 310',
    trecho: 'km 300+000 – 310+000', municipio: 'Igarapé/MG',
    anoPer: 2, marcoContratual: 2025, descricaoResumida: 'Restauração do pavimento',
    lp: { status: 'Dispensado' },
    li: { status: 'Dispensado' },
    dup: { status: 'Concluído', data: '10/23' },
    projeto: { status: 'Concluído', data: '10/23' },
    interferencias: { status: 'Concluído', data: '12/23' },
    liberacao: { status: 'Concluído' },
    fatorD: 'Baixo', criticidade: 2, responsavel: 'Pavimentação',
    statusGeral: 'Concluído', observacoes: 'Obra entregue'
  },
  {
    id: '005', tipo: 'Drenagem', tipoIcon: '🔵', obra: 'Macrodrenagem Córrego Y',
    trecho: 'km 350+200 – 350+800', municipio: 'Ibirité/MG',
    anoPer: 4, marcoContratual: 2027, descricaoResumida: 'Adequação de bueiros e canal',
    lp: { status: 'Em andamento', data: '05/24' },
    li: { status: 'Não iniciado' },
    dup: { status: 'Dispensado' },
    projeto: { status: 'Em andamento', pct: '25%' },
    interferencias: { status: 'Não iniciado' },
    liberacao: { status: 'Não iniciado' },
    fatorD: 'Médio', criticidade: 3, responsavel: 'Implantação',
    statusGeral: 'Em andamento', observacoes: 'Dependência Copasa'
  },
];

export const statusGeral = {
  criticas: 12,
  atencao: 18,
  emAndamento: 32,
  concluidas: 8,
};

// ============ ALERTAS ============
export interface Alerta {
  id: string;
  obra: string;
  descricao: string;
  tipo: 'critico' | 'atencao' | 'acompanhar';
}

export const alertasCriticos: Alerta[] = [
  { id: '001', obra: 'Viaduto X', descricao: 'Atraso na DUP pode impactar marco do Ano 5 (Fator D)', tipo: 'critico' },
  { id: '006', obra: 'Passarela km 410', descricao: 'LI condicionada – pendências ambientais', tipo: 'critico' },
  { id: '009', obra: 'Marginal Esquerda', descricao: 'Interferências de rede elétrica não liberadas', tipo: 'critico' },
];

export const alertasAtencao: Alerta[] = [
  { id: '002', obra: 'Marginal Direita Sete Lagoas', descricao: 'Aguardar definição do município', tipo: 'atencao' },
  { id: '007', obra: 'Retorno km 580', descricao: 'Negociação fundiária em andamento', tipo: 'atencao' },
  { id: '010', obra: 'OAE sobre Córrego Z', descricao: 'Projeto executivo com revisão em curso', tipo: 'atencao' },
];

export const alertasAcompanhar: Alerta[] = [
  { id: '003', obra: 'Retorno km 518', descricao: 'Dentro do prazo', tipo: 'acompanhar' },
  { id: '004', obra: 'Restauração km 300-310', descricao: 'Obra concluída', tipo: 'acompanhar' },
  { id: '005', obra: 'Drenagem Córrego Y', descricao: 'Em andamento', tipo: 'acompanhar' },
];

// ============ RACI ============
export interface RaciRow {
  atividade: string;
  eng: string;
  meioAmbiente: string;
  fundiario: string;
  juridico: string;
  regulatorio: string;
  implantacao: string;
}

export const raciData: RaciRow[] = [
  { atividade: 'Licenciamento', eng: 'C', meioAmbiente: 'R', fundiario: 'I', juridico: 'I', regulatorio: 'A', implantacao: 'I' },
  { atividade: 'DUP / Desapropriação', eng: 'I', meioAmbiente: 'I', fundiario: 'R', juridico: 'A', regulatorio: 'C', implantacao: 'I' },
  { atividade: 'Interferências', eng: 'R', meioAmbiente: 'I', fundiario: 'C', juridico: 'I', regulatorio: 'A', implantacao: 'R' },
  { atividade: 'Projeto Executivo', eng: 'R', meioAmbiente: 'I', fundiario: 'I', juridico: 'I', regulatorio: 'C', implantacao: 'I' },
  { atividade: 'Liberação Frente Obra', eng: 'R', meioAmbiente: 'I', fundiario: 'I', juridico: 'I', regulatorio: 'A', implantacao: 'I' },
  { atividade: 'Acompanhamento Contratual / Fator D', eng: 'I', meioAmbiente: 'I', fundiario: 'I', juridico: 'R', regulatorio: 'C', implantacao: 'I' },
];

// ============ PRÓXIMOS PASSOS ============
export interface ProximoPasso {
  acao: string;
  prazo: string;
  responsavel: string;
}

export const proximosPassos: ProximoPasso[] = [
  { acao: 'Protocolar LI – Viaduto X', prazo: '15/06/2024', responsavel: 'Meio Ambiente' },
  { acao: 'Concluir negociação área – Marginal Sete Lagoas', prazo: '30/06/2024', responsavel: 'Fundiário' },
  { acao: 'Reunião com Município – acessos km 580', prazo: '10/06/2024', responsavel: 'Regulatório' },
  { acao: 'Concluir levantamento de interferências – km 470 ao 480', prazo: '25/06/2024', responsavel: 'Implantação' },
  { acao: 'Revisar cronograma PER vs. Marcos Contratuais', prazo: '05/07/2024', responsavel: 'Regulatório' },
];

// ============ GRÁFICOS RESUMO ============
export const obrasPorStatus = [
  { name: 'Críticas', value: 8, color: '#dc2626' },
  { name: 'Atenção', value: 13, color: '#f59e0b' },
  { name: 'Em andamento', value: 32, color: '#16a34a' },
  { name: 'Concluídas', value: 18, color: '#2563eb' },
];

export const obrasPorCriticidade = [
  { criticidade: 1, count: 4 },
  { criticidade: 2, count: 8 },
  { criticidade: 3, count: 18 },
  { criticidade: 4, count: 22 },
  { criticidade: 5, count: 30 },
];

export const principaisGargalos = [
  { name: 'DUP / Desapropriação', count: 15 },
  { name: 'Licenciamento (LI)', count: 11 },
  { name: 'Interferências', count: 9 },
  { name: 'Dependência Municipal', count: 6 },
  { name: 'Projeto Executivo', count: 4 },
];

export const obrasPorAnoPer = [
  { ano: '2024', count: 3 },
  { ano: '2025', count: 8 },
  { ano: '2026', count: 12 },
  { ano: '2027', count: 10 },
  { ano: '2028', count: 6 },
  { ano: '2029+', count: 4 },
];

// ============ RISK MATRIX ============
export interface RiskPoint {
  id: string;
  probabilidade: number;
  impacto: number;
  label: string;
}

export const riskMatrixData: RiskPoint[] = [
  { id: '001', probabilidade: 4, impacto: 4, label: '001' },
  { id: '002', probabilidade: 3, impacto: 3, label: '002' },
  { id: '003', probabilidade: 2, impacto: 2, label: '003' },
  { id: '004', probabilidade: 1, impacto: 1, label: '004' },
  { id: '005', probabilidade: 2, impacto: 3, label: '005' },
];

export const riskExamples = [
  { icon: '📋', label: 'Atraso LP/LI' },
  { icon: '⚖️', label: 'DUP judicial' },
  { icon: '🔌', label: 'Interferências terceiros' },
  { icon: '🏛️', label: 'Dependência municipal' },
  { icon: '🌧️', label: 'Chuvas / eventos climáticos' },
  { icon: '📦', label: 'Fornecedores / materiais' },
];

// ============ TIMELINE ============
export interface TimelineEntry {
  etapa: string;
  faseAtual: boolean;
  anos: { [key: string]: 'concluido' | 'emAndamento' | 'analise' | 'atrasado' | 'naoIniciado' | '' };
}

export const timelineData: TimelineEntry[] = [
  { etapa: 'Estudos / Anteprojetos', faseAtual: false, anos: { '2024': 'concluido', '2025': 'concluido', '2026': '', '2027': '', '2028': '', '2029+': '' } },
  { etapa: 'Licenciamento (LP)', faseAtual: false, anos: { '2024': 'concluido', '2025': 'emAndamento', '2026': 'emAndamento', '2027': '', '2028': '', '2029+': '' } },
  { etapa: 'Licenciamento (LI)', faseAtual: true, anos: { '2024': '', '2025': 'analise', '2026': 'emAndamento', '2027': 'emAndamento', '2028': '', '2029+': '' } },
  { etapa: 'DUP / Desapropriações', faseAtual: false, anos: { '2024': '', '2025': 'atrasado', '2026': 'emAndamento', '2027': 'emAndamento', '2028': '', '2029+': '' } },
  { etapa: 'Interferências', faseAtual: false, anos: { '2024': '', '2025': 'atrasado', '2026': 'emAndamento', '2027': 'emAndamento', '2028': 'emAndamento', '2029+': '' } },
  { etapa: 'Projeto Executivo', faseAtual: false, anos: { '2024': '', '2025': 'emAndamento', '2026': 'emAndamento', '2027': '', '2028': '', '2029+': '' } },
  { etapa: 'Liberação Frente Obra', faseAtual: false, anos: { '2024': '', '2025': '', '2026': 'naoIniciado', '2027': 'naoIniciado', '2028': 'naoIniciado', '2029+': '' } },
  { etapa: 'Execução da Obra', faseAtual: false, anos: { '2024': '', '2025': '', '2026': '', '2027': 'naoIniciado', '2028': 'naoIniciado', '2029+': 'naoIniciado' } },
];

// ============ PAINEL COMPLEMENTAR 1 - PLEITOS E REEQUILÍBRIOS ============
export interface Pleito {
  id: string;
  eventoGerador: string;
  baseContratual: string;
  riscoAlocado: string;
  valorEstimado: string;
  impactoTarifa: string;
  evidencias: string;
  estrategia: string;
  status: string;
  proximosPassos: string;
}

export const pleitosData: Pleito[] = [
  { id: 'P01', eventoGerador: 'Atraso na LI – Marginal Sete Lagoas', baseContratual: 'Cláus. 28.2.1 (e)', riscoAlocado: 'Poder Concedente', valorEstimado: '15.200.000', impactoTarifa: '0,68%', evidencias: 'Protocolo LI, ofícios órgão ambiental, cronograma', estrategia: 'Reequilíbrio econômico-financeiro', status: 'Em elaboração', proximosPassos: 'Protocolar pedido junto à ANTT' },
  { id: 'P02', eventoGerador: 'Interferências não previstas – Copasa km 518', baseContratual: 'Cláus. 28.2.1 (d)', riscoAlocado: 'Terceiros', valorEstimado: '8.750.000', impactoTarifa: '0,39%', evidencias: 'Laudos técnicos, orçamentos, correspondências', estrategia: 'Reequilíbrio', status: 'Em instrução', proximosPassos: 'Concluir instrução técnica e jurídica' },
  { id: 'P03', eventoGerador: 'Desapropriação judicial – Área comercial km 410', baseContratual: 'Cláus. 28.2.1 (b)', riscoAlocado: 'Poder Concedente', valorEstimado: '6.300.000', impactoTarifa: '0,28%', evidencias: 'DUP, negativas, ações judiciais, despesas', estrategia: 'Reequilíbrio', status: 'Em análise interna', proximosPassos: 'Validar valor e risco jurídico' },
  { id: 'P04', eventoGerador: 'Chuvas excepcionais jan/2025', baseContratual: 'Cláus. 28.2.1 (f)', riscoAlocado: 'Poder Concedente', valorEstimado: '4.100.000', impactoTarifa: '0,18%', evidencias: 'Relatórios chuva, laudos, registros pluviométricos', estrategia: 'Reequilíbrio', status: 'Monitoramento', proximosPassos: 'Aguardar consolidação de eventos' },
  { id: 'P05', eventoGerador: 'Alterações de padrão normativo – NBR/ABNT', baseContratual: 'Cláus. 28.2.1 (a)', riscoAlocado: 'Poder Concedente', valorEstimado: '2.900.000', impactoTarifa: '0,13%', evidencias: 'Normas, pareceres técnicos, impacto orçamentário', estrategia: 'Reequilíbrio', status: 'Em estudo', proximosPassos: 'Avaliar enquadramento contratual' },
];

// ============ PROCESSOS ANTT ============
export interface ProcessoANTT {
  id: string;
  tema: string;
  nProcesso: string;
  areaResponsavel: string;
  sensibilidade: string;
  prazoMarco: string;
  proximaAcao: string;
  status: string;
}

export const processosANTT: ProcessoANTT[] = [
  { id: 'P01', tema: 'Revisão Extraordinária – Eventos Climáticos', nProcesso: '50500.123456/2025-11', areaResponsavel: 'GEGIR', sensibilidade: 'Alta', prazoMarco: '30/06/2025', proximaAcao: 'Responder diligência até 20/05/2025', status: 'Em andamento' },
  { id: 'P02', tema: 'Inclusão de Segmentos Não Arrolados', nProcesso: '50500.123457/2025-78', areaResponsavel: 'GEGIR', sensibilidade: 'Alta', prazoMarco: '15/07/2025', proximaAcao: 'Reunião técnica com ANTT', status: 'Em andamento' },
  { id: 'P03', tema: 'Disputa Fator D – 2024', nProcesso: '50500.123458/2025-14', areaResponsavel: 'GEFAP', sensibilidade: 'Muito Alta', prazoMarco: '31/08/2025', proximaAcao: 'Apresentar memoriais e evidências', status: 'Em análise' },
  { id: 'P04', tema: 'Reequilíbrio – Interferências Copasa e Cemig', nProcesso: '50500.123459/2025-30', areaResponsavel: 'GEGIR', sensibilidade: 'Média', prazoMarco: '10/06/2025', proximaAcao: 'Protocolar pleito formal', status: 'Em preparação' },
  { id: 'P05', tema: 'Revisão Ordinária – TAR', nProcesso: '50500.123460/2025-61', areaResponsavel: 'GEROR', sensibilidade: 'Média', prazoMarco: '30/09/2025', proximaAcao: 'Enviar dados e informações', status: 'Planejado' },
];

// ============ STAKEHOLDERS ============
export interface Stakeholder {
  orgao: string;
  temaPrincipal: string;
  nivelRisco: string;
  impactoConcessao: string;
  responsavel: string;
  statusRelacionamento: string;
  proximaAcao: string;
}

export const stakeholders: Stakeholder[] = [
  { orgao: 'Prefeitura Sete Lagoas', temaPrincipal: 'Marginais urbanas, acessos e alvarás', nivelRisco: 'Alto', impactoConcessao: 'Liberação de obras e desapropriações', responsavel: 'Institucional', statusRelacionamento: 'Em negociação', proximaAcao: 'Reunião em 22/05' },
  { orgao: 'Prefeitura Paraopeba', temaPrincipal: 'Interferências urbanas', nivelRisco: 'Alto', impactoConcessao: 'Licenciamento e interferências', responsavel: 'Institucional', statusRelacionamento: 'Em negociação', proximaAcao: 'Reunião em 27/05' },
  { orgao: 'SEMAD / Órgão Ambiental', temaPrincipal: 'Licenciamento ambiental', nivelRisco: 'Muito Alto', impactoConcessao: 'LP/LI condicionantes e prazos', responsavel: 'Meio Ambiente', statusRelacionamento: 'Em andamento', proximaAcao: 'Complementar informações' },
  { orgao: 'COPASA', temaPrincipal: 'Interferências adutoras e rede', nivelRisco: 'Muito Alto', impactoConcessao: 'Atrasos e custos adicionais', responsavel: 'Implantação', statusRelacionamento: 'Em andamento', proximaAcao: 'Reunião técnica 15/05' },
  { orgao: 'CEMIG', temaPrincipal: 'Interferências elétricas', nivelRisco: 'Alto', impactoConcessao: 'Atrasos e custos adicionais', responsavel: 'Implantação', statusRelacionamento: 'Em andamento', proximaAcao: 'Levantar soluções' },
  { orgao: 'Ministério Público', temaPrincipal: 'Demandas e recomendações', nivelRisco: 'Médio', impactoConcessao: 'Risco reputacional e judicial', responsavel: 'Monitoramento', statusRelacionamento: 'Ativo', proximaAcao: 'Acompanhar notícias e TACs' },
  { orgao: 'DNIT / DER-MG', temaPrincipal: 'Faixa de domínio e acessos', nivelRisco: 'Médio', impactoConcessao: 'Autorizações e cruzamentos', responsavel: 'Institucional', statusRelacionamento: 'Relacionamento ativo', proximaAcao: 'Reunião técnica agendada' },
  { orgao: 'Comunidade / Associações', temaPrincipal: 'Impactos locais de obras', nivelRisco: 'Médio', impactoConcessao: 'Risco social e reputacional', responsavel: 'Ouvidoria', statusRelacionamento: 'Monitoramento', proximaAcao: 'Plano de comunicação' },
];

// ============ CONTROLE EVIDÊNCIAS ============
export interface Evidencia {
  evento: string;
  tipoEvidencia: string;
  local: string;
  dataAtualizacao: string;
  qualidade: string;
  responsavel: string;
  proximaRevisao: string;
}

export const evidencias: Evidencia[] = [
  { evento: 'Atraso LI – Marginal Sete Lagoas', tipoEvidencia: 'Protocolos, ofícios, e-mails, prazos do órgão', local: 'SharePoint / Ambiental / LI Marginal Sete Lagoas', dataAtualizacao: '12/05/2025', qualidade: 'Completa', responsavel: 'Meio Ambiente', proximaRevisao: '26/05/2025' },
  { evento: 'Interferências COPASA km 518', tipoEvidencia: 'Laudos, cartas, projetos, orçamentos', local: 'SharePoint / Implantação / Interferências', dataAtualizacao: '10/05/2025', qualidade: 'Parcial', responsavel: 'Implantação', proximaRevisao: '20/05/2025' },
  { evento: 'Chuvas jan/2025', tipoEvidencia: 'Relatórios pluviométricos, laudos, fotos', local: 'SharePoint / Clima / Jan-2025', dataAtualizacao: '05/05/2025', qualidade: 'Completa', responsavel: 'Meio Ambiente', proximaRevisao: '-' },
  { evento: 'Negativa desapropriação km 410', tipoEvidencia: 'DUP, negativas, notificações, ações judiciais', local: 'SharePoint / Fundiário / Desapropriações', dataAtualizacao: '08/05/2025', qualidade: 'Completa', responsavel: 'Fundiário', proximaRevisao: '22/05/2025' },
  { evento: 'Reunião Prefeitura Sete Lagoas', tipoEvidencia: 'Atas, e-mails, deliberações', local: 'SharePoint / Institucional / Pref. Sete Lagoas', dataAtualizacao: '11/05/2025', qualidade: 'Parcial', responsavel: 'Institucional', proximaRevisao: '18/05/2025' },
];

// ============ RISCO DE AUTO ============
export interface RiscoAuto {
  eventoGerador: string;
  probabilidade: string;
  exposicaoPotencial: string;
  penalidade: string;
  defesaEstrategia: string;
  status: string;
}

export const riscosAuto: RiscoAuto[] = [
  { eventoGerador: 'Atraso na execução de obra PER', probabilidade: 'Alta', exposicaoPotencial: 'Alta', penalidade: 'Até 2% da Receita Bruta', defesaEstrategia: 'Excludente: atrasos em LI (causa ambiental)', status: 'Em acompanhamento' },
  { eventoGerador: 'Não remoção de interferências no prazo', probabilidade: 'Média', exposicaoPotencial: 'Média', penalidade: 'Até 1% da Receita Bruta', defesaEstrategia: 'Atraso por terceiros (Copasa/Cemig)', status: 'Em acompanhamento' },
  { eventoGerador: 'Não atendimento de condicionantes', probabilidade: 'Média', exposicaoPotencial: 'Alta', penalidade: 'Até 2% da Receita Bruta', defesaEstrategia: 'Prova de cumprimento e comunicação ao órgão', status: 'Monitoramento' },
  { eventoGerador: 'Problemas de segurança operacional', probabilidade: 'Baixa', exposicaoPotencial: 'Alta', penalidade: 'Até 2% da Receita Bruta', defesaEstrategia: 'Planos de ação e registros operacionais', status: 'OK' },
];

// ============ MUNICÍPIOS CRÍTICOS ============
export interface MunicipioCritico {
  municipio: string;
  principaisTemas: string;
  nivelRisco: string;
  dependencia: string;
  estrategia: string;
  proximaAcao: string;
}

export const municipiosCriticos: MunicipioCritico[] = [
  { municipio: 'Sete Lagoas', principaisTemas: 'Marginais, acessos, desapropriações, licenças', nivelRisco: 'Alto', dependencia: 'Muito Alta', estrategia: 'Acordo de cooperação', proximaAcao: 'Reunião 22/05' },
  { municipio: 'Paraopeba', principaisTemas: 'Interferências, licenças, trânsito', nivelRisco: 'Alto', dependencia: 'Alta', estrategia: 'Alinhamento institucional', proximaAcao: 'Reunião 27/05' },
  { municipio: 'Betim', principaisTemas: 'OAE, acessos, drenagem', nivelRisco: 'Médio', dependencia: 'Média', estrategia: 'Acompanhar aprovações', proximaAcao: 'Aguardando retorno' },
  { municipio: 'Igarapé', principaisTemas: 'Desapropriações, uso de solo', nivelRisco: 'Médio', dependencia: 'Média', estrategia: 'Relacionamento ativo', proximaAcao: 'Reunião agendada' },
  { municipio: 'Ibirité', principaisTemas: 'Interferências urbanas', nivelRisco: 'Médio', dependencia: 'Média', estrategia: 'Alinhamento técnico', proximaAcao: 'Acompanhar' },
];

// ============ ASSUNÇÕES TÁCITAS ============
export interface AssuncaoTacita {
  trecho: string;
  situacaoArrolamento: string;
  operacao: string;
  riscoAssuncao: string;
  impactoPotencial: string;
  estrategia: string;
  status: string;
}

export const assuncoesTacitas: AssuncaoTacita[] = [
  { trecho: 'Marginal km 470+000 a 473+200', situacaoArrolamento: 'Não arrolado', operacao: 'WAY-262 (fato)', riscoAssuncao: 'Alto', impactoPotencial: 'Custos de manutenção e recuperação', estrategia: 'Discutir formalização com ANTT', status: 'Em análise' },
  { trecho: 'Acesso bairro Veredas', situacaoArrolamento: 'Não arrolado', operacao: 'Município', riscoAssuncao: 'Médio', impactoPotencial: 'Obras e drenagem', estrategia: 'Manter com município', status: 'Em negociação' },
  { trecho: 'Alça km 518+600', situacaoArrolamento: 'Não arrolado', operacao: 'WAY-262 (fato)', riscoAssuncao: 'Médio', impactoPotencial: 'Operação e segurança viária', estrategia: 'Incluir na concessão', status: 'Em estudo' },
  { trecho: 'Via local paralela km 300+500', situacaoArrolamento: 'Não arrolado', operacao: 'Município', riscoAssuncao: 'Baixo', impactoPotencial: 'Impacto operacional reduzido', estrategia: 'Manter com município', status: 'OK' },
  { trecho: 'Marginal km 350 lado esquerdo', situacaoArrolamento: 'Parcialmente arrolado', operacao: 'WAY-262 (fato)', riscoAssuncao: 'Médio', impactoPotencial: 'Recuperação estrutural', estrategia: 'Valor discutido com ANTT', status: 'Em análise' },
];

// ============ PAINEL COMPLEMENTAR 2 - OBRIGAÇÕES OPERACIONAIS ============
export interface ObrigacaoOperacional {
  servico: string;
  indicador: string;
  metaContratual: string;
  desempenhoAtual: string;
  situacao: string;
  risco: string;
  responsavel: string;
}

export const obrigacoesOperacionais: ObrigacaoOperacional[] = [
  { servico: 'SAU – Atendimento ao Usuário', indicador: 'Tempo médio de atendimento', metaContratual: '≤ 10 min', desempenhoAtual: '12,4 min', situacao: 'Atenção', risco: 'Médio', responsavel: 'Operações' },
  { servico: 'BSO – Bases de Serviços Operacionais', indicador: 'Bases implantadas', metaContratual: '100% até Ano 3', desempenhoAtual: '80%', situacao: 'Atenção', risco: 'Médio', responsavel: 'Operações' },
  { servico: 'Ambulância', indicador: 'Tempo médio de resposta', metaContratual: '≤ 20 min', desempenhoAtual: '18,7 min', situacao: 'OK', risco: 'Baixo', responsavel: 'Operações' },
  { servico: 'Guincho', indicador: 'Tempo médio de resposta', metaContratual: '≤ 25 min', desempenhoAtual: '27,1 min', situacao: 'Crítico', risco: 'Alto', responsavel: 'Operações' },
  { servico: 'Pesagem (HS-WIM)', indicador: '% disponibilidade', metaContratual: '≥ 95%', desempenhoAtual: '92,1%', situacao: 'Atenção', risco: 'Médio', responsavel: 'Operações' },
  { servico: 'CFTV / Monitoramento', indicador: '% câmeras operacionais', metaContratual: '≥ 95%', desempenhoAtual: '100%', situacao: 'OK', risco: 'Baixo', responsavel: 'Operações' },
  { servico: 'Pavimento – IRI', indicador: 'IRI médio (m/km)', metaContratual: '≤ 2,5', desempenhoAtual: '2,8', situacao: 'Atenção', risco: 'Médio', responsavel: 'Manutenção' },
  { servico: 'Conectividade / Sinal', indicador: '% de cobertura 4G', metaContratual: '≥ 90%', desempenhoAtual: '85%', situacao: 'Atenção', risco: 'Médio', responsavel: 'Tecnologia' },
  { servico: 'SLA Informações ao Usuário', indicador: '% de mensagens no prazo', metaContratual: '100%', desempenhoAtual: '98%', situacao: 'OK', risco: 'Baixo', responsavel: 'Comunicação' },
];

// ============ PAINEL TARIFÁRIO ============
export interface ItemTarifario {
  item: string;
  valorIndice: string;
  dataPeriodo: string;
}

export const resumoTarifario: ItemTarifario[] = [
  { item: 'Tarifa Básica Atual (P0)', valorIndice: 'R$ 11,80', dataPeriodo: 'Mai/2024' },
  { item: 'Reajuste Anual (IPCA)', valorIndice: '3,69%', dataPeriodo: 'Mai/2024' },
  { item: 'Fator C – Eficiência', valorIndice: '0,98', dataPeriodo: '2024' },
  { item: 'Fator D – Desconto', valorIndice: '0,03', dataPeriodo: '2024' },
  { item: 'Banda de Demanda', valorIndice: '-10% / +10%', dataPeriodo: '2024' },
  { item: 'Revisão Ordinária', valorIndice: 'Ano 6', dataPeriodo: '2028' },
  { item: 'Próximo Reajuste', valorIndice: 'Mai/2025', dataPeriodo: '-' },
];

export interface ReceitaRow {
  fonte: string;
  ytd2024: number;
  orcado2024: number;
  pctRealizado: number;
}

export const receitasData: ReceitaRow[] = [
  { fonte: 'Pedágio', ytd2024: 342.1, orcado2024: 680.0, pctRealizado: 50.3 },
  { fonte: 'Receitas Acessórias', ytd2024: 18.6, orcado2024: 38.0, pctRealizado: 48.9 },
  { fonte: 'Receitas Financeiras', ytd2024: 7.2, orcado2024: 15.0, pctRealizado: 48.0 },
  { fonte: 'Outras Receitas', ytd2024: 4.1, orcado2024: 9.0, pctRealizado: 45.6 },
];

// ============ PODER CONCEDENTE / TCU / MP ============
export interface ProcessoPoder {
  origem: string;
  tipo: string;
  tema: string;
  risco: string;
  status: string;
  proximaAcao: string;
}

export const processosPoder: ProcessoPoder[] = [
  { origem: 'ANTT', tipo: 'Ofício', tema: 'Solicitação de informações sobre marginais urbanas', risco: 'Médio', status: 'Em atendimento', proximaAcao: 'Responder até 20/05/2025' },
  { origem: 'TCU', tipo: 'Auditoria', tema: 'Auditoria operacional e financeira – Exercício 2024', risco: 'Alto', status: 'Em andamento', proximaAcao: 'Apresentar documentos' },
  { origem: 'MPF', tipo: 'Recomendação', tema: 'Poluição sonora – trecho urbano km 470', risco: 'Médio', status: 'Em andamento', proximaAcao: 'Enviar plano de ação até 15/06' },
  { origem: 'MPMG', tipo: 'Inquérito Civil', tema: 'Desapropriações – impacto social km 470', risco: 'Alto', status: 'Em andamento', proximaAcao: 'Audiência em 28/05/2025' },
  { origem: 'ANTT', tipo: 'Nota Técnica', tema: 'Fator D – 2026', risco: 'Alto', status: 'Em elaboração', proximaAcao: 'Contribuições até próximo marco' },
  { origem: 'Câmara dos Deputados', tipo: 'Demanda Parlamentar', tema: 'Duplicação km 300 ao 310', risco: 'Médio', status: 'Monitoramento', proximaAcao: 'Acompanhar tramitação' },
];

// ============ ALTERAÇÕES CONTRATUAIS ============
export interface AlteracaoContratual {
  id: string;
  instrumento: string;
  tema: string;
  impactoContratual: string;
  dataAssinatura: string;
  proximaEtapa: string;
}

export const alteracoesContratuais: AlteracaoContratual[] = [
  { id: 'TA-01', instrumento: 'Termo Aditivo 01', tema: 'Ajuste de cronograma PER – Marginais Urbanas', impactoContratual: 'Postergação de marcos Ano 2 para Ano 3', dataAssinatura: '15/01/2024', proximaEtapa: 'Implementação' },
  { id: 'TA-02', instrumento: 'Termo Aditivo 02', tema: 'Inclusão de dispositivo no km 516', impactoContratual: 'Nova obrigação contratual', dataAssinatura: 'Em assinatura', proximaEtapa: 'Publicação' },
  { id: 'TA-03', instrumento: 'Termo Aditivo 03', tema: 'Revisão de obrigações operacionais', impactoContratual: 'Ajustes de indicadores e penalidades', dataAssinatura: 'Em negociação', proximaEtapa: 'Aprovação ANTT' },
  { id: 'TA-04', instrumento: 'Termo Aditivo 04', tema: 'Programa de Investimentos Adicional', impactoContratual: 'Inclusão de R$ 120 MM em CAPEX', dataAssinatura: 'Em análise ANTT', proximaEtapa: 'Nota Técnica' },
  { id: 'REV-01', instrumento: 'Revisão Ordinária', tema: 'Equilíbrio econômico-financeiro – Ano 6', impactoContratual: 'Revisão receitas e custos', dataAssinatura: '2028 (Planejado)', proximaEtapa: 'Preparação' },
];

// ============ SEGUROS ============
export interface Seguro {
  item: string;
  tipo: string;
  seguradora: string;
  cobertura: string;
  vigencia: string;
  status: string;
}

export const segurosData: Seguro[] = [
  { item: 'Seguro Garantia', tipo: 'XXI Seguros', seguradora: 'XXI Seguros', cobertura: '150.000.000', vigencia: '01/05/2024 a 01/05/2025', status: 'OK' },
  { item: 'Seguro de Riscos Operacionais', tipo: 'Riscos Operacionais', seguradora: 'Porto Seguro', cobertura: '200.000.000', vigencia: '10/04/2024 a 10/04/2025', status: 'OK' },
  { item: 'Seguro de Responsabilidade Civil', tipo: 'RC Geral', seguradora: 'Allianz', cobertura: '100.000.000', vigencia: '15/03/2024 a 15/03/2025', status: 'Atenção' },
  { item: 'Seguro Ambiental', tipo: 'Responsabilidade Ambiental', seguradora: 'Liberty', cobertura: '50.000.000', vigencia: '20/02/2024 a 20/03/2025', status: 'Atenção' },
  { item: 'Garantia de Investimentos', tipo: 'Carta Fiança', seguradora: 'Banco ABC', cobertura: '120.000.000', vigencia: '01/05/2024 a 01/05/2025', status: 'OK' },
];

// ============ DECISÕES ============
export interface Decisao {
  id: string;
  tema: string;
  decisaoTomada: string;
  data: string;
  responsavel: string;
  premissas: string;
  riscoAssociado: string;
}

export const decisoesData: Decisao[] = [
  { id: 'D-001', tema: 'Postergar marginal km 470', decisaoTomada: 'Aprovar postergação para Ano 3', data: '12/02/2024', responsavel: 'Diretoria', premissas: 'Atraso LI Copasa e município', riscoAssociado: 'Alto' },
  { id: 'D-002', tema: 'Aceitar passivo de drenagem', decisaoTomada: 'Assumir execução como investimento adicional', data: '28/03/2024', responsavel: 'Diretoria', premissas: 'Ausência de previsão contratual', riscoAssociado: 'Médio' },
  { id: 'D-003', tema: 'Protocolar pleito reequilíbrio', decisaoTomada: 'Protocolar com base na Cláus. 28.2.1 (d)', data: '05/04/2024', responsavel: 'Regulatório', premissas: 'Atrasos excludentes comprováveis', riscoAssociado: 'Médio' },
  { id: 'D-004', tema: 'Negociação com Prefeitura', decisaoTomada: 'Manter diálogo e buscar acordo cooperativo', data: '22/04/2024', responsavel: 'Institucional', premissas: 'Interesse público e impacto local', riscoAssociado: 'Médio' },
  { id: 'D-005', tema: 'Revisão cronograma PER 2026', decisaoTomada: 'Antecipar revisão interna', data: '30/04/2024', responsavel: 'Implantação', premissas: 'Risco de Fator D relevante', riscoAssociado: 'Alto' },
];

// ============ PASSIVOS ============
export interface Passivo {
  categoria: string;
  descricao: string;
  valorEstimado: string;
  probabilidade: string;
  impacto: string;
  status: string;
  provisaoContabil: string;
}

export const passivosData: Passivo[] = [
  { categoria: 'Trabalhista', descricao: 'Reclamações trabalhistas', valorEstimado: '2.300.000', probabilidade: 'Média', impacto: 'Médio', status: 'Em andamento', provisaoContabil: '1.150.000' },
  { categoria: 'Cível', descricao: 'Ações de terceiros', valorEstimado: '1.800.000', probabilidade: 'Média', impacto: 'Médio', status: 'Em andamento', provisaoContabil: '900.000' },
  { categoria: 'Ambiental', descricao: 'Passivo ambiental', valorEstimado: '4.500.000', probabilidade: 'Baixa', impacto: 'Alto', status: 'Monitoramento', provisaoContabil: '1.500.000' },
  { categoria: 'Regulatória', descricao: 'Risco de auto ANTT', valorEstimado: '3.200.000', probabilidade: 'Média', impacto: 'Alto', status: 'Em análise', provisaoContabil: '1.600.000' },
];

// ============ CRONOGRAMA REVERSO ============
export interface MarcoReverso {
  marco: string;
  obra: string;
  prazoContratual: string;
  dataLimite: string;
  status: string;
  responsavel: string;
}

export const cronogramaReverso: MarcoReverso[] = [
  { marco: 'LI – Licenciamento', obra: 'Marginal Sete Lagoas', prazoContratual: 'Ano 2 (2025)', dataLimite: '30/06/2024', status: 'Em andamento', responsavel: 'Meio Ambiente' },
  { marco: 'DUP – Desapropriação', obra: 'km 410 (Passarela)', prazoContratual: 'Ano 2 (2025)', dataLimite: '31/07/2024', status: 'Atrasado', responsavel: 'Fundiário' },
  { marco: 'Interferências Copasa', obra: 'km 518', prazoContratual: 'Ano 2 (2025)', dataLimite: '15/06/2024', status: 'Atrasado', responsavel: 'Implantação' },
  { marco: 'Conclusão Projeto', obra: 'Duplicação km 300-310', prazoContratual: 'Ano 1 (2024)', dataLimite: '30/04/2024', status: 'Concluído', responsavel: 'Engenharia' },
  { marco: 'Início Obras', obra: 'km 470 ao 480', prazoContratual: 'Ano 2 (2025)', dataLimite: '30/08/2024', status: 'Em andamento', responsavel: 'Implantação' },
];

// ============ RISCOS REGULATÓRIOS ============
export interface RiscoRegulatorio {
  risco: string;
  causaRaiz: string;
  probabilidade: string;
  impacto: string;
  nivel: string;
  acaoMitigadora: string;
  responsavel: string;
}

export const riscosRegulatorios: RiscoRegulatorio[] = [
  { risco: 'Atraso LI', causaRaiz: 'Órgãos ambientais', probabilidade: 'Alta', impacto: 'Alto', nivel: 'Crítico', acaoMitigadora: 'Acompanhar e agir antecipadamente', responsavel: 'Meio Ambiente' },
  { risco: 'Interferências', causaRaiz: 'Terceiros (Copasa/Cemig)', probabilidade: 'Alta', impacto: 'Alto', nivel: 'Crítico', acaoMitigadora: 'Reuniões e protocolos formais', responsavel: 'Implantação' },
  { risco: 'Fator D elevado', causaRaiz: 'Atrasos de terceiros', probabilidade: 'Alta', impacto: 'Alto', nivel: 'Crítico', acaoMitigadora: 'Documentar e protocolar ANTT', responsavel: 'Regulatório' },
  { risco: 'Desapropriações', causaRaiz: 'Judicialização', probabilidade: 'Média', impacto: 'Alto', nivel: 'Alto', acaoMitigadora: 'Negociação e monitoramento', responsavel: 'Fundiário' },
  { risco: 'Marginais urbanas', causaRaiz: 'Segmentos não arrolados', probabilidade: 'Média', impacto: 'Alto', nivel: 'Alto', acaoMitigadora: 'Pleito de reequilíbrio', responsavel: 'Regulatório' },
];

// ============ TRÁFEGO ============
export const trafego = [
  { ano: '2022', veiculosEquivalentes: 95 },
  { ano: '2023', veiculosEquivalentes: 115 },
  { ano: '2024 YTD', veiculosEquivalentes: 130 },
];

export const impactoFatorD = [
  { ano: '2024', impacto: -1.2 },
  { ano: '2025e', impacto: -2.4 },
  { ano: '2026e', impacto: -3.6 },
];

// ============ DEPENDÊNCIAS EXTERNAS ============
export interface DependenciaExterna {
  orgao: string;
  obrasImpactadas: string;
  atividade: string;
  r: string;
  a: string;
  c: string;
  i: string;
}

export const dependenciasExternas: DependenciaExterna[] = [
  { orgao: 'Prefeitura Municipal', obrasImpactadas: '001, 003, 005', atividade: 'Licenciamento (LP/LI)', r: 'MA', a: 'REG', c: 'ENG', i: 'JUR/FIN' },
  { orgao: 'SEMAD / Órgão Ambiental', obrasImpactadas: '001, 002, 005', atividade: 'Desapropriações (DUP)', r: 'FUN', a: 'REG', c: 'JUR', i: 'ENG' },
  { orgao: 'COPASA', obrasImpactadas: '001, 002, 005', atividade: 'Projeto Executivo', r: 'ENG', a: 'ENG', c: 'REG', i: '-' },
  { orgao: 'CEMIG', obrasImpactadas: '002, 005', atividade: 'Interferências', r: 'IMP', a: 'ENG', c: 'REG', i: 'JUR' },
  { orgao: 'DNIT', obrasImpactadas: '-', atividade: 'Relacionamento Município', r: 'REG', a: 'REG', c: 'MA', i: 'JUR' },
  { orgao: 'IPHAN / IEPHA', obrasImpactadas: '-', atividade: 'Defesa ANTT / Fator D', r: 'REG', a: 'JUR', c: 'FIN', i: '-' },
];

// ============ PAINEL 1 OBRIGAÇÕES MARCOS CRÍTICOS ============
export interface ObrigacaoMarco {
  id: string;
  tipo: string;
  obra: string;
  trecho: string;
  municipio: string;
  anoPer: number;
  marcoContratual: number;
  lp: { status: string; data?: string };
  li: { status: string; data?: string };
  dup: { status: string; pct?: string };
  desapropriacao: { status: string; pct?: string };
  projetoExec: { status: string; pct?: string };
  interferencias: { status: string; pct?: string };
  liberacao: { status: string; pct?: string };
  criticidade: number;
  riscoGeral: string;
  riscoFatorD: string;
  dependenciaExterna: string;
  responsavelLider: string;
  excludente: string;
  acaoRegulatoria: string;
  dataLimiteANTT: string;
  statusEvidencia: string;
}

export const obrigacoesMarcos: ObrigacaoMarco[] = [
  {
    id: '001', tipo: 'Marginal', obra: 'Marginal Direita Sete Lagoas',
    trecho: 'km 470+000 – 473+200', municipio: 'Sete Lagoas/MG',
    anoPer: 4, marcoContratual: 2027,
    lp: { status: 'Em análise', data: '02/24' },
    li: { status: 'Em negociação', data: '' },
    dup: { status: 'Não iniciado', pct: '30%' },
    desapropriacao: { status: 'Em andamento', pct: '60%' },
    projetoExec: { status: 'Em andamento', pct: '45%' },
    interferencias: { status: 'Em andamento', pct: '40%' },
    liberacao: { status: 'Não iniciado' },
    criticidade: 4, riscoGeral: 'Alto', riscoFatorD: 'Alto',
    dependenciaExterna: 'Município Copasa',
    responsavelLider: 'Implantação',
    excludente: 'Atraso em LI por pendências ambientais (órgão estadual)',
    acaoRegulatoria: 'Protocolar junto à ANTT',
    dataLimiteANTT: '15/03/2025',
    statusEvidencia: 'Parcial'
  },
  {
    id: '002', tipo: 'Dispositivo', obra: 'Retorno em Nível km 518',
    trecho: 'km 518+300', municipio: 'Paraopeba/MG',
    anoPer: 3, marcoContratual: 2026,
    lp: { status: 'Concluído', data: '09/23' },
    li: { status: 'Em andamento', data: '03/24' },
    dup: { status: 'Concluído', pct: '' },
    desapropriacao: { status: 'Em andamento', pct: '12/23' },
    projetoExec: { status: 'Em andamento', pct: '60%' },
    interferencias: { status: 'Em andamento', pct: '70%' },
    liberacao: { status: 'Não iniciado' },
    criticidade: 5, riscoGeral: 'Alto', riscoFatorD: 'Alto',
    dependenciaExterna: 'Copasa Cemig',
    responsavelLider: 'Engenharia',
    excludente: 'Atraso em interferências (Copasa e Cemig)',
    acaoRegulatoria: 'Cobrança formal às interferentes',
    dataLimiteANTT: 'Imediato',
    statusEvidencia: 'Incompleta'
  },
  {
    id: '003', tipo: 'OAE', obra: 'Viaduto X',
    trecho: 'km 123+400 – 123+680', municipio: 'Betim/MG',
    anoPer: 5, marcoContratual: 2028,
    lp: { status: 'Em análise', data: '12/23' },
    li: { status: 'Em andamento', data: '08/24' },
    dup: { status: 'Em andamento', pct: '60%' },
    desapropriacao: { status: 'Em andamento', pct: '50%' },
    projetoExec: { status: 'Em andamento' },
    interferencias: { status: 'Não iniciado' },
    liberacao: { status: 'Não iniciado' },
    criticidade: 3, riscoGeral: 'Médio', riscoFatorD: 'Médio',
    dependenciaExterna: 'Município',
    responsavelLider: 'Engenharia',
    excludente: 'Dependência de autorização municipal',
    acaoRegulatoria: 'Reunião técnica com município',
    dataLimiteANTT: '30/04/2025',
    statusEvidencia: 'OK'
  },
  {
    id: '004', tipo: 'Pavimentação', obra: 'Restauração km 300 ao 310',
    trecho: 'km 123+000 – 310+000', municipio: 'Igarapé/MG',
    anoPer: 2, marcoContratual: 2025,
    lp: { status: 'Dispensado' },
    li: { status: 'Dispensado' },
    dup: { status: 'Concluído', pct: '' },
    desapropriacao: { status: 'Concluído', pct: '10/23' },
    projetoExec: { status: 'Concluído', pct: '10/23' },
    interferencias: { status: 'Concluído', pct: '12/23' },
    liberacao: { status: 'Concluído' },
    criticidade: 2, riscoGeral: 'Baixo', riscoFatorD: 'Baixo',
    dependenciaExterna: '-',
    responsavelLider: 'Pavimentação',
    excludente: '-',
    acaoRegulatoria: 'Acompanhar',
    dataLimiteANTT: '-',
    statusEvidencia: 'OK'
  },
  {
    id: '005', tipo: 'Drenagem', obra: 'Macrodrenagem Córrego Y',
    trecho: 'km 350+200 – 350+800', municipio: 'Ibirité/MG',
    anoPer: 4, marcoContratual: 2027,
    lp: { status: 'Em andamento', data: '05/24' },
    li: { status: 'Não iniciado' },
    dup: { status: 'Dispensado' },
    desapropriacao: { status: 'Em levantamento', pct: '30%' },
    projetoExec: { status: 'Em andamento', pct: '25%' },
    interferencias: { status: 'Não iniciado' },
    liberacao: { status: 'Não iniciado' },
    criticidade: 3, riscoGeral: 'Médio', riscoFatorD: 'Médio',
    dependenciaExterna: 'Município Copasa',
    responsavelLider: 'Implantação',
    excludente: '-',
    acaoRegulatoria: 'Monitorar e documentar',
    dataLimiteANTT: '-',
    statusEvidencia: 'Parcial'
  },
];

// ============ CAMINHO CRÍTICO POR OBRA ============
export interface CaminhoCritico {
  id: string;
  obra: string;
  etapas: { nome: string; status: 'concluido' | 'emAndamento' | 'atrasado' | 'naoIniciado'; inicio: number; duracao: number }[];
}

export const caminhoCriticoData: CaminhoCritico[] = [
  {
    id: '001', obra: 'Marginal Dir. Sete Lagoas',
    etapas: [
      { nome: 'LP', status: 'emAndamento', inicio: 2024, duracao: 1 },
      { nome: 'LI', status: 'naoIniciado', inicio: 2025, duracao: 1 },
      { nome: 'DUP/Desap.', status: 'atrasado', inicio: 2025, duracao: 2 },
      { nome: 'Interferências', status: 'atrasado', inicio: 2026, duracao: 2 },
    ],
  },
  {
    id: '002', obra: 'Retorno km 518',
    etapas: [
      { nome: 'LP', status: 'concluido', inicio: 2024, duracao: 1 },
      { nome: 'LI', status: 'concluido', inicio: 2024, duracao: 1 },
      { nome: 'Interferências', status: 'emAndamento', inicio: 2025, duracao: 2 },
    ],
  },
  {
    id: '003', obra: 'Viaduto X',
    etapas: [
      { nome: 'LP', status: 'concluido', inicio: 2024, duracao: 1 },
      { nome: 'LI', status: 'emAndamento', inicio: 2025, duracao: 2 },
      { nome: 'DUP/Desap.', status: 'atrasado', inicio: 2026, duracao: 2 },
      { nome: 'Projeto Exec.', status: 'emAndamento', inicio: 2026, duracao: 2 },
    ],
  },
  {
    id: '004', obra: 'Restauração km 300-310',
    etapas: [
      { nome: 'Execução', status: 'concluido', inicio: 2024, duracao: 2 },
    ],
  },
  {
    id: '005', obra: 'Macrodrenagem Córrego Y',
    etapas: [
      { nome: 'LP', status: 'emAndamento', inicio: 2025, duracao: 1 },
      { nome: 'LI', status: 'naoIniciado', inicio: 2026, duracao: 1 },
      { nome: 'Interferências', status: 'naoIniciado', inicio: 2027, duracao: 1 },
    ],
  },
];

// ============ REEQUILÍBRIO ECONÔMICO-FINANCEIRO ============
export interface RiscoReequilibrio {
  eventoGerador: string;
  potencialImpacto: string;
  probabilidade: string;
  severidade: string;
  potencialPleito: string;
}

export const riscosReequilibrio: RiscoReequilibrio[] = [
  { eventoGerador: 'Atraso em LI por exigências adicionais', potencialImpacto: 'Alto', probabilidade: 'Alta', severidade: 'Alta', potencialPleito: 'REEP por fatos de terceiros' },
  { eventoGerador: 'Desapropriações acima do previsto', potencialImpacto: 'Alto', probabilidade: 'Alta', severidade: 'Média', potencialPleito: 'REEP por álea extraordinária' },
  { eventoGerador: 'Interferências não previstas', potencialImpacto: 'Médio', probabilidade: 'Alta', severidade: 'Média', potencialPleito: 'REEP por caso fortuito/força maior' },
  { eventoGerador: 'Chuvas atípicas/eventos extremos', potencialImpacto: 'Médio', probabilidade: 'Média', severidade: 'Média', potencialPleito: 'REEP por caso fortuito' },
  { eventoGerador: 'Alterações de padrão normativo', potencialImpacto: 'Alto', probabilidade: 'Baixa', severidade: 'Alta', potencialPleito: 'REEP por fato do poder concedente' },
];

// ============ TOP 5 OBRIGAÇÕES MAIS CRÍTICAS ============
export interface ObrigacaoCritica {
  id: string;
  obra: string;
  riscoFatorD: number;
  proximoMarco: string;
  dataCritico: string;
}

export const top5Criticas: ObrigacaoCritica[] = [
  { id: '001', obra: 'Marginal Dir. Sete Lagoas', riscoFatorD: 4, proximoMarco: 'LI', dataCritico: '15/03/2025' },
  { id: '002', obra: 'Retorno km 518', riscoFatorD: 5, proximoMarco: 'Interferências', dataCritico: 'Imediato' },
  { id: '003', obra: 'Viaduto X', riscoFatorD: 3, proximoMarco: 'LI Aut. Municipal', dataCritico: '30/04/2025' },
  { id: '005', obra: 'Macrodrenagem Córrego Y', riscoFatorD: 3, proximoMarco: 'LI', dataCritico: '30/06/2025' },
  { id: '006', obra: 'Passarela km 410', riscoFatorD: 4, proximoMarco: 'DUP', dataCritico: '-' },
];

// ============ RESUMO POR STATUS ============
export const resumoPorStatus = [
  { status: 'Concluída', count: 2, color: '#16a34a' },
  { status: 'Em andamento', count: 4, color: '#2563eb' },
  { status: 'Em análise / aguardando', count: 5, color: '#f59e0b' },
  { status: 'Atrasado / Risco', count: 8, color: '#dc2626' },
  { status: 'Não iniciadas', count: 6, color: '#9ca3af' },
];

// ============ PONTOS DE NÃO RETORNO ============
export const pontosNaoRetorno = [
  'LI da Marginal Sete Lagoas em risco de não obtenção até o limite contratual. Impacto potencial: descumprimento do marco do Ano 4 (2027) e risco de Fator D. Ação imediata necessária.',
  'Interferências da Copasa no km 518 podem impactar liberação da frente de obra do retorno.',
  'DUP do km 410 (Passarela) em fase de negociação com risco de judicialização.',
  'Ponto de não retorno para acionar ANTT com excludente: 30 dias após o evento que gerar o atraso. Não perder os prazos.',
];

// ============ RESUMO EXECUTIVO ============
export const resumoExecutivo = {
  riscosCriticos: 18,
  obrasCriticas: 12,
  exposicaoFatorD: 'R$ 236,4 MM',
  pleitosAndamento: 7,
  processosANTT: 11,
};

// ============ RADAR EXECUTIVO ============
export const top5Alertas = [
  'LI da Marginal Sete Lagoas com risco de atraso (prazo crítico 02/24)',
  'Desapropriações km 410 – ação judicial em andamento',
  'Interferências Copasa km 518 com risco de impacto no cronograma',
  'Marco PER 2026/2027 com dependências ambientais críticas',
  'Risco de Fator D por eventos excludentes não comunicados',
];

export const prioridades4Semanas = [
  'Protocolar pleito de reequilíbrio – LI Marginal',
  'Reunião técnica com Copasa e Cemig',
  'Reunião com Prefeitura Sete Lagoas',
  'Consolidar evidências das chuvas jan/2025',
  'Atualizar status das obras do PER 2026',
];
