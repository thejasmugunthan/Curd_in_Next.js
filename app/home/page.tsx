"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Home() {
  const [data, setData] = useState([]);
  const [fieldName, setFieldName] = useState("");
  const [link, setLink] = useState("");

  // Load data when page loads
  useEffect(() => {
    fetch("http://localhost:5000/api/links")
      .then((res) => res.json())
      .then((result) => {
        setData(result);
      });
  }, []);

  // Add new data
  const addData = () => {
    if (!fieldName || !link) {
      alert("Fill all fields");
      return;
    }

    fetch("http://localhost:5000/api/links", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        field_name: fieldName,
        link: link,
      }),
    }).then(() => {
      setFieldName("");
      setLink("");

      fetch("http://localhost:5000/api/links")
        .then((res) => res.json())
        .then((result) => {
          setData(result);
        });
    });
  };

  // Delete data
  const deleteData = (id) => {
    if (!confirm("Delete this record?")) return;

    fetch(`http://localhost:5000/api/links/${id}`, {
      method: "DELETE",
    }).then(() => {
      fetch("http://localhost:5000/api/links")
        .then((res) => res.json())
        .then((result) => {
          setData(result);
        });
    });
  };

  return (
    <div className="container">
      <h2>Add Link</h2>

      <div className="form">
        <input
          placeholder="Field Name"
          value={fieldName}
          onChange={(e) => setFieldName(e.target.value)}
        />

        <input
          placeholder="Link"
          value={link}
          onChange={(e) => setLink(e.target.value)}
        />

        <button className="btn btn-add" onClick={addData}>
          Add
        </button>
      </div>

      <h2>Links List</h2>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Field Name</th>
            <th>Link</th>
            <th>Created</th>
            <th>Updated</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {data.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.field_name}</td>
              <td>
                <a href={item.link} target="_blank">
                  {item.link}
                </a>
              </td>
              <td>{new Date(item.created_at).toLocaleString()}</td>
              <td>{new Date(item.updated_at).toLocaleString()}</td>
              <td>
                <Link className="btn-edit" href={`/edit/${item.id}`}>
                  Edit
                </Link>{" "}
                <button
                  className="btn btn-delete"
                  onClick={() => deleteData(item.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
