import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { MainLayout } from './components/layout/MainLayout';
import { Login } from './pages/auth/Login';
import { Register } from './pages/auth/Register';
import { ForgotPassword } from './pages/auth/ForgotPassword';
import { DashboardPage } from './pages/dashboard/DashboardPage';
import { StatistiquesPage } from './pages/statistiques/StatistiquesPage';
import { ImportPage } from './pages/import/ImportPage';
import { FichiersPage } from './pages/fichiers/FichiersPage';
import { ContenuFichierPage } from './pages/fichiers/ContenuFichierPage';
import { OperationsPage } from './pages/operations/OperationsPage';
import { BureauxPage } from './pages/bureaux/BureauxPage';
import { QualitePage } from './pages/qualite/QualitePage';
import { UtilisateursPage } from './pages/utilisateurs/UtilisateursPage';

const AppContent: React.FC = () => {
  const { currentUser, currentPage } = useApp();

  // Auth screen routes
  if (currentPage === 'login' || !currentUser) {
    if (currentPage === 'register') {
      return <Register />;
    }
    if (currentPage === 'forgot-password') {
      return <ForgotPassword />;
    }
    return <Login />;
  }

  // Authenticated application views
  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <DashboardPage />;
      case 'statistiques':
        return <StatistiquesPage />;
      case 'import':
        return <ImportPage />;
      case 'fichiers':
        return <FichiersPage />;
      case 'fichier-detail':
        return <ContenuFichierPage />;
      case 'operations':
        return <OperationsPage />;
      case 'bureaux':
        return <BureauxPage />;
      case 'qualite':
        return <QualitePage />;
      case 'utilisateurs':
        return <UtilisateursPage />;
      default:
        return <DashboardPage />;
    }
  };

  return <MainLayout>{renderPage()}</MainLayout>;
};

export function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
