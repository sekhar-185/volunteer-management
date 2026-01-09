package com.SekharInfo.model;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "registration_details")
@IdClass(RegistrationId.class)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Registration {

    @Id
    @Column(name = "volunteer_id", nullable = false)
    private String volunteerId;   // FK → users.email

    @Id
    @Column(name = "event_id", nullable = false)
    private Long eventId;          // FK → event_details.event_id

    @Column(nullable = false)
    private String status;         // REGISTERED / WITHDRAWN

    @Column(name = "check_in")
    private Boolean checkIn;

    private Integer rating;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "modified_at")
    private LocalDateTime modifiedAt;

    @Column(name = "reminder_3d_sent")
    private Boolean reminder3dSent = false;

    @Column(name = "reminder_1d_sent")
    private Boolean reminder1dSent = false;

    @Column(name = "reminder_day_sent")
    private Boolean reminderDaySent = false;

}
