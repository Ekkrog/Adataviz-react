import Station from "./Station.jsx"

/**
 * 
 * @param {{}[]} stations : liste de l'ensemble des stations 
 * @param {{}} setStationSelect : station selectionnée par le click
 * @returns 
 */
const Stations = ({stations, setStationSelect}) => {

    return (
        <div className="Stations">
            {stations.map((station, index) => (
                <Station 
                data={station} 
                index={index}
                onSelected={setStationSelect} 
                />
            ))}
        </div>
    );
};

export default Stations;
