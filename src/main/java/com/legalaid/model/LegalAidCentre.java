package com.legalaid.model;

/**
 * Represents a Legal Services Authority / aid centre listing.
 * Sample/placeholder data is clearly labelled in the controller.
 * Later replace with a JPA entity backed by MySQL.
 */
public class LegalAidCentre {
    private String name;
    private String type;       // NALSA / SLSA / DLSA / Taluk
    private String state;
    private String district;
    private String address;
    private String phone;
    private String email;
    private String website;
    private String timings;
    private boolean sample;    // true = placeholder/sample listing

    public LegalAidCentre() {}

    public LegalAidCentre(String name, String type, String state, String district,
                          String address, String phone, String email, String website,
                          String timings, boolean sample) {
        this.name = name;
        this.type = type;
        this.state = state;
        this.district = district;
        this.address = address;
        this.phone = phone;
        this.email = email;
        this.website = website;
        this.timings = timings;
        this.sample = sample;
    }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
    public String getState() { return state; }
    public void setState(String state) { this.state = state; }
    public String getDistrict() { return district; }
    public void setDistrict(String district) { this.district = district; }
    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getWebsite() { return website; }
    public void setWebsite(String website) { this.website = website; }
    public String getTimings() { return timings; }
    public void setTimings(String timings) { this.timings = timings; }
    public boolean isSample() { return sample; }
    public void setSample(boolean sample) { this.sample = sample; }
}
