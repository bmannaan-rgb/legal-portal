package com.legalaid.model;

/**
 * Represents a legal right / awareness topic shown on the "Know Your Rights" pages.
 * Later this can become a JPA @Entity mapped to a MySQL table.
 */
public class Right {
    private String id;
    private String title;
    private String category;       // e.g. Fundamental, Consumer, Women's
    private String summary;
    private String whatIsIt;
    private String whyItMatters;
    private String simpleExplanation;
    private String whoIsProtected;
    private String relevantLaw;    // Only verified, well-known references
    private String example;
    private String whatYouCanDo;
    private String officialSourceName;
    private String officialSourceUrl;
    private String icon;           // Font Awesome class

    public Right() {}

    public Right(String id, String title, String category, String summary,
                 String whatIsIt, String whyItMatters, String simpleExplanation,
                 String whoIsProtected, String relevantLaw, String example,
                 String whatYouCanDo, String officialSourceName, String officialSourceUrl, String icon) {
        this.id = id;
        this.title = title;
        this.category = category;
        this.summary = summary;
        this.whatIsIt = whatIsIt;
        this.whyItMatters = whyItMatters;
        this.simpleExplanation = simpleExplanation;
        this.whoIsProtected = whoIsProtected;
        this.relevantLaw = relevantLaw;
        this.example = example;
        this.whatYouCanDo = whatYouCanDo;
        this.officialSourceName = officialSourceName;
        this.officialSourceUrl = officialSourceUrl;
        this.icon = icon;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public String getSummary() { return summary; }
    public void setSummary(String summary) { this.summary = summary; }
    public String getWhatIsIt() { return whatIsIt; }
    public void setWhatIsIt(String whatIsIt) { this.whatIsIt = whatIsIt; }
    public String getWhyItMatters() { return whyItMatters; }
    public void setWhyItMatters(String whyItMatters) { this.whyItMatters = whyItMatters; }
    public String getSimpleExplanation() { return simpleExplanation; }
    public void setSimpleExplanation(String simpleExplanation) { this.simpleExplanation = simpleExplanation; }
    public String getWhoIsProtected() { return whoIsProtected; }
    public void setWhoIsProtected(String whoIsProtected) { this.whoIsProtected = whoIsProtected; }
    public String getRelevantLaw() { return relevantLaw; }
    public void setRelevantLaw(String relevantLaw) { this.relevantLaw = relevantLaw; }
    public String getExample() { return example; }
    public void setExample(String example) { this.example = example; }
    public String getWhatYouCanDo() { return whatYouCanDo; }
    public void setWhatYouCanDo(String whatYouCanDo) { this.whatYouCanDo = whatYouCanDo; }
    public String getOfficialSourceName() { return officialSourceName; }
    public void setOfficialSourceName(String officialSourceName) { this.officialSourceName = officialSourceName; }
    public String getOfficialSourceUrl() { return officialSourceUrl; }
    public void setOfficialSourceUrl(String officialSourceUrl) { this.officialSourceUrl = officialSourceUrl; }
    public String getIcon() { return icon; }
    public void setIcon(String icon) { this.icon = icon; }
}
