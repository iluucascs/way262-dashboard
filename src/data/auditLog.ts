// ============ AUDIT TRAIL & VERSION HISTORY ============

export interface AuditEntry {
  id: string;
  timestamp: string;
  usuario: string;
  modulo: string;
  entidade: string;
  entidadeId: string;
  campo: string;
  valorAnterior: string;
  valorNovo: string;
  tipoAlteracao: 'criacao' | 'atualizacao' | 'exclusao' | 'decisao' | 'upload';
  justificativa?: string;
}

let auditLog: AuditEntry[] = [
  { id: 'AUD-001', timestamp: '2025-05-15 09:23:00', usuario: 'carlos.silva', modulo: 'Obras', entidade: 'Obra', entidadeId: '001', campo: 'statusGeral', valorAnterior: 'Em andamento', valorNovo: 'Atrasado', tipoAlteracao: 'atualizacao', justificativa: 'Atraso na DUP judicial' },
  { id: 'AUD-002', timestamp: '2025-05-14 14:10:00', usuario: 'maria.santos', modulo: 'Riscos', entidade: 'Risco', entidadeId: 'R-003', campo: 'nivel', valorAnterior: 'Alto', valorNovo: 'Crítico', tipoAlteracao: 'atualizacao', justificativa: 'Escalação de risco Fator D' },
  { id: 'AUD-003', timestamp: '2025-05-13 16:45:00', usuario: 'joao.regulatorio', modulo: 'Pleitos', entidade: 'Pleito', entidadeId: 'P01', campo: 'status', valorAnterior: 'Em estudo', valorNovo: 'Em elaboração', tipoAlteracao: 'atualizacao' },
  { id: 'AUD-004', timestamp: '2025-05-12 11:00:00', usuario: 'ana.ambiental', modulo: 'Evidências', entidade: 'Evidência', entidadeId: 'EV-001', campo: 'documento', valorAnterior: '-', valorNovo: 'Protocolo LI Upload', tipoAlteracao: 'upload' },
  { id: 'AUD-005', timestamp: '2025-05-11 08:30:00', usuario: 'carlos.silva', modulo: 'Decisões', entidade: 'Decisão', entidadeId: 'D-001', campo: 'decisaoTomada', valorAnterior: '-', valorNovo: 'Aprovar postergação para Ano 3', tipoAlteracao: 'decisao', justificativa: 'Diretoria aprovou postergação' },
  { id: 'AUD-006', timestamp: '2025-05-10 10:15:00', usuario: 'pedro.implantacao', modulo: 'Interferências', entidade: 'Interferência', entidadeId: 'INT-002', campo: 'status', valorAnterior: 'Não iniciado', valorNovo: 'Em andamento', tipoAlteracao: 'atualizacao' },
  { id: 'AUD-007', timestamp: '2025-05-09 15:20:00', usuario: 'maria.santos', modulo: 'ANTT', entidade: 'Processo', entidadeId: 'P03', campo: 'proximaAcao', valorAnterior: 'Aguardar', valorNovo: 'Apresentar memoriais e evidências', tipoAlteracao: 'atualizacao' },
  { id: 'AUD-008', timestamp: '2025-05-08 09:00:00', usuario: 'joao.regulatorio', modulo: 'Tarifa', entidade: 'Fator D', entidadeId: 'FD-2025', campo: 'valor', valorAnterior: '0.02', valorNovo: '0.03', tipoAlteracao: 'atualizacao', justificativa: 'Recálculo com novos dados de atraso' },
  { id: 'AUD-009', timestamp: '2025-05-07 13:45:00', usuario: 'ana.ambiental', modulo: 'Obras', entidade: 'Obra', entidadeId: '002', campo: 'lp.status', valorAnterior: 'Em análise', valorNovo: 'Em andamento', tipoAlteracao: 'atualizacao' },
  { id: 'AUD-010', timestamp: '2025-05-06 16:30:00', usuario: 'carlos.silva', modulo: 'Configurações', entidade: 'Parâmetro', entidadeId: 'CFG-001', campo: 'pesoRiscoFatorD', valorAnterior: '0.30', valorNovo: '0.35', tipoAlteracao: 'atualizacao', justificativa: 'Ajuste de peso conforme diretoria' },
];

let nextId = 11;

export function addAuditEntry(entry: Omit<AuditEntry, 'id' | 'timestamp'>): AuditEntry {
  const newEntry: AuditEntry = {
    ...entry,
    id: `AUD-${String(nextId++).padStart(3, '0')}`,
    timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
  };
  auditLog = [newEntry, ...auditLog];
  return newEntry;
}

export function getAuditLog(filters?: {
  modulo?: string;
  usuario?: string;
  entidadeId?: string;
  dataInicio?: string;
  dataFim?: string;
}): AuditEntry[] {
  let result = [...auditLog];
  if (filters?.modulo) result = result.filter(e => e.modulo === filters.modulo);
  if (filters?.usuario) result = result.filter(e => e.usuario === filters.usuario);
  if (filters?.entidadeId) result = result.filter(e => e.entidadeId === filters.entidadeId);
  if (filters?.dataInicio) result = result.filter(e => e.timestamp >= filters.dataInicio!);
  if (filters?.dataFim) result = result.filter(e => e.timestamp <= filters.dataFim!);
  return result;
}

export function getVersionHistory(entidadeId: string): AuditEntry[] {
  return auditLog.filter(e => e.entidadeId === entidadeId).sort((a, b) => b.timestamp.localeCompare(a.timestamp));
}

export const auditModules = ['Obras', 'Riscos', 'Pleitos', 'Evidências', 'Decisões', 'Interferências', 'ANTT', 'Tarifa', 'Configurações', 'Municípios', 'Obrigações'];
export const auditUsers = ['carlos.silva', 'maria.santos', 'joao.regulatorio', 'ana.ambiental', 'pedro.implantacao'];
