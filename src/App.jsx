import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [page, setPage] = useState(1);

  const [patient, setPatient] = useState({
    id: "",
    name: "",
    age: "",
    gender: "",
    weight: "",
    gestationalAge: "",
  });

  // Sensor values
  const [forehead, setForehead] = useState(10.6);
  const [sternum, setSternum] = useState(12.2);
  const [battery, setBattery] = useState(82);

  const handleChange = (e) => {
    setPatient({
      ...patient,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setPage(2);
  };

  // Simulate sensor readings
  useEffect(() => {
    if (page === 2) {
      const timer = setInterval(() => {

        setForehead((oldValue) =>
          Number((oldValue + (Math.random() - 0.5) * 0.2).toFixed(1))
        );

        setSternum((oldValue) =>
          Number((oldValue + (Math.random() - 0.5) * 0.2).toFixed(1))
        );

        setBattery((oldValue) =>
          oldValue > 20 ? oldValue - 0.1 : oldValue
        );

      }, 3000);

      return () => clearInterval(timer);
    }
  }, [page]);

  // Calculate average bilirubin
  const bilirubin = ((forehead + sternum) / 2).toFixed(1);

  // Simple prototype status
  let status = "";

if (bilirubin <= 15) {
    status = "PHYSIOLOGICAL JAUNDICE";
} else {
    status = "HEMOLYTIC JAUNDICE";
}
  return (
    <div className="App">

      {page === 1 ? (

        /* ================= PAGE 1 ================= */

        <div className="page">

          <div className="header">
            <h1>Neonatal Jaundice Monitoring</h1>
            <p>Non-Invasive Bilirubin Monitoring System</p>
          </div>

          <div className="patient-card">

            <h2>Patient Details</h2>

            <form onSubmit={handleSubmit}>

              <label>Patient ID</label>

              <input
                type="text"
                name="id"
                placeholder="Enter Patient ID"
                value={patient.id}
                onChange={handleChange}
                required
              />

              <label>Baby Name</label>

              <input
                type="text"
                name="name"
                placeholder="Enter Baby Name"
                value={patient.name}
                onChange={handleChange}
                required
              />

              <label>Age</label>

              <div className="input-with-unit">

                <input
                  type="number"
                  name="age"
                  placeholder="Enter Age"
                  value={patient.age}
                  onChange={handleChange}
                  required
                />

                <span>days</span>

              </div>

              <label>Gender</label>

              <select
                name="gender"
                value={patient.gender}
                onChange={handleChange}
                required
              >

                <option value="">Select Gender</option>

                <option value="Male">
                  Male
                </option>

                <option value="Female">
                  Female
                </option>

              </select>

              <label>Birth Weight</label>

              <div className="input-with-unit">

                <input
                  type="number"
                  step="0.1"
                  name="weight"
                  placeholder="Enter Weight"
                  value={patient.weight}
                  onChange={handleChange}
                  required
                />

                <span>kg</span>

              </div>

              <label>Gestational Age</label>

              <div className="input-with-unit">

                <input
                  type="number"
                  name="gestationalAge"
                  placeholder="Enter Weeks"
                  value={patient.gestationalAge}
                  onChange={handleChange}
                  required
                />

                <span>weeks</span>

              </div>

              <button type="submit">
                START MONITORING
              </button>

            </form>

          </div>

        </div>

      ) : (

        /* ================= PAGE 2 ================= */

        <div className="dashboard">

          <div className="header">

            <h1>Neonatal Jaundice Monitoring</h1>

            <p>Live Monitoring Dashboard</p>

          </div>


          {/* PATIENT INFORMATION */}

          <div className="patient-info">

            <div>
              <strong>Patient:</strong> {patient.name}
            </div>

            <div>
              <strong>Patient ID:</strong> {patient.id}
            </div>

            <div>
              <strong>Age:</strong> {patient.age} days
            </div>

          </div>


          {/* MAIN BILIRUBIN READING */}

          <div className="main-reading">

            <h2>Bilirubin Level</h2>

            <div className="bilirubin-value">
              {bilirubin} mg/dL
            </div>

            <div className="status">
              {status}
            </div>

          </div>


          {/* SENSOR CARDS */}

          <div className="sensor-container">

            <div className="sensor-card">

              <h3>Forehead Sensor</h3>

              <div className="sensor-value">
                {forehead} mg/dL
              </div>

              <p>● Connected</p>

            </div>


            <div className="sensor-card">

              <h3>Sternum Sensor</h3>

              <div className="sensor-value">
                {sternum} mg/dL
              </div>

              <p>● Connected</p>

            </div>


            <div className="sensor-card">

              <h3>Battery</h3>

              <div className="sensor-value">
                {battery.toFixed(0)}%
              </div>

              <p>● Device Active</p>

            </div>

          </div>


          {/* CURRENT MEASUREMENT */}

          <div className="monitor-card">

            <h2>Current Measurement</h2>

            <div className="measurement-row">

              <span>Forehead</span>

              <strong>
                {forehead} mg/dL
              </strong>

            </div>

            <div className="measurement-row">

              <span>Sternum</span>

              <strong>
                {sternum} mg/dL
              </strong>

            </div>

            <div className="measurement-row">

              <span>Average</span>

              <strong>
                {bilirubin} mg/dL
              </strong>

            </div>

          </div>


          {/* BACK BUTTON */}

          <div className="back-container">

            <button
              className="back-button"
              onClick={() => setPage(1)}
            >
              BACK TO PATIENT DETAILS
            </button>

          </div>

        </div>

      )}

    </div>
  );
}

export default App;