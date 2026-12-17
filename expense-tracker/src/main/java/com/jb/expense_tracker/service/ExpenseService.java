package com.jb.expense_tracker.service;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.jb.expense_tracker.entity.Expense;
import com.jb.expense_tracker.repo.ExpenseRepo;

import java.util.List;

@Service
public class ExpenseService {

    @Autowired 
    private ExpenseRepo repository;

    public ExpenseService(ExpenseRepo repository) {
        this.repository = repository;
    }

    public Expense addExpense(Expense expense) {
        return repository.save(expense);
    }

    public List<Expense> getAllExpenses() {
        return repository.findAll();
    }

    public Expense getExpenseById(Long id) {
        return repository.findById(id).orElse(null);
    }

    public Expense updateExpense(Long id, Expense expense) {
        expense.setId(id);
        return repository.save(expense);
    }

    public void deleteExpense(Long id) {
        repository.deleteById(id);
    }
}