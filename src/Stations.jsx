const Stations = ({stations}) => {
    
    return (
        <div className="Stations">
            {stations.map((station) => (
                <div className="carte bord" key={station.adresse_station}>
                    <h3>{station.nom_amenageur || "Nom inconnu"}</h3>
                    <p>{station.adresse_station}</p>
                    <span className="badge-puissance">
                        {station.puissance_nominale
                            ? `${station.puissance_nominale} kW`
                            : "Puissance non spécifiée"}
                    </span>
                </div>
            ))}
        </div>
    );
};

export default Stations;
