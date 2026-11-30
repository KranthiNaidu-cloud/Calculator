// import './App.css'
// import {useState} from 'react'
// import Keypad from './calculator'



// function App(){

//     let [input, setinput] = useState("")
//     function handleclick(value){
//         setinput(input+value)

//     }
//     function handleclear(){
//             setinput("");
//     }
//     function calculate(value){
//         let outputval=eval(input)
//         setinput(outputval)
        

//     }

//     return(
//         <div className="container">
//             {/* <h1>Calculator Calculation</h1> */}
//             <div className='calculator'>
//                 <input type="text" className='output' value={input}  readOnly/> 
//                 <Keypad handleclick={handleclick} handleclear={handleclear} calculate={calculate}></Keypad>
               
                
//                 </div>        


//         </div>
//     )




// }
// export default App

import './App.css';
import { useState } from 'react';
import Keypad from './calculator';

function App() {
  const [input, setInput] = useState("");
  const [showLove, setShowLove] = useState(false);
  const [result, setResult] = useState("");

  function handleclick(value) {
    setInput(input + value);
  }

  function handleclear() {
    setInput("");
    setShowLove(false);
    setResult("");
  }

  function calculate() {
    try {
      let outputval = eval(input);

      setInput(outputval);
      setResult(outputval);
      setShowLove(true);
    } catch {
      setInput("Error");
    }
  }

  return (
    <div className="container">

      {showLove && (
  <div className="love-background">

    {/* Floating background hearts */}
    {[...Array(35)].map((_, index) => (
      <div
        key={`heart-${index}`}
        className="background-heart"
        style={{
          left: `${(index * 37) % 100}%`,
          top: `${(index * 23) % 100}%`,
          animationDelay: `${(index % 8) * 0.5}s`
        }}
      >
        {["❤️", "💕", "💖", "💗", "💘"][index % 5]}
      </div>
    ))}

    {/* Moving love messages */}
    {[...Array(20)].map((_, index) => (
      <div
        key={`love-${index}`}
        className={`floating-love love-${index % 4}`}
        style={{
          top: `${(index * 17) % 90}%`,
          left: `${(index * 29) % 90}%`,
          animationDelay: `${(index % 6) * 0.7}s`
        }}
      >
        ❤️ Kranthi Loves You {result} Times ❤️
      </div>
    ))}

  </div>
)}

      <div className="calculator">
        <input
          type="text"
          className="output"
          value={input}
          readOnly
        />

        <Keypad
          handleclick={handleclick}
          handleclear={handleclear}
          calculate={calculate}
        />
      </div>
    </div>
  );
}

export default App;