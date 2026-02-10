export enum SportType {
  FUTBOL_7 = 'Fútbol 7',
  FUTBOL_SALA = 'Fútbol Sala',
  BALONCESTO = 'Baloncesto',
  TENIS = 'Tenis',
  PADEL = 'Pádel',
  VOLEY_PISTA = 'Voley Pista',
  VOLEY_PLAYA = 'Voley Playa',
  PING_PONG = 'Ping Pong',
  AJEDREZ = 'Ajedrez',
  BADMINTON = 'Bádminton',
  NATACION = 'Natación'
}

export enum MatchStatus {
  PROGRAMADO = 'Programado',
  EN_JUEGO = 'En Juego',
  FINALIZADO = 'Finalizado',
  CANCELADO = 'Cancelado'
}

export interface Sport {
  id: string;
  name: SportType;
  icon: string; // URL or icon name
  color: string;
}

export interface Match {
  id: string;
  sportId: string;
  teamA: string;
  teamB: string;
  scoreA: number | null;
  scoreB: number | null;
  date: string; // ISO String
  time: string;
  location: string;
  status: MatchStatus;
}

export interface Notice {
  id: string;
  title: string;
  description: string;
  date: string; // ISO String
  isAiGenerated?: boolean;
}

export interface TeamStats {
  team: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  pf: number; // Points For (Puntos a favor)
  pa: number; // Points Against (Puntos en contra)
  diff: number; // Difference
  points: number; // League Points (3 for win, 1 draw, 0 loss)
}