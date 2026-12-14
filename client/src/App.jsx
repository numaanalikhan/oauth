import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { useEffect } from 'react'

function App() {
  const [message, setMessage] = useState('hell');
  const [name, setName] = useState('hello');

  async function getApi (){
    const data = await (await fetch('http://localhost:5000/')).json();
    console.log(data);
    
  }
async function getDetails(){
  const response = await fetch('http://localhost:5000/dummy');
  const data = await response.json();
  setMessage(data.message);
  setName(data.name);
}
getDetails();


async function postDetails() {
  const response = await fetch('http://localhost:5000/login', {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      name: "numaan ali khan",
      email: "example@gmail.com"
    })
  });

  const data = await response.json();

  console.log(data);
}
useEffect(()=>{postDetails()},[])

  return (
    <>
        <button
          type="button"
          className="counter"
          onClick={()=>{
            getApi()
            // postDetails();

          }}
        >
          Numaan api call 
        </button>
        <h1>{message}</h1>
        <h2>{name}</h2>
    </>
  )
}

export default App
