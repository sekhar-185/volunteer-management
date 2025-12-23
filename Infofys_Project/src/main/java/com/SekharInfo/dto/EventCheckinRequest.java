package com.SekharInfo.dto;

public class EventCheckinRequest {

    private Long eventId;
    private String emailId; // volunteer email

    public Long getEventId() {
        return eventId;
    }

    public void setEventId(Long eventId) {
        this.eventId = eventId;
    }

    public String getEmailId() {
        return emailId;
    }

    public void setEmailId(String emailId) {
        this.emailId = emailId;
    }
}
