import React, { useState } from 'react'
import { useRef } from 'react';




function Stopwatchm() {
    const [time, settime] = useState(0);
    let timeref = useRef(null);
    function starttime(){
        timeref.current = setInterval(()=>{
        settime((prevTime) => prevTime + 10 );
        }, 10)
    }
    function stoptime(){
        clearInterval(timeref.current);
        timeref.current = null;
    }
    function resettime() {
    settime(0);
    stoptime();
  }
     const formatTime = () => {
    const minutes = Math.floor(time / 60000);
    const seconds = Math.floor((time % 60000) / 1000);
    const milliseconds = Math.floor((time % 1000) / 10);
    return `${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}:${milliseconds.toString().padStart(2, "0")}`;
  };
     
  return (
    <div>
        <center>
            <h1 className='title'>STOP WATCH </h1>
                <div className='stopwatch-container'>
        
         <h2 className='timer-display'>{formatTime()}</h2> </div>
<div className="btn">

        <button className='start' onClick={starttime}>Start</button>
         <button className='stop' onClick={stoptime}>Stop</button>
         
          <button className='reset' onClick={resettime}>Reset</button>
</div>
   
     </center>
    </div>
   

  )
}

export default Stopwatchm