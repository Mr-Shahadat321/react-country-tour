import React, { useState } from 'react';
import "./country.css"

const Country = ({country, handleVisitedCountries, handleVisitedFlag}) => {
    

    const [Visited, setVisited]= useState(false)

    // console.log(country);
  
     const handleVisited = ()=>{


        setVisited(!Visited)
        handleVisitedCountries(country)
     }

    return (
        <div className={`country ${Visited && "country-visited"}`}>
            <img src={country.flags.flags.png} alt="" />
            <h2>Name: {country.name.common}</h2>
            <p>Population: {country.population.population}</p>
            <p>Area: {country.area.area} {country.area.area > 300000 ? "Big country" : "Small Country"}</p>
            <button onClick={handleVisited}>{Visited ? "Visited" : "Not-visited"}</button>
            <button onClick={() => handleVisitedFlag(country.flags.flags.png)}>Visited Flag{}</button>
        </div>
    );
};

export default Country;