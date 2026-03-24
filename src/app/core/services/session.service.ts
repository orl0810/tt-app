import { Injectable, computed, signal } from '@angular/core';
import { Timestamp } from 'firebase/firestore';
import type { Session } from '../interfaces/session.interface';
import type { Exercise } from '../interfaces/exercise.interface';

@Injectable({
  providedIn: 'root'
})
export class SessionService {
  private readonly sesionesMock: Session[] = [
    {
      id: 's1',
      title: 'Fundamentos de derecha',
      slug: 'fundamentos-derecha',
      level: 'beginner',
      objectives: ['forehand', 'consistency', 'footwork'],
      durationMinutes: 30,
      summary: 'Sesión centrada en los fundamentos del golpe de derecha.',
      isPremium: false,
      table: 'with',
      coachName: 'Coach Ana',
      published: true,
      exercises: [
        {
          order: 1,
          title: 'Calentamiento: peloteo controlado',
          description:
            'Intercambio de derecha suave priorizando la posición estable y el contacto limpio.',
          durationSeconds: 300,
          repetitions: 25,
          sets: 2,
          restSeconds: 30,
          coachNotes:
            'Busca ritmo constante. Si pierdes la postura, vuelve a tiros cortos.'
        },
        {
          order: 2,
          title: 'Técnica de derecha (stopped shots)',
          description:
            'Repite el gesto completo con pausas para verificar empuñadura, codo y transferencia de peso.',
          durationSeconds: 600,
          repetitions: 12,
          sets: 3,
          restSeconds: 45,
          coachNotes:
            'Pausa 1 segundo al final del golpe antes del siguiente contacto.'
        },
        {
          order: 3,
          title: 'Derecha cruzada a objetivos',
          description:
            'Apunta a zonas predefinidas (esquina–línea) manteniendo la dirección y el control.',
          durationSeconds: 600,
          repetitions: 18,
          sets: 3,
          restSeconds: 30,
          coachNotes:
            'Ajusta el ángulo de la pala con el hombro, no solo con la muñeca.'
        },
        {
          order: 4,
          title: 'Juego suave: 1 punto por control',
          description:
            'Antes de sumar puntos, realiza 2 o 3 golpes de derecha seguidos con control.',
          durationSeconds: 300,
          coachNotes:
            'Objetivo: construir confianza en el gesto bajo presión controlada.'
        }
      ] satisfies Exercise[],
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    },
    {
      id: 's2',
      title: 'Ataque intermedio con topspin',
      slug: 'ataque-intermedio-topspin',
      level: 'intermediate',
      objectives: ['forehand', 'consistency', 'footwork', 'third-ball'],
      durationMinutes: 45,
      summary: 'Trabajo de topspin de derecha y revés con desplazamientos.',
      isPremium: true,
      table: 'with',
      coachName: 'Coach Luis',
      published: true,
      exercises: [
        {
          order: 1,
          title: 'Topspin derecha: rotación y altura',
          description:
            'Topspin con foco en “cepillado” ascendente. Ajusta altura para mantener el bote en zona segura.',
          durationSeconds: 660,
          repetitions: 20,
          sets: 3,
          restSeconds: 45,
          coachNotes:
            'Mantén el contacto más adelante y acompaña con la trayectoria del hombro.'
        },
        {
          order: 2,
          title: 'Desplazamiento: cruzado a línea',
          description:
            'Secuencia de 2 golpes: primero cruzado, luego cambio a línea sin perder postura.',
          durationSeconds: 540,
          repetitions: 16,
          sets: 3,
          restSeconds: 45,
          coachNotes:
            'Planifica el pie de apoyo antes del segundo contacto.'
        },
        {
          order: 3,
          title: 'Transición ataque-defensa',
          description:
            'Ataca (topspin) y enseguida vuelve a postura defensiva para la respuesta del rival.',
          durationSeconds: 540,
          repetitions: 18,
          sets: 2,
          restSeconds: 60,
          coachNotes:
            'La primera reacción después del golpe define la calidad del siguiente tiro.'
        },
        {
          order: 4,
          title: 'Rally por rondas (3 ataques por punto)',
          description:
            'Rally controlado donde cada punto exige al menos 3 acciones de ataque encadenadas.',
          durationSeconds: 360,
          coachNotes:
            'Si faltan ataques, ajusta el tempo y busca oportunidades claras.'
        }
      ] satisfies Exercise[],
      tags: ['topspin', 'ataque'],
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    },
    {
      id: 's3',
      title: 'Juego avanzado de terceros peloteos',
      slug: 'juego-avanzado-tercer-peloteo',
      level: 'advanced',
      objectives: ['service', 'third-ball', 'consistency', 'mobility'],
      durationMinutes: 60,
      summary: 'Sesión avanzada enfocada en patrones de saque y tercer peloteo.',
      isPremium: true,
      table: 'without',
      coachName: 'Coach Marta',
      published: true,
      exercises: [
        {
          order: 1,
          title: 'Saque variado: profundidad y efecto',
          description:
            'Practica 3 tipos de saque (corto, largo, lateral) con consistencia y lectura del retorno.',
          durationSeconds: 900,
          repetitions: 12,
          sets: 3,
          restSeconds: 60,
          coachNotes:
            'Prioriza que el saque obligue al rival a devolver más alto/central.'
        },
        {
          order: 2,
          title: 'Tercer golpe ofensivo: ataque temprano',
          description:
            'Entrena el patrón de 3er golpe ofensivo según el tipo de devolución del rival.',
          durationSeconds: 900,
          repetitions: 10,
          sets: 3,
          restSeconds: 60,
          coachNotes:
            'Define “qué golpe” antes del saque, no después del retorno.'
        },
        {
          order: 3,
          title: 'Presión: secuencia 2-3 ataques',
          description:
            'Mantén presión ofensiva intentando encadenar golpes de ataque con movilidad.',
          durationSeconds: 600,
          repetitions: 14,
          sets: 2,
          restSeconds: 90,
          coachNotes:
            'Si pierdes el control, reduce potencia pero mantén la rotación.'
        },
        {
          order: 4,
          title: 'Situacionales: puntos con condiciones',
          description:
            'Juega puntos donde solo cuenta el punto si logras un tercer golpe ofensivo ganador.',
          durationSeconds: 300,
          coachNotes:
            'Evalúa el porcentaje de éxito y ajusta objetivo de saque.'
        }
      ] satisfies Exercise[],
      tags: ['saque', 'tercer-peloteo'],
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    },
    {
      id: 's4',
      title: 'Revés y movilidad (90 min)',
      slug: 'revés-movilidad-90',
      level: 'intermediate',
      objectives: ['backhand', 'mobility', 'consistency', 'footwork'],
      durationMinutes: 90,
      summary:
        'Sesión enfocada en revés bajo control y movilidad para mejorar el juego continuo.',
      isPremium: false,
      table: 'without',
      coachName: 'Coach Carlos',
      published: true,
      exercises: [
        {
          order: 1,
          title: 'Movilidad dinámica (sin pelota)',
          description:
            'Sesión de movilidad para cadera, tobillo y hombro con enfoque en cambios de dirección.',
          durationSeconds: 360,
          sets: 2,
          restSeconds: 30,
          coachNotes:
            'Mantén la respiración controlada. Busca amplitud sin perder estabilidad.'
        },
        {
          order: 2,
          title: 'Revés controlado: 3 toques por punto',
          description:
            'Puntos donde cada punto exige 3 contactos de revés para sumar control.',
          durationSeconds: 480,
          repetitions: 16,
          sets: 3,
          restSeconds: 45,
          coachNotes:
            'Prioriza el contacto limpio y la trayectoria estable antes de buscar potencia.'
        },
        {
          order: 3,
          title: 'Consistencia: rally sostenido',
          description:
            'Rally donde el objetivo es mantener calidad (no solo longitud) durante 2-3 min por ronda.',
          durationSeconds: 420,
          repetitions: 0,
          coachNotes:
            'Mide por calidad: rebotes seguros y posición preparada para el siguiente golpe.'
        }
      ] satisfies Exercise[],
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    }
  ];

  readonly sessions = signal<Session[]>(this.sesionesMock);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  readonly sesionesPrincipiantes = computed<Session[]>(() =>
    this.filterByLevel('beginner')
  );

  async loadSessions(): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      // En el futuro, aquí se sustituirá el mock por la consulta a Firestore
      this.sessions.set(this.sesionesMock);
    } catch (err) {
      this.error.set('Error al cargar sesiones');
      console.error('loadSessions error', err);
    } finally {
      this.loading.set(false);
    }
  }

  getSessions(): Session[] {
    return this.sessions();
  }

  getSessionById(id: string): Session | undefined {
    return this.sessions().find((session) => session.id === id);
  }

  filterByLevel(
    nivel: 'beginner' | 'intermediate' | 'advanced'
  ): Session[] {
    return this.sessions().filter((session) => session.level === nivel);
  }
}

