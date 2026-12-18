package com.legalaid.model;

/**
 * An official resource (website, guideline, form) shown on the Resources page.
 */
public class ResourceLink {
    private String title;
    private String category;    // Official Websites / Guidelines / Forms
    private String typeBadge;   // Link / PDF / Form
    private String description;
    private String url;
    private String icon;

    public ResourceLink() {}

    public ResourceLink(String title, String category, String typeBadge,
                        String description, String url, String icon) {
        this.title = title;
        this.category = category;
        this.typeBadge = typeBadge;
        this.description = description;
        this.url = url;
        this.icon = icon;
    }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public String getTypeBadge() { return typeBadge; }
    public void setTypeBadge(String typeBadge) { this.typeBadge = typeBadge; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getUrl() { return url; }
    public void setUrl(String url) { this.url = url; }
    public String getIcon() { return icon; }
    public void setIcon(String icon) { this.icon = icon; }
}
