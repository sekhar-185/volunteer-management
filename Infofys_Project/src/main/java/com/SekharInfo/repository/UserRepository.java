package com.SekharInfo.repository;

import com.SekharInfo.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, String> {

    // Find user by emailId (already works via findById)

    // NEW: required for session validation
    Optional<User> findBySessionToken(String sessionToken);
}
