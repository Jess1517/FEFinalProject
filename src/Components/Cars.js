import React from "react";
import Table from "./Table";
import { CharacterData } from "./Card";
import { Link, useParams } from "react-router-dom";
import Alert from "react-bootstrap/Alert";

export function Cars({ users }) {
  const { carId } = useParams();

  if (!Array.isArray(users)) return <p>Loading cars...</p>;
  if (users.length === 0) return <p>No cars found.</p>;

  // Show details for a specific car
  if (carId) {
    const car = users.find(c => c.id.toString() === carId);
    if (!car) return <h3>Car not found</h3>;

    return (
      <div>
        <h3>{car.vehicleModel}</h3>
        <p>Type: {car.vehicleType}</p>
        <p>Color: {car.vehicleColor}</p>
        <Link to="/cars">Back to Cars</Link>
      </div>
    );
  }

  // Show list of cars + table + cards
  return (
    <div>
      <h2>Cars</h2>

      {/* Table */}
      <Table users={users} />

      {/* Optional alert links */}
      <div style={{ marginTop: "10px" }}>
        {users.map(car => (
          <Alert key={car.id} variant="secondary">
            <Link to={`/cars/${car.id}`}>{car.vehicleModel}</Link>
          </Alert>
        ))}
      </div>

      {/* Cards alongside the table */}
      <div style={{ display: "flex", flexWrap: "wrap", marginTop: "20px" }}>
        {users.map(car => (
          <CharacterData key={car.id} car={car} />
        ))}
      </div>
    </div>
  );
}
