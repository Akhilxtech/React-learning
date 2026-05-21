import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  // hooks
  let [counter, setCounter]=useState(15)

  // console.log("hook: ", hook) ;
  
  // let counter=5;

  const addValue=()=>{
    // like this we increase counter
    if(counter<=20){
      setCounter(counter++)
    }
    
  }

  const removeValue=()=>{
    if(counter>0){
      counter=counter-1;
      setCounter(counter);
    }
  }
  return (
    <>
    <h1>chai aur react</h1>
    <h3>counter value: {counter}</h3>
    <button
    onClick={addValue}>
      Add Value</button>
    <br />
    <button
    onClick={removeValue}>Remove value</button>
    </>
  )
}

export default App
