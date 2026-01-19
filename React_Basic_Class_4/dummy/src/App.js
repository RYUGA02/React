import logo from './logo.svg';
import './App.css';
import {useState} from 'react';
import { useEffect } from 'react';

function App() {
  
  const [text, setText] = useState('');

  // Variation-1 ==> Every Render
  // useEffect(()=>{
  //    console.log("UI Rendering Done!");
  // })

  // Variation ---> First Render
  // useEffect(()=>{
  //   console.log("UI Rendering Done!");
  // },[]);

  // Variation-3 --->First Render + Whenever Dependency Changes
  // useEffect(()=>{
  //   console.log("changes Observed!");
  // },[text]);

  // Variation-4 ---> to handle upmoumting of a component
  useEffect(()=>{
     console.log("UI Done!");

     return (()=>{
      console.log("Cleaning of Event Listener is done!");
     });
  },[text]);

  function changeHandler (event) {
    console.log(text);
    setText(event.target.value);
  }

  return (
    <div className="App">
       <input onChange={changeHandler}></input>
    </div>
  );
}

export default App;
