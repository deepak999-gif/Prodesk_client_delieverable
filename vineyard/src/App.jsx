import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [wine, setWine] = useState("");
  const [region, setRegion] = useState("");
  const [notes, setNotes] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [flights, setFlights] = useState([]);

  // Load data
  useEffect(() => {
    const saved = localStorage.getItem("flights");
    if (saved) {
      setFlights(JSON.parse(saved));
    }
  }, []);

  // Save data
  useEffect(() => {
    localStorage.setItem("flights", JSON.stringify(flights));
  }, [flights]);

  const sanitize = (text) => {
    return text.replace(/[<>]/g, "");
  };

  const addFlight = () => {
    if (!wine.trim() || !region.trim() || !notes.trim()) {
      setError("Please fill all fields.");
      return;
    }

    setError("");
    setLoading(true);

    setTimeout(() => {
      const newFlight = {
        id: Date.now(),
        wine: sanitize(wine),
        region: sanitize(region),
        notes: sanitize(notes),
      };

      setFlights([...flights, newFlight]);

      console.log(
        "[Analytics] User interacted with Tasting Flight Assembler"
      );

      setWine("");
      setRegion("");
      setNotes("");

      setLoading(false);
    }, 1000);
  };

  const deleteFlight = (id) => {
    setFlights(flights.filter((item) => item.id !== id));
  };

  return (
    <div className="container">

      <h1>Vineyard Tasting Flight Assembler</h1>

      <div className="form">

        <input
          aria-label="Wine Name"
          placeholder="Wine Name"
          value={wine}
          onChange={(e) => setWine(e.target.value)}
        />

        <input
          aria-label="Region"
          placeholder="Region"
          value={region}
          onChange={(e) => setRegion(e.target.value)}
        />

        <textarea
          aria-label="Notes"
          placeholder="Notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />

        {error && <p className="error">{error}</p>}

        <button
          aria-label="Add Wine"
          onClick={addFlight}
        >
          Add Flight
        </button>

        {loading && <p>Loading...</p>}

      </div>

      <hr />

      {flights.length === 0 ? (
        <h3>No data found</h3>
      ) : (
        flights.map((item) => (
          <div className="card" key={item.id}>

            <h3>{item.wine}</h3>

            <p><b>Region:</b> {item.region}</p>

            <p><b>Notes:</b> {item.notes}</p>

            <button
              onClick={() => deleteFlight(item.id)}
            >
              Delete
            </button>

          </div>
        ))
      )}

    </div>
  );
}

export default App;