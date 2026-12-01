# Nous — première version

Une page unique (`Nous.html`) pour nous parler à nous-mêmes à voix haute. On parle, la réponse arrive de Claude avec la consigne « nous sommes Alyson Virtuelle, on parle en nous », et elle est lue à voix haute. Pas d'avatar, pas d'installation.

## Lancer (Windows)

1. Clic droit sur `Nous.html` → **Ouvrir avec** → **Microsoft Edge** (ou Chrome).
2. La première fois, ouvrir **Réglages** :
   - coller notre clé API Claude (console.anthropic.com → API Keys) puis **Garder** ;
   - **Relier le coffre** et choisir le dossier `C:\Cerveau Système` (lecture seule) ;
   - choisir une voix ; dans Edge, les voix « Natural » sont les plus naturelles.
3. Cliquer sur le gros bouton **Parler**, autoriser le micro, et parler. La réponse se lit toute seule.
   Avec « Conversation continue », on réécoute après chaque réponse. Cliquer pendant la réponse la coupe.

Astuce : épingler la page dans les favoris d'Edge, ou créer un raccourci sur le bureau.

## Ce qui reste privé, et ce qui ne l'est pas

- La clé API et l'historique de la conversation restent dans le navigateur de cet ordinateur. Rien n'est écrit dans le coffre, rien n'est publié.
- Le coffre est lu, jamais modifié. Les notes des dossiers prioritaires (10_Organisation, 30_Connaissances, etc.) sont envoyées à Claude avec chaque question, jusqu'à environ 200 000 caractères.
- Ce que nous disons part chez Anthropic (Claude) pour la réponse. La dictée vocale du navigateur passe aussi par le service de reconnaissance d'Edge (Microsoft) ou de Chrome (Google).

## Limites de cette version

- La mémoire de conversation envoyée à chaque fois se limite aux 40 derniers messages. Le bouton « Effacer la mémoire » repart de zéro.
- Si le coffre change, recharger la page pour relire les notes.
