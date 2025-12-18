package com.SekharInfo.repository;

import com.SekharInfo.model.Event;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface EventRepository extends JpaRepository<Event, Long> {

    // get all events created by an organizer
    List<Event> findByOrganizerId(String organizerId);

    // get all events where registration is open
    List<Event> findByRegistrationAllowedTrue();

    // CLOSED events
    List<Event> findByRegistrationAllowedFalse();

}
