# Plan d'implémentation : Multi-Plateforme (YouTube, TikTok, Facebook)

Ce plan vise à faire évoluer l'application actuelle en une plateforme **multi-plateforme complète (YouTube, TikTok, Facebook)** tout en conservant scrupuleusement le format de design, l'ergonomie et la compacité de la carte actuelle.

---

## Fonctionnalités Clés Prévues

1. **Sélecteur de Plateforme (Onglets intégrés)** :
   - Ajout d'une barre d'onglets moderne et compacte au sommet de la carte avec les logos officiels et couleurs dédiées : **YouTube**, **TikTok**, **Facebook**.
   - Animation fluide lors du changement de plateforme.

2. **Détection Automatique de l'URL** :
   - Lorsque l'utilisateur colle un lien (`youtube.com`, `youtu.be`, `tiktok.com`, `facebook.com`, `fb.watch`), la plateforme bascule automatiquement sur le bon thème, les bonnes options et le bon format de prévisualisation.

3. **Thématisation Dynamique & Identité Visuelle** :
   - **YouTube** : Accent Rouge (`#FF0000`), bordure supérieure rouge, options 1080p/720p/480p/MP3/WEBM, miniature 16:9.
   - **TikTok** : Accent Néon Magenta & Cyan (`#FE2C55` / `#25F4EE`), options *Sans Filigrane HD (No Watermark)*, *Avec Filigrane*, *Son MP3*, miniature format vertical 9:16 ou badge TikTok.
   - **Facebook** : Accent Bleu Meta/Facebook (`#1877F2`), options *Vidéo HD*, *Vidéo SD*, *Audio MP3*, prévisualisation Facebook Watch / Reel.

4. **Options Contextuelles par Plateforme** :
   - Les menus déroulants de qualité et de format s'adaptent instantanément à la plateforme sélectionnée.

5. **Aperçu Vidéo & Métadonnées Adaptatifs** :
   - Format d'aperçu dynamique (horizontal 16:9 pour YouTube/Facebook, vertical pour TikTok).
   - Informations d'exemple pertinentes pour chaque réseau lors de la bascule.

6. **Logique JavaScript & Compatibilité Backend** :
   - Prise en charge de l'envoi de la plateforme au serveur backend API (`http://localhost:8000`).
   - Mode simulation/démo intelligent en cas d'absence du backend pour tester l'interface de façon autonome.

---

## Modifications Proposées

### [Frontend & Structure]

#### [MODIFY] [index.html](file:///e:/EEPP/EP0/REAL/360/index.html)
- Ajouter le composant d'onglets multi-plateformes (`.platform-tabs`) avec les icônes SVG de YouTube, TikTok et Facebook.
- Mettre à jour l'en-tête dynamique (titre de marque et logo adaptatif).
- Conserver la structure exacte du formulaire (input URL, sélecteurs d'options, barre de progression, boutons de contrôle, carte d'aperçu).

#### [MODIFY] [style.css](file:///e:/EEPP/EP0/REAL/360/style.css)
- Définir les variables CSS par thème (`[data-theme="youtube"]`, `[data-theme="tiktok"]`, `[data-theme="facebook"]`).
- Styliser les onglets de sélection avec états actifs, badges lumineux et animations fluides.
- Gérer l'adaptation de la miniature (format 16:9 vs 9:16 pour TikTok).
- Assurer un rendu premium avec micro-interactions et transitions de couleurs douces.

#### [MODIFY] [script.js](file:///e:/EEPP/EP0/REAL/360/script.js)
- Implémenter la détection automatique d'URL via regex (`detectPlatform(url)`).
- Gérer le basculement d'onglets et la mise à jour dynamique des options de qualité/format.
- Mettre à jour les aperçus par défaut et les badges selon la plateforme active.
- Préserver et enrichir les appels API existants (`fetchVideoInfo`, `startDownload`, `startProgressTracking`, `cancelDownload`).

---

## Plan de Vérification

### Vérification Manuelle
1. **Changement d'onglets** :
   - Cliquer sur YouTube, TikTok, Facebook et vérifier la transition de couleur, de logo et des options de qualité.
2. **Auto-détection d'URL** :
   - Coller une URL TikTok (`https://www.tiktok.com/@user/video/123456`) -> vérifier le passage automatique en mode TikTok (rose/cyan, sans filigrane).
   - Coller une URL Facebook (`https://www.facebook.com/watch/?v=123456`) -> vérifier le passage automatique en mode Facebook (bleu).
   - Coller une URL YouTube (`https://www.youtube.com/watch?v=dQw4w9WgXcQ`) -> vérifier le mode YouTube.
3. **Téléchargement & Progression** :
   - Tester le déclenchement de la barre de progression, le bouton pause, annulation et téléchargement.
