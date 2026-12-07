# Adataviz — bornes de recharge à Nantes

Application React qui affiche les bornes de recharge pour véhicules électriques de Nantes, en accès libre et ouvertes 24 h/24, à partir des données ouvertes de la Région Pays de la Loire. Projet réalisé à Ada Tech School pour travailler React (composants, props, état) et la consommation d'une API publique.

## Fonctionnalités

- Chargement des stations depuis l'API open data, avec pagination automatique (100 résultats par page jusqu'au total).
- Dédoublonnage des stations par adresse, car plusieurs stations peuvent partager le même aménageur.
- Recherche par nom d'aménageur ou par adresse.
- Filtre par tranche de puissance (jusqu'à 3,7 kW, 3,7 à 7,4 kW, 7,4 à 49 kW, 50 kW et plus). La puissance renvoyée par l'API est convertie en nombre, car son format varie (`22`, `22.0`, `22.08`…).
- Fiche détaillée de la station sélectionnée : aménageur, adresse, horaires, nombre de points de charge, puissance, avec le logo et une photo de l'opérateur.

## Stack

- React 19 et Vite
- Oxlint pour l'analyse du code
- API : [Open data Pays de la Loire — bornes de recharge](https://data.paysdelaloire.fr/explore/dataset/234400034_-bornes-de-recharge/)

## Organisation du code

| Fichier | Rôle |
|---|---|
| `src/App.jsx` | État de l'application (données, recherche, filtre, station sélectionnée) et filtrage |
| `src/utils.js` | Appel paginé à l'API, dédoublonnage, visuels par aménageur |
| `src/Filtres.jsx` | Barre de recherche et sélecteur de puissance |
| `src/Stations.jsx` | Liste des stations sous forme de cartes cliquables |
| `src/Details.jsx` | Fiche de la station sélectionnée |
| `src/Header.jsx`, `src/Footer.jsx` | En-tête et pied de page |

## Lancer le projet

Prérequis : Node.js (version LTS).

```bash
git clone https://github.com/Ekkrog/Adataviz-react.git
cd Adataviz-react
npm install
npm run dev
```

L'application est accessible sur l'adresse affichée par Vite (en général `http://localhost:5173`).

## Commandes

| Commande | Effet |
|---|---|
| `npm run dev` | Serveur de développement |
| `npm run build` | Version de production |
| `npm run lint` | Analyse du code avec Oxlint |
