import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useEffect } from 'react'

function App() {
  const [count, setCount] = useState(0)
  const [total, setTotal] = useState(1)

  //first -> side-effect funtion   like feth API // alert / tost / Dialog Box 


  // second  ->  clean-up funtion 

  // third    ->  comma separated dependencies list
  // useEffect(() => {
  //   first
  
  //   return () => {
  //     second
  //   }
  // }, [third])
  



  // variation  1 
  // runs on every render

  // useEffect(() => {
  //   alert("I will run on each rander")
  // })
  

  //variation 2
// run on first rander

  // useEffect(() => {
  // alert("only first rander")
  // }, [])



  //vaiation 3
  //run on when dependancies update

  // useEffect(() => {
  // alert('i will run when count is update mean dependencies are update')
  // }, [count])


  //vaiation 4
  //run on when dependancies are update
useEffect(() => {
  alert('i will run when count / total is update mean dependencies are update')
  }, [count, total])


  function updatefun(){
    setCount(count+1)
  }
  
  function totalupdate(){
    setTotal(total+1)
  }

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={updatefun}>
          count is {count}
        </button>
        <button onClick={totalupdate}>
          count is {total}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
