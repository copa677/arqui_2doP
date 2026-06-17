export abstract class Objetivo {
  abstract Peticion(tipo: 'pendientes' | 'completados'): any;
}

