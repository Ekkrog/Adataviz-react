import { visuels } from './utils.js';

/**
 * 
 * @param {{}} station : affiche l'architecture de details station et affiche les caractéristiques lorsqu'une station est selectionnée
 * @returns
 */
const Details = ({station}) => {

    if (!station) {
        return (
            <section id="details-station" className="main-station">
                <h2>Sélectionnez une station</h2>
                <div className="visuels-station"></div>
                <div id="infos"></div>
            </section>
        );
    }
 
    const visuelsStation = visuels[station.nom_amenageur] || visuels.default

    return (
        <section id="details-station" className="main-station">
            <h2>{station.nom_amenageur || "Nom inconnu"}</h2>

            <div className="visuels-station">
                <img className="img-photo" src={visuelsStation.photo} alt="Photo de la station" />
                <img className="img-logo" src={visuelsStation.logo} alt="Logo de l'aménageur" />
            </div>

            <div id="infos">
                <p><strong>Adresse : </strong>{station.adresse_station || "—"}</p>
                <p><strong>Horaires : </strong>{station.horaires || "—"}</p>
                <p><strong>Nombre de prises : </strong>{station.nbre_pdc || "—"}</p>
                <p><strong>Puissance : </strong>{station.tranche_puissance || "—"}</p>
            </div>
        </section>
    )
}
export default Details