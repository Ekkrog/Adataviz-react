export const visuels = {
    totem: {
        logo: "src/assets/etotem-logo.png",
        photo: "src/assets/e-totem.jpg",
    },
    nge: {
        logo: "src/assets/nge-logo.png",
        photo: "src/assets/NGE.jpg",
    },
    nantes: {
        logo: "src/assets/NM.svg.webp",
        photo: "src/assets/NMGS.jpg",
    },
    nmgs: {
        logo: "src/assets/NM.svg.webp",
        photo: "src/assets/NMGS.jpg",
    },

    default: {
        logo: "src/assets/logo.jpg",
        photo: "src/assets/photo.jpg",
    },
};

/**
 * 
 * @param {*} fetchFn 
 * @returns 
 */
export const datAPI = async (fetchFn = fetch) => {
    const toutesLesReponses = [];
    const tailleParPage = 100;
    let decalage = 0;
    let total = Infinity;

    while (decalage < total) {
        const url = `https://data.paysdelaloire.fr/api/explore/v2.1/catalog/datasets/234400034_-bornes-de-recharge/records?select=nom_amenageur%2C%20adresse_station%2C%20horaires%2C%20nbre_pdc%2C%20tranche_puissance&limit=${tailleParPage}&offset=${decalage}&refine=condition_acces%3A%22Acc%C3%A8s%20libre%22&refine=horaires%3A%2224%2F7%22&refine=libelle_commune%3A%22Nantes%22`;

        try {
            // Utilise la fonction passée en paramètre
            const result = await fetchFn(url);
            const donnees = await result.json();

            toutesLesReponses.push(...donnees.results);
            total = donnees.total_count;
            decalage += tailleParPage;
        } catch (error) {
            // Si une page échoue, on arrête la pagination mais on garde
            // tout ce qui a déjà été récupéré au lieu de tout perdre
            console.error("Erreur lors de la récupération d'une page de stations :", error);
            break;
        }
    }

    return { results: toutesLesReponses };
};

/**
 * 
 * @param {*} donneesBrutes On permet de passer directement des données brutes pour éviter de dépendre de datAPI()
 * @returns NB : nom_amenageur est le nom de l'opérateur (ex: "Freshmile"), pas un identifiant de station — plusieurs stations distinctes peuvent partager le même aménageur. On déduplique donc sur l'adresse, qui identifie une station physique unique.
 */
export const toutesLesDonnees = async (donneesBrutes) => {
    const donnees = donneesBrutes || await datAPI();
    const noDoublon = new Set();
    return donnees.results.filter((station) => {
        
        const cleUnique = station.adresse_station?.trim();
        if (!cleUnique || noDoublon.has(cleUnique)) return false;
        noDoublon.add(cleUnique);
        return true;
    });
};
/**
 * Indique si la puissance d'une station appartient à la tranche choisie dans le filtre.
 * L'API renvoie la puissance sous forme de texte, avec des formats variés ("22", "22.0", "22.08", "7.36"…) :
 * on la convertit donc en nombre avant de la comparer à des intervalles.
 * Une puissance absente ou à 0 n'apparaît que dans "Toutes les puissances".
 * @param {string} valeur tranche_puissance de la station
 * @param {string} tranche "all", "lente", "normale", "acceleree" ou "rapide"
 * @returns {boolean}
 */
export const correspondPuissance = (valeur, tranche) => {
    if (tranche === "all") return true;

    const kw = parseFloat(valeur);
    if (!kw) return false;

    switch (tranche) {
        case "lente": return kw <= 3.7;
        case "normale": return kw > 3.7 && kw <= 7.4;
        case "acceleree": return kw > 7.4 && kw < 50;
        case "rapide": return kw >= 50;
        default: return false;
    }
};
