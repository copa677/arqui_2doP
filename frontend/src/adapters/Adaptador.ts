import { Objetivo } from './Objetivo';
import type { PendingProblem, CompletedTask } from './types';
import { Adaptable } from './Adaptable';
import type { DetalleProblema } from '../types/reporte';

export class Adaptador extends Objetivo {
  private adaptable: Adaptable;

  constructor(adaptable: Adaptable) {
    super();
    this.adaptable = adaptable;
  }

  /**
   * Método de petición del patrón Adapter. Delega la adaptación según el parámetro tipo.
   */
  public Peticion(tipo: 'pendientes' | 'completados'): any {
    if (tipo === 'pendientes') {
      return this.obtenerPendientes();
    } else if (tipo === 'completados') {
      return this.obtenerCompletados();
    }
    return [];
  }

  private obtenerPendientes(): PendingProblem[] {
    const pendingList: PendingProblem[] = [];

    this.adaptable.notas.forEach(nota => {
      const detalles = (nota as any).detalles as DetalleProblema[] | undefined;
      if (detalles) {
        detalles.forEach(detalle => {
          if (detalle.estado_actual === 'Pendiente') {
            pendingList.push({
              ...detalle,
              nota_id: nota.id
            });
          }
        });
      }
    });

    return pendingList;
  }

  private obtenerCompletados(): CompletedTask[] {
    const completedList: CompletedTask[] = [];

    // Filtrar los técnicos (rol_id === 2)
    const techs = this.adaptable.usuarios.filter(u => u.rol_id === 2);

    this.adaptable.notas.forEach(nota => {
      const detalles = (nota as any).detalles as DetalleProblema[] | undefined;
      if (detalles) {
        detalles.forEach(detalle => {
          if (detalle.estado_actual === 'Finalizado') {
            // A) Buscar la asignación activa correspondiente al detalle de problema
            const asig = this.adaptable.asignaciones.find(
              a => a.detalle_problema_id === detalle.id && a.activo
            );
            if (asig) {
              // B) Buscar la evidencia fotográfica activa de la asignación
              const ev = this.adaptable.evidencias.find(
                e => e.asignacion_id === asig.id && e.activo
              );
              // C) Buscar el técnico asignado
              const tech = techs.find(t => t.id === asig.usuario_id);

              if (ev) {
                completedList.push({
                  ...detalle,
                  nota_id: nota.id,
                  tecnico_nombre: tech ? `${tech.nombres} ${tech.apellidos}` : 'Técnico Desconocido',
                  evidencia_url: `http://localhost:3004${ev.url_archivo}`
                });
              }
            }
          }
        });
      }
    });

    return completedList;
  }
}
