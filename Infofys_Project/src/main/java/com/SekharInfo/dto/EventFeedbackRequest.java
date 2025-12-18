package com.SekharInfo.dto;

public class EventFeedbackRequest {

    private Long eventId;
    private Integer rating;

    public Long getEventId() {
        return eventId;
    }

    public void setEventId(Long eventId) {
        this.eventId = eventId;
    }

    public Integer getRating() {
        return rating;
    }

    public void setRating(Integer rating) {
        this.rating = rating;
    }
}
