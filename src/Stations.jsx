const Stations = ({stations, setStationSelect}) => {

    return (
        <div className="Stations">
            {stations.map((station) => (
                <div className="carte bord" 
                key={station.adresse_station}
                onClick={() => setStationSelect(station)}
                >
                    <h3>{station.nom_amenageur || "Nom inconnu"}</h3>
                    <p>{station.adresse_station}</p>
                    <span className="badge-puissance">
                        {station.tranche_puissance
                            ? `${station.tranche_puissance} kW`
                            : "Puissance non spécifiée"}
                    </span>
                </div>
            ))}
        </div>
    );
};

export default Stations;
