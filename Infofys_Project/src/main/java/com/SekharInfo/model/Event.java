package com.SekharInfo.model;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "event_details")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Event {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "event_id")
    private Long eventId;

    @Column(name = "event_name", nullable = false)
    private String eventName;

    @Column(nullable = false)
    private String address;

    @Column(nullable = false)
    private String city;

    // organizer email (FK to users.email)
    @Column(name = "organizer_id", nullable = false)
    private String organizerId;

    @Column(nullable = false, length = 500)
    private String description;

    @Column(name = "max_allowed_registrations", nullable = false)
    private Integer maxAllowedRegistrations;

    @Column(name = "event_start_date", nullable = false)
    private LocalDate eventStartDate;

    @Column(name = "event_end_date", nullable = false)
    private LocalDate eventEndDate;

    private Float rating;

    @Column(name = "registration_allowed", nullable = false)
    private Boolean registrationAllowed;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "modified_at")
    private LocalDateTime modifiedAt;
}
