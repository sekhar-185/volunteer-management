package com.SekharInfo.model;

import java.io.Serializable;
import java.util.Objects;

public class RegistrationId implements Serializable {

    private String volunteerId;
    private Long eventId;

    public RegistrationId() {}

    public RegistrationId(String volunteerId, Long eventId) {
        this.volunteerId = volunteerId;
        this.eventId = eventId;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof RegistrationId)) return false;
        RegistrationId that = (RegistrationId) o;
        return Objects.equals(volunteerId, that.volunteerId)
                && Objects.equals(eventId, that.eventId);
    }

    @Override
    public int hashCode() {
        return Objects.hash(volunteerId, eventId);
    }
}
