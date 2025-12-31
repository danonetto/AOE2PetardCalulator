import React, { useEffect, useState } from "react";
import { getTables } from "./user";
import "./../design/App.css";
function AgesBox() {
  const [ages, setAges] = useState([]);

useEffect(() => {
  getTables().then(function(data) {
    setAges(data.ages);
  });
}, []);


  return (
    <div>
      
     
      <ul>
        {ages.map((a) => (
          <li key={a[0]}>{a[1]}</li>
        ))}
      </ul>
    </div>
  );
}

export default AgesBox;
