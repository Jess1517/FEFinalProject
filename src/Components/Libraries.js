import React from "react";
import {Alert} from 'react-bootstrap';
import { Link, useRouteMatch, Route, Switch } from "react-router-dom";

export function Libraries () {
    const libraries = [
        {
            id:1,
            name:"County Library",
        },

        {
            id:2,
            name:"City Library",
        },

        {
            id:3,
            name:"University Library"
        }
    ];

    const match = useRouteMatch();

    return (
        <div>
            <h2>Libraries</h2>
            
                {libraries.map(l => (
                    <Alert key={l.id} variant="secondary">
                        <Link to={`${match.url}/${l.id}`}>{l.name}</Link>
                    </Alert>
                ))}
           

            <Switch>
                <Route
                path={`${match.path}/:libraryId`}
                render={props => {
                  const library = libraries.find(
                    l => l.id === parseInt(props.match.params.libraryId)
                  );
                  return library ? (
                    <div>
                        <h3>{library.name}</h3>
                        <p>Details about {library.name}.</p>
                        <Link to={match.url}>Back to Libraries</Link>
                    </div>
                  ) :(
                    <h3>Library not found.</h3>
                  );
                }}
                />
                <Route path={match.path}>
                    <h3>Please select a library</h3>
                </Route>
            </Switch>
        </div>
    );
}