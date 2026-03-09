import React, { useState } from "react";

export default function UploadPage() {

const [tab, setTab] = useState("categories");
const [scratchRows, setScratchRows] = useState(Array.from({ length: 12 }, (_, i) => ({
    no: i + 1,
    open: "",
    price: "",
    sold: "",
    close: ""
})));

const categoriesData = Array.from({ length: 50 }, (_, i) => ({
    name: `Category ${i + 1}`,
    cash: Math.floor(Math.random() * 2000),
    card: Math.floor(Math.random() * 1500),
    upi: Math.floor(Math.random() * 1000),
    promotion: Math.floor(Math.random() * 500),
    total: Math.floor(Math.random() * 4000)
}));

const exclusiveCategories = [
    { name: "LOTTERY", qty: 16, amount: 92.50 },
    { name: "PAYPOINT / PAYZONE", qty: 3, amount: 55.00 },
    { name: "SCRATCH CARD", qty: 63, amount: 204.00 }
];

const handleScratchChange = (idx, field, value) => {
    setScratchRows(rows => rows.map((row, i) => i === idx ? { ...row, [field]: value } : row));
};

const addScratchRow = () => {
    setScratchRows(rows => [...rows, {
        no: rows.length + 1,
        open: "",
        price: "",
        sold: "",
        close: ""
    }]);
};

const [submitted, setSubmitted] = useState(false);

return (
    <div style={{padding:"20px",fontFamily:"Segoe UI"}}>
        <div>
            <h2>Upload Sales File</h2>
                <input type="file" disabled={submitted} />
                <button
                    style={{
                        marginTop: "12px",
                        padding: "8px 20px",
                        background: "#f3f4f6",
                        color: "#2563eb",
                        border: "1px solid #d1d5db",
                        borderRadius: "6px",
                        fontWeight: 600,
                        cursor: "pointer",
                        marginBottom: "16px",
                        display: "block"
                    }}
                    type="button"
                    id = "upload-btn"
                    onClick={() => {
                    setSubmitted(true);
                }}
                >
                    Upload Sales File (Draft)
                </button>
        </div>
        <h2 style={{marginBottom:"15px"}}>Retail Sales Report</h2>

        {/* Sheet Tabs */}
        <div style={{ display: "flex", borderBottom: "2px solid #d1d5db" }}>
            <div
                onClick={() => setTab("categories")}
                style={{
                    padding: "10px 22px",
                    cursor: "pointer",
                    border: "1px solid #d1d5db",
                    borderBottom: tab === "categories" ? "2px solid white" : "1px solid #d1d5db",
                    background: tab === "categories" ? "#ffffff" : "#e5e7eb",
                    borderTopLeftRadius: "14px",
                    borderTopRightRadius: "14px",
                    fontWeight: "600",
                    color: tab === "categories" ? "#2563eb" : "#374151"
                }}
            >
                Categories
            </div>
            <div
                onClick={() => setTab("exclusive")}
                style={{
                    padding: "10px 22px",
                    cursor: "pointer",
                    border: "1px solid #d1d5db",
                    borderLeft: "none",
                    borderBottom: tab === "exclusive" ? "2px solid white" : "1px solid #d1d5db",
                    background: tab === "exclusive" ? "#ffffff" : "#e5e7eb",
                    borderTopLeftRadius: "14px",
                    borderTopRightRadius: "14px",
                    fontWeight: "600",
                    color: tab === "exclusive" ? "#2563eb" : "#374151"
                }}
            >
                Exclusive Categories
            </div>
            <div
                onClick={() => setTab("scratch")}
                style={{
                    padding: "10px 22px",
                    cursor: "pointer",
                    border: "1px solid #d1d5db",
                    borderLeft: "none",
                    borderBottom: tab === "scratch" ? "2px solid white" : "1px solid #d1d5db",
                    background: tab === "scratch" ? "#ffffff" : "#e5e7eb",
                    borderTopLeftRadius: "14px",
                    borderTopRightRadius: "14px",
                    fontWeight: "600",
                    color: tab === "scratch" ? "#059669" : "#374151"
                }}
            >
                Scratch
            </div>
        </div>

        {submitted ? (
            <>
                {tab === "categories" && (
                    <div>
                        <div style={{ maxHeight: categoriesData.length > 25 ? "420px" : "auto", overflowY: categoriesData.length > 25 ? "auto" : "visible" }}>
                            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
                                <thead style={{ position: "sticky", top: 0, background: "#f3f4f6" }}>
                                    <tr>
                                        <th style={{ border: "1px solid #e5e7eb", padding: "10px" }}>Category</th>
                                        <th style={{ border: "1px solid #e5e7eb", padding: "10px" }}>Cash</th>
                                        <th style={{ border: "1px solid #e5e7eb", padding: "10px" }}>Card</th>
                                        <th style={{ border: "1px solid #e5e7eb", padding: "10px" }}>UPI</th>
                                        <th style={{ border: "1px solid #e5e7eb", padding: "10px" }}>Promotion</th>
                                        <th style={{ border: "1px solid #e5e7eb", padding: "10px" }}>Total</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {categoriesData.map((row, i) => (
                                        <tr key={i} style={{ background: i % 2 === 0 ? "#ffffff" : "#fafafa" }}>
                                            <td style={{ border: "1px solid #f1f5f9", padding: "10px" }}>{row.name}</td>
                                            <td style={{ border: "1px solid #f1f5f9", padding: "10px" }}>{row.cash}</td>
                                            <td style={{ border: "1px solid #f1f5f9", padding: "10px" }}>{row.card}</td>
                                            <td style={{ border: "1px solid #f1f5f9", padding: "10px" }}>{row.upi}</td>
                                            <th style={{ border: "1px solid #e5e7eb", padding: "10px" }}>{row.promotion}</th>
                                            <td style={{ border: "1px solid #f1f5f9", padding: "10px", fontWeight: "500" }}>{row.total}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px", marginTop: "0" }}>
                            <tbody>
                                <tr style={{ background: "#eef2ff" }}>
                                    <td colSpan="5" style={{ padding: "10px", fontWeight: "600" }}>Total Sales</td>
                                    <td style={{ padding: "10px", fontWeight: "700" }}>6879.45</td>
                                </tr>
                                <tr style={{ background: "#f0fdf4" }}>
                                    <td colSpan="5" style={{ padding: "10px", fontWeight: "600" }}>Total Cash</td>
                                    <td style={{ padding: "10px", fontWeight: "700" }}>1226.90</td>
                                </tr>
                                <tr style={{ background: "#fef2f2" }}>
                                    <td colSpan="5" style={{ padding: "10px", fontWeight: "600" }}>Promotion</td>
                                    <td style={{ padding: "10px", fontWeight: "700" }}>-878.84</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                )}

                {tab === "exclusive" && (
                    <div style={{ maxHeight: "420px", overflowY: "auto" }}>
                        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
                            <thead style={{ position: "sticky", top: 0, background: "#f3f4f6" }}>
                                <tr>
                                    <th style={{ border: "1px solid #e5e7eb", padding: "10px" }}>Category</th>
                                    <th style={{ border: "1px solid #e5e7eb", padding: "10px" }}>Qty</th>
                                    <th style={{ border: "1px solid #e5e7eb", padding: "10px" }}>In Hand</th>
                                    <th style={{ border: "1px solid #e5e7eb", padding: "10px" }}>Amount</th>
                                    <th style={{ border: "1px solid #e5e7eb", padding: "10px" }}>In Hand Amount</th>
                                </tr>
                            </thead>
                            <tbody>
                                {exclusiveCategories.map((row, i) => (
                                    <tr key={i} style={{ background: i % 2 === 0 ? "#ffffff" : "#fafafa" }}>
                                        <td style={{ border: "1px solid #f1f5f9", padding: "10px" }}>{row.name}</td>
                                        <td style={{ border: "1px solid #f1f5f9", padding: "10px" }}>{row.qty}</td>
                                        <td style={{ border: "1px solid #f1f5f9", padding: "10px" }}><input type="number" defaultValue={row.inHand} disabled /></td>
                                        <td style={{ border: "1px solid #f1f5f9", padding: "10px", fontWeight: "500" }}>{row.amount}</td>
                                        <td style={{ border: "1px solid #f1f5f9", padding: "10px", fontWeight: "500" }}><input type="number" defaultValue={row.inHandAmount} disabled /></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {tab === "scratch" && (
                    <div style={{ maxHeight: "420px", overflowY: "auto" }}>
                        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
                            <thead style={{ position: "sticky", top: 0, background: "#f3f4f6" }}>
                                <tr>
                                    <th style={{ border: "1px solid #e5e7eb", padding: "10px" }}>No</th>
                                    <th style={{ border: "1px solid #e5e7eb", padding: "10px" }}>Open</th>
                                    <th style={{ border: "1px solid #e5e7eb", padding: "10px" }}>Price</th>
                                    <th style={{ border: "1px solid #e5e7eb", padding: "10px" }}>Sold</th>
                                    <th style={{ border: "1px solid #e5e7eb", padding: "10px" }}>Close</th>
                                </tr>
                            </thead>
                            <tbody>
                                {scratchRows.map((row, idx) => (
                                    <tr key={idx} style={{ background: idx % 2 === 0 ? "#ffffff" : "#fafafa" }}>
                                        <td style={{ border: "1px solid #f1f5f9", padding: "10px" }}>{row.no}</td>
                                        <td style={{ border: "1px solid #f1f5f9", padding: "10px" }}>
                                            <input type="text" value={row.open} disabled style={{ width: "80px" }} />
                                        </td>
                                        <td style={{ border: "1px solid #f1f5f9", padding: "10px" }}>
                                            <input type="text" value={row.price} disabled style={{ width: "80px" }} />
                                        </td>
                                        <td style={{ border: "1px solid #f1f5f9", padding: "10px" }}>
                                            <input type="text" value={row.sold} disabled style={{ width: "80px" }} />
                                        </td>
                                        <td style={{ border: "1px solid #f1f5f9", padding: "10px" }}>
                                            <input type="text" value={row.close} disabled style={{ width: "80px" }} />
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
                 <div style={{marginTop:"30px", padding:"20px", background:"#f9fafb", borderRadius:"8px", border:"1px solid #e5e7eb"}}>
            <div style={{display:"flex", alignItems:"center", gap:"12px", marginBottom:"16px"}}>
                <input 
                    type="checkbox" 
                    id="confirm" 
                    style={{cursor:"pointer", width:"18px", height:"18px"}}
                />
                <label htmlFor="confirm" style={{cursor:"pointer", fontSize:"15px", color:"#374151", fontWeight:"500"}}>
                    I confirm the sales data is accurate
                </label>
            </div>
            <button 
                style={{
                    padding:"10px 24px",
                    background: "#2563eb",
                    color:"white",
                    border:"none",
                    borderRadius:"6px",
                    cursor:"pointer",
                    fontWeight:"600",
                    fontSize:"14px",
                    transition: "all 0.3s ease"
                }}
               
            >
                Submit Sales Data
            </button>
        </div>
            </>
        ) : null}

       
    </div>
);

}