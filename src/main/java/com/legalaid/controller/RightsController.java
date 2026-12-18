package com.legalaid.controller;

import com.legalaid.model.Right;
import com.legalaid.service.DataService;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;

/**
 * Controller for "Know Your Rights" listing and detail pages.
 */
@Controller
public class RightsController {

    private final DataService dataService;

    public RightsController(DataService dataService) {
        this.dataService = dataService;
    }

    @GetMapping("/rights")
    public String rights(@RequestParam(value = "category", required = false) String category,
                         @RequestParam(value = "q", required = false) String q,
                         Model model) {
        model.addAttribute("rights", dataService.getAllRights());
        model.addAttribute("categories", dataService.getRightCategories());
        model.addAttribute("selectedCategory", category == null ? "All" : category);
        model.addAttribute("searchQuery", q == null ? "" : q);
        model.addAttribute("pageTitle", "Know Your Rights");
        model.addAttribute("activePage", "rights");
        return "rights";
    }

    @GetMapping("/rights/{id}")
    public String rightDetail(@PathVariable("id") String id, Model model) {
        Right right = dataService.getRightById(id);
        if (right == null) {
            // Let the custom error handling show a friendly 404
            return "forward:/404";
        }
        model.addAttribute("right", right);
        // Related rights: same category, excluding current
        model.addAttribute("relatedRights", dataService.getAllRights().stream()
                .filter(r -> r.getCategory().equals(right.getCategory()) && !r.getId().equals(right.getId()))
                .limit(3)
                .toList());
        model.addAttribute("pageTitle", right.getTitle());
        model.addAttribute("activePage", "rights");
        return "right-detail";
    }
}
