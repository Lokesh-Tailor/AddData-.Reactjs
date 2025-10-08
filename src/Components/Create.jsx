import React, { useState } from "react";
import { useNavigate } from "react-router";
import { Link } from "react-router-dom";

const Create = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const history = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("clicked");

    try {
      const response = await fetch(
        "https://68a2f603c5a31eb7bb1e7172.mockapi.io/crud-youtube",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, address }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to create user");
      }

      await response.json();
      history("/read");
    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card shadow-lg p-4 w-50">
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h3 className="text-primary">
            <i className="bi bi-person-plus-fill me-2"></i>Create User
          </h3>
          <Link to="/read">
            <button className="btn btn-outline-primary">
              <i className="bi bi-table me-2"></i>Show Data
            </button>
          </Link>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="form-label fw-bold">Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="mb-4">
            <label className="form-label fw-bold">Email address</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-4">
            <label className="form-label fw-bold"> address</label>
            <input
              type="address"
              className="form-control"
              placeholder="Enter address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
            />
          </div>

          <div className="d-flex justify-content-end">
            <button type="submit" className="btn btn-success">
              <i className="bi bi-check-circle me-2"></i>Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Create;
