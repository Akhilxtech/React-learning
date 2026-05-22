import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {

  const [seconds, setSeconds]=useState(100);


  useEffect(()=>{
    const timeId=setInterval(() => {
      setSeconds((current)=>{
        current=Math.max(current-1,0);
        return current;
      })
    }, 1000);
    return ()=>{
      // CLEANUP
      clearInterval(timeId);
    }
  },[])
 
  return (
    <>

    <h1>Use Effect</h1>
    <h2>{seconds}</h2>
    </>
  )
}

export default App
