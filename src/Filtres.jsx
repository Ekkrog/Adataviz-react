/**
 * 
 * @param {string} recherche
 * @param {string} setRecherche
 * @returns 
 */
const Filtres = ({recherche, setRecherche, puissance, setPuissance}) => {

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
