package com.santelog.data.entity;

import jakarta.persistence.Embeddable;

@Embeddable
public class Insurance {

    private String provider;
    private String planName;
    private String memberId;
    private String groupNumber;

    public Insurance() {}

    public Insurance(String provider, String planName, String memberId, String groupNumber) {
        this.provider = provider;
        this.planName = planName;
        this.memberId = memberId;
        this.groupNumber = groupNumber;
    }

    public String getProvider() { return provider; }
    public void setProvider(String provider) { this.provider = provider; }
    public String getPlanName() { return planName; }
    public void setPlanName(String planName) { this.planName = planName; }
    public String getMemberId() { return memberId; }
    public void setMemberId(String memberId) { this.memberId = memberId; }
    public String getGroupNumber() { return groupNumber; }
    public void setGroupNumber(String groupNumber) { this.groupNumber = groupNumber; }
}
