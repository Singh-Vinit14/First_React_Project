import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  let [counter,setcounter]= useState(15);
  // function addvalue(){
  //   counter=counter+1;
  //   console.log(counter);
  // }

  const addvalue=()=>{
    setcounter(counter+1);
  }
    
  const removevalue=()=>{
    setcounter(counter-1);
  }
  

  return (
    <>
      <h1>Chai aur React</h1>
      <h2>Counter value:
        {counter}
      </h2>
      <button
      onClick={addvalue}
      >Add value {counter}</button>
      {/* <br />   */}
      <button
      onClick={removevalue}
      >Remove value {counter}</button>
    </>
  )
}

export default App
