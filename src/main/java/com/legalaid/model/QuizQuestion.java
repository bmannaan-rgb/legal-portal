package com.legalaid.model;

import java.util.List;

/**
 * A single quiz question. Options are a fixed list of 4 choices.
 * correctIndex is 0-based. Content is limited to well-known, verifiable basics.
 */
public class QuizQuestion {
    private int id;
    private String category;
    private String difficulty; // Beginner / Intermediate
    private String question;
    private List<String> options;
    private int correctIndex;
    private String explanation;

    public QuizQuestion() {}

    public QuizQuestion(int id, String category, String difficulty, String question,
                        List<String> options, int correctIndex, String explanation) {
        this.id = id;
        this.category = category;
        this.difficulty = difficulty;
        this.question = question;
        this.options = options;
        this.correctIndex = correctIndex;
        this.explanation = explanation;
    }

    public int getId() { return id; }
    public void setId(int id) { this.id = id; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public String getDifficulty() { return difficulty; }
    public void setDifficulty(String difficulty) { this.difficulty = difficulty; }
    public String getQuestion() { return question; }
    public void setQuestion(String question) { this.question = question; }
    public List<String> getOptions() { return options; }
    public void setOptions(List<String> options) { this.options = options; }
    public int getCorrectIndex() { return correctIndex; }
    public void setCorrectIndex(int correctIndex) { this.correctIndex = correctIndex; }
    public String getExplanation() { return explanation; }
    public void setExplanation(String explanation) { this.explanation = explanation; }
}
