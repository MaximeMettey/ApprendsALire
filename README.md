# Apprends à Lire 📚

Application mobile cross-platform (iOS, Android, Web) pour apprendre à lire aux enfants en français.

## 🎯 Fonctionnalités

### Programme d'apprentissage
- **Méthode phonétique progressive** : apprentissage structuré des sons et syllabes
- **6 leçons progressives** :
  1. Les voyelles A, E, I
  2. Les voyelles O, U
  3. Les consonnes M, L, R
  4. Premières syllabes (MA, ME, MI)
  5. Les consonnes P, T, S
  6. Premiers mots (PAPA, MAMAN)

### Exercices interactifs
- **Écoute** : Reconnaissance auditive des lettres et sons
- **Association** : Correspondance son-lettre
- **Lecture** : Lecture de lettres, syllabes et mots
- **Orthographe** : Construction de syllabes et mots

### Gamification
- ⭐ **Système d'étoiles** : 1 à 3 étoiles par leçon selon le score
- 📊 **Progression par niveaux** : déverrouillage progressif des leçons
- 🏆 **Suivi des réussites** : total des étoiles et leçons complétées
- 🎉 **Écran de félicitations** : renforcement positif

### Accessibilité
- 🔊 **Synthèse vocale native** (Text-to-Speech) en français
- 🎨 **Interface colorée et ludique**
- 👆 **Interaction tactile intuitive**
- 📱 **Compatible tablettes et smartphones**

## 🚀 Installation

### Prérequis
- Node.js (v16 ou supérieur)
- npm ou yarn
- Expo CLI

### Installation des dépendances

```bash
npm install
```

## 📱 Lancement de l'application

### Mode développement

```bash
# Démarrer Expo
npm start

# Sur Android
npm run android

# Sur iOS
npm run ios

# Sur Web
npm run web
```

### Avec Expo Go
1. Installez l'application **Expo Go** sur votre appareil mobile
2. Lancez `npm start`
3. Scannez le QR code avec Expo Go (Android) ou la caméra (iOS)

## 🏗️ Architecture

```
ApprendsALire/
├── App.tsx                          # Point d'entrée principal
├── src/
│   ├── components/                  # Composants réutilisables
│   │   ├── ExerciseCard.tsx        # Carte d'option d'exercice
│   │   ├── LessonCard.tsx          # Carte de leçon
│   │   └── StarRating.tsx          # Affichage des étoiles
│   ├── contexts/
│   │   └── ProgressContext.tsx     # Gestion de la progression
│   ├── data/
│   │   └── lessons.ts              # Contenu pédagogique
│   ├── navigation/
│   │   └── AppNavigator.tsx        # Configuration navigation
│   ├── screens/                     # Écrans de l'application
│   │   ├── HomeScreen.tsx          # Accueil et liste des leçons
│   │   ├── LessonScreen.tsx        # Présentation des sons
│   │   ├── ExerciseScreen.tsx      # Exercices interactifs
│   │   └── CompletionScreen.tsx    # Écran de fin de leçon
│   ├── types/
│   │   └── index.ts                # Types TypeScript
│   └── utils/
│       └── speech.ts               # Utilitaires Text-to-Speech
├── assets/                          # Images et ressources
└── package.json
```

## 🎨 Technologies utilisées

- **React Native** : Framework cross-platform
- **Expo** : Plateforme de développement et déploiement
- **TypeScript** : Typage statique
- **React Navigation** : Navigation entre écrans
- **Expo Speech** : Synthèse vocale native
- **AsyncStorage** : Sauvegarde de la progression
- **Expo Linear Gradient** : Dégradés pour l'UI

## 📚 Contenu pédagogique

Le programme suit une progression phonétique reconnue :
1. **Voyelles** (a, e, i, o, u)
2. **Consonnes simples** (m, l, r, p, t, s)
3. **Syllabes** (ma, me, mi, pa, ta, etc.)
4. **Premiers mots** (papa, maman)

Chaque leçon comprend :
- Présentation des sons avec exemples
- Audio interactif pour chaque lettre/son
- 2 à 3 exercices variés
- Système de notation et récompenses

## 🎯 Utilisation

1. **Accueil** : L'enfant voit la liste des leçons et sa progression
2. **Leçon** : Découverte des sons avec audio interactif
3. **Exercices** : Activités pour pratiquer les sons appris
4. **Résultats** : Affichage du score et des étoiles obtenues

## 🔧 Personnalisation

### Ajouter une leçon

Modifiez `src/data/lessons.ts` :

```typescript
{
  id: 'lesson-7',
  title: 'Nouvelle leçon',
  level: 4,
  completed: false,
  stars: 0,
  sounds: [
    { id: 's17', letter: 'B', sound: 'b', example: 'ballon', type: 'consonant' },
  ],
  exercises: [
    {
      id: 'ex7-1',
      type: 'listen',
      question: 'Écoute et choisis',
      options: ['B', 'P', 'D'],
      correctAnswer: 'B',
      audio: 'B',
    },
  ],
}
```

### Modifier les couleurs

Les styles sont définis dans chaque fichier de composant/écran. Principales couleurs :
- Bleu principal : `#2196F3`
- Vert succès : `#4CAF50`
- Rouge erreur : `#F44336`

## 📄 Licence

Ce projet est une application éducative open-source pour l'apprentissage de la lecture en français.

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à :
- Ajouter de nouvelles leçons
- Améliorer les exercices
- Proposer de nouvelles fonctionnalités
- Corriger des bugs

## 📞 Support

Pour toute question ou suggestion, n'hésitez pas à ouvrir une issue sur le repository.

---

Fait avec ❤️ pour aider les enfants à apprendre à lire en français
