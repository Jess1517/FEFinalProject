import React from "react";
import { Link, useRouteMatch, Route, Switch } from "react-router-dom";

export function Shops () {
    const shops = [
        {
            id:1,
            name:"Lululemon",
        },

        {
            id:2,
            name:"Sanrio",
        },

        {
            id:3,
            name:"Zara"
        }
    ];

    const match = useRouteMatch();

    return (
            <div>
                <h2>Shops</h2>
                <ul>
                    {shops.map(s => (
                        <li key={s.id}>
                            <Link to={`${match.url}/${s.id}`}>{s.name}</Link>
                        </li>
                    ))}
                </ul>

                   <Switch>
                    <Route
                    path={`${match.path}/:shopId`}
                    render={props => {
                      const shop = shops.find(
                        s => s.id === parseInt(props.match.params.shopId)
                      );
                      return shop ? (
                        <div>
                            <h3>{shop.name}</h3>
                            <p>Details about {shop.name}.</p>
                            <Link to={match.url}>Back to Shops</Link>
                        </div>
                      ) :(
                        <h3>Shop not found.</h3>
                      );
                    }}
                    />
                    <Route path={match.path}>
                        <h3>Please select a shop</h3>
                    </Route>
                </Switch>
            </div>
        );
    }