import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import {
  getExpenses,
  addExpense,
  updateExpense,
  deleteExpense,
} from "../components/api/expenseApi.js";

import "./Display6.css";

function Display6() {
  const navigate = useNavigate();

  const [expenses, setExpenses] = useState([]);

  const [form, setForm] = useState({
    title: "",
    category: "",
    amount: "",
  });

  const [editId, setEditId] = useState(null);


  const handleLogout = () => {
    localStorage.removeItem("email");
    navigate("/login");
  };


  const fetchExpenses = async () => {
    const res = await getExpenses();
    setExpenses(res.data);
  };

  useEffect(() => {
    fetchExpenses();
  }, []);


  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await addExpense(form);

    setForm({
      title: "",
      category: "",
      amount: "",
    });

    fetchExpenses();
  };


  const handleEdit = (data) => {
    setForm({
      title: data.title,
      category: data.category,
      amount: data.amount,
    });

    setEditId(data.id);
  };


  const handleUpdate = async (e) => {
    e.preventDefault();

    await updateExpense(editId, form);

    setForm({
      title: "",
      category: "",
      amount: "",
    });

    setEditId(null);

    fetchExpenses();
  };


  const handleDelete = async (id) => {
    await deleteExpense(id);
    fetchExpenses();
  };

  const totalExpense = () => {
    let sum = 0;
    expenses.forEach((expense) => {
      sum = sum + Number(expense.amount);
    });
    return sum;
  };

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  return (
    <div className="expense-container">

      <button onClick={handleLogout}>Logout</button>

      <div className="expense-top">
        <div className="expense-form">
          <h2>Expense Form</h2>

          <form onSubmit={editId ? handleUpdate : handleSubmit}>
            <input
              type="text"
              name="title"
              placeholder="Enter Title"
              value={form.title}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="category"
              placeholder="Enter Category"
              value={form.category}
              onChange={handleChange}
              required
            />

            <input
              type="number"
              name="amount"
              placeholder="Enter Amount"
              value={form.amount}
              onChange={handleChange}
              required
            />

            <button type="submit">
              {editId ? "Update Expense" : "Add Expense"}
            </button>
          </form>
        </div>

        <div className="total-box">
          <h2>Total Expenses</h2>
          <h2>₹ {totalExpense()}</h2>
        </div>
      </div>

      <h2>Expense Details</h2>

      <div className="table-container">
        <table className="expense-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Category</th>
              <th>Amount</th>
              <th>Created At</th>
              <th>Updated At</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {expenses.map((data) => (
              <tr key={data.id}>
                <td>{data.id}</td>
                <td>{data.title}</td>
                <td>{data.category}</td>
                <td>₹ {data.amount}</td>
                <td>{formatDate(data.createdAt)}</td>
                <td>{formatDate(data.updatedAt)}</td>

                <td>
                  <button className="edit-btn" onClick={() => handleEdit(data)}>
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(data.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Display6;