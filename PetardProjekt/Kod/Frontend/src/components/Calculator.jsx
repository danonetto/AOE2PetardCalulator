import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { getTables } from './user'
const Calculator = ({ selectedBuilding }) => {
  const [buildings, setTables] = useState(null)

  useEffect(() => {
    getTables().then(data => setTables(data.buildings))
  }, [])
let petardsNeeded = 0;
  const element = buildings ? buildings.find(b => b[0] === parseInt(selectedBuilding)) : null;
      if (element)
           petardsNeeded = Math.ceil((element[2])/(525-element[3]));
        
        //Petardoknak mas a sebzese kulonbozo tipusok ellen FIXME
    
  return (
    <div>
      
        <h1>{petardsNeeded}</h1>
    
    </div>
  )
}

export default Calculator
