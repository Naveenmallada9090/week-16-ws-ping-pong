import { useEffect, useRef, useState } from 'react'
import './App.css'

function App() {
  const [ws, setWs] = useState();

  function sendMessage() {
    ws.send("ping");
  }

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8080");
    setWs(ws);

    ws.onmessage = (ev) => {
      console.log(ev.data);
    }
  }, [])

  return (
    <div>
      <input type="text" placeholder="Message..."></input>
      <button onClick={sendMessage}>Send</button>
    </div>
  )
}

export default App