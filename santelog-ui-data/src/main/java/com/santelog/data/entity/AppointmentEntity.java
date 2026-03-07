package com.santelog.data.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "appointments")
public class AppointmentEntity {

    @Id
    private String id;
    private String patientId;
    private String doctorId;
    private String date;

    @Embedded
    private TimeSlot time;

    private String type;
    private String status;
    private String reason;

    @Column(length = 1000)
    private String notes;

    private String location;

    public AppointmentEntity() {}

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getPatientId() { return patientId; }
    public void setPatientId(String patientId) { this.patientId = patientId; }
    public String getDoctorId() { return doctorId; }
    public void setDoctorId(String doctorId) { this.doctorId = doctorId; }
    public String getDate() { return date; }
    public void setDate(String date) { this.date = date; }
    public TimeSlot getTime() { return time; }
    public void setTime(TimeSlot time) { this.time = time; }
    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public String getReason() { return reason; }
    public void setReason(String reason) { this.reason = reason; }
    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }
}
