package com.jb.expense_tracker.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.jb.expense_tracker.entity.User;
import com.jb.expense_tracker.repo.UserRepository;

@Service
public class AuthService {

    @Autowired
    private UserRepository repository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public String register(User user) {

        if (repository.findByEmail(user.getEmail()) != null) {
            return "Email already exists";
        }

        user.setPassword(passwordEncoder.encode(user.getPassword()));

        repository.save(user);

        return "Registration successful";
    }

    public String login(String email, String password) {

        User user = repository.findByEmail(email);

        if (user == null) {
            return "User not found";
        }

        if (!passwordEncoder.matches(password, user.getPassword())) {
            return "Invalid password";
        }

        return "Login successful";
    }
}