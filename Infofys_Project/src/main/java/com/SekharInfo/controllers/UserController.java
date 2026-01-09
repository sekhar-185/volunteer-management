package com.SekharInfo.controllers;

import com.SekharInfo.dto.*;
import com.SekharInfo.model.User;
import com.SekharInfo.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/user")
public class UserController {
    private final UserService svc;

    public UserController(UserService svc) { this.svc = svc; }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest req) {
        try {
            if (req.getEmailId() == null || req.getPassword() == null || req.getRole() == null) {
                return ResponseEntity.badRequest().body("emailId, password and role are mandatory");
            }
            User user = new User();
            user.setEmailId(req.getEmailId());
            user.setPassword(req.getPassword());
            user.setPhone(req.getPhone());
            user.setAddress(req.getAddress());
            user.setRole(req.getRole());
            svc.register(user);
            return ResponseEntity.ok("Success!");
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.status(409).body(ex.getMessage());
        } catch (Exception ex) {
            return ResponseEntity.status(500).body("Internal Server Error");
        }
    }


    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest req) {
        try {
            if (req == null || req.getEmailId() == null || req.getPassword() == null) {
                return ResponseEntity.badRequest().body("emailId and password required");
            }

            // 1️⃣ create token (existing logic)
            String token = svc.loginAndCreateToken(req.getEmailId(), req.getPassword());

            // 2️⃣ fetch user to get role
            User user = svc.getProfile(req.getEmailId());

            // 3️⃣ build response
            Map<String, Object> resp = new HashMap<>();
            resp.put("message", "Login successful");
            resp.put("emailId", user.getEmailId());
            resp.put("role", user.getRole());     // ✅ CRITICAL
            resp.put("token", token);

            return ResponseEntity.ok(resp);

        } catch (IllegalArgumentException ex) {
            return ResponseEntity.status(404).body(ex.getMessage());
        } catch (SecurityException ex) {
            return ResponseEntity.status(401).body(ex.getMessage());
        } catch (Exception ex) {
            return ResponseEntity.status(500).body("Internal Server Error");
        }
    }


    @PutMapping("/update")
    public ResponseEntity<?> updateMyProfile(
            @RequestBody UpdateRequest req,
            HttpServletRequest request
    ) {
        try {
            String authEmail = (String) request.getAttribute("authEmail");

            if (authEmail == null || authEmail.isBlank()) {
                return ResponseEntity.status(401).body("Unauthorized");
            }

            svc.update(authEmail, req.getPhone(), req.getAddress());
            return ResponseEntity.ok("Profile updated successfully");

        } catch (IllegalArgumentException ex) {
            return ResponseEntity.status(404).body(ex.getMessage());
        } catch (Exception ex) {
            ex.printStackTrace();
            return ResponseEntity.status(500).body("Internal Server Error");
        }
    }


    @PutMapping("/resetPassword")
    public ResponseEntity<?> resetPassword(@RequestBody ResetPasswordRequest req) {

        try {
            if (req == null) {
                return ResponseEntity.badRequest().body("Invalid request body");
            }

            if (req.getEmailId() == null || req.getEmailId().isBlank()) {
                return ResponseEntity.badRequest().body("EmailId is required");
            }
            if (req.getOldPassword() == null || req.getOldPassword().isBlank()) {
                return ResponseEntity.badRequest().body("Old password is required");
            }
            if (req.getNewPassword() == null || req.getNewPassword().isBlank()) {
                return ResponseEntity.badRequest().body("New password is required");
            }

            svc.resetPassword(
                    req.getEmailId(),
                    req.getOldPassword(),
                    req.getNewPassword()
            );

            return ResponseEntity.ok("Password reset successful");

        } catch (IllegalArgumentException ex) {
            return ResponseEntity.status(400).body(ex.getMessage());
        } catch (SecurityException ex) {
            return ResponseEntity.status(401).body(ex.getMessage());
        } catch (Exception ex) {
            return ResponseEntity.status(500).body("Internal Server Error");
        }
    }


    @GetMapping("/profile")
    public ResponseEntity<?> getProfile(@RequestParam("email") String email) {

        try {
            if (email == null || email.isBlank()) {
                return ResponseEntity.badRequest().body("Email is required");
            }

            User u = svc.getProfile(email);  // service method already exists

            UserResponse resp = new UserResponse();
            resp.setEmailId(u.getEmailId());
            resp.setPhone(u.getPhone());
            resp.setAddress(u.getAddress());
            resp.setRole(u.getRole());

            return ResponseEntity.ok(resp);

        } catch (IllegalArgumentException ex) {
            return ResponseEntity.status(404).body(ex.getMessage());
        } catch (Exception ex) {
            return ResponseEntity.status(500).body("Internal Server Error");
        }
    }
    @GetMapping("/me")
    public ResponseEntity<?> getMyProfile(HttpServletRequest request) {
        try {
            String authEmail = (String) request.getAttribute("authEmail");

            if (authEmail == null || authEmail.isBlank()) {
                return ResponseEntity.status(401).body("Unauthorized");
            }

            User u = svc.getProfile(authEmail);

            UserResponse resp = new UserResponse();
            resp.setEmailId(u.getEmailId());
            resp.setPhone(u.getPhone());
            resp.setAddress(u.getAddress());
            resp.setRole(u.getRole());

            return ResponseEntity.ok(resp);

        } catch (IllegalArgumentException ex) {
            return ResponseEntity.status(404).body(ex.getMessage());
        } catch (Exception ex) {
            return ResponseEntity.status(500).body("Internal Server Error");
        }
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout(HttpServletRequest request) {
        String token = request.getHeader("X-Auth-Token");

            if (token == null || token.isBlank()) {
                String auth = request.getHeader("Authorization");
                if (auth != null) {
                    auth = auth.trim();
                    if (auth.toLowerCase().startsWith("bearer ")) {
                        token = auth.substring(7).trim();
                    }
                }
                else{
                    return ResponseEntity.badRequest().body("Missing auth token");
                }
            }


        svc.invalidateSessionByToken(token);
        return ResponseEntity.ok("Logged out");
    }

}
