package com.santelog.data.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

@Embeddable
public class SoapContent {

    @Column(length = 2000)
    private String subjective;

    @Column(length = 2000)
    private String objective;

    @Column(length = 2000)
    private String assessment;

    @Column(length = 2000)
    private String plan;

    public SoapContent() {}

    public SoapContent(String subjective, String objective, String assessment, String plan) {
        this.subjective = subjective;
        this.objective = objective;
        this.assessment = assessment;
        this.plan = plan;
    }

    public String getSubjective() { return subjective; }
    public void setSubjective(String subjective) { this.subjective = subjective; }
    public String getObjective() { return objective; }
    public void setObjective(String objective) { this.objective = objective; }
    public String getAssessment() { return assessment; }
    public void setAssessment(String assessment) { this.assessment = assessment; }
    public String getPlan() { return plan; }
    public void setPlan(String plan) { this.plan = plan; }
}
