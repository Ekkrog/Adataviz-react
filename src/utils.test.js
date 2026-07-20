import { describe, it, expect } from "vitest";

import {
    datAPI,
    toutesLesDonnees,
    visuels
} from "./utils.js"
 

it('datAPI rassemble les résultats de l API', async () => {
    // On passe directement la fonction anonyme en paramètre
    const resultat = await datAPI(async () => ({
        json: async () => ({
            total_count: 1,
            results: [{ nom_amenageur: 'EDF' }]
        })
    }));

    expect(resultat).toEqual({
        results: [{ nom_amenageur: 'EDF' }]
    });
});

// 2. Test de toutesLesDonnees
it('toutesLesDonnees filtre les doublons', async () => {
    // On passe directement l'objet en paramètre
    expect(await toutesLesDonnees({
        results: [
            { nom_amenageur: 'EDF' },
            { nom_amenageur: 'Total' },
            { nom_amenageur: 'EDF' }
        ]
    })).toEqual([
        { nom_amenageur: 'EDF' },
        { nom_amenageur: 'Total' }
    ]);
});