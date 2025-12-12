package com.SekharInfo.service;

import com.SekharInfo.model.User;
import com.SekharInfo.repository.UserRepository;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Optional;
import java.util.UUID;

@Service
public class UserService {
    private final UserRepository repo;
    private final BCryptPasswordEncoder encoder;

    public UserService(UserRepository repo, BCryptPasswordEncoder encoder) {
        this.repo = repo;
        this.encoder = encoder;
    }

    public void register(User user) {
        if (user.getEmailId() == null || user.getPassword() == null) {
            throw new IllegalArgumentException("emailId and password required");
        }
        if (repo.existsById(user.getEmailId())) {
            throw new IllegalArgumentException("User already exists");
        }
        user.setPassword(encoder.encode(user.getPassword()));
        repo.save(user);
    }

    /**
     * Legacy boolean login - kept for compatibility.
     */
    public boolean login(String email, String rawPassword) {
        Optional<User> opt = repo.findById(email);
        return opt.isPresent() && encoder.matches(rawPassword, opt.get().getPassword());
    }

    public User getProfile(String email) {
        return repo.findById(email).orElseThrow(() -> new IllegalArgumentException("User not found"));
    }

    public void update(String email, String phone, String address) {
        User u = repo.findById(email).orElseThrow(() -> new IllegalArgumentException("User not found"));
        if (phone != null) u.setPhone(phone);
        if (address != null) u.setAddress(address);
        repo.save(u);
    }

    public void resetPassword(String emailId, String oldPassword, String newPassword) {

        if (emailId == null || emailId.isBlank()) {
            throw new IllegalArgumentException("emailId is required");
        }
        if (oldPassword == null || oldPassword.isBlank()) {
            throw new IllegalArgumentException("oldPassword is required");
        }
        if (newPassword == null || newPassword.isBlank()) {
            throw new IllegalArgumentException("newPassword is required");
        }
        if (newPassword.length() < 6) {
            throw new IllegalArgumentException("New password must be at least 6 characters");
        }
        if (newPassword.equals(oldPassword)) {
            throw new IllegalArgumentException("New password cannot be same as old password");
        }

        User u = repo.findById(emailId)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        // verify old password
        if (!encoder.matches(oldPassword, u.getPassword())) {
            throw new SecurityException("Old password is incorrect");
        }

        // update new password
        u.setPassword(encoder.encode(newPassword));
        repo.save(u);
    }

    /**
     * Create a session token for the user after successful credential check.
     * Returns the token (UUID string).
     */
    @Transactional
    public String loginAndCreateToken(String email, String rawPassword) {
        if (email == null || email.isBlank() || rawPassword == null || rawPassword.isBlank()) {
            throw new IllegalArgumentException("email and password required");
        }

        User u = repo.findById(email).orElseThrow(() -> new IllegalArgumentException("User not found"));

        if (!encoder.matches(rawPassword, u.getPassword())) {
            throw new SecurityException("Invalid credentials");
        }

        String token = UUID.randomUUID().toString();
        LocalDateTime expiresAt = LocalDateTime.now().plusMinutes(30); // 30-minute session

        u.setSessionToken(token);
        u.setSessionExpiresAt(expiresAt);
        repo.save(u);

        return token;
    }

    /**
     * Invalidate a session by token (logout).
     */
    @Transactional
    public void invalidateSessionByToken(String token) {
        if (token == null || token.isBlank()) return;
        Optional<User> opt = repo.findBySessionToken(token);
        if (opt.isPresent()) {
            User u = opt.get();
            u.setSessionToken(null);
            u.setSessionExpiresAt(null);
            repo.save(u);
        }
    }

    /**
     * Optional helper to find user by token.
     */
    public Optional<User> findByToken(String token) {
        if (token == null || token.isBlank()) return Optional.empty();
        return repo.findBySessionToken(token);
    }

    /**
     * (Kept for compatibility with previous placeholder)
     * You can remove or keep this method; it does nothing now.
     */
    public void logout(String email) {
        // kept for compatibility - prefer invalidateSessionByToken(token)
        // no-op here
    }
}
