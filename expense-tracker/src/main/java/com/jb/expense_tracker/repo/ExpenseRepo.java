package com.jb.expense_tracker.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.jb.expense_tracker.entity.Expense;

@Repository 
public interface ExpenseRepo extends JpaRepository<Expense, Long> {
    
}
