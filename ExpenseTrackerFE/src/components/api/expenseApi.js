
import API from "./axios";

// CREATE
export const addExpense = (expense) => {
    return API.post("/expenses", expense);
};

// READ ALL
export const getExpenses = () => {
    return API.get("/expenses/all");
};

// READ BY ID
export const getExpenseById = (id) => {
    return API.get(`/expenses/get/${id}`);
};

// UPDATE
export const updateExpense = (id, expense) => {
    return API.put(`/expenses/update/${id}`, expense);
};

// DELETE
export const deleteExpense = (id) => {
    return API.delete(`/expenses/delete/${id}`);
};
