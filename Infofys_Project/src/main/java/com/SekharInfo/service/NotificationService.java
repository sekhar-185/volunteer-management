package com.SekharInfo.service;

import com.SekharInfo.model.Notification;
import com.SekharInfo.repository.NotificationRepository;
import org.springframework.stereotype.Service;

@Service
public class NotificationService {

    private final NotificationRepository repo;

    public NotificationService(NotificationRepository repo) {
        this.repo = repo;
    }

    public void notifyUser(
            String email,
            String message,
            String type
    ) {

        Notification n = new Notification();
        n.setUserEmail(email);
        n.setMessage(message);
        n.setType(type);
        n.setIsRead(false);

        repo.save(n);
    }
}
