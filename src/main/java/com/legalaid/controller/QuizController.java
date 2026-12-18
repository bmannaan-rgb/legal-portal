package com.legalaid.controller;

import com.legalaid.model.QuizQuestion;
import com.legalaid.service.DataService;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;

import java.util.List;

/**
 * Controller for the Awareness Quiz.
 * Questions are served as data for the front-end quiz engine (quiz.js).
 * The result page is rendered client-side based on URL params / sessionStorage,
 * but we also provide a server route so the page works with Thymeleaf layout.
 */
@Controller
public class QuizController {

    private final DataService dataService;

    public QuizController(DataService dataService) {
        this.dataService = dataService;
    }

    @GetMapping("/quiz")
    public String quiz(@RequestParam(value = "category", required = false, defaultValue = "All") String category,
                       Model model) {
        List<QuizQuestion> questions = dataService.getQuizQuestions(category);
        // Pass questions as a model attribute. The template will serialize them to JS.
        model.addAttribute("questions", questions);
        model.addAttribute("categories", dataService.getQuizCategories());
        model.addAttribute("selectedCategory", category);
        model.addAttribute("pageTitle", "Awareness Quiz");
        model.addAttribute("activePage", "quiz");
        return "quiz";
    }

    @GetMapping("/quiz-result")
    public String quizResult(Model model) {
        // The actual score/review is rendered by quiz.js from sessionStorage.
        // This route exists so the result page has a proper URL and layout.
        // 'result' attribute is included for template/backend consistency (can be populated server-side later).
        model.addAttribute("result", null);
        model.addAttribute("pageTitle", "Quiz Result");
        model.addAttribute("activePage", "quiz");
        return "quiz-result";
    }
}
