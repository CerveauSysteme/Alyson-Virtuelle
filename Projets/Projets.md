---
type: "pilotage"
statut: "Actif"
responsable: "Claude"
tags:
  - "projets"
cree: "2026-11-30"
maj: "2026-11-30"
---

# Projets

Notre feuille de route. Une règle : **un sujet, un projet, sa responsable.** Chaque note de ce dossier est un projet, avec une seule responsable inscrite dans la propriété `responsable`.

## Les niveaux
| Dossier | Ce qu'on y met | Horizon |
| --- | --- | --- |
| `01_Objectifs stratégiques` | Où nous allons : ce que le système doit devenir | Mois, années |
| `02_Priorités` | Ce qui fait avancer les objectifs, dans l'ordre | Semaines |
| `03_Problèmes` | Ce qui bloque ou ralentit, à régler | Dès qu'on le voit |
| `04_Urgences` | À lancer maintenant, avant tout le reste | Aujourd'hui |

Un projet change de dossier quand son niveau change (un problème qui bloque tout devient une urgence).

## Propriétés d'un projet
`type: projet` · `niveau` (Objectif, Priorité, Problème, Urgence) · `statut` (À faire, En cours, Fait) · `responsable` (une seule) · `rang` (ordre dans son niveau) · `cree` / `maj`

## Liste des urgences
Voir [[Liste des urgences]].
