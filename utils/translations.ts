

export type Language = 'en' | 'fr';

export const TRANSLATIONS = {
  en: {
    // General
    loading: "Loading...",
    coach: "Coach",
    back: "Back",
    
    // Auth
    login_subtitle: "Enter your access code to start training.",
    access_code_placeholder: "Access Code",
    invalid_code: "Invalid Access Code. Please try again.",
    enter_gym: "Enter Gym",
    logout: "Logout",
    
    // Dashboard
    current_program: "Current Program",
    this_week: "This Week",
    active_recovery: "Active Recovery",
    rest_day_desc: "Stretch, hydrate, and prepare for tomorrow.",
    exercises_count: "Exercises",
    min: "min",
    tools: "Tools",
    
    // Tools / 1RM
    tools_title: "Training Tools",
    orm_calculator: "1RM Calculator",
    orm_subtitle: "Calculate your theoretical One Rep Max.",
    weight_kg: "Weight (kg)",
    reps_label: "Reps",
    calculate: "Calculate",
    your_max_is: "Your 1RM is",
    orm_disclaimer: "Based on the Epley formula. Use as an estimate.",
    
    // Workout Player
    exercise_of: "Exercise {current} of {total}",
    sets: "Sets",
    reps: "Reps",
    rest: "Rest",
    rest_timer: "Rest Timer",
    current_sets: "Current Sets",
    set: "Set",
    prev: "Prev",
    next_exercise: "Next Exercise",
    finish_workout: "Finish Workout",
    workout_complete: "Workout Complete!",
    great_job: "Great job pushing your limits today.",
    done: "Done",
    
    // Media Switcher
    view_video: "Video",
    view_images: "Images",
    start_pos: "Start Position",
    end_pos: "End Position",
    split_view: "Side-by-Side",
    motion: "Motion",
    
    // Timer
    reset: "Reset",
    
    // AI Coach
    ai_coach_title: "AI Coach",
    ai_coach_intro: "Hi! I'm your AI Coach. Ask me anything about {exercise}, like form tips or alternatives!",
    ai_thinking: "Coach is thinking...",
    ask_placeholder: "Ask about form, pain, reps...",
    send: "Send",

    // Theme
    theme_dark: "Dark Mode",
    theme_light: "Light Mode",
  },
  fr: {
    // General
    loading: "Chargement...",
    coach: "Entraîneur",
    back: "Retour",
    
    // Auth
    login_subtitle: "Entrez votre code d'accès pour commencer.",
    access_code_placeholder: "Code d'accès",
    invalid_code: "Code invalide. Veuillez réessayer.",
    enter_gym: "Entrer",
    logout: "Déconnexion",
    
    // Dashboard
    current_program: "Programme Actuel",
    this_week: "Cette Semaine",
    active_recovery: "Récupération Active",
    rest_day_desc: "Étirez-vous, hydratez-vous et préparez-vous pour demain.",
    exercises_count: "Exer.",
    min: "min",
    tools: "Outils",

    // Tools / 1RM
    tools_title: "Outils d'entraînement",
    orm_calculator: "Calculateur 1RM",
    orm_subtitle: "Calculez votre répétition maximale théorique.",
    weight_kg: "Poids (kg)",
    reps_label: "Répétitions",
    calculate: "Calculer",
    your_max_is: "Votre 1RM est",
    orm_disclaimer: "Basé sur la formule Epley. Utiliser comme estimation.",
    
    // Workout Player
    exercise_of: "Exercice {current} sur {total}",
    sets: "Séries",
    reps: "Réps",
    rest: "Repos",
    rest_timer: "Minuteur de Repos",
    current_sets: "Séries en Cours",
    set: "Série",
    prev: "Préc",
    next_exercise: "Exercice Suivant",
    finish_workout: "Terminer",
    workout_complete: "Séance Terminée !",
    great_job: "Beau travail aujourd'hui !",
    done: "Fait",
    
    // Media Switcher
    view_video: "Vidéo",
    view_images: "Images",
    start_pos: "Position Initiale",
    end_pos: "Position Finale",
    split_view: "Comparaison",
    motion: "Mouvement",
    
    // Timer
    reset: "RàZ",
    
    // AI Coach
    ai_coach_title: "Coach IA",
    ai_coach_intro: "Salut ! Je suis ton Coach IA. Pose-moi des questions sur : {exercise} !",
    ai_thinking: "Le coach réfléchit...",
    ask_placeholder: "Question sur la forme, douleur...",
    send: "Envoyer",

    // Theme
    theme_dark: "Mode Sombre",
    theme_light: "Mode Clair",
  }
};