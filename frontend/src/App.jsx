import { useState, useEffect } from 'react';

function App() {
  const [msg, setMsg] = useState('');

  useEffect(() => {
    fetch('/api/hola/')
      .then(r => r.json())
      .then(d => setMsg(d.mensaje));
  }, []);

  return (
    <section>
      <h1>{msg}</h1>
    </section>
  );
}

export default App;


