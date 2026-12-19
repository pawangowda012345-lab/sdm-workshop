
import React from 'react'
import axios from 'axios'

export default function Card({image,name,price,pid}) {

    const stl = {
        background: "linear-gradient(135deg, #ffffff, #e3f2fd)",
        color: "#222",
        height: "380px",
        width: "300px",
        border: "none",
        borderRadius: "18px",
        boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
        padding: "15px",
        textAlign: "center",
        margin: "20px",
        overflow: "hidden",
        transition: "0.3s ease",
        fontFamily: "Arial, sans-serif"
    }

    const imgStyle = {
        height: "200px",
        width: "100%",
        objectFit: "cover",
        borderRadius: "12px",
        border: "1px solid #ddd"
    }

    const handleDelete = async(idd) => {
      try {
        const del = await axios.delete(`http://localhost:5000/api/delete/${idd}`)
        console.log(del)
      } catch (error) {
        console.log(error)
      }
    }

  return (
    <div style={stl}>

      <img
        src={image}
        alt={name}
        style={imgStyle}
      />

      <h3 style={{
        fontSize: "22px",
        fontWeight: "bold",
        color: "#1565c0",
        margin: "12px 0"
      }}>
        {name}
      </h3>

      <h5 style={{
        fontSize: "20px",
        color: "#2e7d32",
        margin: "10px"
      }}>
        ${price}
      </h5>

      <button
        onClick={() => handleDelete(pid)}
        style={{
          background: "linear-gradient(45deg, #e53935, #ff5252)",
          color: "white",
          border: "none",
          padding: "12px 30px",
          borderRadius: "25px",
          fontSize: "15px",
          fontWeight: "bold",
          cursor: "pointer",
          boxShadow: "0 4px 10px rgba(229,57,53,0.3)",
          marginTop: "10px"
        }}
      >
        🗑 Delete
      </button>

    </div>
  )
}
