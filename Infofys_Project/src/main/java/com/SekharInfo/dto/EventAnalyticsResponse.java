package com.SekharInfo.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class EventAnalyticsResponse {

    private int registered;
    private int checkedIn;
    private int remaining;
}
