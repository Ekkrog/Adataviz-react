/**
 * 
 * @param {{}} data : donnees de la station
 * @param {()} onSelected : station "selected" par le click
 * @param {number} index : index de station du tableau 
 * @returns 
 */
const Station = ({ data, onSelected, index }) => {
    return (
        <div className="carte bord" 
            
                key={index}
                onClick={() => onSelected(data)}
                >
                    <h3>{data.nom_amenageur || "Nom inconnu"}</h3>
                    <p>{data.adresse_station}</p>
                    <span className="badge-puissance">
                        {data.tranche_puissance
                            ? `${data.tranche_puissance} kW`
                            : "Puissance non spécifiée"}
                    </span>
                </div>
    )
}

export default Station