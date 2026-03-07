package com.santelog.data.entity;

import jakarta.persistence.Embeddable;

@Embeddable
public class TimeSlot {

    private String startTime;
    private String endTime;

    public TimeSlot() {}

    public TimeSlot(String startTime, String endTime) {
        this.startTime = startTime;
        this.endTime = endTime;
    }

    public String getStartTime() { return startTime; }
    public void setStartTime(String startTime) { this.startTime = startTime; }
    public String getEndTime() { return endTime; }
    public void setEndTime(String endTime) { this.endTime = endTime; }
}
