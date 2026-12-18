package com.legalaid.model;

import java.util.List;

/**
 * A complaint procedure guide for a specific issue type.
 * Steps are general and point to official sources; unverified details are marked as placeholders.
 */
public class ComplaintGuide {
    private String id;
    private String title;
    private String icon;
    private String summary;
    private List<Step> steps;
    private List<String> checklist;
    private String officialPortalName;
    private String officialPortalUrl;

    public ComplaintGuide() {}

    public ComplaintGuide(String id, String title, String icon, String summary,
                          List<Step> steps, List<String> checklist,
                          String officialPortalName, String officialPortalUrl) {
        this.id = id;
        this.title = title;
        this.icon = icon;
        this.summary = summary;
        this.steps = steps;
        this.checklist = checklist;
        this.officialPortalName = officialPortalName;
        this.officialPortalUrl = officialPortalUrl;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getIcon() { return icon; }
    public void setIcon(String icon) { this.icon = icon; }
    public String getSummary() { return summary; }
    public void setSummary(String summary) { this.summary = summary; }
    public List<Step> getSteps() { return steps; }
    public void setSteps(List<Step> steps) { this.steps = steps; }
    public List<String> getChecklist() { return checklist; }
    public void setChecklist(List<String> checklist) { this.checklist = checklist; }
    public String getOfficialPortalName() { return officialPortalName; }
    public void setOfficialPortalName(String officialPortalName) { this.officialPortalName = officialPortalName; }
    public String getOfficialPortalUrl() { return officialPortalUrl; }
    public void setOfficialPortalUrl(String officialPortalUrl) { this.officialPortalUrl = officialPortalUrl; }

    /** A single step in the complaint procedure. */
    public static class Step {
        private String heading;
        private String detail;

        public Step() {}
        public Step(String heading, String detail) {
            this.heading = heading;
            this.detail = detail;
        }
        public String getHeading() { return heading; }
        public void setHeading(String heading) { this.heading = heading; }
        public String getDetail() { return detail; }
        public void setDetail(String detail) { this.detail = detail; }
    }
}
