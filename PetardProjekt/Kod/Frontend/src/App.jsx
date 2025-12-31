
import AgesBox from "./components/AgesBox";
import BuildingsBox from "./components/BuildingsBox";
import Calculator from "./components/Calculator";
import TechnologiesBox from "./components/TechnologiesBox";
import { useState } from "react";

function App() {
const [selectedBuilding, setSelectedBuilding] = useState(null);
const handleBuildingChange = (building_id) => {
  setSelectedBuilding(building_id);
  //console.log("Selected building ID in App:", building_id);
}

  return (
    <div>
      <h1>Petard Calculator</h1>
      <div className="Boxes">
     <AgesBox />
      <BuildingsBox onBuildingChange={handleBuildingChange} />
      <TechnologiesBox />
      </div>
      <div>
        <h1>Number Of Petards Required: </h1>
        <Calculator selectedBuilding={selectedBuilding} />
      </div>
    </div>
  );
}

export default App;
