import React, { use } from 'react'
import { getTables } from './user'
import { useState} from 'react'
import { useEffect } from 'react'

const BuildingsBox = ({ onBuildingChange }) => {

  const [buildings, setBuildings] = useState([]);
  const [selectedBuilding, setSelectedBuilding] = useState(null);
  useEffect(() => {
    getTables().then(function(data) {
      setBuildings(data.buildings);
    });
  }, []);
const handleChange = (event) => {
  const building_id = event.target.value;
  setSelectedBuilding(building_id);
  onBuildingChange(building_id);
}
  return (
    <div>
        <select value={selectedBuilding} onChange={handleChange}>
      {buildings.map((b) => (

       <option key={b[0]} value={b[0]}>
            {b[1]}
          </option>

      ))}
       </select>
    </div>
  )
}

export default BuildingsBox
