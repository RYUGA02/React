import React, { useState } from "react";
import data from "./data";
import Tour from "./Components/Tour";

const App = () => {
  const [tours, setTours] = useState(data);

  function removeTour(id) {
    const newTours = tours.filter(tour => tour.id !== id);
    setTours(newTours);
  }

  if (tours.length === 0) {
    return (
      <div>
        <h2>No Tours Left</h2>
        <button onClick={() => setTours(data)}>Refresh</button>
      </div>
    );

  }

  return (
    <div className="tour-details">
 

      <Tour tours={tours} removeTour={removeTour} />
    </div>
  );
};

export default App;
