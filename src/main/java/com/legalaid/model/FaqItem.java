package com.legalaid.model;

/**
 * A frequently asked question shown on the FAQ page and previews.
 */
public class FaqItem {
    private String question;
    private String answer;
    private String category; // general, aid, complaints etc.

    public FaqItem() {}

    public FaqItem(String question, String answer, String category) {
        this.question = question;
        this.answer = answer;
        this.category = category;
    }

    public String getQuestion() { return question; }
    public void setQuestion(String question) { this.question = question; }
    public String getAnswer() { return answer; }
    public void setAnswer(String answer) { this.answer = answer; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
}
