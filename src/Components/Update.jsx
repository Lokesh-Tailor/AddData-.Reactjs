import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Update = () => {
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    setId(localStorage.getItem("id"));
    setName(localStorage.getItem("name"));
    setEmail(localStorage.getItem("email"));
    setAddress(localStorage.getItem("address"));
  }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();
    console.log("Updating user with ID:", id);

    try {
      const response = await fetch(
        `https://68a2f603c5a31eb7bb1e7172.mockapi.io/crud-youtube/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ name, email, address }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update user");
      }

      await response.json();
      navigate("/read");
    } catch (error) {
      console.error("Error updating user:", error);
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card shadow-lg p-4 w-50">
        <h2 className="text-center mb-4 text-primary">Update User</h2>
        <form onSubmit={handleUpdate}>
          <div className="mb-3">
            <label className="form-label fw-bold">Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold">Email address</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="mb-3">
            <label className="form-label fw-bold">address</label>
            <input
              type="address"
              className="form-control"
              placeholder="Enter address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>

          <div className="d-flex justify-content-between">
            <Link to="/read">
              <button className="btn btn-outline-secondary" type="button">
                <i className="bi bi-arrow-left-circle me-2"></i> Back
              </button>
            </Link>
            <button type="submit" className="btn btn-primary">
              <i className="bi bi-save me-2"></i> Update
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Update;

// import React, { useEffect, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";

// const Update = () => {
//   const [id, setId] = useState("");
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");

//   const navigate = useNavigate();

//   useEffect(() => {
//     setId(localStorage.getItem("id"));
//     setName(localStorage.getItem("name"));
//     setEmail(localStorage.getItem("email"));
//   }, []);

//   const handleUpdate = async (e) => {
//     e.preventDefault();
//     console.log("Updating user with ID:", id);

//     try {
//       const response = await fetch(
//         `https://68a2f603c5a31eb7bb1e7172.mockapi.io/crud-youtube/${id}`,
//         {
//           method: "PUT",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify({
//             name,
//             email,
//           }),
//         }
//       );

//       if (!response.ok) {
//         throw new Error("Failed to update user");
//       }

//       await response.json();
//       navigate("/read");
//     } catch (error) {
//       console.error("Error updating user:", error);
//     }
//   };

//   return (
//     <>
//       <h2>Update</h2>
//       <form onSubmit={handleUpdate}>
//         <div className="mb-3">
//           <label className="form-label">Name</label>
//           <input
//             type="text"
//             className="form-control"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//           />
//         </div>

//         <div className="mb-3">
//           <label className="form-label">Email address</label>
//           <input
//             type="email"
//             className="form-control"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//           />
//         </div>

//         <button type="submit" className="btn btn-primary mx-2">
//           Update
//         </button>
//         <Link to="/read">
//           <button className="btn btn-secondary mx-2" type="button">
//             Back
//           </button>
//         </Link>
//       </form>
//     </>
//   );
// };

// export default Update;

// import React, { useEffect, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";

// const Update = () => {
//   const [id, setId] = useState(0);
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");

//   const navigate = useNavigate();

//   useEffect(() => {
//     setId(localStorage.getItem("id"));
//     setName(localStorage.getItem("name"));
//     setEmail(localStorage.getItem("email"));
//   }, []);

//   const handleUpdate = async (e) => {
//     e.preventDefault();
//     console.log("Updating user with ID:", id);

//     try {
//       const response = await fetch(
//         `https://68a2f603c5a31eb7bb1e7172.mockapi.io/crud-youtube/ ${id}`,
//         {
//           method: "PUT",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify({
//             firstName: name,
//           }),
//         }
//       );

//       if (!response.ok) {
//         throw new Error("Failed to update user");
//       }

//       await response.json();
//       navigate("/read");
//     } catch (error) {
//       console.error("Error updating user:", error);
//     }
//   };

//   return (
//     <>
//       <h2>Update</h2>
//       <form>
//         <div className="mb-3">
//           <label className="form-label">Name</label>
//           <input
//             type="text"
//             className="form-control"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//           />
//         </div>

//         <div className="mb-3">
//           <label className="form-label">Email address</label>
//           <input
//             type="email"
//             className="form-control"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//           />
//         </div>

//         <button
//           type="submit"
//           className="btn btn-primary mx-2"
//           onClick={handleUpdate}
//         >
//           Update
//         </button>
//         <Link to="/read">
//           <button className="btn btn-secondary mx-2" type="button">
//             Back
//           </button>
//         </Link>
//       </form>
//     </>
//   );
// };

// export default Update;
