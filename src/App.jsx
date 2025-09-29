
import { Suspense } from 'react'
import './App.css'
import DaisyNav from './components/DaisyNav/DaisyNav'
import Navbar from './components/Navbar/Navbar'
import PricingOption from './components/PricingOption/PricingOption'
import ResultCharts from './components/ResultCharts/ResultCharts'
import axios from 'axios'
import MarksChart from './components/MarksChart/MarksChart'

const pricingPromise = fetch('pricingData.json')
.then(res => res.json())

const marksPromise = axios.get('marksData.json');




function App() {
  

  return (
    <>
   
      
    <header>
      <Navbar></Navbar>
       {/* <DaisyNav></DaisyNav> */}
    </header>
    
    <main>
          <Suspense fallback={<span className="loading loading-spinner loading-lg"></span>}>
            <PricingOption pricingPromise={pricingPromise}></PricingOption>
           </Suspense>

           {/* axios kore fetch data kaje lagano */}
          <Suspense fallback={<span className="loading loading-spinner loading-lg"></span>}>
            <MarksChart marksPromise={marksPromise}></MarksChart>
          </Suspense>

           <ResultCharts></ResultCharts>
    </main>
   
      
    </>
  )
}

export default App
