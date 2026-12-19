
import React, { useEffect, useState } from 'react'
import Card from './Card'
import axios from "axios"

export default function Form() {
    const [products, setProduct] = useState([])
    const [data, setData] = useState({
        pname: '',
        pprice: 0,
        pimage: ''
    })

    const handleChange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value })
    }

    const handleSubmit = async () => {
        try {
            const res = await axios.post("http://localhost:5000/api/add", data)
            console.log(res)
            alert("data added")
        } catch (error) {
            console.log(error)
            alert(error)
        }
    }

    const fetchData = async () => {
        try {
            const dt = await axios.get("http://localhost:5000/api/ret")
            setProduct(dt.data.data)
            console.log(dt)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => fetchData, [products])

    const inputStyle = {
        width: "100%",
        padding: "12px 15px",
        marginTop: "8px",
        border: "1px solid #d1d5db",
        borderRadius: "8px",
        fontSize: "15px",
        outline: "none",
        boxSizing: "border-box",
        backgroundColor: "#f9fafb",
        color: "#1f2937"
    }

    const labelStyle = {
        fontSize: "14px",
        fontWeight: "600",
        color: "#374151"
    }

    return (
        <div style={{
            minHeight: "100vh",
            background: "linear-gradient(135deg, #eef2ff, #f8fafc)",
            padding: "40px 20px",
            fontFamily: "Arial, sans-serif",
            boxSizing: "border-box"
        }}>

            <h1 style={{
                textAlign: "center",
                color: "#1e293b",
                fontSize: "32px",
                marginBottom: "10px"
            }}>
                Product Management
            </h1>

            <p style={{
                textAlign: "center",
                color: "#64748b",
                marginBottom: "35px"
            }}>
                Add and manage your products easily
            </p>

            {/* Product Form */}
            <div style={{
                maxWidth: "450px",
                margin: "0 auto 50px",
                padding: "30px",
                backgroundColor: "#ffffff",
                borderRadius: "16px",
                boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
                boxSizing: "border-box"
            }}>

                <h2 style={{
                    color: "#334155",
                    marginTop: "0",
                    marginBottom: "25px",
                    textAlign: "center"
                }}>
                    Add New Product
                </h2>

                <div style={{ marginBottom: "20px" }}>
                    <label style={labelStyle}>Product Name</label>
                    <input
                        type="text"
                        placeholder="Enter product name"
                        name="pname"
                        onChange={handleChange}
                        value={data.pname}
                        style={inputStyle}
                    />
                </div>

                <div style={{ marginBottom: "20px" }}>
                    <label style={labelStyle}>Product Price (₹)</label>
                    <input
                        type="number"
                        placeholder="Enter product price"
                        name="pprice"
                        onChange={handleChange}
                        value={data.pprice}
                        style={inputStyle}
                    />
                </div>

                <div style={{ marginBottom: "25px" }}>
                    <label style={labelStyle}>Product Image URL</label>
                    <input
                        type="text"
                        placeholder="Paste image URL"
                        name="pimage"
                        onChange={handleChange}
                        value={data.pimage}
                        style={inputStyle}
                    />
                </div>

                <button
                    onClick={handleSubmit}
                    style={{
                        width: "100%",
                        padding: "13px",
                        background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
                        color: "#ffffff",
                        border: "none",
                        borderRadius: "8px",
                        fontSize: "16px",
                        fontWeight: "bold",
                        cursor: "pointer",
                        boxShadow: "0 4px 12px rgba(79,70,229,0.25)"
                    }}
                >
                    + Add Product
                </button>
            </div>

            {/* Products Section */}
            <div style={{ maxWidth: "1200px", margin: "auto" }}>

                <h2 style={{
                    color: "#1e293b",
                    textAlign: "center",
                    marginBottom: "30px"
                }}>
                    Our Products ({products.length})
                </h2>

                <div style={{
                    display: "flex",
                    flexDirection: "row",
                    flexWrap: "wrap",
                    gap: "25px",
                    justifyContent: "center",
                    alignItems: "center"
                }}>
                    {products.map((prod, idx) => (
                        <Card
                            key={idx}
                            image={prod.pimage}
                            name={prod.pname}
                            price={prod.pprice}
                            pid={prod._id}
                        />
                    ))}
                </div>

            </div>
        </div>
    )
}
