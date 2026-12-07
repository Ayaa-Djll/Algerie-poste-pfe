export interface Prestation {
  id: string;
  nom: string;
  operations: string[];
}

export const PRESTATIONS: Prestation[] = [
  {
    id: 'cheques-postaux',
    nom: 'Opérations chèques postaux',
    operations: [
      'Paiement à vue', 'Retrait à vue', 'Virement compte à compte', 'Bordereaux',
      'Retrait espèces', 'Versement Epargne', 'Régularisation', 'Certification Chèque',
      'Chèque Secours', 'Versement Accéléré', 'Versement Accéléré EMS',
      'Versement Accéléré OOREDOO', 'Versement Accéléré TLS', 'Versement Accéléré Djezzy',
      'Imputation des Salaires', 'Apurement Fonds (1120)', 'Versement accéléré (VAC Tierce)',
      'Attribution Filet Social', 'Reimputation Mandats', 'LISTE V',
      'Virement de compte à compte bancaire', 'Dématérialisation des chèques certifiés',
    ],
  },
  {
    id: 'encaissements',
    nom: 'Encaissements conventionnés',
    operations: [
      'Encaissements SONELGAZ', 'Encaissements SEAAL', 'Encaissements ADE',
      'Encaissements BNP', 'Encaissements BARAKA', 'Encaissements ONEFD',
      'Encaissements UNIVERSITE', 'Paiement Facture Algérie Telecom', 'Paiement ANAE',
      'AMANTEC', 'Encaissement SEACO',
    ],
  },
  {
    id: 'monetiques',
    nom: 'Opérations monétiques',
    operations: [
      'Opérations Monétiques DAB GAB', 'Opérations TPE Cash', 'Opérations Interbancaire',
      'Opérations Sans Carte Paiement', 'Régularisation monétique Bps',
    ],
  },
  {
    id: 'mandats',
    nom: 'Mandats',
    operations: ['Emission mandats 1421', 'Payement Mandats 1427'],
  },
  {
    id: 'cnep',
    nom: 'Opérations CNEP',
    operations: [
      'Premiers Versements', 'Premiers Versements Hors BCL', 'Versements Ultérieurs',
      'Versements Ultérieurs Hors BCL', 'Remboursements Partiels',
      'Remboursements Partiels Hors BCL', 'Remboursement Intégral Ordinaire',
      'Remboursements Intégrales Partiels',
    ],
  },
  {
    id: 'divers',
    nom: 'Divers',
    operations: ['Code Internet', 'Changement Téléphone', 'Commande Carnets', 'Changement Adresse'],
  },
  {
    id: 'hawalatic',
    nom: 'Hawalatic',
    operations: ['Mandats émis HAWALATIC', 'Mandats payés HAWALATIC', 'Mandats remboursés HAWALATIC'],
  },
];