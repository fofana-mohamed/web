package com.santelog.data.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "clinical_notes")
public class ClinicalNoteEntity {

    @Id
    private String id;
    private String patientId;
    private String doctorId;
    private String appointmentId;
    private String date;
    private String type;
    private String title;

    @Embedded
    private SoapContent content;

    private boolean signed;

    public ClinicalNoteEntity() {}

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getPatientId() { return patientId; }
    public void setPatientId(String patientId) { this.patientId = patientId; }
    public String getDoctorId() { return doctorId; }
    public void setDoctorId(String doctorId) { this.doctorId = doctorId; }
    public String getAppointmentId() { return appointmentId; }
    public void setAppointmentId(String appointmentId) { this.appointmentId = appointmentId; }
    public String getDate() { return date; }
    public void setDate(String date) { this.date = date; }
    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public SoapContent getContent() { return content; }
    public void setContent(SoapContent content) { this.content = content; }
    public boolean isSigned() { return signed; }
    public void setSigned(boolean signed) { this.signed = signed; }
}
