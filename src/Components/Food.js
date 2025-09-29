import React from "react";
import Alert from 'react-bootstrap/Alert';
import { Link, useRouteMatch, Route, Switch } from "react-router-dom";

export function Food () {
    const foods = [
        {
            id:1,
            name:"Chulo Tacos",
        },

        {
            id:2,
            name:"Sugarfish",
        },

        {
            id:3,
            name:"Portos"
        }
    ];

    const match = useRouteMatch();

    return (
        <div>
            <h2>Food</h2>
            
                {foods.map(f => (
                    <Alert key={f.id} variant="secondary">
                        <Link to={`${match.url}/${f.id}`}>{f.name}</Link>
                    </Alert>
                ))}
            

            <Switch>
                <Route
                path={`${match.path}/:foodId`}
                render={props => {
                  const food = foods.find(
                    f => f.id === parseInt(props.match.params.foodId)
                  );
                  return food ? (
                    <div>
                        <h3>{food.name}</h3>
                        <p>Details about {food.name}.</p>
                        <Link to={match.url}>Back to Food</Link>
                    </div>
                  ) :(
                    <h3>Food not found.</h3>
                  );
                }}
                />
                <Route path={match.path}>
                    <h3>Please select a food option</h3>
                </Route>
            </Switch>
        </div>
    );
}