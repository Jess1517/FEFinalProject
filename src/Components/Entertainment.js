import React from "react";
import { Link, useRouteMatch, Route, Switch } from "react-router-dom";

export function Entertainment () {
    const events = [
        {
            id:1,
            name:"Movies",
        },

        {
            id:2,
            name:"Concert",
        },

        {
            id:3,
            name:"Opera"
        }
    ];

    const match = useRouteMatch();

    return (
            <div>
                <h2>Entertainment</h2>
                <ul>
                    {events.map(e => (
                        <li key={e.id}>
                            <Link to={`${match.url}/${e.id}`}>{e.name}</Link>
                        </li>
                    ))}
                </ul>

                   <Switch>
                    <Route
                    path={`${match.path}/:eventId`}
                    render={props => {
                      const event = events.find(
                        e => e.id === parseInt(props.match.params.eventId)
                      );
                      return event ? (
                        <div>
                            <h3>{event.name}</h3>
                            <p>Details about {event.name}.</p>
                            <Link to={match.url}>Back to Entertainment</Link>
                        </div>
                      ) :(
                        <h3>Event not found.</h3>
                      );
                    }}
                    />
                    <Route path={match.path}>
                        <h3>Please select an entertainment option</h3>
                    </Route>
                </Switch>
            </div>
        );
    }