package com.SekharInfo.dto;

import java.time.LocalDate;

public class EventDailyTrendResponse {

    private LocalDate date;
    private int registered;
    private int checkedIn;

    public EventDailyTrendResponse(
            LocalDate date,
            int registered,
            int checkedIn
    ) {
        this.date = date;
        this.registered = registered;
        this.checkedIn = checkedIn;
    }

    public LocalDate getDate() {
        return date;
    }

    public int getRegistered() {
        return registered;
    }

    public int getCheckedIn() {
        return checkedIn;
    }
}
