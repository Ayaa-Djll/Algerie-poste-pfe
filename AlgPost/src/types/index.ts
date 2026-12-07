export type Role = 'Super Administrateur' | 'Visiteur';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  bureau: string;
}

export interface Bureau {
  id: string;
  codePostal: string;
  codeComptable: string;
  nom: string;
  wilaya: string;
  ccp: string;
  statut: 'Actif' | 'Désactivé';
  fichiersCount: number;
}

export interface AccountingOperation {
  id: string;
  nom: string;
  section: string;
  nombre: number;
  montant: number;
}

export interface OperationSection {
  titre: string;
  operations: AccountingOperation[];
}

export interface FichierComptable {
  id: string;
  nomFichier: string;
  bureau: string;
  codeBureau: string;
  journeeComptable: string; // YYYY-MM-DD
  importeLe: string;       // YYYY-MM-DD
  statut: 'Jour J' | 'Rattrapage' | 'Prêt' | 'À vérifier';
  totalOperations: number;
  totalMontant: number;
  sections?: OperationSection[];
}

export interface FichierEnAttente {
  id: string;
  nomFichier: string;
  bureau: string;
  journeeComptable: string;
  statut: 'Prêt' | "Date différente d'aujourd'hui" | 'Bureau inconnu';
}

export interface ImportAnomalie {
  id: string;
  fichier: string;
  probleme: 'Doublon' | 'Bureau inconnu' | 'Montant incohérent';
  detail: string;
}

export interface StatistiqueBureau {
  bureau: string;
  operations: number;
  montant: number;
  moyenneJour: number;
  meilleurJour: number;
  ecartMoyenne: string;
  ecartType: 'positive' | 'negative' | 'neutral';
}

export interface DailyStat {
  date: string;
  displayDate: string;
  operations: number;
  blidaRP?: number;
  boufarikRP?: number;
  meftah?: number;
}

// -------------------------------------------------------------
// Système de Permissions
// -------------------------------------------------------------
export const Permissions = {
  isSuperAdmin: (user: User | null): boolean => {
    return user?.role === 'Super Administrateur';
  },

  canAddBureau: (user: User | null): boolean => {
    return user?.role === 'Super Administrateur';
  },

  canEditBureau: (user: User | null): boolean => {
    return user?.role === 'Super Administrateur';
  },

  canDeleteBureau: (user: User | null): boolean => {
    return user?.role === 'Super Administrateur';
  },

  canAddUser: (user: User | null): boolean => {
    return user?.role === 'Super Administrateur';
  },

  canEditUser: (user: User | null): boolean => {
    return user?.role === 'Super Administrateur';
  },

  canDeleteUser: (user: User | null): boolean => {
    return user?.role === 'Super Administrateur';
  },

  canManagePermissions: (user: User | null): boolean => {
    return user?.role === 'Super Administrateur';
  },

  canImportFiles: (user: User | null): boolean => {
    return user?.role === 'Super Administrateur';
  },

  canExport: (user: User | null): boolean => {
    return user?.role === 'Super Administrateur' || user?.role === 'Visiteur';
  },
};