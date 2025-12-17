// Données de tâches simulées
export const TASKS_DATA = [
  {
    id: 1,
    title: 'Finaliser le rapport mensuel',
    description: 'Compléter le rapport d\'activité du mois de novembre avec les statistiques de ventes et les projections pour décembre. Inclure les graphiques de performance.',
    completed: false,
    priority: 'high',
    dueDate: '2024-12-15',
    category: 'Travail',
  },
  {
    id: 2,
    title: 'Réunion équipe projet',
    description: 'Organiser et préparer la réunion hebdomadaire avec l\'équipe de développement pour discuter de l\'avancement du sprint.',
    completed: true,
    priority: 'medium',
    dueDate: '2024-12-10',
    category: 'Réunions',
  },
  {
    id: 3,
    title: 'Mettre à jour la documentation',
    description: 'Réviser et mettre à jour la documentation technique de l\'API. Ajouter les nouveaux endpoints et les exemples d\'utilisation.',
    completed: false,
    priority: 'low',
    dueDate: '2024-12-20',
    category: 'Documentation',
  },
  {
    id: 4,
    title: 'Code review du module auth',
    description: 'Effectuer la revue de code du nouveau module d\'authentification développé par l\'équipe. Vérifier les bonnes pratiques de sécurité.',
    completed: false,
    priority: 'high',
    dueDate: '2024-12-12',
    category: 'Développement',
  },
  {
    id: 5,
    title: 'Formation React Native',
    description: 'Suivre le module 5 de la formation React Native sur Udemy. Focus sur la navigation et la gestion d\'état.',
    completed: true,
    priority: 'medium',
    dueDate: '2024-12-08',
    category: 'Formation',
  },
  {
    id: 6,
    title: 'Déployer version 2.0',
    description: 'Préparer et exécuter le déploiement de la version 2.0 de l\'application mobile sur les stores iOS et Android.',
    completed: false,
    priority: 'high',
    dueDate: '2024-12-18',
    category: 'Déploiement',
  },
];

// Fonction pour récupérer une tâche par ID
export const getTaskById = (taskId) => {
  return TASKS_DATA.find(task => task.id === taskId);
};

// Fonction pour récupérer toutes les tâches
export const getAllTasks = () => {
  return TASKS_DATA;
};

// Fonction pour filtrer les tâches par statut
export const getTasksByStatus = (completed) => {
  return TASKS_DATA.filter(task => task.completed === completed);
};
