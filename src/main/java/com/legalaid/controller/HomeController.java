package com.legalaid.controller;

import com.legalaid.service.DataService;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

/**
 * Controller for the home page and general pages.
 * All data comes from DataService (in-memory sample data).
 * To use a real database later, inject repositories here instead of DataService.
 */
@Controller
public class HomeController {

    private final DataService dataService;

    public HomeController(DataService dataService) {
        this.dataService = dataService;
    }

    @GetMapping({"/", "/home"})
    public String home(Model model) {
        // Featured rights for the home page (first 4)
        model.addAttribute("featuredRights", dataService.getAllRights().stream().limit(4).toList());
        // A few FAQs for the home preview
        model.addAttribute("faqs", dataService.getFaqs().stream().limit(4).toList());
        // Categories for the search dropdown
        model.addAttribute("categories", dataService.getRightCategories());
        // Resources preview
        model.addAttribute("resources", dataService.getResources().stream().limit(3).toList());
        model.addAttribute("pageTitle", "Home");
        model.addAttribute("activePage", "home");
        return "index";
    }

    @GetMapping("/about")
    public String about(Model model) {
        model.addAttribute("pageTitle", "About & Contact");
        model.addAttribute("activePage", "about");
        return "about";
    }
}
