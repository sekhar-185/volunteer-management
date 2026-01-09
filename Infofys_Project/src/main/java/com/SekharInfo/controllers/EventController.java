package com.SekharInfo.controllers;

import com.SekharInfo.model.Event;
import com.SekharInfo.service.EventService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

import com.SekharInfo.dto.EventUpdateRequest;
import com.SekharInfo.dto.EventRegisterRequest;
import com.SekharInfo.dto.EventCheckinRequest;
import com.SekharInfo.dto.EventFeedbackRequest;
import com.SekharInfo.dto.EventAnalyticsResponse;
import  com.SekharInfo.dto.EventDailyTrendResponse;



import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import java.util.List;




@RestController
@RequestMapping("/event")
public class EventController {

  private final EventService eventService;

  public EventController(EventService eventService) {
    this.eventService = eventService;
  }

  /**

   * POST /event/create
   */
  @PostMapping("/create")
  public ResponseEntity<?> createEvent(
          @RequestBody Event event,
          HttpServletRequest request) {

    try {
      // values set by AuthTokenInterceptor
      String organizerEmail = (String) request.getAttribute("authEmail");
      String role = (String) request.getAttribute("authRole");

      if (organizerEmail == null || role == null) {
        return ResponseEntity.status(401).body("Unauthorized");
      }

      Event savedEvent =
              eventService.createEvent(event, organizerEmail, role);

      Map<String, Object> response = new HashMap<>();
      response.put("Status", "created");
      response.put("eventId", savedEvent.getEventId());

      return ResponseEntity.ok(response);

    } catch (SecurityException ex) {
      return ResponseEntity.status(403).body(ex.getMessage());
    } catch (IllegalArgumentException ex) {
      return ResponseEntity.badRequest().body(ex.getMessage());
    } catch (Exception ex) {
      ex.printStackTrace();
      return ResponseEntity.status(500).body("Internal Server Error");
    }
  }


  @PutMapping("/update")
  public ResponseEntity<?> updateEvent(
          @RequestBody EventUpdateRequest req,
          HttpServletRequest request) {

    try {
      String authEmail = (String) request.getAttribute("authEmail");
      String authRole = (String) request.getAttribute("authRole");

      if (authEmail == null || authRole == null) {
        return ResponseEntity.status(401).body("Unauthorized");
      }

      Long eventId = eventService.updateEvent(req, authEmail, authRole);

      Map<String, Object> resp = new HashMap<>();
      resp.put("Status", "updated successfully");
      resp.put("eventId", eventId);

      return ResponseEntity.ok(resp);

    } catch (IllegalArgumentException ex) {
      return ResponseEntity.badRequest().body(ex.getMessage());
    } catch (SecurityException ex) {
      return ResponseEntity.status(403).body(ex.getMessage());
    } catch (Exception ex) {
      return ResponseEntity.status(500).body("Internal Server Error");
    }
  }


  @DeleteMapping("/delete/{eventId}")
  public ResponseEntity<?> deleteEvent(
          @PathVariable Long eventId,
          HttpServletRequest request) {

    try {
      String authEmail = (String) request.getAttribute("authEmail");
      String authRole = (String) request.getAttribute("authRole");

      if (authEmail == null || authRole == null) {
        return ResponseEntity.status(401).body("Unauthorized");
      }

      Long deletedId = eventService.deleteEvent(eventId, authEmail, authRole);

      Map<String, Object> resp = new HashMap<>();
      resp.put("Status", "deleted successfully");
      resp.put("eventId", deletedId);

      return ResponseEntity.ok(resp);

    } catch (IllegalArgumentException ex) {
      return ResponseEntity.badRequest().body(ex.getMessage());
    } catch (SecurityException ex) {
      return ResponseEntity.status(403).body(ex.getMessage());
    } catch (Exception ex) {
      return ResponseEntity.status(500).body("Internal Server Error");
    }
  }

  @PostMapping("/register")
  public ResponseEntity<?> registerForEvent(
          @RequestBody EventRegisterRequest req,
          HttpServletRequest request) {

    try {
      String authEmail = (String) request.getAttribute("authEmail");
      String authRole = (String) request.getAttribute("authRole");

      if (authEmail == null || authRole == null) {
        return ResponseEntity.status(401).body("Unauthorized");
      }

      if (req.getEventId() == null) {
        return ResponseEntity.badRequest().body("eventId is required");
      }

      String status = eventService.registerForEvent(
              req.getEventId(),
              authEmail,
              authRole
      );

      return ResponseEntity.ok(
              Map.of("status", status)
      );

    } catch (IllegalArgumentException | IllegalStateException ex) {
      return ResponseEntity.badRequest().body(ex.getMessage());
    } catch (SecurityException ex) {
      return ResponseEntity.status(403).body(ex.getMessage());
    } catch (Exception ex) {
      return ResponseEntity.status(500).body("Internal Server Error");
    }
  }

  @PostMapping("/unregister")
  public ResponseEntity<?> unregisterFromEvent(
          @RequestBody EventRegisterRequest req,
          HttpServletRequest request) {

    try {
      String authEmail = (String) request.getAttribute("authEmail");
      String authRole  = (String) request.getAttribute("authRole");

      if (authEmail == null || authRole == null) {
        return ResponseEntity.status(401).body("Unauthorized");
      }

      if (req.getEventId() == null) {
        return ResponseEntity.badRequest().body("eventId is required");
      }

      String status = eventService.unregisterFromEvent(
              req.getEventId(),
              authEmail,
              authRole
      );

      return ResponseEntity.ok(
              Map.of("status", status)
      );

    } catch (IllegalArgumentException | IllegalStateException ex) {
      return ResponseEntity.badRequest().body(ex.getMessage());
    } catch (SecurityException ex) {
      return ResponseEntity.status(403).body(ex.getMessage());
    } catch (Exception ex) {
      return ResponseEntity.status(500).body("Internal Server Error");
    }
  }

  @GetMapping("/list/{status}")
  public ResponseEntity<?> listEvents(@PathVariable String status) {

    try {
      List<Event> events = eventService.listEventsByStatus(status);

      List<Map<String, Object>> response = events.stream().map(e -> {
        Map<String, Object> m = new HashMap<>();
        m.put("eventId", e.getEventId());
        m.put("Name", e.getEventName());
        m.put("Description", e.getDescription());
        m.put("Address", e.getAddress());
        m.put("City", e.getCity());
        m.put("startDate", e.getEventStartDate());
        m.put("endDate", e.getEventEndDate());
        m.put("volunteersNeeded", e.getMaxAllowedRegistrations());
        m.put("registrationAllowed", e.getRegistrationAllowed());
        m.put("rating", e.getRating());
        return m;
      }).toList();

      return ResponseEntity.ok(response);

    } catch (IllegalArgumentException ex) {
      return ResponseEntity.badRequest().body(ex.getMessage());
    } catch (Exception ex) {
      return ResponseEntity.status(500).body("Internal Server Error");
    }
  }



  @GetMapping("/{eventId}/registrations")
  public ResponseEntity<?> getEventRegistrations(
          @PathVariable Long eventId,
          HttpServletRequest request) {

    try {
      String authEmail = (String) request.getAttribute("authEmail");
      String authRole = (String) request.getAttribute("authRole");

      if (authEmail == null || authRole == null) {
        return ResponseEntity.status(401).body("Unauthorized");
      }

      return ResponseEntity.ok(
              eventService.getEventRegistrations(eventId, authEmail, authRole)
      );

    } catch (IllegalArgumentException ex) {
      return ResponseEntity.badRequest().body(ex.getMessage());
    } catch (SecurityException ex) {
      return ResponseEntity.status(403).body(ex.getMessage());
    } catch (Exception ex) {
      return ResponseEntity.status(500).body("Internal Server Error");
    }
  }

  @PostMapping("/checkin")
  public ResponseEntity<?> checkIn(
          @RequestBody EventCheckinRequest req,
          HttpServletRequest request) {

    try {
      String authEmail = (String) request.getAttribute("authEmail");
      String authRole  = (String) request.getAttribute("authRole");

      if (authEmail == null || authRole == null) {
        return ResponseEntity.status(401).body("Unauthorized");
      }

      if (req.getEventId() == null || req.getEmailId() == null) {
        return ResponseEntity.badRequest().body("eventId and emailId are required");
      }

      String status = eventService.checkInForEvent(
              req.getEventId(),
              req.getEmailId(),   // volunteer email
              authEmail,          // organizer
              authRole
      );

      return ResponseEntity.ok(Map.of("Status", status));

    } catch (IllegalArgumentException | IllegalStateException ex) {
      return ResponseEntity.badRequest().body(ex.getMessage());
    } catch (SecurityException ex) {
      return ResponseEntity.status(403).body(ex.getMessage());
    } catch (Exception ex) {
      return ResponseEntity.status(500).body("Internal Server Error");
    }
  }



  @GetMapping("/{eventId}/participants")
  public ResponseEntity<?> getParticipants(
          @PathVariable Long eventId,
          HttpServletRequest request
  ) {
    try {
      String authEmail = (String) request.getAttribute("authEmail");
      String authRole = (String) request.getAttribute("authRole");

      if (authEmail == null || authRole == null) {
        return ResponseEntity.status(401).body("Unauthorized");
      }

      Map<String, Object> resp =
              eventService.getParticipants(eventId, authEmail, authRole);

      return ResponseEntity.ok(resp);

    } catch (IllegalArgumentException ex) {
      return ResponseEntity.badRequest().body(ex.getMessage());
    } catch (SecurityException ex) {
      return ResponseEntity.status(403).body(ex.getMessage());
    } catch (Exception ex) {
      return ResponseEntity.status(500).body("Internal Server Error");
    }
  }



  @PostMapping("/feedback")
  public ResponseEntity<?> submitFeedback(
          @RequestBody EventFeedbackRequest req,
          HttpServletRequest request
  ) {

    try {
      String authEmail = (String) request.getAttribute("authEmail");
      String authRole = (String) request.getAttribute("authRole");

      if (authEmail == null || authRole == null) {
        return ResponseEntity.status(401).body("Unauthorized");
      }

      String msg = eventService.submitFeedback(
              req.getEventId(),
              req.getRating(),
              authEmail,
              authRole
      );

      return ResponseEntity.ok(
              Map.of(
                      "Status", "success",
                      "Message", msg
              )
      );

    } catch (IllegalArgumentException | IllegalStateException ex) {
      return ResponseEntity.badRequest().body(ex.getMessage());
    } catch (SecurityException ex) {
      return ResponseEntity.status(403).body(ex.getMessage());
    } catch (Exception ex) {
      return ResponseEntity.status(500).body("Internal Server Error");
    }
  }


  @GetMapping("/details/{eventId}")
  public ResponseEntity<?> getEventDetails(@PathVariable Long eventId) {

    try {
      Event e = eventService.getEventById(eventId);

      Map<String, Object> resp = new HashMap<>();
      resp.put("eventId", e.getEventId());
      resp.put("Name", e.getEventName());
      resp.put("Description", e.getDescription());
      resp.put("Address", e.getAddress());
      resp.put("City", e.getCity());
      resp.put("startDate", e.getEventStartDate());
      resp.put("endDate", e.getEventEndDate());
      resp.put("volunteersNeeded", e.getMaxAllowedRegistrations());
      resp.put("registrationAllowed", e.getRegistrationAllowed());
      resp.put("rating", e.getRating());

      return ResponseEntity.ok(resp);

    } catch (IllegalArgumentException ex) {
      return ResponseEntity.badRequest().body(ex.getMessage());
    } catch (Exception ex) {
      return ResponseEntity.status(500).body("Internal Server Error");
    }
  }



  @GetMapping("/my-events")
  public ResponseEntity<?> getMyEvents(HttpServletRequest request) {

    try {
      String authEmail = (String) request.getAttribute("authEmail");
      String authRole  = (String) request.getAttribute("authRole");

      if (authEmail == null || authRole == null) {
        return ResponseEntity.status(401).body("Unauthorized");
      }

      List<Event> events = eventService.getMyEvents(authEmail, authRole);

      return ResponseEntity.ok(events);

    } catch (SecurityException ex) {
      return ResponseEntity.status(403).body(ex.getMessage());
    } catch (Exception ex) {
      return ResponseEntity.status(500).body("Internal Server Error");
    }
  }



  @GetMapping("/my-registrations")
  public ResponseEntity<?> getMyRegistrations(HttpServletRequest request) {

    try {
      String authEmail = (String) request.getAttribute("authEmail");
      String authRole  = (String) request.getAttribute("authRole");

      if (authEmail == null || authRole == null) {
        return ResponseEntity.status(401).body("Unauthorized");
      }

      List<Event> events =
              eventService.getMyRegisteredEvents(authEmail, authRole);

      List<Map<String, Object>> response = events.stream().map(e -> {
        Map<String, Object> m = new HashMap<>();
        m.put("eventId", e.getEventId());
        m.put("Name", e.getEventName());
        m.put("Description", e.getDescription());
        m.put("Address", e.getAddress());
        m.put("City", e.getCity());
        m.put("startDate", e.getEventStartDate());
        m.put("endDate", e.getEventEndDate());
        m.put("registrationAllowed", e.getRegistrationAllowed());
        m.put("rating", e.getRating());
        return m;
      }).toList();

      return ResponseEntity.ok(response);

    } catch (SecurityException ex) {
      return ResponseEntity.status(403).body(ex.getMessage());
    } catch (Exception ex) {
      return ResponseEntity.status(500).body("Internal Server Error");
    }
  }
  @GetMapping("/{eventId}/analytics")
  public EventAnalyticsResponse getEventAnalytics(
          @PathVariable Long eventId,
          @RequestAttribute("authEmail") String authEmail,
          @RequestAttribute("authRole") String authRole
  ) {
    return eventService.getEventAnalytics(
            eventId,
            authEmail,
            authRole
    );
  }

  @GetMapping("/{eventId}/analytics/public")
  public EventAnalyticsResponse getPublicAnalytics(
          @PathVariable Long eventId
  ) {
    return eventService.getEventAnalyticsForVolunteer(eventId);
  }




  @GetMapping("/{eventId}/analytics/daily")
  public ResponseEntity<?> getDailyTrend(
          @PathVariable Long eventId,
          HttpServletRequest request
  ) {
    try {
      String authEmail = (String) request.getAttribute("authEmail");
      String authRole  = (String) request.getAttribute("authRole");

      if (authEmail == null || authRole == null) {
        return ResponseEntity.status(401).body("Unauthorized");
      }

      List<EventDailyTrendResponse> trend =
              eventService.getEventDailyTrend(
                      eventId,
                      authEmail,
                      authRole
              );

      return ResponseEntity.ok(trend);

    } catch (IllegalArgumentException ex) {
      return ResponseEntity.badRequest().body(ex.getMessage());
    } catch (SecurityException ex) {
      return ResponseEntity.status(403).body(ex.getMessage());
    } catch (Exception ex) {
      ex.printStackTrace();
      return ResponseEntity.status(500).body("Internal Server Error");
    }
  }












}
