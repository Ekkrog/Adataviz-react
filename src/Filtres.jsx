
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
                        value={puissance}
                        onChange={(event) => setPuissance(event.target.value)}
                    >

                        <option value="all">Toutes les puissances</option>
                        <option value="lente">Jusqu'à 3,7 kW</option>
                        <option value="normale">3,7 à 7,4 kW</option>
                        <option value="acceleree">7,4 à 49 kW</option>
                        <option value="rapide">50 kW et plus</option>
                    </select>
                </div>
            </div>
        </section>
    );
};

export default Filtres;
