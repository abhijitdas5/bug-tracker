import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";
import Login from "./Login";

function App() {
  const [tickets, setTickets] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  //  Check login
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) setIsLoggedIn(true);
  }, []);

  //  Fetch tickets after login
  useEffect(() => {
    if (isLoggedIn) {
      fetchTickets();
    }
  }, [isLoggedIn]);

  //  GET tickets
  const fetchTickets = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get("http://localhost:5000/api/tickets", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setTickets(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  //  ADD ticket
  const addTicket = async () => {
    if (!title || !description) {
      alert("Please fill all fields");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:5000/api/tickets",
        {
          title,
          description,
          status: "todo",
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTitle("");
      setDescription("");
      fetchTickets();
    } catch (err) {
      console.log(err);
    }
  };

  //  DELETE ticket
  const deleteTicket = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await axios.delete(
        `http://localhost:5000/api/tickets/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchTickets();
    } catch (err) {
      console.log(err);
    }
  };

  //  Logout
  const logout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    setTickets([]);
  };

  //  Show Login
  if (!isLoggedIn) {
    return <Login setIsLoggedIn={setIsLoggedIn} />;
  }

  return (
    <div className="container">
      <h1> Bug Tracker</h1>

      <button onClick={logout}>Logout</button>

      {/* FORM */}
      <div>
        <input
          type="text"
          placeholder="Enter Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button onClick={addTicket}> Add Ticket</button>
      </div>

      {/* TICKETS */}
      {tickets.length === 0 ? (
        <p style={{ color: "white" }}>No tickets found</p>
      ) : (
        tickets.map((t) => (
          <div
            key={t._id}
            className={`card ${t.status === "done" ? "done" : "todo"}`}
          >
            <h3>{t.title}</h3>
            <p>{t.description}</p>
            <p>Status: {t.status}</p>

            <button onClick={() => deleteTicket(t._id)}>
               Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default App;