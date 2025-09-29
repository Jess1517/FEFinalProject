import React, { useState, useEffect } from 'react';
import './App.css';
import '../node_modules/bootstrap/dist/css/bootstrap.min.css';
import Button from 'react-bootstrap/Button';
import ButtonGroup from 'react-bootstrap/ButtonGroup';
import Container from 'react-bootstrap/Container';
import { Activities } from './Components/Activities';
import { Food } from "./Components/Food";
import { Entertainment } from './Components/Entertainment';
import { Shops } from './Components/Shops';
import { Libraries } from './Components/Libraries';
import { Cars } from './Components/Cars';
import Form from './Components/Form';
import Table from './Components/Table';
import { BrowserRouter as Router, Switch, Route, Link } from "react-router-dom";

const MOCK_API_URL = 'https://68cc8174716562cf5077abe5.mockapi.io/users';

export default function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true); 
  const [error, setError] = useState(null);     
  const [newUser, setNewUser] = useState({}); 
  const [updatedName, setUpdatedName] = useState('');

  // Handlers
  function handleVehicleType(vehicleTypeValue) {
    setNewUser({
      ...newUser, 
      vehicleType: vehicleTypeValue
    });
  }

  function handleVehicleModel(vehicleModelValue) {
    setNewUser({
      ...newUser, 
      vehicleModel: vehicleModelValue
    });
  }

  function handleVehicleColor(vehicleColorValue) {
    setNewUser({
      ...newUser, 
      vehicleColor: vehicleColorValue
    });
  }

  function handleUpdateName(updatedNameValue){
    console.log(updatedNameValue)
    setUpdatedName(updatedNameValue)
  }



  // POST function
  const postUser = (e) => {
    e.preventDefault(); // prevent page reload
    console.log('posting user:', newUser);
    fetch(MOCK_API_URL, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(newUser)
    })
    .then(res => res.json())
    .then(data => {
      console.log('Posted successfully:', data);
      setUsers([...users, data]); // add new user to users state
    })
    .catch(err => console.error(err));
  };

  // DELETE function
  const deleteUser = (id) => {
 console.log(id)
console.log('Deleting user...')
fetch(`${MOCK_API_URL}/${id}`, {
  method: 'DELETE',
    })

    .then(() => setUsers(users.filter(u => u.id !== id)))
    .catch(err => console.error(err)); 
  }

  //UPDATE function
const updateUser = (user, field, value) => {
  console.log("Updating user...");
  let updatedUser = { ...user, [field]: value }; // update only one field

  fetch(`${MOCK_API_URL}/${user.id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updatedUser),
  })
    .then((res) => res.json())
    .then((data) => {
      setUsers(users.map((u) => (u.id === data.id ? data : u)));
    })
    .catch((err) => console.error(err));
};




  // Fetch users
  useEffect(() => {
    fetch(MOCK_API_URL)
      .then(res => {
        if (!res.ok) throw new Error('API not found');
        return res.json();
      })
      .then(data => setUsers(Array.isArray(data) ? data : []))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <Container>
      <Router>
        <div>
          <ButtonGroup className="mb-3">
            <Button as={Link} to="/" variant="outline-secondary">Home</Button>
            <Button as={Link} to="/travel" variant="outline-secondary">Travel</Button>
            <Button as={Link} to="/activities" variant="outline-secondary">Activities</Button>
            <Button as={Link} to="/food" variant="outline-secondary">Food</Button>
            <Button as={Link} to="/entertainment" variant="outline-secondary">Entertainment</Button>
            <Button as={Link} to="/shops" variant="outline-secondary">Shops</Button>
            <Button as={Link} to="/libraries" variant="outline-secondary">Libraries</Button>
            <Button as={Link} to="/cars" variant="outline-secondary">Cars</Button>
            <Button as={Link} to="/new-car" variant="outline-secondary">Add Car</Button>
          </ButtonGroup>

          {loading && <p>Loading data...</p>}
          {error && <p style={{color:'red'}}>Error: {error}</p>}

          {!loading && !error && (
            <Switch>
              <Route exact path="/" component={Home} />
              <Route path="/travel" component={Travel} />
              <Route path="/activities" component={Activities} />
              <Route path="/food" component={Food} />
              <Route path="/entertainment" component={Entertainment} />
              <Route path="/shops" component={Shops} />
              <Route path="/libraries" component={Libraries} />

              <Route exact path="/cars">
                <Cars users={users} />
              </Route>
              <Route path="/cars/:carId">
                <Cars users={users} />
              </Route>
              <Route path="/new-car">
                <Form 
                  handleVehicleType={handleVehicleType}
                  handleVehicleModel={handleVehicleModel}
                  handleVehicleColor={handleVehicleColor}
                  postUser={postUser}
                />
                <Table 
                handleUpdateName={handleUpdateName} 
                updateUser={updateUser}
                deleteUser={deleteUser} 
                users={users} />
              </Route>
            </Switch>
          )}
        </div>
      </Router>
    </Container>
  );
}

function Home() { return <h2>Home</h2>; }
function Travel() {
  const countries = ['Colombia', 'Mexico', 'Peru'];
  return (
    <div>
      <h2>Travel</h2>
      <ul>
        {countries.map((c, i) => <li key={i}>{c}</li>)}
      </ul>
    </div>
  );
}
