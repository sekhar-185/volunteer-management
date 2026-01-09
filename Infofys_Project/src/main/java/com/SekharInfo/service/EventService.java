package com.SekharInfo.service;

import com.SekharInfo.dto.EventUpdateRequest;
import com.SekharInfo.model.Event;
import com.SekharInfo.repository.EventRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

import com.SekharInfo.model.Registration;
import com.SekharInfo.repository.RegistrationRepository;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import java.util.HashMap;
import java.time.LocalDate;

import org.springframework.transaction.annotation.Transactional;

import com.SekharInfo.dto.EventAnalyticsResponse;
import com.SekharInfo.dto.EventDailyTrendResponse;

@Service
public class EventService {

    private final EventRepository eventRepo;
    private final RegistrationRepository registrationRepo;

    private final NotificationService notificationService;
    private final EmailService emailService;



    public EventService(
            EventRepository eventRepo,
            RegistrationRepository registrationRepo,
            NotificationService notificationService,
            EmailService emailService
    ) {
        this.eventRepo = eventRepo;
        this.registrationRepo = registrationRepo;
        this.notificationService = notificationService;
        this.emailService = emailService;
    }



    /**
     * Create event (ORGANIZER only)
     */
    public Event createEvent(Event event, String organizerEmail, String role) {

        if (!"ORGANIZER".equalsIgnoreCase(role)) {
            throw new SecurityException("Only organizers can create events");
        }

        if (event.getEventName() == null || event.getEventName().isBlank()) {
            throw new IllegalArgumentException("Event name is required");
        }
        if (event.getAddress() == null || event.getCity() == null) {
            throw new IllegalArgumentException("Address and city are required");
        }
        if (event.getEventStartDate() == null || event.getEventEndDate() == null) {
            throw new IllegalArgumentException("Event dates are required");
        }
        //start date must be today or future
        LocalDate today = LocalDate.now();
        if (event.getEventStartDate().isBefore(today)) {
            throw new IllegalArgumentException(
                    "Event start date cannot be before today"
            );
        }
        if (event.getEventEndDate().isBefore(event.getEventStartDate())) {
            throw new IllegalArgumentException("End date cannot be before start date");
        }
        if (event.getMaxAllowedRegistrations() == null ||
                event.getMaxAllowedRegistrations() <= 0) {
            throw new IllegalArgumentException("Max registrations must be positive");
        }

        event.setOrganizerId(organizerEmail);
        event.setCreatedAt(LocalDateTime.now());
        event.setModifiedAt(LocalDateTime.now());

        if (event.getRegistrationAllowed() == null) {
            event.setRegistrationAllowed(true);
        }

        return eventRepo.save(event);
    }

    /**
     * Update event (ORGANIZER + OWNER only)
     */
    public Long updateEvent(EventUpdateRequest req, String authEmail, String authRole) {

        // role check
        if (!"ORGANIZER".equalsIgnoreCase(authRole)) {
            throw new SecurityException("Only organizer can update event");
        }

        if (req.getEventId() == null) {
            throw new IllegalArgumentException("eventId is required");
        }

        Event event = eventRepo.findById(req.getEventId())
                .orElseThrow(() -> new IllegalArgumentException("Event not found"));

        // ownership check
        if (!event.getOrganizerId().equals(authEmail)) {
            throw new SecurityException("You are not the organizer of this event");
        }

        // partial updates
        if (req.getName() != null)
            event.setEventName(req.getName());

        if (req.getAddress() != null)
            event.setAddress(req.getAddress());

        if (req.getCity() != null)
            event.setCity(req.getCity());

        if (req.getStartDate() != null)
            event.setEventStartDate(req.getStartDate());

        if (req.getEndDate() != null)
            event.setEventEndDate(req.getEndDate());

        if (req.getMaximumAllowedRegistrations() != null)
            event.setMaxAllowedRegistrations(req.getMaximumAllowedRegistrations());

        if (req.getRegistrationAllowed() != null)
            event.setRegistrationAllowed(req.getRegistrationAllowed());

        event.setModifiedAt(LocalDateTime.now());

        eventRepo.save(event);

        return event.getEventId();
    }


    @Transactional
    public Long deleteEvent(Long eventId, String authEmail, String authRole) {

        // 1️⃣ Role check
        if (!"ORGANIZER".equalsIgnoreCase(authRole)) {
            throw new SecurityException("Only organizer can delete event");
        }

        if (eventId == null) {
            throw new IllegalArgumentException("eventId is required");
        }

        // 2️⃣ Event must exist
        Event event = eventRepo.findById(eventId)
                .orElseThrow(() -> new IllegalArgumentException("Event not found"));

        // 3️⃣ Ownership check
        if (!event.getOrganizerId().equals(authEmail)) {
            throw new SecurityException("You are not the organizer of this event");
        }

        // 4️⃣ Fetch ALL registrations once (before deletion)
        List<Registration> regs = registrationRepo.findByEventId(eventId);

        // 5️⃣ Notify volunteers (no DB delete yet)
        for (Registration reg : regs) {

            // notify only valid volunteers
            if ("REGISTERED".equalsIgnoreCase(reg.getStatus())) {

                String message =
                        "Event '" + event.getEventName() +
                                "' has been cancelled by the organizer.";

                // 🔔 Save notification
                notificationService.notifyUser(
                        reg.getVolunteerId(),
                        message,
                        "EVENT_CANCELLED"
                );

                // ✉️ Send email (console / SMTP later)
                emailService.sendEventDeletedEmail(
                        reg.getVolunteerId(),
                        event.getEventName()
                );
            }
        }

        // 6️⃣ DELETE CHILD RECORDS FIRST (FK SAFE)
        registrationRepo.deleteByEventId(eventId);

        // 7️⃣ DELETE EVENT
        eventRepo.deleteById(eventId);

        // ✉️ Email organizer confirmation
        emailService.sendOrganizerEventDeletedEmail(
                authEmail,
                event.getEventName()
        );


        return eventId;
    }





    public String registerForEvent(Long eventId, String authEmail, String authRole) {

        // 1. Role check
        if (!"VOLUNTEER".equalsIgnoreCase(authRole)) {
            throw new SecurityException("Only volunteers can register for events");
        }

        if (eventId == null) {
            throw new IllegalArgumentException("eventId is required");
        }

        // 2. Event must exist
        Event event = eventRepo.findById(eventId)
                .orElseThrow(() -> new IllegalArgumentException("Event not found"));

        // 🔒 Only UPCOMING events can be registered
        LocalDate today = LocalDate.now();
        if (!event.getEventStartDate().isAfter(today)) {
            throw new IllegalStateException(
                    "Registration allowed only for upcoming events"
            );
        }


        // 3. Organizer cannot register
        if (event.getOrganizerId().equals(authEmail)) {
            throw new SecurityException("Organizer cannot register for own event");
        }

        // 4. Registration must be allowed
        if (!Boolean.TRUE.equals(event.getRegistrationAllowed())) {
            throw new IllegalStateException("Registration is closed for this event");
        }

        // 5. Check max registrations
        long activeCount = registrationRepo.countByEventIdAndStatus(eventId, "REGISTERED");
        if (activeCount >= event.getMaxAllowedRegistrations()) {
            throw new IllegalStateException("Event registration limit reached");
        }

        // 6. Check existing registration
        Registration existing =
                registrationRepo.findByVolunteerIdAndEventId(authEmail, eventId).orElse(null);

        if (existing != null) {

            if ("REGISTERED".equals(existing.getStatus())) {
                throw new IllegalStateException("Already registered for this event");
            }

            // re-register if withdrawn
            existing.setStatus("REGISTERED");
            existing.setModifiedAt(LocalDateTime.now());
            registrationRepo.save(existing);

            String organizerEmail = event.getOrganizerId();

            notificationService.notifyUser(
                    organizerEmail,
                    authEmail + " registered for your event '" + event.getEventName() + "'",
                    "VOLUNTEER_REGISTERED"
            );

            emailService.sendVolunteerRegisteredEmail(
                    organizerEmail,
                    authEmail,
                    event.getEventName()
            );

            // ✉️ Email volunteer confirmation
            emailService.sendVolunteerRegisterSuccessEmail(
                    authEmail,
                    event.getEventName(),
                    event.getEventStartDate().toString(),
                    event.getCity() + ", " + event.getAddress()
            );


            return "registered";
        }

        // 7. Fresh registration
        Registration reg = new Registration();
        reg.setVolunteerId(authEmail);
        reg.setEventId(eventId);
        reg.setStatus("REGISTERED");
        reg.setCheckIn(false);
        reg.setCreatedAt(LocalDateTime.now());
        reg.setModifiedAt(LocalDateTime.now());

        registrationRepo.save(reg);

        // 🔔 Notify organizer
        String organizerEmail = event.getOrganizerId();

        String message =
                authEmail + " registered for your event '" +
                        event.getEventName() + "'";

        notificationService.notifyUser(
                organizerEmail,
                message,
                "VOLUNTEER_REGISTERED"
        );

// ✉️ Email organizer
        try {
            emailService.sendVolunteerRegisteredEmail(
                    organizerEmail,
                    authEmail,
                    event.getEventName()
            );

            // ✉️ Email volunteer confirmation
            emailService.sendVolunteerRegisterSuccessEmail(
                    authEmail,
                    event.getEventName(),
                    event.getEventStartDate().toString(),
                    event.getCity() + ", " + event.getAddress()
            );


        } catch (Exception e) {
            System.err.println("⚠️ Email failed (REGISTER), continuing...");
        }


        return "registered";
    }

    public String unregisterFromEvent(Long eventId, String authEmail, String authRole) {

        if (!"VOLUNTEER".equalsIgnoreCase(authRole)) {
            throw new SecurityException("Only volunteers can unregister");
        }

        if (eventId == null) {
            throw new IllegalArgumentException("eventId is required");
        }

        Registration reg = registrationRepo
                .findByVolunteerIdAndEventId(authEmail, eventId)
                .orElseThrow(() -> new IllegalStateException("Not registered for this event"));

        if ("WITHDRAWN".equalsIgnoreCase(reg.getStatus())) {
            throw new IllegalStateException("Already un-registered");
        }

        reg.setStatus("WITHDRAWN");
        reg.setModifiedAt(LocalDateTime.now());
        registrationRepo.save(reg);


        Event event = eventRepo.findById(eventId)
                .orElseThrow(() -> new IllegalArgumentException("Event not found"));

// 🔔 Notify organizer
        String message =
                authEmail + " unregistered from your event '" +
                        event.getEventName() + "'";

        notificationService.notifyUser(
                event.getOrganizerId(),
                message,
                "VOLUNTEER_UNREGISTERED"
        );

// ✉️ Email organizer
        try {
            emailService.sendVolunteerUnregisteredEmail(
                    event.getOrganizerId(),
                    authEmail,
                    event.getEventName()
            );

            // ✉️ Email volunteer confirmation
            emailService.sendVolunteerUnregisterSuccessEmail(
                    authEmail,
                    event.getEventName()
            );

        } catch (Exception e) {
            System.err.println("⚠️ Email failed (UNREGISTER), continuing...");
        }


        return "un-registered";
    }
    public List<Event> listEventsByStatus(String status) {

        if (status == null || status.isBlank()) {
            throw new IllegalArgumentException("status is required");
        }

        LocalDate today = LocalDate.now();
        List<Event> allEvents = eventRepo.findAll();

        switch (status.toUpperCase()) {

            case "UPCOMING":
                return allEvents.stream()
                        .filter(e -> e.getEventStartDate().isAfter(today))
                        .toList();

            case "ONGOING":
                return allEvents.stream()
                        .filter(e ->
                                ( !e.getEventStartDate().isAfter(today) ) &&
                                        ( !e.getEventEndDate().isBefore(today) )
                        )
                        .toList();

            case "COMPLETED":
                return allEvents.stream()
                        .filter(e -> e.getEventEndDate().isBefore(today))
                        .toList();

            default:
                throw new IllegalArgumentException(
                        "Invalid status. Use UPCOMING, ONGOING or COMPLETED"
                );
        }
    }




    public Map<String, Object> getEventRegistrations(
            Long eventId,
            String authEmail,
            String authRole) {

        // role check
        if (!"ORGANIZER".equalsIgnoreCase(authRole)) {
            throw new SecurityException("Only organizer can view registrations");
        }

        if (eventId == null) {
            throw new IllegalArgumentException("eventId is required");
        }

        // event must exist
        Event event = eventRepo.findById(eventId)
                .orElseThrow(() -> new IllegalArgumentException("Event not found"));

        // ownership check
        if (!event.getOrganizerId().equals(authEmail)) {
            throw new SecurityException("You are not the organizer of this event");
        }

        // fetch REGISTERED volunteers
        List<Registration> regs =
                registrationRepo.findByEventIdAndStatus(eventId, "REGISTERED");

        List<String> volunteers = regs.stream()
                .map(Registration::getVolunteerId)
                .collect(Collectors.toList());

        return Map.of(
                "totalRegistrations", volunteers.size(),
                "Volunteers", volunteers
        );
    }


    public String checkInForEvent(
            Long eventId,
            String volunteerEmail,
            String authEmail,
            String authRole
    ) {

        // 1. Only organizer allowed
        if (!"ORGANIZER".equalsIgnoreCase(authRole)) {
            throw new SecurityException("Only organizer can check in volunteers");
        }

        if (eventId == null || volunteerEmail == null) {
            throw new IllegalArgumentException("eventId and volunteer email are required");
        }

        // 2. Event must exist
        Event event = eventRepo.findById(eventId)
                .orElseThrow(() -> new IllegalArgumentException("Event not found"));

        // 3. Organizer must own event
        if (!event.getOrganizerId().equals(authEmail)) {
            throw new SecurityException("You are not the organizer of this event");
        }

        // 4. Volunteer must be registered
        Registration reg = registrationRepo
                .findByVolunteerIdAndEventId(volunteerEmail, eventId)
                .orElseThrow(() ->
                        new IllegalStateException("Volunteer not registered for this event"));

        if (!"REGISTERED".equals(reg.getStatus())) {
            throw new IllegalStateException("Volunteer not in REGISTERED state");
        }

        if (Boolean.TRUE.equals(reg.getCheckIn())) {
            throw new IllegalStateException("Volunteer already checked in");
        }

        // 5. Check-in
        reg.setCheckIn(true);
        reg.setModifiedAt(LocalDateTime.now());
        registrationRepo.save(reg);

        return "check in successful";
    }

    public Map<String, Object> getParticipants(
            Long eventId,
            String authEmail,
            String authRole
    ) {

        if (!"ORGANIZER".equalsIgnoreCase(authRole)) {
            throw new SecurityException("Only organizer can view participants");
        }

        Event event = eventRepo.findById(eventId)
                .orElseThrow(() -> new IllegalArgumentException("Event not found"));

        // ownership check
        if (!event.getOrganizerId().equals(authEmail)) {
            throw new SecurityException("You are not the organizer of this event");
        }

        List<Registration> checkedInRegs =
                registrationRepo.findByEventIdAndStatus(eventId, "REGISTERED")
                        .stream()
                        .filter(r -> Boolean.TRUE.equals(r.getCheckIn()))
                        .toList();

        List<String> volunteers = checkedInRegs.stream()
                .map(Registration::getVolunteerId)
                .toList();

        Map<String, Object> resp = new HashMap<>();
        resp.put("totalParticipants", volunteers.size());
        resp.put("Volunteers", volunteers);

        return resp;
    }


    public String submitFeedback(
            Long eventId,
            Integer rating,
            String authEmail,
            String authRole
    ) {

        if (!"VOLUNTEER".equalsIgnoreCase(authRole)) {
            throw new SecurityException("Only volunteers can give feedback");
        }

        if (eventId == null) {
            throw new IllegalArgumentException("eventId is required");
        }

        if (rating == null || rating < 1 || rating > 5) {
            throw new IllegalArgumentException("Rating must be between 1 and 5");
        }

        Registration reg = registrationRepo
                .findByVolunteerIdAndEventId(authEmail, eventId)
                .orElseThrow(() -> new IllegalStateException("Not registered for event"));

        if (!"REGISTERED".equals(reg.getStatus())) {
            throw new IllegalStateException("Not registered for event");
        }

        if (!Boolean.TRUE.equals(reg.getCheckIn())) {
            throw new IllegalStateException("Check-in required before feedback");
        }

        // save rating in registration
        reg.setRating(rating);
        reg.setModifiedAt(LocalDateTime.now());
        registrationRepo.save(reg);

        // recalc event average rating
        List<Registration> ratedRegs =
                registrationRepo.findByEventIdAndStatus(eventId, "REGISTERED")
                        .stream()
                        .filter(r -> r.getRating() != null)
                        .toList();

        double avg = ratedRegs.stream()
                .mapToInt(Registration::getRating)
                .average()
                .orElse(0);

        Event event = eventRepo.findById(eventId)
                .orElseThrow(() -> new IllegalArgumentException("Event not found"));

        event.setRating((float) avg);
        eventRepo.save(event);

        return "Thanks for rating";
    }



    public Event getEventById(Long eventId) {

        if (eventId == null) {
            throw new IllegalArgumentException("eventId is required");
        }

        return eventRepo.findById(eventId)
                .orElseThrow(() -> new IllegalArgumentException("Event not found"));
    }

    public List<Event> getMyEvents(String authEmail, String authRole) {

        if (!"ORGANIZER".equalsIgnoreCase(authRole)) {
            throw new SecurityException("Only organizers can view their events");
        }

        return eventRepo.findByOrganizerId(authEmail);
    }


    public List<Event> getMyRegisteredEvents(String authEmail, String authRole) {

        if (!"VOLUNTEER".equalsIgnoreCase(authRole)) {
            throw new SecurityException("Only volunteers can view their registrations");
        }

        List<Registration> regs =
                registrationRepo.findByVolunteerIdAndStatus(authEmail, "REGISTERED");

        if (regs.isEmpty()) {
            return List.of();
        }

        List<Long> eventIds = regs.stream()
                .map(Registration::getEventId)
                .toList();

        return eventRepo.findAllById(eventIds);
    }


    public EventAnalyticsResponse getEventAnalytics(
            Long eventId,
            String authEmail,
            String authRole
    ) {
        if (!"ORGANIZER".equalsIgnoreCase(authRole)) {
            throw new SecurityException("Only organizer can view analytics");
        }

        Event event = eventRepo.findById(eventId)
                .orElseThrow(() -> new IllegalArgumentException("Event not found"));

        if (!event.getOrganizerId().equals(authEmail)) {
            throw new SecurityException("Not your event");
        }

        int registered = registrationRepo
                .findByEventIdAndStatus(eventId, "REGISTERED")
                .size();

        int checkedIn = (int) registrationRepo
                .findByEventIdAndStatus(eventId, "REGISTERED")
                .stream()
                .filter(r -> Boolean.TRUE.equals(r.getCheckIn()))
                .count();

        int remaining =
                event.getMaxAllowedRegistrations() - registered;

        return new EventAnalyticsResponse(
                registered,
                checkedIn,
                Math.max(remaining, 0)
        );
    }


    public EventAnalyticsResponse getEventAnalyticsForVolunteer(Long eventId) {

        Event event = eventRepo.findById(eventId)
                .orElseThrow(() -> new IllegalArgumentException("Event not found"));

        int registered = registrationRepo
                .findByEventIdAndStatus(eventId, "REGISTERED")
                .size();

        int checkedIn = (int) registrationRepo
                .findByEventIdAndStatus(eventId, "REGISTERED")
                .stream()
                .filter(r -> Boolean.TRUE.equals(r.getCheckIn()))
                .count();

        int remaining =
                event.getMaxAllowedRegistrations() - registered;

        return new EventAnalyticsResponse(
                registered,
                checkedIn,
                Math.max(remaining, 0)
        );
    }


    public List<EventDailyTrendResponse> getEventDailyTrend(
            Long eventId,
            String authEmail,
            String authRole
    ) {
        if (eventId == null) {
            throw new IllegalArgumentException("eventId is required");
        }

        Event event = eventRepo.findById(eventId)
                .orElseThrow(() -> new IllegalArgumentException("Event not found"));

        // 🔐 Access control
        if ("ORGANIZER".equalsIgnoreCase(authRole)) {
            if (!event.getOrganizerId().equals(authEmail)) {
                throw new SecurityException("Not your event");
            }
        } else if ("VOLUNTEER".equalsIgnoreCase(authRole)) {
            // volunteer must be registered
            registrationRepo
                    .findByVolunteerIdAndEventId(authEmail, eventId)
                    .orElseThrow(() ->
                            new SecurityException("Not registered for this event"));
        } else {
            throw new SecurityException("Invalid role");
        }

        // 🔁 FETCH ONCE (existing repo method)
        List<Registration> regs = registrationRepo.findByEventId(eventId);

        // 🧠 GROUP BY DATE
        return regs.stream()
                .filter(r -> "REGISTERED".equals(r.getStatus()))
                .collect(
                        java.util.stream.Collectors.groupingBy(
                                r -> r.getCreatedAt().toLocalDate()
                        )
                )
                .entrySet()
                .stream()
                .sorted(java.util.Map.Entry.comparingByKey())
                .map(entry -> {
                    int registered = entry.getValue().size();
                    int checkedIn = (int) entry.getValue().stream()
                            .filter(r -> Boolean.TRUE.equals(r.getCheckIn()))
                            .count();

                    return new EventDailyTrendResponse(
                            entry.getKey(),
                            registered,
                            checkedIn
                    );
                })
                .toList();
    }











}
