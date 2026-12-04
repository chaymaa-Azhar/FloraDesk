# FloraDesk

Application web en **Vanilla JS** (sans framework) pour gérer l'inventaire quotidien de la pépinière FloraDesk : plantes ornementales, aromatiques et fruitières.

Elle remplace le suivi sur papier, qui causait des erreurs de comptage et des ruptures de stock imprévues.

## Fonctionnalités

- Chargement de l'inventaire depuis `plants.json` (`fetch`, `async / await`)
- Affichage des plantes en grille de cartes, sans rechargement de page
- Ajout, modification et suppression (avec confirmation) d'une plante
- Formulaire validé par Regex (nom, quantité, prix, URL de l'image)
- Badge « Stock critique » quand la quantité est inférieure ou égale à 5
- Indicateurs clés : nombre de références, quantité totale, valeur du stock (DH)
- Recherche par nom, filtre par catégorie, tri par nom, prix et quantité
- États d'interface : chargement, erreur, aucun résultat
- Météo par ville avec l'API Open-Meteo (sans clé API) et conseil d'entretien
- Interface responsive : mobile, tablette, desktop

## Technologies

- HTML5 sémantique
- CSS3
- JavaScript (ES6+, modules)
- Fetch API
- Git / GitHub, Jira

## Structure du projet

```
FloraDesk/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── api.js        # chargement des données (fetch)
│   ├── ui.js         # affichage, formulaire, validation
│   ├── main.js       # logique principale (CRUD, filtres, KPIs)
│   └── plants.json   # données des plantes
└── README.md
```

## Lancer le projet

Le projet utilise les modules JavaScript et `fetch`, il faut donc un serveur local.

1. Cloner le dépôt :
   ```bash
   https://github.com/chaymaa-Azhar/FloraDesk.git
   ```
2. Ouvrir le dossier avec **VS Code**.
3. Clic droit sur `index.html`, puis **Open with Live Server**.

## Organisation du travail

- Une branche par fonctionnalité (`feature/...`), fusionnée dans `main`
- Commits conventionnels : `feat:`, `fix:`, `docs:`, `style:`
- Suivi des tâches dans Jira : un sprint de 5 jour (30/11/2026 au 04/12/2026)

## Auteure

Chaymaa, projet individuel réalisé du 30/11/2026 au 04/12/2026.
