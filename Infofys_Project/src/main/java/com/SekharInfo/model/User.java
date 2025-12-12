package com.SekharInfo.model;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "users")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class User {

    @Id
    @Column(name = "email", nullable = false, unique = true)
    private String emailId;

    @Column(nullable = false)
    private String password; // will store bcrypt hash

    private String phone;
    private String address;

    @Column(nullable = false)
    private String role; // e.g., VOLUNTEER or ORGANIZER

    // --- session fields ---
    @Column(name = "session_token", length = 128)
    private String sessionToken;

    @Column(name = "session_expires_at")
    private LocalDateTime sessionExpiresAt;
}
