package com.SekharInfo.controllers;

import com.SekharInfo.model.Notification;
import com.SekharInfo.repository.NotificationRepository;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/notifications")
public class NotificationController {

    private final NotificationRepository repo;

    public NotificationController(NotificationRepository repo) {
        this.repo = repo;
    }

    /**
     * Get logged-in user's notifications
     */
    @GetMapping
    public ResponseEntity<List<Notification>> getMyNotifications(
            HttpServletRequest request
    ) {

        String authEmail = (String) request.getAttribute("authEmail");

        if (authEmail == null || authEmail.isBlank()) {
            return ResponseEntity.status(401).build();
        }

        List<Notification> list =
                repo.findByUserEmailOrderByCreatedAtDesc(authEmail);

        return ResponseEntity.ok(list);
    }

    /**
     * Mark notification as read
     */
    @PutMapping("/{id}/read")
    public ResponseEntity<?> markAsRead(@PathVariable Long id) {

        Notification n = repo.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Notification not found"));

        n.setIsRead(true);
        repo.save(n);

        return ResponseEntity.ok("Marked as read");
    }
}
