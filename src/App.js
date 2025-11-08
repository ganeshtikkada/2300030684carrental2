import { useState, useEffect } from "react";
import axios from "axios";

export default function App() {
  const [vehicles, setVehicles] = useState([]);
  const [name, setName] = useState("");

  useEffect(() => {
    fetch("http://localhost:4000/api/vehicles")
      .then((r) => r.json())
      .then(setVehicles)
      .catch((e) => console.error("Error fetching vehicles:", e));
  }, []);

  function bookVehicle(vehicleId) {
    if (!name) return alert("Enter your name first");
    axios
      .post("http://localhost:4000/api/bookings", {
        vehicleId,
        customerName: name,
        fromDate: new Date().toISOString(),
        days: 1,
      })
      .then((r) => {
        alert("Booking created: " + r.data.id);
      })
      .catch((e) => {
        alert("Booking error: " + e.message);
      });
  }

  return (
    <div className="container">
      <h1>Car Rental</h1>
      <div className="controls">
        <input
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className="grid">
        {vehicles.map((v) => (
          <div className="card" key={v.id}>
            <h3>{v.make} {v.model}</h3>
            <p>Year: {v.year} | Rate/day: {v.ratePerDay}</p>
            <button onClick={() => bookVehicle(v.id)}>Book</button>
          </div>
        ))}
      </div>
    </div>
  );
}
