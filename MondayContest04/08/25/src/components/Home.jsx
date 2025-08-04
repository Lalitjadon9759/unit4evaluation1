import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Home() {
    const navigate=useNavigate();
    let [confirming,setconfirming]=useState(false);
    let [timeleft,setTimeleft]=useState(10);

    const showdata = () => {
    setconfirming(true);
    let count = 10;

    const interval = setInterval(() => {
      count -= 1;
      setTimeleft(count);

      if (count === 0) {
        clearInterval(interval);
        setconfirming(false);
        setTimeleft(10);
      }

    }, 1000);
  };
    function showyes(){
        setconfirming(false);
        navigate("/data")
    }
    function showno(){
        setconfirming(false)
        setTimeleft(10);
    }
  return (
    <div>
        { !confirming ? (
            <button onClick={showdata}>fetch data</button>
        ):(
            <div>
                <h1>{timeleft}</h1>
                <button onClick={showyes}>yes</button>
                <button onClick={showno}>No</button>
            </div> 
        )
        }
    </div>
  )
}
