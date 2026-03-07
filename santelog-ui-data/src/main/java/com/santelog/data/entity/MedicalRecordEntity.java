package com.santelog.data.entity;

import jakarta.persistence.*;
import java.util.Map;

@Entity
@Table(name = "medical_records")
public class MedicalRecordEntity {

    @Id
    private String id;
    private String patientId;
    private String category;
    private String title;
    private String date;
    private String provider;

    @Column(length = 1000)
    private String summary;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "medical_record_details", joinColumns = @JoinColumn(name = "record_id"))
    @MapKeyColumn(name = "detail_key")
    @Column(name = "detail_value", length = 500)
    private Map<String, String> details;

    public MedicalRecordEntity() {}

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getPatientId() { return patientId; }
    public void setPatientId(String patientId) { this.patientId = patientId; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getDate() { return date; }
    public void setDate(String date) { this.date = date; }
    public String getProvider() { return provider; }
    public void setProvider(String provider) { this.provider = provider; }
    public String getSummary() { return summary; }
    public void setSummary(String summary) { this.summary = summary; }
    public Map<String, String> getDetails() { return details; }
    public void setDetails(Map<String, String> details) { this.details = details; }
}
