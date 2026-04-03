import { useState } from "react";

function ExpenseTracker() {
  // 1. Form state
  const [formData, setFormData] = useState({
    name: "",
    amount: "",
    category: ""
  });

  // 2. Expenses list state
  const [expenses, setExpenses] = useState([]);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    // Add new expense
    setExpenses([...expenses, formData]);

    // Reset form after submit
    setFormData({
      name: "",
      amount: "",
      category: ""
    });
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Expense name" value={formData.name} onChange={handleChange}/>
        <br /><br />
        <input type="number" name="amount" placeholder="Amount" value={formData.amount} onChange={handleChange}/>
        <br /><br />
        <input type="text" name="category" placeholder="Category" value={formData.category} onChange={handleChange}/>
        <br /><br />
        <button type="submit">Add Expense</button>
      </form>

      <h3>Expenses List</h3>
      <ul>
        {expenses.map((exp, index) => (
          <li key={index}>
            {exp.name} - ${exp.amount} ({exp.category})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ExpenseTracker;  