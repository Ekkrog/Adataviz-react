import { useState, useEffect } from "react"
import { toutesLesDonnees } from "./utils.js"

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

  useEffect(() => {
  const chargerDonnees = async () => {
    const data = await toutesLesDonnees()
    setData(data)
  }
  chargerDonnees()
  }, [])

  return (
    <>
        <Header />
        <Details />
        <Stations stations={data}/>
        <Filtres />
        <Footer />
    </>
  )
}

export default App