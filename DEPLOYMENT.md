# Guide de déploiement 🚀

## Déploiement sur les stores

### iOS (App Store)

1. **Configuration du build**
```bash
# Installer EAS CLI
npm install -g eas-cli

# Se connecter à Expo
eas login

# Configurer le projet
eas build:configure
```

2. **Créer un build iOS**
```bash
eas build --platform ios
```

3. **Soumettre à l'App Store**
```bash
eas submit --platform ios
```

### Android (Google Play Store)

1. **Créer un build Android**
```bash
eas build --platform android
```

2. **Soumettre au Play Store**
```bash
eas submit --platform android
```

## Assets requis

Avant de déployer, ajoutez ces images dans le dossier `assets/` :

- **icon.png** : 1024x1024px - Icône de l'application
- **splash.png** : 1242x2436px - Écran de démarrage
- **adaptive-icon.png** : 1024x1024px (Android)
- **favicon.png** : 48x48px (Web)

## Configuration recommandée

### app.json - Mise à jour pour production

```json
{
  "expo": {
    "name": "Apprends à Lire",
    "slug": "apprends-a-lire",
    "version": "1.0.0",
    "privacy": "public",
    "platforms": ["ios", "android"],
    "ios": {
      "supportsTablet": true,
      "bundleIdentifier": "com.votreentreprise.apprendsalire",
      "buildNumber": "1.0.0"
    },
    "android": {
      "package": "com.votreentreprise.apprendsalire",
      "versionCode": 1,
      "permissions": []
    }
  }
}
```

## Optimisations recommandées

### 1. Assets supplémentaires
- Ajouter plus d'illustrations pour les exemples de mots
- Créer des animations pour les récompenses
- Ajouter des sons d'encouragement personnalisés

### 2. Contenu pédagogique
- Étendre à toutes les lettres de l'alphabet
- Ajouter des sons complexes (ou, on, an, ch, etc.)
- Créer des phrases simples pour les niveaux avancés

### 3. Fonctionnalités futures
- Mode multi-utilisateurs (plusieurs enfants)
- Statistiques détaillées pour les parents
- Mode hors-ligne complet
- Synchronisation cloud
- Certificats et badges imprimables

### 4. Accessibilité
- Support pour la dyslexie (police OpenDyslexic)
- Ajustement de la taille du texte
- Mode daltonien
- Sous-titres pour les instructions audio

## Tests avant publication

```bash
# Vérifier le build
expo doctor

# Tester sur plusieurs appareils
expo start

# Build de test
eas build --platform all --profile preview
```

## Mise à jour OTA (Over-The-Air)

Expo permet des mises à jour instantanées sans repasser par les stores :

```bash
eas update --branch production
```

## Monitoring

Configurez des outils de monitoring pour suivre :
- Crashs et erreurs
- Usage des fonctionnalités
- Temps passé par leçon
- Taux de complétion

Outils recommandés :
- Sentry (erreurs)
- Google Analytics (usage)
- Firebase (analytics et notifications)

## Conformité RGPD

Pour une application destinée aux enfants :
- Pas de collecte de données personnelles
- Pas de publicité
- Pas de liens externes
- Stockage local uniquement (AsyncStorage)
- Politique de confidentialité claire

## Notes importantes

- Testez sur des vrais appareils, pas seulement les simulateurs
- Vérifiez la synthèse vocale sur différents appareils
- Assurez-vous que toutes les leçons sont accessibles
- Testez la performance sur des appareils bas de gamme
- Validez l'interface en mode portrait et paysage

---

Pour plus d'informations : https://docs.expo.dev/
