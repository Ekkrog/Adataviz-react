/**
 * 
 * @param {string} recherche : valeur saisie dans la barre de recherche pour filtrer par nom ou adresse 
 * @param {()} setRecherche : setter permettant de maj la valeur recherche 
 * @param {()} setPuissance : setter permettant de mal la tranche de puissance 
 * @returns 
 */
const Filtres = ({recherche, setRecherche, setPuissance}) => {

    return (
        <section className="stations-droite">
            <div className="filtres">
                <h2>Filtrer les stations :</h2>
                <div className="filtres-gestion">
                    <input
                        type="search"
                        id="recherche"
                        placeholder="Rechercher une station..."
                        value ={recherche}
                        onChange={(event) => setRecherche(event.target.value)}
                    />

                    <select 
                        id="filtre-puissance"
                        value="puissance"
                        onChange={(event) => setPuissance(event.target.value)}
                    >

                        <option value="all">Toutes les puissances</option>
                        <option value="3.7">3.7 kW</option>
                        <option value="7.4">7.4 kW</option>
                        <option value="22">22 kW</option>
                        <option value="50">50 kW+</option>
                    </select>
                </div>
            </div>
        </section>
    );
};

export default Filtres;
