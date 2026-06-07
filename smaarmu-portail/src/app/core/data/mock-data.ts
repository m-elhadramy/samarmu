import { Service } from '../models/service.model';
import { DemandeSuivi } from '../models/request.model';

export const MOCK_SERVICES: Service[] = [
  {
    id: 1,
    code: 'AUTH-MED',
    title: 'Autorisation d\'exercice médical',
    titleAr: 'تصريح بمزاولة المهنة الطبية',
    category: 'sante',
    description: 'Obtenir l\'autorisation officielle pour exercer la profession médicale en Mauritanie.',
    icon: 'pi pi-heart',
    conditions: [
      'Diplôme de médecine reconnu par l\'État',
      'Nationalité mauritanienne ou réciprocité',
      'Casier judiciaire vierge',
      'Aptitude physique et mentale attestée'
    ],
    documents: [
      'Diplôme de médecine (original + copie)',
      'Copie carte nationale d\'identité',
      'Extrait casier judiciaire (moins de 3 mois)',
      'Certificat médical d\'aptitude',
      '3 photos d\'identité récentes'
    ],
    delai: '15 jours ouvrables',
    frais: '5 000 MRU'
  },
  {
    id: 2,
    code: 'ENRG-SOC',
    title: 'Inscription à la société médicale',
    titleAr: 'التسجيل في الجمعية الطبية',
    category: 'adhesion',
    description: 'S\'inscrire comme membre actif de la Société Mauritanienne d\'Anesthésie, Réanimation et Médecine d\'Urgence.',
    icon: 'pi pi-users',
    conditions: [
      'Être médecin spécialiste en anesthésie-réanimation ou urgences',
      'Exercer en Mauritanie',
      'Recommandation de deux membres actifs'
    ],
    documents: [
      'Diplôme de spécialité',
      'Justificatif d\'exercice professionnel',
      'Formulaire d\'adhésion rempli',
      'Photo d\'identité'
    ],
    delai: '7 jours ouvrables',
    frais: '2 000 MRU / an'
  },
  {
    id: 3,
    code: 'CERT-FORM',
    title: 'Attestation de formation continue',
    titleAr: 'شهادة التكوين المستمر',
    category: 'formation',
    description: 'Demander une attestation officielle de participation aux formations et congrès médicaux organisés par la SMARMU.',
    icon: 'pi pi-book',
    conditions: [
      'Avoir participé à une formation SMARMU',
      'Fiche de présence signée',
      'Être membre en règle'
    ],
    documents: [
      'Fiche de présence',
      'Preuve de paiement des frais de formation',
      'Carte de membre SMARMU'
    ],
    delai: '3 jours ouvrables',
    frais: 'Gratuit pour membres'
  },
  {
    id: 4,
    code: 'DEPOT-DOC',
    title: 'Dépôt de document scientifique',
    titleAr: 'إيداع وثيقة علمية',
    category: 'scientifique',
    description: 'Soumettre un article, cas clinique ou protocole pour publication dans le bulletin scientifique de la SMARMU.',
    icon: 'pi pi-file',
    conditions: [
      'Être praticien ou chercheur',
      'Respecter les normes rédactionnelles',
      'Originalité du travail'
    ],
    documents: [
      'Manuscrit complet (Word ou PDF)',
      'Lettre de soumission',
      'Déclaration de conflits d\'intérêts'
    ],
    delai: '30 jours (comité de lecture)',
    frais: 'Gratuit'
  },
  {
    id: 5,
    code: 'RECL-DISC',
    title: 'Réclamation et signalement',
    titleAr: 'شكوى وإبلاغ',
    category: 'reclamation',
    description: 'Signaler un problème, déposer une réclamation ou saisir la commission disciplinaire de la SMARMU.',
    icon: 'pi pi-flag',
    conditions: [
      'Exposer les faits de manière précise',
      'Joindre toute pièce justificative',
      'Identité du déclarant vérifiable'
    ],
    documents: [
      'Formulaire de réclamation rempli',
      'Pièces justificatives (si disponibles)',
      'Copie CNI du déclarant'
    ],
    delai: '21 jours ouvrables',
    frais: 'Gratuit'
  },
  {
    id: 6,
    code: 'RENOUVL',
    title: 'Renouvellement de carte membre',
    titleAr: 'تجديد بطاقة العضوية',
    category: 'adhesion',
    description: 'Renouveler annuellement votre carte de membre actif de la SMARMU.',
    icon: 'pi pi-id-card',
    conditions: [
      'Être membre actif',
      'Cotisation de l\'année précédente à jour',
      'Aucune sanction disciplinaire en cours'
    ],
    documents: [
      'Formulaire de renouvellement',
      'Preuve de paiement de la cotisation annuelle'
    ],
    delai: '2 jours ouvrables',
    frais: '2 000 MRU'
  }
];

export const MOCK_DEMANDES: DemandeSuivi[] = [
  {
    numero: 'SMR-2024-00142',
    service: 'Autorisation d\'exercice médical',
    dateSoumission: '2024-03-10',
    statut: 'EN_COURS',
    nom: 'OULD AHMED',
    prenom: 'Mohamed Lemine',
    steps: [
      { label: 'Dossier soumis',       date: '10/03/2024', status: 'done'    },
      { label: 'Vérification documents', date: '12/03/2024', status: 'done'  },
      { label: 'Examen commission',     date: '18/03/2024', status: 'active' },
      { label: 'Décision finale',       status: 'pending'                    },
      { label: 'Notification citoyen',  status: 'pending'                    }
    ]
  },
  {
    numero: 'SMR-2024-00098',
    service: 'Inscription à la société médicale',
    dateSoumission: '2024-02-20',
    statut: 'VALIDE',
    nom: 'MINT CHEIKH',
    prenom: 'Aissata',
    steps: [
      { label: 'Dossier soumis',       date: '20/02/2024', status: 'done' },
      { label: 'Vérification documents', date: '21/02/2024', status: 'done' },
      { label: 'Validation bureau',    date: '25/02/2024', status: 'done' },
      { label: 'Décision finale',      date: '26/02/2024', status: 'done' },
      { label: 'Notification citoyen', date: '27/02/2024', status: 'done' }
    ]
  }
];

export const NEWS_ITEMS = [
  {
    id: 1,
    date: '05 Juin 2024',
    category: 'Congrès',
    title: '3ème Congrès National d\'Anesthésie-Réanimation — Appel à communications',
    excerpt: 'La SMARMU lance l\'appel à communications pour son 3ème congrès annuel prévu à Nouakchott en octobre 2024.',
    icon: 'pi pi-calendar'
  },
  {
    id: 2,
    date: '28 Mai 2024',
    category: 'Formation',
    title: 'Atelier de simulation médicale haute-fidélité — Inscriptions ouvertes',
    excerpt: 'Formation pratique sur mannequins haute-fidélité pour les anesthésistes et médecins urgentistes.',
    icon: 'pi pi-star'
  },
  {
    id: 3,
    date: '15 Mai 2024',
    category: 'Communiqué',
    title: 'Protocoles nationaux de prise en charge des urgences vitales — Publication',
    excerpt: 'La SMARMU publie les protocoles nationaux validés par le Ministère de la Santé pour la prise en charge des urgences.',
    icon: 'pi pi-file-pdf'
  }
];

export const STATS = [
  { labelKey: 'STAT_MEMBERS',   value: '420+',  icon: 'pi pi-users'    },
  { labelKey: 'STAT_TRAININGS', value: '12',    icon: 'pi pi-book'     },
  { labelKey: 'STAT_HOSPITALS', value: '38',    icon: 'pi pi-building' },
  { labelKey: 'STAT_YEARS',     value: '15+',   icon: 'pi pi-star'     }
];
