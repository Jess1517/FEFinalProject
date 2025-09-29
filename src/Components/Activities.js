import React from "react";
import { Link, useRouteMatch, Route, Switch } from "react-router-dom";

export function Activities () {
    const activities = [
        { 
            id:1,
            name: "Hiking",
          
        },

        {
            id:2,
            name: "Paddleboard",
        },

        {
            id:3,
            name: "Tours"
        }
    ];

    const match = useRouteMatch();

    return (
        <div>
            <h2>Activities</h2>
            <ul>
                {activities.map(a => (
                    <li key={a.id}>
                        <Link to={`${match.url}/${a.id}`}>{a.name}</Link>
                    </li>
                ))}
            </ul>

        <Switch>
            <Route 
            path={`${match.path}/:activityId`}
            render={props => {
                const activity = activities.find(
                    a => a.id === parseInt(props.match.params.activityId)
                );
                return activity ? (
                    <div>
                        <h3>{activity.name}</h3>
                        <p>Details about {activity.name}.</p>
                        <Link to={match.url}>Back to Activities </Link>
                    </div>
                ) : (
                    <h3>Activity not found.</h3>
                );
            }}
            />
            <Route path={match.path}>
                <h3>Please select an activity.</h3>
            </Route>
        </Switch>
        </div>
    );
}