import { Match, MatchStatus, Notice, Sport, SportType } from './types';

export const SPORTS_DATA: Sport[] = [
  { id: 's1', name: SportType.FUTBOL_7, icon: 'football', color: 'bg-emerald-600' },
  { id: 's2', name: SportType.BALONCESTO, icon: 'basketball', color: 'bg-orange-500' },
  { id: 's3', name: SportType.TENIS, icon: 'tennis', color: 'bg-yellow-500' },
  { id: 's4', name: SportType.VOLEY_PISTA, icon: 'volleyball', color: 'bg-pink-600' },
  { id: 's5', name: SportType.PADEL, icon: 'activity', color: 'bg-lime-500' },
  { id: 's6', name: SportType.VOLEY_PLAYA, icon: 'sun', color: 'bg-amber-400' },
  { id: 's7', name: SportType.PING_PONG, icon: 'circle', color: 'bg-red-500' },
  { id: 's8', name: SportType.FUTBOL_SALA, icon: 'activity', color: 'bg-blue-600' },
  { id: 's9', name: SportType.AJEDREZ, icon: 'grid', color: 'bg-slate-500' },
  { id: 's10', name: SportType.BADMINTON, icon: 'wind', color: 'bg-teal-400' },
];

const today = new Date();
const yesterday = new Date(today);
yesterday.setDate(yesterday.getDate() - 1);
const tomorrow = new Date(today);
tomorrow.setDate(tomorrow.getDate() + 1);

// Bracket IDs for Futbol 7
const F7_IDS = {
  R1_1: 'f7_r1_1', R1_2: 'f7_r1_2', R1_3: 'f7_r1_3', R1_4: 'f7_r1_4',
  R1_5: 'f7_r1_5', R1_6: 'f7_r1_6', R1_7: 'f7_r1_7', R1_8: 'f7_r1_8',
  QF_1: 'f7_qf_1', QF_2: 'f7_qf_2', QF_3: 'f7_qf_3', QF_4: 'f7_qf_4',
  SF_1: 'f7_sf_1', SF_2: 'f7_sf_2',
  FINAL: 'f7_final', THIRD: 'f7_3rd'
};

// Bracket IDs for Futbol Sala
const FS_IDS = {
  QF_1: 'fs_qf_1', QF_2: 'fs_qf_2', QF_3: 'fs_qf_3', QF_4: 'fs_qf_4',
  SF_1: 'fs_sf_1', SF_2: 'fs_sf_2',
  FINAL: 'fs_final', THIRD: 'fs_3rd'
};

// Bracket IDs for Tenis
const T_IDS = {
  R1_1: 't_r1_1', R1_2: 't_r1_2', R1_3: 't_r1_3', R1_4: 't_r1_4',
  R1_5: 't_r1_5', R1_6: 't_r1_6', R1_7: 't_r1_7', R1_8: 't_r1_8',
  QF_1: 't_qf_1', QF_2: 't_qf_2', QF_3: 't_qf_3', QF_4: 't_qf_4',
  SF_1: 't_sf_1', SF_2: 't_sf_2',
  FINAL: 't_final', THIRD: 't_3rd'
};

// Bracket IDs for Padel
const P_IDS = {
  R1_1: 'p_r1_1', R1_2: 'p_r1_2', R1_3: 'p_r1_3', R1_4: 'p_r1_4',
  R1_5: 'p_r1_5', R1_6: 'p_r1_6', R1_7: 'p_r1_7', R1_8: 'p_r1_8',
  QF_1: 'p_qf_1', QF_2: 'p_qf_2', QF_3: 'p_qf_3', QF_4: 'p_qf_4',
  SF_1: 'p_sf_1', SF_2: 'p_sf_2',
  FINAL: 'p_final', THIRD: 'p_3rd'
};

// Bracket IDs for Baloncesto (if there is a final phase later)
const B_IDS = {
  FINAL: 'b_final', 
  THIRD: 'b_3rd'
};

// Bracket IDs for Voley Pista (Based on image)
const VO_IDS = {
  R1_1: 'vo_r1_1', // DeporCabras vs Teleñecos
  R1_2: 'vo_r1_2', // *Teleñecos* vs Los mancos
  R1_3: 'vo_r1_3', // VICTORIA vs Olympique
  R1_4: 'vo_r1_4', // Deporautistas BYE
  SF_1: 'vo_sf_1', // Winner 1 vs Winner 2
  SF_2: 'vo_sf_2', // Deporautistas vs Winner 3
  FINAL: 'vo_final',
  THIRD: 'vo_3rd'
};

// Bracket IDs for Voley Playa
// R1 are "Octavos" but most are BYEs to simulate the seeds waiting
const VP_IDS = {
  R1_1: 'vp_r1_1', R1_2: 'vp_r1_2', R1_3: 'vp_r1_3', R1_4: 'vp_r1_4',
  R1_5: 'vp_r1_5', R1_6: 'vp_r1_6', R1_7: 'vp_r1_7', R1_8: 'vp_r1_8',
  QF_1: 'vp_qf_1', QF_2: 'vp_qf_2', QF_3: 'vp_qf_3', QF_4: 'vp_qf_4',
  SF_1: 'vp_sf_1', SF_2: 'vp_sf_2',
  FINAL: 'vp_final', THIRD: 'vp_3rd'
};

// Badminton IDs
const BA_IDS = {
  FINAL: 'ba_final',
  THIRD: 'ba_3rd'
};

export const INITIAL_MATCHES: Match[] = [
  // --- FUTBOL 7 BRACKET (ROUND OF 16) ---
  {
    id: F7_IDS.R1_1, sportId: 's1', status: MatchStatus.PROGRAMADO,
    teamA: 'Azulejos Marisa', teamB: 'Combazo FC', scoreA: null, scoreB: null,
    date: tomorrow.toISOString().split('T')[0], time: '10:00', location: 'Campo 1'
  },
  {
    id: F7_IDS.R1_2, sportId: 's1', status: MatchStatus.PROGRAMADO,
    teamA: 'TeleBarraca', teamB: 'Gifis FC', scoreA: null, scoreB: null,
    date: tomorrow.toISOString().split('T')[0], time: '11:00', location: 'Campo 1'
  },
  {
    id: F7_IDS.R1_3, sportId: 's1', status: MatchStatus.PROGRAMADO,
    teamA: 'Pana Manzana', teamB: 'Paris Saint-Jornet', scoreA: null, scoreB: null,
    date: tomorrow.toISOString().split('T')[0], time: '12:00', location: 'Campo 1'
  },
  {
    id: F7_IDS.R1_4, sportId: 's1', status: MatchStatus.PROGRAMADO,
    teamA: 'MuiSensibles FC', teamB: 'Thorme FC', scoreA: null, scoreB: null,
    date: tomorrow.toISOString().split('T')[0], time: '13:00', location: 'Campo 1'
  },
  {
    id: F7_IDS.R1_5, sportId: 's1', status: MatchStatus.PROGRAMADO,
    teamA: 'Trivial FC', teamB: 'Real Banana', scoreA: null, scoreB: null,
    date: tomorrow.toISOString().split('T')[0], time: '10:00', location: 'Campo 2'
  },
  {
    id: F7_IDS.R1_6, sportId: 's1', status: MatchStatus.PROGRAMADO,
    teamA: 'Real Matriz', teamB: 'Telecade FC', scoreA: null, scoreB: null,
    date: tomorrow.toISOString().split('T')[0], time: '11:00', location: 'Campo 2'
  },
  {
    id: F7_IDS.R1_7, sportId: 's1', status: MatchStatus.PROGRAMADO,
    teamA: 'FC Nanomesa', teamB: 'Ñañicos FC', scoreA: null, scoreB: null,
    date: tomorrow.toISOString().split('T')[0], time: '12:00', location: 'Campo 2'
  },
  {
    id: F7_IDS.R1_8, sportId: 's1', status: MatchStatus.FINALIZADO,
    teamA: 'Teleconos FC', teamB: 'BYE', scoreA: 1, scoreB: 0,
    date: today.toISOString().split('T')[0], time: '00:00', location: 'N/A'
  },
  // --- F7 QUARTER FINALS ---
  { id: F7_IDS.QF_1, sportId: 's1', status: MatchStatus.PROGRAMADO, teamA: 'TBD', teamB: 'TBD', scoreA: null, scoreB: null, date: '2026-06-15', time: '10:00', location: 'Campo Principal' },
  { id: F7_IDS.QF_2, sportId: 's1', status: MatchStatus.PROGRAMADO, teamA: 'TBD', teamB: 'TBD', scoreA: null, scoreB: null, date: '2026-06-15', time: '11:00', location: 'Campo Principal' },
  { id: F7_IDS.QF_3, sportId: 's1', status: MatchStatus.PROGRAMADO, teamA: 'TBD', teamB: 'TBD', scoreA: null, scoreB: null, date: '2026-06-15', time: '12:00', location: 'Campo Principal' },
  { id: F7_IDS.QF_4, sportId: 's1', status: MatchStatus.PROGRAMADO, teamA: 'TBD', teamB: 'Teleconos FC', scoreA: null, scoreB: null, date: '2026-06-15', time: '13:00', location: 'Campo Principal' },
  // --- F7 SEMI FINALS ---
  { id: F7_IDS.SF_1, sportId: 's1', status: MatchStatus.PROGRAMADO, teamA: 'TBD', teamB: 'TBD', scoreA: null, scoreB: null, date: '2026-06-16', time: '18:00', location: 'Estadio' },
  { id: F7_IDS.SF_2, sportId: 's1', status: MatchStatus.PROGRAMADO, teamA: 'TBD', teamB: 'TBD', scoreA: null, scoreB: null, date: '2026-06-16', time: '19:30', location: 'Estadio' },
  // --- F7 FINAL & 3RD ---
  { id: F7_IDS.FINAL, sportId: 's1', status: MatchStatus.PROGRAMADO, teamA: 'TBD', teamB: 'TBD', scoreA: null, scoreB: null, date: '2026-06-17', time: '20:00', location: 'Estadio Final' },
  { id: F7_IDS.THIRD, sportId: 's1', status: MatchStatus.PROGRAMADO, teamA: 'TBD', teamB: 'TBD', scoreA: null, scoreB: null, date: '2026-06-17', time: '18:00', location: 'Estadio Final' },

  // --- FUTBOL SALA BRACKET (QUARTER FINALS) ---
  {
    id: FS_IDS.QF_1, sportId: 's8', status: MatchStatus.PROGRAMADO,
    teamA: 'Payo Vallecano CF', teamB: 'Los Acartonaos', scoreA: null, scoreB: null,
    date: tomorrow.toISOString().split('T')[0], time: '10:00', location: 'Pabellón A'
  },
  {
    id: FS_IDS.QF_2, sportId: 's8', status: MatchStatus.PROGRAMADO,
    teamA: 'MuiTorpes', teamB: 'Bordaleta', scoreA: null, scoreB: null,
    date: tomorrow.toISOString().split('T')[0], time: '11:00', location: 'Pabellón A'
  },
  {
    id: FS_IDS.QF_3, sportId: 's8', status: MatchStatus.PROGRAMADO,
    teamA: 'Satélites F.C.', teamB: 'Primero Gifis FS', scoreA: null, scoreB: null,
    date: tomorrow.toISOString().split('T')[0], time: '12:00', location: 'Pabellón A'
  },
  {
    id: FS_IDS.QF_4, sportId: 's8', status: MatchStatus.PROGRAMADO,
    teamA: 'Nottinghan Por', teamB: 'La Banda De Vila', scoreA: null, scoreB: null,
    date: tomorrow.toISOString().split('T')[0], time: '13:00', location: 'Pabellón A'
  },
  // --- FS SEMI FINALS ---
  { id: FS_IDS.SF_1, sportId: 's8', status: MatchStatus.PROGRAMADO, teamA: 'TBD', teamB: 'TBD', scoreA: null, scoreB: null, date: '2026-06-16', time: '18:00', location: 'Pabellón Central' },
  { id: FS_IDS.SF_2, sportId: 's8', status: MatchStatus.PROGRAMADO, teamA: 'TBD', teamB: 'TBD', scoreA: null, scoreB: null, date: '2026-06-16', time: '19:30', location: 'Pabellón Central' },
  // --- FS FINAL & 3RD ---
  { id: FS_IDS.FINAL, sportId: 's8', status: MatchStatus.PROGRAMADO, teamA: 'TBD', teamB: 'TBD', scoreA: null, scoreB: null, date: '2026-06-17', time: '20:00', location: 'Pabellón Central' },
  { id: FS_IDS.THIRD, sportId: 's8', status: MatchStatus.PROGRAMADO, teamA: 'TBD', teamB: 'TBD', scoreA: null, scoreB: null, date: '2026-06-17', time: '18:00', location: 'Pabellón Central' },

  // --- TENIS BRACKET (ROUND OF 16) ---
  {
    id: T_IDS.R1_1, sportId: 's3', status: MatchStatus.PROGRAMADO,
    teamA: 'Maestro Pascual Iván', teamB: 'Lozano Tarin Pau', scoreA: null, scoreB: null,
    date: tomorrow.toISOString().split('T')[0], time: '09:00', location: 'Pista 1'
  },
  {
    id: T_IDS.R1_2, sportId: 's3', status: MatchStatus.PROGRAMADO,
    teamA: 'Gavilà Ferrer Laia', teamB: 'Cerrada Cava Lara', scoreA: null, scoreB: null,
    date: tomorrow.toISOString().split('T')[0], time: '10:00', location: 'Pista 2'
  },
  {
    id: T_IDS.R1_3, sportId: 's3', status: MatchStatus.PROGRAMADO,
    teamA: 'Escobar Jiménez Miguel', teamB: 'Hernández Martínez Miguel', scoreA: null, scoreB: null,
    date: tomorrow.toISOString().split('T')[0], time: '11:00', location: 'Pista 1'
  },
  {
    id: T_IDS.R1_4, sportId: 's3', status: MatchStatus.PROGRAMADO,
    teamA: 'García García Carlos', teamB: 'Oller Perales Daniel', scoreA: null, scoreB: null,
    date: tomorrow.toISOString().split('T')[0], time: '12:00', location: 'Pista 2'
  },
  {
    id: T_IDS.R1_5, sportId: 's3', status: MatchStatus.PROGRAMADO,
    teamA: 'Pons Escobar Alejandro', teamB: 'López Zaera Rodrigo', scoreA: null, scoreB: null,
    date: tomorrow.toISOString().split('T')[0], time: '13:00', location: 'Pista 1'
  },
  {
    id: T_IDS.R1_6, sportId: 's3', status: MatchStatus.PROGRAMADO,
    teamA: 'Alejandro Cañadas Rodriguez', teamB: 'González Garijo Juan', scoreA: null, scoreB: null,
    date: tomorrow.toISOString().split('T')[0], time: '14:00', location: 'Pista 2'
  },
  {
    id: T_IDS.R1_7, sportId: 's3', status: MatchStatus.PROGRAMADO,
    teamA: 'Giner Colilla Hector', teamB: 'Diago Arenas Sergi', scoreA: null, scoreB: null,
    date: tomorrow.toISOString().split('T')[0], time: '15:00', location: 'Pista 1'
  },
  {
    id: T_IDS.R1_8, sportId: 's3', status: MatchStatus.FINALIZADO,
    teamA: 'Flor Martínez Darío', teamB: 'BYE', scoreA: 1, scoreB: 0,
    date: today.toISOString().split('T')[0], time: '00:00', location: 'N/A'
  },
  // --- TENIS QUARTER FINALS ---
  { id: T_IDS.QF_1, sportId: 's3', status: MatchStatus.PROGRAMADO, teamA: 'TBD', teamB: 'TBD', scoreA: null, scoreB: null, date: '2026-06-15', time: '09:00', location: 'Pista Principal' },
  { id: T_IDS.QF_2, sportId: 's3', status: MatchStatus.PROGRAMADO, teamA: 'TBD', teamB: 'TBD', scoreA: null, scoreB: null, date: '2026-06-15', time: '10:30', location: 'Pista Principal' },
  { id: T_IDS.QF_3, sportId: 's3', status: MatchStatus.PROGRAMADO, teamA: 'TBD', teamB: 'TBD', scoreA: null, scoreB: null, date: '2026-06-15', time: '12:00', location: 'Pista Principal' },
  { id: T_IDS.QF_4, sportId: 's3', status: MatchStatus.PROGRAMADO, teamA: 'TBD', teamB: 'Flor Martínez Darío', scoreA: null, scoreB: null, date: '2026-06-15', time: '13:30', location: 'Pista Principal' },
  // --- TENIS SEMI FINALS ---
  { id: T_IDS.SF_1, sportId: 's3', status: MatchStatus.PROGRAMADO, teamA: 'TBD', teamB: 'TBD', scoreA: null, scoreB: null, date: '2026-06-16', time: '10:00', location: 'Pista Central' },
  { id: T_IDS.SF_2, sportId: 's3', status: MatchStatus.PROGRAMADO, teamA: 'TBD', teamB: 'TBD', scoreA: null, scoreB: null, date: '2026-06-16', time: '12:00', location: 'Pista Central' },
  // --- TENIS FINAL & 3RD ---
  { id: T_IDS.FINAL, sportId: 's3', status: MatchStatus.PROGRAMADO, teamA: 'TBD', teamB: 'TBD', scoreA: null, scoreB: null, date: '2026-06-17', time: '11:00', location: 'Pista Central' },
  { id: T_IDS.THIRD, sportId: 's3', status: MatchStatus.PROGRAMADO, teamA: 'TBD', teamB: 'TBD', scoreA: null, scoreB: null, date: '2026-06-17', time: '09:00', location: 'Pista 1' },

  // --- PADEL BRACKET (ROUND OF 16) ---
  {
    id: P_IDS.R1_1, sportId: 's5', status: MatchStatus.PROGRAMADO,
    teamA: 'Fontanet / Alcover', teamB: 'Ivars / García', scoreA: null, scoreB: null,
    date: tomorrow.toISOString().split('T')[0], time: '09:00', location: 'Pista Padel 1'
  },
  {
    id: P_IDS.R1_2, sportId: 's5', status: MatchStatus.PROGRAMADO,
    teamA: 'Pons / Llopis', teamB: 'Berenguer / López', scoreA: null, scoreB: null,
    date: tomorrow.toISOString().split('T')[0], time: '10:00', location: 'Pista Padel 2'
  },
  {
    id: P_IDS.R1_3, sportId: 's5', status: MatchStatus.PROGRAMADO,
    teamA: 'Sandoval / Sahuquillo', teamB: 'Álvarez / Arribas', scoreA: null, scoreB: null,
    date: tomorrow.toISOString().split('T')[0], time: '11:00', location: 'Pista Padel 1'
  },
  {
    id: P_IDS.R1_4, sportId: 's5', status: MatchStatus.PROGRAMADO,
    teamA: 'Cabezas / Castellano', teamB: 'Coronado / Fuster', scoreA: null, scoreB: null,
    date: tomorrow.toISOString().split('T')[0], time: '12:00', location: 'Pista Padel 2'
  },
  {
    id: P_IDS.R1_5, sportId: 's5', status: MatchStatus.PROGRAMADO,
    teamA: 'Abascal / Cabezas', teamB: 'López / Pons', scoreA: null, scoreB: null,
    date: tomorrow.toISOString().split('T')[0], time: '13:00', location: 'Pista Padel 1'
  },
  {
    id: P_IDS.R1_6, sportId: 's5', status: MatchStatus.PROGRAMADO,
    teamA: 'Moreno / Díaz', teamB: 'Sanz / Rebole', scoreA: null, scoreB: null,
    date: tomorrow.toISOString().split('T')[0], time: '14:00', location: 'Pista Padel 2'
  },
  {
    id: P_IDS.R1_7, sportId: 's5', status: MatchStatus.PROGRAMADO,
    teamA: 'Santos / Cañadas', teamB: 'Faus / Partner', scoreA: null, scoreB: null,
    date: tomorrow.toISOString().split('T')[0], time: '15:00', location: 'Pista Padel 1'
  },
  {
    id: P_IDS.R1_8, sportId: 's5', status: MatchStatus.FINALIZADO,
    teamA: 'Pareja 15', teamB: 'BYE', scoreA: 1, scoreB: 0,
    date: today.toISOString().split('T')[0], time: '00:00', location: 'N/A'
  },
  // --- PADEL QUARTER FINALS ---
  { id: P_IDS.QF_1, sportId: 's5', status: MatchStatus.PROGRAMADO, teamA: 'TBD', teamB: 'TBD', scoreA: null, scoreB: null, date: '2026-06-15', time: '16:00', location: 'Pista Padel Central' },
  { id: P_IDS.QF_2, sportId: 's5', status: MatchStatus.PROGRAMADO, teamA: 'TBD', teamB: 'TBD', scoreA: null, scoreB: null, date: '2026-06-15', time: '17:00', location: 'Pista Padel Central' },
  { id: P_IDS.QF_3, sportId: 's5', status: MatchStatus.PROGRAMADO, teamA: 'TBD', teamB: 'TBD', scoreA: null, scoreB: null, date: '2026-06-15', time: '18:00', location: 'Pista Padel Central' },
  { id: P_IDS.QF_4, sportId: 's5', status: MatchStatus.PROGRAMADO, teamA: 'TBD', teamB: 'Pareja 15', scoreA: null, scoreB: null, date: '2026-06-15', time: '19:00', location: 'Pista Padel Central' },
  // --- PADEL SEMI FINALS ---
  { id: P_IDS.SF_1, sportId: 's5', status: MatchStatus.PROGRAMADO, teamA: 'TBD', teamB: 'TBD', scoreA: null, scoreB: null, date: '2026-06-16', time: '16:00', location: 'Pista Padel Central' },
  { id: P_IDS.SF_2, sportId: 's5', status: MatchStatus.PROGRAMADO, teamA: 'TBD', teamB: 'TBD', scoreA: null, scoreB: null, date: '2026-06-16', time: '18:00', location: 'Pista Padel Central' },
  // --- PADEL FINAL & 3RD ---
  { id: P_IDS.FINAL, sportId: 's5', status: MatchStatus.PROGRAMADO, teamA: 'TBD', teamB: 'TBD', scoreA: null, scoreB: null, date: '2026-06-17', time: '12:00', location: 'Pista Padel Central' },
  { id: P_IDS.THIRD, sportId: 's5', status: MatchStatus.PROGRAMADO, teamA: 'TBD', teamB: 'TBD', scoreA: null, scoreB: null, date: '2026-06-17', time: '10:00', location: 'Pista Padel 2' },

  // --- VOLEY PISTA BRACKET ---
  // Ronda 1
  {
    id: VO_IDS.R1_1, sportId: 's4', status: MatchStatus.PROGRAMADO,
    teamA: 'DeporCabras', teamB: 'Teleñecos', scoreA: null, scoreB: null,
    date: tomorrow.toISOString().split('T')[0], time: '16:00', location: 'Pabellón Voley'
  },
  {
    id: VO_IDS.R1_2, sportId: 's4', status: MatchStatus.PROGRAMADO,
    teamA: 'Teleñecos', teamB: 'Los Mancos De Lepanto', scoreA: null, scoreB: null,
    date: tomorrow.toISOString().split('T')[0], time: '17:00', location: 'Pabellón Voley'
  },
  {
    id: VO_IDS.R1_3, sportId: 's4', status: MatchStatus.PROGRAMADO,
    teamA: 'Victoria', teamB: 'Olympique De Suspensos', scoreA: null, scoreB: null,
    date: tomorrow.toISOString().split('T')[0], time: '18:00', location: 'Pabellón Voley'
  },
  // Deporautistas starts in next round (BYE in R1)
  {
    id: VO_IDS.R1_4, sportId: 's4', status: MatchStatus.FINALIZADO,
    teamA: 'Deporautistas', teamB: 'BYE', scoreA: 1, scoreB: 0,
    date: today.toISOString().split('T')[0], time: '00:00', location: 'N/A'
  },
  
  // Ronda 2 (Semifinales)
  { id: VO_IDS.SF_1, sportId: 's4', status: MatchStatus.PROGRAMADO, teamA: 'TBD', teamB: 'TBD', scoreA: null, scoreB: null, date: '2026-06-16', time: '16:00', location: 'Pabellón Voley Central' }, // Winner 1 vs Winner 2
  { id: VO_IDS.SF_2, sportId: 's4', status: MatchStatus.PROGRAMADO, teamA: 'Deporautistas', teamB: 'TBD', scoreA: null, scoreB: null, date: '2026-06-16', time: '17:00', location: 'Pabellón Voley Central' }, // Deporautistas vs Winner 3

  // Final & 3rd
  { id: VO_IDS.FINAL, sportId: 's4', status: MatchStatus.PROGRAMADO, teamA: 'TBD', teamB: 'TBD', scoreA: null, scoreB: null, date: '2026-06-17', time: '12:00', location: 'Pabellón Voley Central' },
  { id: VO_IDS.THIRD, sportId: 's4', status: MatchStatus.PROGRAMADO, teamA: 'TBD', teamB: 'TBD', scoreA: null, scoreB: null, date: '2026-06-17', time: '10:00', location: 'Pista Auxiliar' },

  // --- BASKETBALL LEAGUE (Liga Todos Contra Todos) ---
  {
    id: 'b_l1', sportId: 's2', status: MatchStatus.PROGRAMADO,
    teamA: 'Winneres POV', teamB: 'Los Green Lanterns', scoreA: null, scoreB: null,
    date: tomorrow.toISOString().split('T')[0], time: '16:00', location: 'Pista Basket'
  },
  {
    id: 'b_l2', sportId: 's2', status: MatchStatus.PROGRAMADO,
    teamA: 'Gifis', teamB: 'Los Mazots', scoreA: null, scoreB: null,
    date: tomorrow.toISOString().split('T')[0], time: '16:45', location: 'Pista Basket'
  },
  {
    id: 'b_l3', sportId: 's2', status: MatchStatus.PROGRAMADO,
    teamA: 'Thorme', teamB: 'Winneres POV', scoreA: null, scoreB: null,
    date: tomorrow.toISOString().split('T')[0], time: '17:30', location: 'Pista Basket'
  },
  {
    id: 'b_l4', sportId: 's2', status: MatchStatus.PROGRAMADO,
    teamA: 'Los Green Lanterns', teamB: 'Gifis', scoreA: null, scoreB: null,
    date: tomorrow.toISOString().split('T')[0], time: '18:15', location: 'Pista Basket'
  },
  {
    id: 'b_l5', sportId: 's2', status: MatchStatus.PROGRAMADO,
    teamA: 'Los Mazots', teamB: 'Thorme', scoreA: null, scoreB: null,
    date: tomorrow.toISOString().split('T')[0], time: '19:00', location: 'Pista Basket'
  },
  // --- BASKETBALL FINALS ---
  { id: B_IDS.FINAL, sportId: 's2', status: MatchStatus.PROGRAMADO, teamA: '1º Liga', teamB: '2º Liga', scoreA: null, scoreB: null, date: '2026-06-17', time: '12:00', location: 'Pista Central Basket' },

  // --- VOLEY PLAYA BRACKET ---
  // Round 1 (Previa / Octavos) - Including BYEs to make tree symmetrical
  {
    id: VP_IDS.R1_1, sportId: 's6', status: MatchStatus.PROGRAMADO,
    teamA: 'Ngr', teamB: 'Corina Y Martí', scoreA: null, scoreB: null,
    date: tomorrow.toISOString().split('T')[0], time: '09:00', location: 'Pista Arena'
  },
  // Dummy matches for BYEs (Top Seeds)
  { id: VP_IDS.R1_2, sportId: 's6', status: MatchStatus.FINALIZADO, teamA: 'Sin Capucha Que No Llueve', teamB: 'BYE', scoreA: 1, scoreB: 0, date: today.toISOString(), time: '00:00', location: 'N/A' },
  { id: VP_IDS.R1_3, sportId: 's6', status: MatchStatus.FINALIZADO, teamA: 'Tic Tac', teamB: 'BYE', scoreA: 1, scoreB: 0, date: today.toISOString(), time: '00:00', location: 'N/A' },
  { id: VP_IDS.R1_4, sportId: 's6', status: MatchStatus.FINALIZADO, teamA: 'Sin Capucha Que No Llueve', teamB: 'BYE', scoreA: 1, scoreB: 0, date: today.toISOString(), time: '00:00', location: 'N/A' },
  { id: VP_IDS.R1_5, sportId: 's6', status: MatchStatus.FINALIZADO, teamA: 'Filete Taekwondoka', teamB: 'BYE', scoreA: 1, scoreB: 0, date: today.toISOString(), time: '00:00', location: 'N/A' },
  { id: VP_IDS.R1_6, sportId: 's6', status: MatchStatus.FINALIZADO, teamA: 'Los Chunguitos', teamB: 'BYE', scoreA: 1, scoreB: 0, date: today.toISOString(), time: '00:00', location: 'N/A' },
  { id: VP_IDS.R1_7, sportId: 's6', status: MatchStatus.FINALIZADO, teamA: 'Los Trentwins', teamB: 'BYE', scoreA: 1, scoreB: 0, date: today.toISOString(), time: '00:00', location: 'N/A' },
  { id: VP_IDS.R1_8, sportId: 's6', status: MatchStatus.FINALIZADO, teamA: 'El Feo Y El Malo', teamB: 'BYE', scoreA: 1, scoreB: 0, date: today.toISOString(), time: '00:00', location: 'N/A' },

  // Quarter Finals (Pairs Winners)
  { id: VP_IDS.QF_1, sportId: 's6', status: MatchStatus.PROGRAMADO, teamA: 'TBD', teamB: 'Sin Capucha Que No Llueve', scoreA: null, scoreB: null, date: '2026-06-15', time: '10:00', location: 'Pista Arena' }, // Winner 1 (Real) vs Winner 2 (Seed #1)
  { id: VP_IDS.QF_2, sportId: 's6', status: MatchStatus.PROGRAMADO, teamA: 'Tic Tac', teamB: 'Sin Capucha Que No Llueve', scoreA: null, scoreB: null, date: '2026-06-15', time: '11:00', location: 'Pista Arena' }, // Winner 3 (#4) vs Winner 4 (#5)
  { id: VP_IDS.QF_3, sportId: 's6', status: MatchStatus.PROGRAMADO, teamA: 'Filete Taekwondoka', teamB: 'Los Chunguitos', scoreA: null, scoreB: null, date: '2026-06-15', time: '12:00', location: 'Pista Arena' }, // Winner 5 (#2) vs Winner 6 (#7)
  { id: VP_IDS.QF_4, sportId: 's6', status: MatchStatus.PROGRAMADO, teamA: 'Los Trentwins', teamB: 'El Feo Y El Malo', scoreA: null, scoreB: null, date: '2026-06-15', time: '13:00', location: 'Pista Arena' }, // Winner 7 (#3) vs Winner 8 (#6)
  
  // Semi Finals
  { id: VP_IDS.SF_1, sportId: 's6', status: MatchStatus.PROGRAMADO, teamA: 'TBD', teamB: 'TBD', scoreA: null, scoreB: null, date: '2026-06-16', time: '17:00', location: 'Pista Arena Central' },
  { id: VP_IDS.SF_2, sportId: 's6', status: MatchStatus.PROGRAMADO, teamA: 'TBD', teamB: 'TBD', scoreA: null, scoreB: null, date: '2026-06-16', time: '18:00', location: 'Pista Arena Central' },
  // Final & 3rd
  { id: VP_IDS.FINAL, sportId: 's6', status: MatchStatus.PROGRAMADO, teamA: 'TBD', teamB: 'TBD', scoreA: null, scoreB: null, date: '2026-06-17', time: '13:00', location: 'Pista Arena Central' },
  { id: VP_IDS.THIRD, sportId: 's6', status: MatchStatus.PROGRAMADO, teamA: 'TBD', teamB: 'TBD', scoreA: null, scoreB: null, date: '2026-06-17', time: '11:00', location: 'Pista Arena 2' },

  // --- PING PONG LEAGUE (Jornadas 1, 2, 3) ---
  // Jornada 1
  {
    id: 'pp_j1_1', sportId: 's7', status: MatchStatus.PROGRAMADO,
    teamA: 'Mañogil^2, David', teamB: 'Gamero Sanchez, Antonio', scoreA: null, scoreB: null,
    date: tomorrow.toISOString().split('T')[0], time: '10:00', location: 'Mesa 1'
  },
  {
    id: 'pp_j1_2', sportId: 's7', status: MatchStatus.PROGRAMADO,
    teamA: 'Bochons Torrijo, Guillem', teamB: 'García Hernández, Álvaro', scoreA: null, scoreB: null,
    date: tomorrow.toISOString().split('T')[0], time: '10:30', location: 'Mesa 1'
  },
  // Jornada 2
  {
    id: 'pp_j2_1', sportId: 's7', status: MatchStatus.PROGRAMADO,
    teamA: 'Gamero Sanchez, Antonio', teamB: 'Bochons Torrijo, Guillem', scoreA: null, scoreB: null,
    date: tomorrow.toISOString().split('T')[0], time: '11:00', location: 'Mesa 1'
  },
  {
    id: 'pp_j2_2', sportId: 's7', status: MatchStatus.PROGRAMADO,
    teamA: 'García Hernández, Álvaro', teamB: 'Mañogil^2, David', scoreA: null, scoreB: null,
    date: tomorrow.toISOString().split('T')[0], time: '11:30', location: 'Mesa 1'
  },
  // Jornada 3
  {
    id: 'pp_j3_1', sportId: 's7', status: MatchStatus.PROGRAMADO,
    teamA: 'García Hernández, Álvaro', teamB: 'Gamero Sanchez, Antonio', scoreA: null, scoreB: null,
    date: tomorrow.toISOString().split('T')[0], time: '12:00', location: 'Mesa 1'
  },
  {
    id: 'pp_j3_2', sportId: 's7', status: MatchStatus.PROGRAMADO,
    teamA: 'Mañogil^2, David', teamB: 'Bochons Torrijo, Guillem', scoreA: null, scoreB: null,
    date: tomorrow.toISOString().split('T')[0], time: '12:30', location: 'Mesa 1'
  },

  // --- BADMINTON (2 Groups + Finals) ---
  // Group A
  {
    id: 'ba_a1', sportId: 's10', status: MatchStatus.PROGRAMADO,
    teamA: 'Porter Varea Maria Isabel', teamB: 'Espinosa Ginés, Laura Shu', scoreA: null, scoreB: null,
    date: tomorrow.toISOString().split('T')[0], time: '16:00', location: 'Pista Badminton 1'
  },
  {
    id: 'ba_a2', sportId: 's10', status: MatchStatus.PROGRAMADO,
    teamA: 'España Asensio, Darío', teamB: 'Espinosa Ginés, Laura Shu', scoreA: null, scoreB: null,
    date: tomorrow.toISOString().split('T')[0], time: '16:30', location: 'Pista Badminton 1'
  },
  {
    id: 'ba_a3', sportId: 's10', status: MatchStatus.PROGRAMADO,
    teamA: 'España Asensio, Darío', teamB: 'Porter Varea Maria Isabel', scoreA: null, scoreB: null,
    date: tomorrow.toISOString().split('T')[0], time: '17:00', location: 'Pista Badminton 1'
  },
  // Group B
  {
    id: 'ba_b1', sportId: 's10', status: MatchStatus.PROGRAMADO,
    teamA: 'Peiyi Jiang', teamB: 'Jordà Gironés, Antonio', scoreA: null, scoreB: null,
    date: tomorrow.toISOString().split('T')[0], time: '16:00', location: 'Pista Badminton 2'
  },
  {
    id: 'ba_b2', sportId: 's10', status: MatchStatus.PROGRAMADO,
    teamA: 'García Chover, Francisco', teamB: 'Jordà Gironés, Antonio', scoreA: null, scoreB: null,
    date: tomorrow.toISOString().split('T')[0], time: '16:30', location: 'Pista Badminton 2'
  },
  {
    id: 'ba_b3', sportId: 's10', status: MatchStatus.PROGRAMADO,
    teamA: 'García Chover, Francisco', teamB: 'Peiyi Jiang', scoreA: null, scoreB: null,
    date: tomorrow.toISOString().split('T')[0], time: '17:00', location: 'Pista Badminton 2'
  },
  // Finals
  {
    id: BA_IDS.FINAL, sportId: 's10', status: MatchStatus.PROGRAMADO,
    teamA: '1º Grupo A', teamB: '1º Grupo B', scoreA: null, scoreB: null,
    date: '2026-06-17', time: '11:00', location: 'Pista Central Badminton'
  },
  {
    id: BA_IDS.THIRD, sportId: 's10', status: MatchStatus.PROGRAMADO,
    teamA: '2º Grupo A', teamB: '2º Grupo B', scoreA: null, scoreB: null,
    date: '2026-06-17', time: '10:30', location: 'Pista Central Badminton'
  }
];

export const INITIAL_NOTICES: Notice[] = [
  {
    id: 'n1',
    title: 'Inicio de TELECUP 2026',
    description: 'Damos la bienvenida a todos los equipos participantes. ¡Suerte en la fase eliminatoria!',
    date: new Date(today.getTime() - 86400000 * 2).toISOString(),
    isAiGenerated: false,
  },
];