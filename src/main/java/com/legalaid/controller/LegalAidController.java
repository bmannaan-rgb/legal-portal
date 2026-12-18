package com.legalaid.controller;

import com.legalaid.service.DataService;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

/**
 * Controller for the Free Legal Aid page.
 * Directory data is sample/placeholder; real data can come from a repository later.
 */
@Controller
public class LegalAidController {

    private final DataService dataService;

    public LegalAidController(DataService dataService) {
        this.dataService = dataService;
    }

    @GetMapping("/legal-aid")
    public String legalAid(Model model) {
        model.addAttribute("centres", dataService.getLegalAidCentres());
        model.addAttribute("pageTitle", "Free Legal Aid");
        model.addAttribute("activePage", "legal-aid");
        return "legal-aid";
    }
}
