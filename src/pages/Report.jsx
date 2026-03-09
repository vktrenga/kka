import Filters from "../components/Filters"
import React, { useState } from "react";

export default function ReportPage() {
  const data = [
    {
      store: "S1",
      totals: {
        cash: 900,
        card: 1000,
        upi: 1600,
        return: 160,
        total: 3340,
        lottery: 120,
        paypoint: 55,
        scratch: 204,
      },
      weeks: [
        {
          name: "W1",
          cash: 200,
          card: 300,
          upi: 500,
          return: 50,
          total: 950,
          lottery: 40,
          paypoint: 20,
          scratch: 70,
          categories: [
            { name: "Beverages", amount: 300 },
            { name: "Snacks", amount: 400 },
            { name: "Grocery", amount: 250 },
            { name: "Milk", amount: 100 },
            { name: "Vegetables", amount: 200 },
            { name: "Fruits", amount: 180 },
            { name: "Ice Cream", amount: 120 },
            { name: "Bread", amount: 90 },
          ],
        },
        {
          name: "W2",
          cash: 400,
          card: 500,
          upi: 700,
          return: 80,
          total: 1520,
          lottery: 50,
          paypoint: 18,
          scratch: 80,
          categories: [
            { name: "Beverages", amount: 500 },
            { name: "Snacks", amount: 400 },
            { name: "Grocery", amount: 300 },
          ],
        },
        {
          name: "W3",
          cash: 300,
          card: 200,
          upi: 400,
          return: 30,
          total: 870,
          lottery: 30,
          paypoint: 17,
          scratch: 54,
          categories: [
            { name: "Grocery", amount: 300 },
            { name: "Vegetables", amount: 200 },
          ],
        },
      ],
    },
    {
      store: "S2",
      totals: {
        cash: 1500,
        card: 1800,
        upi: 2100,
        return: 200,
        total: 5600,
        lottery: 92,
        paypoint: 35,
        scratch: 120,
      },
      weeks: [
        {
          name: "W1",
          cash: 500,
          card: 600,
          upi: 800,
          return: 100,
          total: 2000,
          lottery: 50,
          paypoint: 15,
          scratch: 60,
          categories: [
            { name: "Beverages", amount: 600 },
            { name: "Snacks", amount: 700 },
            { name: "Fruits", amount: 300 },
          ],
        },
        {
          name: "W2",
          cash: 1000,
          card: 1200,
          upi: 1300,
          return: 100,
          total: 3600,
          lottery: 42,
          paypoint: 20,
          scratch: 60,
          categories: [
            { name: "Grocery", amount: 800 },
            { name: "Vegetables", amount: 600 },
          ],
        },
      ],
    },
  ];

  const [expandedStores, setExpandedStores] = useState([]);
  const [expandedWeeks, setExpandedWeeks] = useState({});
  const [mode, setMode] = useState("week");

  function toggleStore(index) {
    setExpandedStores((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index],
    );
  }

  function toggleWeek(storeIndex, weekIndex) {
    setExpandedWeeks((prev) => {
      const storeWeeks = prev[storeIndex] || [];

      const updatedWeeks = storeWeeks.includes(weekIndex)
        ? storeWeeks.filter((i) => i !== weekIndex)
        : [...storeWeeks, weekIndex];

      return {
        ...prev,
        [storeIndex]: updatedWeeks,
      };
    });
  }

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        fontFamily: "Segoe UI",
        background: "#f4f6fb",
      }}
    >

      {/* Main */}

      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>

        

        {/* Content */}

        <div style={{ padding: "25px" }}>
          {/* Filters */}

        <Filters/>

          {/* Table */}

          <div
            style={{
              background: "white",
              borderRadius: "8px",
              overflow: "hidden",
              boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
            }}
          >
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead style={{ background: "#f1f5f9" }}>
                <tr>
                  <th style={{ padding: "12px", textAlign: "left" }}>
                    Store / Week
                  </th>
                  <th>Cash</th>
                  <th>Card</th>
                  <th>UPI</th>
                  <th>Return</th>
                  <th>Total</th>
                  <th>LOTTERY</th>
                  <th>PAYPOINT / PAYZONE</th>
                  <th>SCRATCH CARD</th>
                </tr>
              </thead>

              <tbody>
                {data.map((store, sIndex) => (
                  <React.Fragment key={sIndex}>
                    {/* Store Row */}

                    <tr
                      onClick={() => toggleStore(sIndex)}
                      style={{
                        background: "#eef2ff",
                        cursor: "pointer",
                        fontWeight: "600",
                      }}
                    >
                      <td style={{ padding: "10px" }}>
                        {expandedStores.includes(sIndex) ? "▼" : "▶"}{" "}
                        {store.store}
                      </td>

                      <td>{store.totals.cash}</td>
                      <td>{store.totals.card}</td>
                      <td>{store.totals.upi}</td>
                      <td>{store.totals.return}</td>
                      <td>{store.totals.total}</td>
                      <td>{store.totals.lottery}</td>
                      <td>{store.totals.paypoint}</td>
                      <td>{store.totals.scratch}</td>
                    </tr>

                    {/* Weeks */}

                    {expandedStores.includes(sIndex) &&
                      store.weeks.map((week, wIndex) => (
                        <React.Fragment key={wIndex}>
                          <tr
                            onClick={() => toggleWeek(sIndex, wIndex)}
                            style={{ background: "#f8fafc", cursor: "pointer" }}
                          >
                            <td style={{ paddingLeft: "30px" }}>
                              {expandedWeeks[sIndex]?.includes(wIndex)
                                ? "▼"
                                : "▶"}{" "}
                              {week.name}
                            </td>

                            <td>{week.cash}</td>
                            <td>{week.card}</td>
                            <td>{week.upi}</td>
                            <td>{week.return}</td>
                            <td>{week.total}</td>
                            <td>{week.lottery}</td>
                            <td>{week.paypoint}</td>
                            <td>{week.scratch}</td>
                          </tr>

                          {/* Categories */}

                          {expandedWeeks[sIndex]?.includes(wIndex) && (
                            <tr>
                              <td colSpan="9">
                                <div
                                  style={{
                                    maxHeight: "220px",
                                    overflowY: "auto",
                                    borderTop: "1px solid #eee",
                                  }}
                                >
                                  <table style={{ width: "100%" }}>
                                    <tbody>
                                      {week.categories.map((cat, i) => (
                                        <tr
                                          key={i}
                                          style={{
                                            background:
                                              i % 2 === 0 ? "white" : "#f9fafb",
                                          }}
                                        >
                                          <td
                                            style={{
                                              paddingLeft: "40px",
                                              padding: "8px",
                                            }}
                                          >
                                            {cat.name}
                                          </td>

                                          <td></td>
                                          <td></td>
                                          <td></td>
                                          <td></td>

                                          <td>{cat.amount}</td>
                                        </tr>
                                      ))}
                                    </tbody>
                                  </table>
                                </div>
                              </td>
                            </tr>
                          )}
                        </React.Fragment>
                      ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
