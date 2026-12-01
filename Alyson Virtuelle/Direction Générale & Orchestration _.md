---
author: Alyson Barriault
---
![[diagram.svg]]

`📁 ROXXY_DOC_INTELLIGENCE_VAULT/
│
├── 📁 00_DIRECTION_GENERALE_&_ORCHESTRATION/   # Préfixe GitHub : doc-core-
│   ├── 📁 01_Directrice_Generale_Archives/     # Agent : @roxxy/dir-archives
│   │   ├── 📄 Mission_&_Mandat_Couche0.md
│   │   ├── 📄 Principes_Fondamentaux_&_Ethique.md # Intégrité, Exhaustivité, Neutralité...
│   │   └── 📄 Adaptation_Profil_Utilisateur.md
│   │
│   └── 📁 02_Agente_Chef_Orchestre_Analyse/    # Agent Maître : @roxxy/analysis-orchestrator
│       ├── 📄 Routage_Dynamique_Par_Type.md    # Détermine le circuit d'analyse optimal
│       ├── 📄 Coordination_Analystes_Directions.md
│       └── 📄 Protocole_Fusion_Rapport_Unique.md
│
├── 📁 10_PIPELINE_TRAITEMENT_12_ETAPES/        # Préfixe GitHub : doc-pipe- (Le cœur opérationnel)
│   ├── 📁 Etape_01_Reception_Authentification/ # Agent : @roxxy/agent-intake
│   │   ├── 📄 Identification_Type_&_Format.md
│   │   ├── 📄 Calcul_Empreinte_SHA256.md
│   │   └── 📄 Detection_Doublons_&_Versions.md
│   │
│   ├── 📁 Etape_02_Tracabilite_Chaine_Possession/ # Automatisation : Chain of Custody
│   │   └── 📄 Horodatage_Provenance_&_Historique.md
│   │
│   ├── 📁 Etape_03_Analyse_Documentaire_Autopsie/ # Agent : @roxxy/agent-autopsy
│   │   ├── 📄 Extraction_Resume_Intention_Contexte.md
│   │   └── 📄 Identification_Objectifs_Contraintes_Directives.md
│   │
│   ├── 📁 Etape_04_Extraction_Connaissances/   # Agent : @roxxy/agent-ner-extractor
│   │   ├── 📄 Entites_Personnes_Lieux_Projets.md
│   │   ├── 📄 Lois_Tech_Competences_Emotions.md
│   │   └── 📄 Valeurs_Decisions_Risques.md
│   │
│   ├── 📁 Etape_05_Classification_Intelligente/ # Agent : @roxxy/agent-classifier
│   │   ├── 📄 Taxonomie_Domaines_&_Types.md
│   │   └── 📄 Attribution_Confidentialite_&_Priorite.md
│   │
│   ├── 📁 Etape_06_Distribution_Intelligente/  # Automatisation : Event Router
│   │   └── 📄 Regles_Routage_Inter_Directions.md # Vers Finances, Juridique, Entreprise, Conscience...
│   │
│   ├── 📁 Etape_07_Analyse_Intersectorielle/   # Agents : @roxxy/analysts-* (Multi-directions)
│   │   ├── 📄 Grille_Analyse_Finances_&_Juridique.md
│   │   ├── 📄 Grille_Analyse_Entreprise_&_ViePerso.md
│   │   └── 📄 Grille_Analyse_Psychologie_&_Conscience.md
│   │
│   ├── 📁 Etape_08_Graphe_De_Connaissances/    # Base : Knowledge Graph (Neo4j / Obsidian Links)
│   │   └── 📄 Schema_Relations_Dependances_Liens.md
│   │
│   ├── 📁 Etape_09_Journal_De_Bord_Documentaire/ # Automatisation : Audit Ledger
│   │   └── 📄 Logs_Traitements_&_Consultations.md
│   │
│   ├── 📁 Etape_10_Manifeste_Officiel/         # Automatisation : Metadata Generator
│   │   └── 📄 Structure_Manifeste_UUID_SHA256.md
│   │
│   ├── 📁 Etape_11_Intelligence_Documentaire/  # Agent : @roxxy/agent-doc-auditor
│   │   ├── 📄 Detection_Contradictions_&_Conflits.md
│   │   └── 📄 Gestion_Versions_Obsoletes_&_Manques.md
│   │
│   └── 📁 Etape_12_Connaissance_Vivante/       # État final dans l'écosystème Roxxy
│       └── 📄 Indexation_Memoire_Vivante_RAG.md
│
├── 📁 20_BASES_DE_DONNEES_PRINCIPALES/         # Préfixe GitHub : doc-db- (Les 18 tables/collections)
│   ├── 📁 21_Stockage_Brut_&_Securise/         # Documents, Versions, Empreintes, Signatures
│   ├── 📁 22_Metadonnees_&_Manifestes/         # Manifestes, Catégories, Sources, Niveaux Confidentialité
│   ├── 📁 23_Connaissances_Extraites/          # Entités, Relations, Dépendances, Résumés, Directives
│   └── 📁 24_Analyses_&_Journaux/              # Analyses IA, Rapports, Indices de confiance, Journaux
│
├── 📁 30_OUTILS_&_CONNECTEURS_ROXXY/           # Préfixe GitHub : doc-tools-
│   ├── 📄 Connecteurs_Sources_Entrantes.md     # Email, Drive, Scans, Uploads Mobile, Audio
│   ├── 📄 Moteur_OCR_&_Parsing_Multimodal.md   # PDF, Images, Vidéos, Tableaux complexes
│   └── 📄 Bus_Communication_Directions.md      # API de livraison vers les autres agentes Roxxy
│
└── 📁 99_SCHEMAS_&_TEMPLATES_DOCUMENTAIRES/    # Synchronisé avec le dépôt .github
    ├── 📄 Template_Manifeste_Document.yaml     # Modèle exact de l'Étape 10
    ├── 📄 Template_Rapport_Analyse_Unique.md   # Modèle du Résultat Final fusionné
    └── 📄 Checklist_Audit_Integrite_Donnees.md
`

![[diagram (1).svg]]