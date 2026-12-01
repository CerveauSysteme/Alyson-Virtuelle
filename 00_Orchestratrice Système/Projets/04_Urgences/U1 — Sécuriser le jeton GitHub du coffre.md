---
type: "projet"
niveau: "Urgence"
rang: 1
statut: "À faire"
responsable: "Alyson"
cree: "2026-11-30"
maj: "2026-11-30"
---

# U1 — Sécuriser le jeton GitHub du coffre

## Pourquoi maintenant
Le plugin Git Vault Sync garde un jeton GitHub (`ghp_…`, compte Orchestratrice) en clair dans `.Cerveau Système/plugins/git-vault-sync/data.json`. Ce fichier n'est pas exclu de la synchro, qui pousse le coffre vers GitHub toutes les 10 minutes. D'autres IA ont aussi accès à ce dossier. Un jeton qui circule donne accès à nos dépôts.

## À faire
1. Alyson : sur GitHub, Settings → Developer settings → Personal access tokens, supprimer ce jeton et en créer un nouveau, limité au seul dépôt du coffre.
2. Alyson : coller le nouveau jeton dans les réglages du plugin Git Vault Sync.
3. Claude : ajouter `.Cerveau Système/plugins/git-vault-sync/data.json` aux chemins exclus de la synchro.

## Fait quand
L'ancien jeton est supprimé sur GitHub et le nouveau n'est plus envoyé sur GitHub.
