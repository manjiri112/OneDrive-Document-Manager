package com.formative.onedrive.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.formative.onedrive.model.User;
import com.formative.onedrive.repository.UserRepository;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    @GetMapping("/test")
    public String test() {
        return "Application Working";
    }

    @PostMapping("/register")
    public User registerUser(@RequestBody User user) {
        return userRepository.save(user);
    }

    @GetMapping("/users")
    public List<User> getUsers() {
        return userRepository.findAll();
    }
    
    @PostMapping("/login")
    public String loginUser(@RequestBody User user) {

        User existingUser =
                userRepository.findByEmailAndPassword(
                        user.getEmail(),
                        user.getPassword());

        if(existingUser != null) {
            return "Login Success";
        }

        return "Invalid Email or Password";
    }
}