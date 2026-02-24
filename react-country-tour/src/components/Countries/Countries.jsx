import React, { use, useState } from "react";
import Country from "./Country/Country";



const Countries = ({ countriesPromise }) => {
   const [visitedCountries, setVisitedCountries] = useState([]);
   const [visitedFlags, setvisitedFlags] = useState([]);


   const handleVisitedFlag = (country)=>{
    const newVisitedFlag = [...visitedFlags, country];
    setvisitedFlags(newVisitedFlag)
   }


   const handleVisitedCountries = (country) =>{
    console.log("Clicked visitd country", country);

    const newVisitedCountries = [...visitedCountries, country]
    setVisitedCountries(newVisitedCountries)
}

  const countriesData = use(countriesPromise);
  const countries = countriesData.countries;
  console.log();
  const countriesStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "20",
  };

  return (
    <div >
      <h2>Total Visited Country: {visitedCountries.length}</h2>
      <h3>Total Visited Flag {visitedFlags.length}</h3>

      <div style={countriesStyle}>

        {
        countries.map((country) => (

          <Country
          handleVisitedFlag = {handleVisitedFlag}
          handleVisitedCountries = {handleVisitedCountries}
           key={country.cca3.cca3} country={country}>

           </Country>
        ))
        
        }
      </div>
    </div>
  );
};

export default Countries;
