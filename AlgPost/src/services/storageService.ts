import { Bureau, User, FichierComptable, FichierEnAttente, ImportAnomalie } from '../types';
import {
  INITIAL_BUREAUX,
  INITIAL_USERS,
  INITIAL_FICHIERS,
  INITIAL_FICHIERS_EN_ATTENTE,
  INITIAL_ANOMALIES,
} from '../constants/mockData';

const KEYS = {
  BUREAUX: 'algpost_bureaux_v2',
  USERS: 'algpost_users_v2',
  FICHIERS: 'algpost_fichiers',
  ATTENTE: 'algpost_attente',
  ANOMALIES: 'algpost_anomalies',
  AUTH_USER: 'algpost_auth_user_v2',
};

export const getStoredBureaux = (): Bureau[] => {
  const data = localStorage.getItem(KEYS.BUREAUX);
  if (!data) return INITIAL_BUREAUX;
  try {
    const parsed = JSON.parse(data);
    // Assure impérativement la conservation de tous les 104 bureaux
    if (!Array.isArray(parsed) || parsed.length < 104) {
      saveStoredBureaux(INITIAL_BUREAUX);
      return INITIAL_BUREAUX;
    }
    return parsed;
  } catch {
    return INITIAL_BUREAUX;
  }
};

export const saveStoredBureaux = (bureaux: Bureau[]) => {
  localStorage.setItem(KEYS.BUREAUX, JSON.stringify(bureaux));
};

export const getStoredUsers = (): User[] => {
  const data = localStorage.getItem(KEYS.USERS);
  if (!data) return INITIAL_USERS;
  try {
    const parsed: User[] = JSON.parse(data);
    // Vérifie que les deux administrateurs (Super Admin et Admin limité) sont présents
    const hasSuper = parsed.some((u) => u.role === 'Super Administrateur');
    const hasLimited = parsed.some((u) => u.role === 'Administrateur limité');
    if (!hasSuper || !hasLimited) {
      saveStoredUsers(INITIAL_USERS);
      return INITIAL_USERS;
    }
    return parsed;
  } catch {
    return INITIAL_USERS;
  }
};

export const saveStoredUsers = (users: User[]) => {
  localStorage.setItem(KEYS.USERS, JSON.stringify(users));
};

export const getStoredFichiers = (): FichierComptable[] => {
  const data = localStorage.getItem(KEYS.FICHIERS);
  return data ? JSON.parse(data) : INITIAL_FICHIERS;
};

export const saveStoredFichiers = (fichiers: FichierComptable[]) => {
  localStorage.setItem(KEYS.FICHIERS, JSON.stringify(fichiers));
};

export const getStoredAttente = (): FichierEnAttente[] => {
  const data = localStorage.getItem(KEYS.ATTENTE);
  return data ? JSON.parse(data) : INITIAL_FICHIERS_EN_ATTENTE;
};

export const saveStoredAttente = (attente: FichierEnAttente[]) => {
  localStorage.setItem(KEYS.ATTENTE, JSON.stringify(attente));
};

export const getStoredAnomalies = (): ImportAnomalie[] => {
  const data = localStorage.getItem(KEYS.ANOMALIES);
  return data ? JSON.parse(data) : INITIAL_ANOMALIES;
};

export const saveStoredAnomalies = (anomalies: ImportAnomalie[]) => {
  localStorage.setItem(KEYS.ANOMALIES, JSON.stringify(anomalies));
};

export const getStoredAuthUser = (): User | null => {
  const data = localStorage.getItem(KEYS.AUTH_USER);
  if (!data) return INITIAL_USERS[0]; // Moha B. - Super Administrateur
  try {
    const parsed = JSON.parse(data);
    if (parsed.role === 'Administrateur') {
      parsed.role = 'Super Administrateur';
      saveStoredAuthUser(parsed);
    }
    return parsed;
  } catch {
    return INITIAL_USERS[0];
  }
};

export const saveStoredAuthUser = (user: User | null) => {
  if (user) {
    localStorage.setItem(KEYS.AUTH_USER, JSON.stringify(user));
  } else {
    localStorage.removeItem(KEYS.AUTH_USER);
  }
};
