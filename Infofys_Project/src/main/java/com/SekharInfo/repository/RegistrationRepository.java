package com.SekharInfo.repository;

import com.SekharInfo.model.Registration;
import com.SekharInfo.model.RegistrationId;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface RegistrationRepository
        extends JpaRepository<Registration, RegistrationId> {

    // Check if a volunteer already registered for an event
    Optional<Registration> findByVolunteerIdAndEventId(String volunteerId, Long eventId);

    // Count active registrations for an event
    long countByEventIdAndStatus(Long eventId, String status);

    // Get all registrations for an event
    List<Registration> findByEventId(Long eventId);

    // Get only REGISTERED volunteers for an event
    List<Registration> findByEventIdAndStatus(Long eventId, String status);
    List<Registration> findByVolunteerIdAndStatus(
            String volunteerId,
            String status
    );
    void deleteByEventId(Long eventId);

}
