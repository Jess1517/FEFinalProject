import React from "react";

export default function Form({ handleVehicleType, handleVehicleModel, handleVehicleColor, postUser }) {
  return (
    <form onSubmit={(e) => postUser(e)} className="myForm">
      <h3>Post New Car</h3>

      <label>Vehicle Type</label>
      <input
        onChange={(e) => handleVehicleType(e.target.value)}
        placeholder="Enter vehicle type"
      />

      <label>Vehicle Model</label>
      <input
        onChange={(e) => handleVehicleModel(e.target.value)}
        placeholder="Enter vehicle model"
      />

      <label>Vehicle Color</label>
      <input
        onChange={(e) => handleVehicleColor(e.target.value)}
        placeholder="Enter vehicle color"
      />

      <button type="submit">Submit</button>
    </form>
  );
}


    
