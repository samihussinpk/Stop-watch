import React, { useRef, useState } from 'react'
import './App.css';

const App = () => {
  const [time, setTime] = useState(0)

  let timerRef = useRef(null)
  

  function startTimer(){
    timerRef.current = setInterval(() =>{
        setTime(time => time+1)
    },1000)
  }

  function stopTimer(){
    clearInterval(timerRef.current)
    timerRef.current = null;
  }

  function resetTimer(){
    stopTimer()
    setTime(0)

  }

  return (
    <div className='wrapper'>
      <h1>Stop Watch: {time} seconds</h1>
      <div className='btns-container'>
          <button onClick={startTimer}>Start <span>▶️</span></button>
          <button onClick={stopTimer}>Stop <span>⏹️</span></button>
          <button onClick={resetTimer}>Reset <span>🔄</span></button>
      </div>
    
    </div>
  )
}

export default App
