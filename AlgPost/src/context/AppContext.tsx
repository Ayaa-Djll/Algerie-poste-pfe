import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Bureau, User, FichierComptable, FichierEnAttente, ImportAnomalie, Role } from '../types';
import { Permissions } from '../types';
import {
  getStoredBureaux,
  saveStoredBureaux,
  getStoredUsers,
  saveStoredUsers,
  getStoredFichiers,
  saveStoredFichiers,
  getStoredAttente,
  saveStoredAttente,
  getStoredAnomalies,
  saveStoredAnomalies,
  getStoredAuthUser,
  saveStoredAuthUser,
} from '../services/storageService';
import { SAMPLE_SECTIONS } from '../constants/mockData';

export type PageId =
  | 'dashboard'
  | 'statistiques'
  | 'import'
  | 'fichiers'
  | 'fichier-detail'
  | 'operations'
  | 'bureaux'
  | 'qualite'
  | 'utilisateurs'
  | 'login'
  | 'register'
  | 'forgot-password';

interface Toast {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}

interface AppContextType {
  currentUser: User | null;
  currentPage: PageId;
  selectedFichierId: string | null;
  bureaux: Bureau[];
  users: User[];
  fichiers: FichierComptable[];
  fichiersEnAttente: FichierEnAttente[];
  anomalies: ImportAnomalie[];
  toasts: Toast[];
  setCurrentPage: (page: PageId) => void;
  viewFichierDetail: (id: string) => void;
  login: (name: string, role?: string) => boolean;
  logout: () => void;
  switchRole: (role: User['role']) => void;
  addBureau: (bureau: Omit<Bureau, 'id' | 'fichiersCount'>) => boolean;
  updateBureau: (bureau: Bureau) => boolean;
  deleteBureau: (id: string, definitive?: boolean) => boolean;
  addUser: (user: Omit<User, 'id'>) => boolean;
  updateUser: (user: User) => boolean;
  deleteUser: (id: string) => boolean;
  addFichierEnAttente: (item: Omit<FichierEnAttente, 'id'>) => void;
  retirerFichierEnAttente: (id: string) => void;
  confirmerDateFichier: (id: string) => void;
  clearAllAttente: () => void;
  validerImport: () => { imported: number; verif: number; rejected: number };
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  removeToast: (id: string) => void;
  canPerform: {
    addBureau: boolean;
    editBureau: boolean;
    deleteBureau: boolean;
    addUser: boolean;
    editUser: boolean;
    deleteUser: boolean;
    managePermissions: boolean;
  };
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(() => getStoredAuthUser());
  const [currentPage, setCurrentPage] = useState<PageId>('dashboard');
  const [selectedFichierId, setSelectedFichierId] = useState<string | null>('f-1');
  const [bureaux, setBureaux] = useState<Bureau[]>(() => getStoredBureaux());
  const [users, setUsers] = useState<User[]>(() => getStoredUsers());
  const [fichiers, setFichiers] = useState<FichierComptable[]>(() => getStoredFichiers());
  const [fichiersEnAttente, setFichiersEnAttente] = useState<FichierEnAttente[]>(() => getStoredAttente());
  const [anomalies, setAnomalies] = useState<ImportAnomalie[]>(() => getStoredAnomalies());
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    saveStoredBureaux(bureaux);
  }, [bureaux]);

  useEffect(() => {
    saveStoredUsers(users);
  }, [users]);

  useEffect(() => {
    saveStoredFichiers(fichiers);
  }, [fichiers]);

  useEffect(() => {
    saveStoredAttente(fichiersEnAttente);
  }, [fichiersEnAttente]);

  useEffect(() => {
    saveStoredAnomalies(anomalies);
  }, [anomalies]);

  useEffect(() => {
    saveStoredAuthUser(currentUser);
  }, [currentUser]);

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    const id = Date.now().toString() + Math.random().toString().slice(2, 6);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const login = (name: string, role?: string) => {
    const targetRole: Role =
      role === 'Visiteur' ? 'Visiteur' : 'Super Administrateur';

    const user: User = {
      id: 'u-current',
      name: name.trim() || 'Moha B.',
      email: `${name.toLowerCase().replace(/\s+/g, '.')}@algerieposte.dz`,
      role: targetRole,
      bureau: 'Tous',
    };
    setCurrentUser(user);
    setCurrentPage('dashboard');
    showToast(`Connexion réussie. Bienvenue, ${user.name} (${user.role}) !`, 'success');
    return true;
  };

  const logout = () => {
    setCurrentUser(null);
    setCurrentPage('login');
    showToast('Vous avez été déconnecté.', 'info');
  };

  const switchRole = (newRole: User['role']) => {
    if (currentUser) {
      const updated: User = {
        ...currentUser,
        role: newRole,
        name: newRole === 'Super Administrateur' ? 'Moha B.' : 'Visiteur',
        bureau: 'Tous',
      };
      setCurrentUser(updated);
      showToast(`Rôle actif changé en : ${newRole}`, 'info');
    }
  };

  const viewFichierDetail = (id: string) => {
    setSelectedFichierId(id);
    setCurrentPage('fichier-detail');
  };

  // ----------------------------------------------------------------
  // Bureau operations (Super Administrateur uniquement)
  // ----------------------------------------------------------------
  const addBureau = (bureauData: Omit<Bureau, 'id' | 'fichiersCount'>): boolean => {
    if (!Permissions.canAddBureau(currentUser)) {
      showToast(
        "Action refusée : Seul le Super Administrateur est autorisé à ajouter de nouveaux bureaux.",
        'error'
      );
      return false;
    }

    const newBureau: Bureau = {
      ...bureauData,
      id: Date.now().toString(),
      fichiersCount: 0,
    };
    setBureaux((prev) => [newBureau, ...prev]);
    showToast(`Bureau ${newBureau.nom} (${newBureau.codePostal}) ajouté avec succès !`, 'success');
    return true;
  };

  const updateBureau = (updatedBureau: Bureau): boolean => {
    if (!Permissions.canEditBureau(currentUser)) {
      showToast(
        "Action refusée : Seul le Super Administrateur est autorisé à modifier un bureau.",
        'error'
      );
      return false;
    }

    setBureaux((prev) => prev.map((b) => (b.id === updatedBureau.id ? updatedBureau : b)));
    showToast(`Bureau ${updatedBureau.nom} mis à jour.`, 'success');
    return true;
  };

  const deleteBureau = (id: string, definitive = false): boolean => {
    if (!Permissions.canDeleteBureau(currentUser)) {
      showToast(
        "Action refusée : Seul le Super Administrateur est autorisé à supprimer ou désactiver des bureaux.",
        'error'
      );
      return false;
    }

    const target = bureaux.find((b) => b.id === id);
    if (!target) return false;

    if (definitive) {
      setBureaux((prev) => prev.filter((b) => b.id !== id));
      showToast(`Bureau ${target.nom} supprimé définitivement.`, 'error');
    } else {
      setBureaux((prev) =>
        prev.map((b) => (b.id === id ? { ...b, statut: 'Désactivé' } : b))
      );
      showToast(`Bureau ${target.nom} désactivé avec succès.`, 'info');
    }
    return true;
  };

  // ----------------------------------------------------------------
  // User operations (Super Administrateur uniquement)
  // ----------------------------------------------------------------
  const addUser = (userData: Omit<User, 'id'>): boolean => {
    if (!Permissions.canAddUser(currentUser)) {
      showToast(
        "Action refusée : Seul le Super Administrateur est autorisé à créer de nouveaux utilisateurs.",
        'error'
      );
      return false;
    }

    const newUser: User = {
      ...userData,
      id: Date.now().toString(),
    };
    setUsers((prev) => [newUser, ...prev]);
    showToast(`Utilisateur ${newUser.name} créé avec le rôle ${newUser.role}.`, 'success');
    return true;
  };

  const updateUser = (updatedUser: User): boolean => {
    if (!Permissions.canEditUser(currentUser)) {
      showToast(
        "Action refusée : Seul le Super Administrateur est autorisé à modifier les utilisateurs et leurs permissions.",
        'error'
      );
      return false;
    }

    setUsers((prev) => prev.map((u) => (u.id === updatedUser.id ? updatedUser : u)));
    showToast(`Utilisateur ${updatedUser.name} modifié avec succès.`, 'success');
    return true;
  };

  const deleteUser = (id: string): boolean => {
    if (!Permissions.canDeleteUser(currentUser)) {
      showToast(
        "Action refusée : Seul le Super Administrateur est autorisé à supprimer des utilisateurs.",
        'error'
      );
      return false;
    }

    const target = users.find((u) => u.id === id);
    setUsers((prev) => prev.filter((u) => u.id !== id));
    showToast(`Utilisateur ${target?.name || ''} supprimé.`, 'info');
    return true;
  };

  // File import operations
  const addFichierEnAttente = (item: Omit<FichierEnAttente, 'id'>) => {
    const newEntry: FichierEnAttente = {
      ...item,
      id: Date.now().toString() + Math.random().toString().slice(2, 5),
    };
    setFichiersEnAttente((prev) => [...prev, newEntry]);
  };

  const retirerFichierEnAttente = (id: string) => {
    setFichiersEnAttente((prev) => prev.filter((f) => f.id !== id));
    showToast("Fichier retiré de la file d'attente.", 'info');
  };

  const confirmerDateFichier = (id: string) => {
    setFichiersEnAttente((prev) =>
      prev.map((f) => (f.id === id ? { ...f, statut: 'Prêt' } : f))
    );
    showToast("Date confirmée. Fichier prêt pour l'importation.", 'success');
  };

  const clearAllAttente = () => {
    setFichiersEnAttente([]);
    showToast("File d'attente vidée.", 'info');
  };

  const validerImport = () => {
    const countReady = fichiersEnAttente.filter((f) => f.statut === 'Prêt').length;
    const countVerif = fichiersEnAttente.filter((f) => f.statut === "Date différente d'aujourd'hui").length;
    const countUnknown = fichiersEnAttente.filter((f) => f.statut === 'Bureau inconnu').length;

    const newlyImported: FichierComptable[] = fichiersEnAttente
      .filter((f) => f.statut === 'Prêt')
      .map((f, idx) => ({
        id: `f-imported-${Date.now()}-${idx}`,
        nomFichier: f.nomFichier,
        bureau: f.bureau,
        codeBureau: f.nomFichier.split('_')[0] || '09000',
        journeeComptable: f.journeeComptable,
        importeLe: new Date().toLocaleDateString('fr-FR'),
        statut: 'Jour J',
        totalOperations: Math.floor(Math.random() * 500) + 700,
        totalMontant: Math.floor(Math.random() * 50000000) + 20000000,
        sections: SAMPLE_SECTIONS,
      }));

    if (newlyImported.length > 0) {
      setFichiers((prev) => [...newlyImported, ...prev]);
    }

    setFichiersEnAttente((prev) => prev.filter((f) => f.statut !== 'Prêt'));

    showToast(
      `Import terminé : ${countReady} fichiers importés avec succès, ${countVerif} en attente, ${countUnknown} rejetés.`,
      'success'
    );

    return {
      imported: countReady,
      verif: countVerif,
      rejected: countUnknown,
    };
  };

  const canPerform = {
    addBureau: Permissions.canAddBureau(currentUser),
    editBureau: Permissions.canEditBureau(currentUser),
    deleteBureau: Permissions.canDeleteBureau(currentUser),
    addUser: Permissions.canAddUser(currentUser),
    editUser: Permissions.canEditUser(currentUser),
    deleteUser: Permissions.canDeleteUser(currentUser),
    managePermissions: Permissions.canManagePermissions(currentUser),
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        currentPage,
        selectedFichierId,
        bureaux,
        users,
        fichiers,
        fichiersEnAttente,
        anomalies,
        toasts,
        setCurrentPage,
        viewFichierDetail,
        login,
        logout,
        switchRole,
        addBureau,
        updateBureau,
        deleteBureau,
        addUser,
        updateUser,
        deleteUser,
        addFichierEnAttente,
        retirerFichierEnAttente,
        confirmerDateFichier,
        clearAllAttente,
        validerImport,
        showToast,
        removeToast,
        canPerform,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};