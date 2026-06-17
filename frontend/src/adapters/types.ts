import type { DetalleProblema } from '../types/reporte';

export interface PendingProblem extends DetalleProblema {
  nota_id: number;
}

export interface CompletedTask extends DetalleProblema {
  nota_id: number;
  tecnico_nombre: string;
  evidencia_url: string;
}
