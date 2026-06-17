import type { NotaProblema } from '../types/reporte';
import type { Usuario } from '../types/usuario';
import type { Asignacion, Evidencia } from '../types/gestion';

export class Adaptable {
  public notas: NotaProblema[];
  public usuarios: Usuario[];
  public asignaciones: Asignacion[];
  public evidencias: Evidencia[];

  constructor(
    notas: NotaProblema[],
    usuarios: Usuario[],
    asignaciones: Asignacion[],
    evidencias: Evidencia[]
  ) {
    this.notas = notas;
    this.usuarios = usuarios;
    this.asignaciones = asignaciones;
    this.evidencias = evidencias;
  }
}
