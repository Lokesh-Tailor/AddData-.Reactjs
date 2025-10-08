import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Read = () => {
  const [data, setData] = useState([]);
  const [tabledark, setTableDark] = useState("");

  async function getData() {
    try {
      const response = await fetch(
        "https://68a2f603c5a31eb7bb1e7172.mockapi.io/crud-youtube"
      );
      if (!response.ok) throw new Error("Failed to fetch data");

      const result = await response.json();
      setData(result.users || result || []);
    } catch (error) {
      console.error("Error fetching data:", error);
      setData([]);
    }
  }

  async function handleDelete(id) {
    try {
      const response = await fetch(
        `https://68a2f603c5a31eb7bb1e7172.mockapi.io/crud-youtube/${id}`,
        { method: "DELETE" }
      );

      if (!response.ok) {
        throw new Error("Failed to delete user");
      }

      await response.json();
      setData((prevData) => prevData.filter((user) => user.id !== id));
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  }

  const setToLocalStorage = (id, name, email, address) => {
    localStorage.setItem("id", id);
    localStorage.setItem("name", name);
    localStorage.setItem("email", email);
    localStorage.setItem("address", address);
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <div className="container my-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="text-primary">📋 User List</h2>
        <Link to="/">
          <button className="btn btn-primary">
            <i className="bi bi-plus-circle me-2"></i>Create User
          </button>
        </Link>
      </div>

      <div className="form-check form-switch mb-3">
        <input
          className="form-check-input"
          type="checkbox"
          onClick={() =>
            setTableDark((prev) => (prev === "table-dark" ? "" : "table-dark"))
          }
        />
        <label className="form-check-label">Dark Mode Table</label>
      </div>

      <div className="card shadow-lg">
        <div className="card-body">
          <table className={`table table-hover table-striped ${tabledark}`}>
            <thead className="table-primary">
              <tr>
                <th scope="col">#</th>
                <th scope="col">👤 Name</th>
                <th scope="col">📧 Email</th>
                <th scope="col">📧 Address</th>
                <th scope="col" className="text-center">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {data.length > 0 ? (
                data.map((item) => (
                  <tr key={item.id}>
                    <th scope="row">{item.id}</th>
                    <td>{item.name}</td>
                    <td>{item.email}</td>
                    <td>{item.address}</td>
                    <td className="text-center">
                      <Link to="/update">
                        <button
                          className="btn btn-sm btn-outline-success me-2"
                          onClick={() =>
                            setToLocalStorage(
                              item.id,
                              item.name,
                              item.email,
                              item.address
                            )
                          }
                        >
                          <i className="bi bi-pencil-square me-1"></i>Edit
                        </button>
                      </Link>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleDelete(item.id)}
                      >
                        <i className="bi bi-trash me-1"></i>Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="text-center text-muted">
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Read;
