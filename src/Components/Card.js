import React from "react";
import Card from"react-bootstrap/Card";

export function CharacterData({car}) {
return(
    <Card style={{width:"15rem", margin: "10px"}}>
        <Card.Body>
            <Card.Title>{car.vehicleModel}</Card.Title>
            <Card.Text>
                Type: {car.vehicleType} <br />
                Color: {car.vehicleColor}
            </Card.Text>
        </Card.Body>
    </Card>
)
}