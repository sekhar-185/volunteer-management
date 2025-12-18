package com.SekharInfo.dto;

import java.time.LocalDate;

public class EventUpdateRequest {

    private Long eventId;
    private String name;
    private String address;
    private String city;
    private LocalDate startDate;
    private LocalDate endDate;
    private Integer maximumAllowedRegistrations;
    private Boolean registrationAllowed;

    // getters & setters
    public Long getEventId() { return eventId; }
    public void setEventId(Long eventId) { this.eventId = eventId; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }

    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }

    public LocalDate getStartDate() { return startDate; }
    public void setStartDate(LocalDate startDate) { this.startDate = startDate; }

    public LocalDate getEndDate() { return endDate; }
    public void setEndDate(LocalDate endDate) { this.endDate = endDate; }

    public Integer getMaximumAllowedRegistrations() {
        return maximumAllowedRegistrations;
    }
    public void setMaximumAllowedRegistrations(Integer maximumAllowedRegistrations) {
        this.maximumAllowedRegistrations = maximumAllowedRegistrations;
    }

    public Boolean getRegistrationAllowed() { return registrationAllowed; }
    public void setRegistrationAllowed(Boolean registrationAllowed) {
        this.registrationAllowed = registrationAllowed;
    }
}
