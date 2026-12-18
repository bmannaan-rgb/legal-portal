package com.legalaid.controller;

import jakarta.servlet.RequestDispatcher;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.boot.web.servlet.error.ErrorController;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;

/**
 * Friendly custom error pages (404 / 500 / general).
 */
@Controller
public class CustomErrorController implements ErrorController {

    @RequestMapping("/error")
    public String handleError(HttpServletRequest request, Model model) {
        Object status = request.getAttribute(RequestDispatcher.ERROR_STATUS_CODE);
        int statusCode = 500;
        if (status != null) {
            try {
                statusCode = Integer.parseInt(status.toString());
            } catch (NumberFormatException ignored) { }
        }
        model.addAttribute("statusCode", statusCode);
        model.addAttribute("pageTitle", statusCode == 404 ? "Page Not Found" : "Something Went Wrong");
        model.addAttribute("activePage", "");
        if (statusCode == 404) {
            return "error-404";
        }
        return "error";
    }

    @GetMapping("/404")
    public String notFound(Model model) {
        model.addAttribute("statusCode", 404);
        model.addAttribute("pageTitle", "Page Not Found");
        model.addAttribute("activePage", "");
        return "error-404";
    }
}
