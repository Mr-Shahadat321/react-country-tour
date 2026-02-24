import { Suspense } from 'react'
import './App.css'
import Countries from './components/Countries/Countries'



const countriesPromise = fetch("https://openapi.programming-hero.com/api/all")
.then(res => res.json())

function App() {
  return (
    <>
      <h1>React Country Tour ... 2026</h1>
      
      <Suspense fallback = {<h3>Country going on ...</h3>}>
      <Countries countriesPromise = {countriesPromise}></Countries>
      </Suspense>
      
    </>
  )
}

export default App
