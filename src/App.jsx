import { useEffect, useState } from 'react';

import './App.css'

function App() {
const [tips, setTips] = useState("");
const [loading, setLoading] = useState(false);
const [error, setError] = useState("");

useEffect(() => {
fetchTips();
}, [])

const fetchTips = async () => {
  setLoading(true);
  setError("");

  try {
  const response = await fetch(
    "/.netlify/functions/get-tip");
    if (!response.ok) {
      throw new Error("Something went wrong. Please try again.");
    }
    const data = await response.json();
    setTips(data.activity);
    

} catch (err) {
  console.error("API ERROR:", err);
  setError("Unable to load a new activity. Please try again.");

  } finally {
    setLoading(false);
  }
};


return (

<div className="App">
  <div className="tip-container">
    <p>{tips}</p>

    
    {error && <p className="error">{error}</p>}

    <button onClick={fetchTips} disabled={loading}>
      {"New Tip"}
    </button>
  </div>
</div>

);

}

export default App;
