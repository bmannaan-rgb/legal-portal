package com.legalaid.controller;

import com.legalaid.service.DataService;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

/**
 * Controller for Complaint Procedures, Resources, and FAQ pages.
 */
@Controller
public class ResourceController {

    private final DataService dataService;

    public ResourceController(DataService dataService) {
        this.dataService = dataService;
    }

    @GetMapping("/complaints")
    public String complaints(Model model) {
        model.addAttribute("guides", dataService.getComplaintGuides());
        model.addAttribute("pageTitle", "Complaint Procedures");
        model.addAttribute("activePage", "complaints");
        return "complaints";
    }

    @GetMapping("/resources")
    public String resources(Model model) {
        model.addAttribute("resources", dataService.getResources());
        model.addAttribute("pageTitle", "Legal Resources & Contacts");
        model.addAttribute("activePage", "resources");
        return "resources";
    }

    @GetMapping("/faq")
    public String faq(Model model) {
        model.addAttribute("faqs", dataService.getFaqs());
        model.addAttribute("pageTitle", "Frequently Asked Questions");
        model.addAttribute("activePage", "faq");
        return "faq";
    }
}
