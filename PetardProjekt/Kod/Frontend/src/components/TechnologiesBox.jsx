import React from 'react'
import { getTables } from './user'
import { useState } from 'react'
import { useEffect } from 'react'

const TechnologiesBox = () => {
    const [technologies, setTechnologies] = useState([]);

    useEffect(() => {
      getTables().then(function(data) {
        setTechnologies(data.technologies);
      });   
    }, []);
  return (
    <div>
      
      {technologies.map((t) => (
        <div key={t[0]}>
          
          <input type="checkbox"/>{t[1]}
          
        </div>
      ))}
      
    </div>
  ) 
}

export default TechnologiesBox
