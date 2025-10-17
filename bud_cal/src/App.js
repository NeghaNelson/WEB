import { useState } from "react";

function App() {
  const [income, setIncome] = useState("");
  const [rent, setRent] = useState("");
  const [food, setFood] = useState("");
  const [transport, setTransport] = useState("");
  const [others, setOthers] = useState("");
  const [balance, setBalance] = useState(null);
  const [message, setMessage] = useState("");
  const [color, setColor] = useState("");

  const handleCalculate = () => {
    // Validation
    if (
      income === "" ||
      rent === "" ||
      food === "" ||
      transport === "" ||
      others === ""
    ) {
      alert("Please fill all the fields.");
      return;
    }

    if (
      income <= 0 ||
      rent < 0 ||
      food < 0 ||
      transport < 0 ||
      others < 0
    ) {
      alert("Please enter only positive values.");
      return;
    }

    // Calculation
    const totalExpenses =
      parseFloat(rent) +
      parseFloat(food) +
      parseFloat(transport) +
      parseFloat(others);
    const remaining = parseFloat(income) - totalExpenses;

    setBalance(remaining);

    if (remaining < 0) {
      setMessage("You are overspending!");
      setColor("red");
    } else {
      setMessage("Good job managing your expenses!");
      setColor("green");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Budget Calculator</h1>

      <div style={{ margin: "10px" }}>
        <input
          type="number"
          placeholder="Monthly Income"
          value={income}
          onChange={(e) => setIncome(e.target.value)}
        />
      </div>

      <div style={{ margin: "10px" }}>
        <input
          type="number"
          placeholder="Rent / EMI"
          value={rent}
          onChange={(e) => setRent(e.target.value)}
        />
      </div>

      <div style={{ margin: "10px" }}>
        <input
          type="number"
          placeholder="Food Expenses"
          value={food}
          onChange={(e) => setFood(e.target.value)}
        />
      </div>

      <div style={{ margin: "10px" }}>
        <input
          type="number"
          placeholder="Transport Expenses"
          value={transport}
          onChange={(e) => setTransport(e.target.value)}
        />
      </div>

      <div style={{ margin: "10px" }}>
        <input
          type="number"
          placeholder="Other Expenses"
          value={others}
          onChange={(e) => setOthers(e.target.value)}
        />
      </div>

      <button onClick={handleCalculate}>Calculate Balance</button>

      {balance !== null && (
        <div style={{ marginTop: "20px", color: color }}>
          <h2>Remaining Balance: ₹{balance}</h2>
          <p>{message}</p>
        </div>
      )}
    </div>
  );
}

export default App;