import { useState, useEffect } from "react"
import { toutesLesDonnees, visuels } from "./utils.js"

import Header from './Header.jsx'
import Details from './Details.jsx'
import Stations from './Stations.jsx'
import Filtres from './Filtres.jsx'
import Footer from './Footer.jsx'
import './index.css'


const App = () => {

const url = `https://data.paysdelaloire.fr/api/explore/v2.1/catalog/datasets/234400034_-bornes-de-recharge/records
?`

  const [data, setData] = useState([])
  const [stationSelect, setStationSelect] = useState({})
  const [recherche, setRecherche] = useState("")
  const [puissance, setPuissance] = useState("all")

  useEffect(() => {
  const chargerDonnees = async () => {
    const data = await toutesLesDonnees()
    setData(data)
  }
  chargerDonnees()
  }, [])

/**
 * 
 * @param {string} saisie dans la barre de recherche
 * @param {string} selection d'une tranche de puissance
 * @param {{}[]} liste met à jour la liste des stations
 * @returns 
 */
  const filtrerStations = (saisie, selection, liste = []) => {
    const saisieNormalisee = (saisie || "").toLowerCase().trim()

   return liste.filter((station) => {
    const nom = (station.nom_amenageur || "").toLowerCase()
    const adresse = (station.adresse_station || "").toLowerCase()

    return (nom.includes(saisieNormalisee) || adresse.includes(saisieNormalisee)) && (selection === "all" || station.tranche_puissance === selection)
   })
  }


  const [stationsFiltrees, setStationsFiltrees] = useState([])

  useEffect(() => {
    setStationsFiltrees(filtrerStations(recherche, puissance, data))
  }, [recherche, puissance, data])

  return (
    <>
        <Header />
        <Details station={stationSelect} />
        <Filtres recherche={recherche} setRecherche={setRecherche} setPuissance={setPuissance}/>
        <Stations stations={stationsFiltrees} setStationSelect={setStationSelect}/>
        <Footer />
    </>
  )
}

export default App