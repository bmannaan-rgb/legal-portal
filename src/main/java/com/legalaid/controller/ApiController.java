package com.legalaid.controller;

import com.legalaid.model.*;
import com.legalaid.service.DataService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;
import java.util.stream.Collectors;

/**
 * REST API for the standalone frontend (index.html).
 * Exposes the same in-memory data used by the Thymeleaf pages.
 */
@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class ApiController {

    private final DataService dataService;

    public ApiController(DataService dataService) {
        this.dataService = dataService;
    }

    @GetMapping("/health")
    public Map<String, Object> health() {
        Map<String, Object> map = new LinkedHashMap<>();
        map.put("status", "ok");
        map.put("service", "Legal Aid & Rights Awareness Portal");
        map.put("timestamp", System.currentTimeMillis());
        return map;
    }

    @GetMapping("/rights")
    public List<Right> rights(@RequestParam(value = "category", required = false) String category,
                              @RequestParam(value = "q", required = false) String q) {
        List<Right> all = dataService.getAllRights();
        return all.stream()
                .filter(r -> category == null || category.isBlank() || "All".equalsIgnoreCase(category)
                        || r.getCategory().equalsIgnoreCase(category))
                .filter(r -> {
                    if (q == null || q.isBlank()) return true;
                    String needle = q.toLowerCase(Locale.ROOT);
                    return (r.getTitle() + " " + r.getSummary() + " " + r.getCategory() + " " + r.getWhatIsIt() + " " + r.getSimpleExplanation())
                            .toLowerCase(Locale.ROOT).contains(needle);
                })
                .collect(Collectors.toList());
    }

    @GetMapping("/rights/categories")
    public List<String> rightCategories() {
        return dataService.getRightCategories();
    }

    @GetMapping("/rights/{id}")
    public ResponseEntity<Right> rightById(@PathVariable String id) {
        Right r = dataService.getRightById(id);
        if (r == null) return ResponseEntity.notFound().build();
        return ResponseEntity.ok(r);
    }

    @GetMapping("/legal-aid")
    public List<LegalAidCentre> legalAid(@RequestParam(value = "state", required = false) String state,
                                         @RequestParam(value = "district", required = false) String district,
                                         @RequestParam(value = "type", required = false) String type,
                                         @RequestParam(value = "q", required = false) String q) {
        return dataService.getLegalAidCentres().stream()
                .filter(c -> state == null || state.isBlank() || "All".equalsIgnoreCase(state) || c.getState().equalsIgnoreCase(state))
                .filter(c -> district == null || district.isBlank() || "All".equalsIgnoreCase(district) || c.getDistrict().equalsIgnoreCase(district))
                .filter(c -> type == null || type.isBlank() || "All".equalsIgnoreCase(type) || c.getType().equalsIgnoreCase(type))
                .filter(c -> {
                    if (q == null || q.isBlank()) return true;
                    String needle = q.toLowerCase(Locale.ROOT);
                    return (c.getName() + " " + c.getState() + " " + c.getDistrict() + " " + c.getAddress() + " " + c.getType())
                            .toLowerCase(Locale.ROOT).contains(needle);
                })
                .collect(Collectors.toList());
    }

    @GetMapping("/resources")
    public List<ResourceLink> resources(@RequestParam(value = "category", required = false) String category,
                                        @RequestParam(value = "q", required = false) String q) {
        return dataService.getResources().stream()
                .filter(r -> category == null || category.isBlank() || "All".equalsIgnoreCase(category)
                        || r.getCategory().equalsIgnoreCase(category))
                .filter(r -> {
                    if (q == null || q.isBlank()) return true;
                    String needle = q.toLowerCase(Locale.ROOT);
                    return (r.getTitle() + " " + r.getDescription() + " " + r.getCategory())
                            .toLowerCase(Locale.ROOT).contains(needle);
                })
                .collect(Collectors.toList());
    }

    @GetMapping("/faqs")
    public List<FaqItem> faqs() {
        return dataService.getFaqs();
    }

    @GetMapping("/complaints")
    public List<ComplaintGuide> complaints() {
        return dataService.getComplaintGuides();
    }

    @GetMapping("/quiz")
    public Map<String, Object> quiz(@RequestParam(value = "category", required = false, defaultValue = "All") String category) {
        Map<String, Object> map = new LinkedHashMap<>();
        map.put("category", category);
        map.put("categories", dataService.getQuizCategories());
        map.put("questions", dataService.getQuizQuestions(category));
        return map;
    }

    @GetMapping("/search")
    public Map<String, Object> search(@RequestParam(value = "q", required = false, defaultValue = "") String q) {
        String needle = q.toLowerCase(Locale.ROOT).trim();
        Map<String, Object> out = new LinkedHashMap<>();
        out.put("query", q);

        List<Map<String, Object>> results = new ArrayList<>();
        if (!needle.isEmpty()) {
            for (Right r : dataService.getAllRights()) {
                String hay = (r.getTitle() + " " + r.getSummary() + " " + r.getCategory() + " " + r.getSimpleExplanation()).toLowerCase(Locale.ROOT);
                if (hay.contains(needle)) {
                    results.add(result("Right", r.getTitle(), r.getSummary(), "right:" + r.getId(), r.getCategory()));
                }
            }
            for (LegalAidCentre c : dataService.getLegalAidCentres()) {
                String hay = (c.getName() + " " + c.getState() + " " + c.getDistrict() + " " + c.getType()).toLowerCase(Locale.ROOT);
                if (hay.contains(needle)) {
                    results.add(result("Legal Aid", c.getName(), c.getType() + " - " + c.getDistrict() + ", " + c.getState(), "legal-aid", c.getType()));
                }
            }
            for (ResourceLink r : dataService.getResources()) {
                String hay = (r.getTitle() + " " + r.getDescription() + " " + r.getCategory()).toLowerCase(Locale.ROOT);
                if (hay.contains(needle)) {
                    results.add(result("Resource", r.getTitle(), r.getDescription(), r.getUrl(), r.getCategory()));
                }
            }
            for (FaqItem f : dataService.getFaqs()) {
                String hay = (f.getQuestion() + " " + f.getAnswer()).toLowerCase(Locale.ROOT);
                if (hay.contains(needle)) {
                    results.add(result("FAQ", f.getQuestion(), f.getAnswer(), "faq", "FAQ"));
                }
            }
            for (ComplaintGuide g : dataService.getComplaintGuides()) {
                String hay = (g.getTitle() + " " + g.getSummary()).toLowerCase(Locale.ROOT);
                if (hay.contains(needle)) {
                    results.add(result("Complaint Guide", g.getTitle(), g.getSummary(), "complaints:" + g.getId(), "Complaints"));
                }
            }
        }
        out.put("count", results.size());
        out.put("results", results);
        return out;
    }

    /**
     * Simple rule-based chatbot endpoint. No AI, no external API.
     * Uses keyword matching against portal data.
     */
    @PostMapping("/chat")
    public Map<String, Object> chat(@RequestBody Map<String, String> body) {
        String message = body == null ? "" : String.valueOf(body.getOrDefault("message", ""));
        String reply = buildChatReply(message);
        Map<String, Object> out = new LinkedHashMap<>();
        out.put("reply", reply);
        out.put("source", "rule-based-demo");
        return out;
    }

    @GetMapping("/chat/suggestions")
    public List<String> chatSuggestions() {
        return Arrays.asList(
                "What is free legal aid?",
                "What are fundamental rights?",
                "How do I file a consumer complaint?",
                "How to report cybercrime?",
                "Legal aid in Karnataka"
        );
    }

    private Map<String, Object> result(String type, String title, String snippet, String target, String category) {
        Map<String, Object> m = new LinkedHashMap<>();
        m.put("type", type);
        m.put("title", title);
        m.put("snippet", snippet);
        m.put("target", target);
        m.put("category", category);
        return m;
    }

    private String buildChatReply(String raw) {
        String q = raw == null ? "" : raw.toLowerCase(Locale.ROOT).trim();
        if (q.isEmpty()) return "Please type a question so I can help.";

        if (containsAny(q, "hello", "hi", "hey", "namaste")) {
            return "Hello! I'm the Legal Awareness Assistant (demo). I can share general information about legal rights, free legal aid, and complaint procedures in India. How can I help you today?";
        }
        if (containsAny(q, "free legal aid", "legal aid", "nalsa", "slsa", "dlsa", "free lawyer", "legal services")) {
            return "Free legal aid means free legal services for eligible persons under the Legal Services Authorities Act, 1987. Legal Services Authorities (NALSA/SLSA/DLSA/Taluk Committees) may provide legal advice, representation, and other help.\n\nEligibility is determined by the concerned Legal Services Authority (this portal does not decide eligibility). You can learn more on the Free Legal Aid page or visit https://nalsa.gov.in/.";
        }
        if (containsAny(q, "fundamental right", "fundamental rights", "constitution", "article 21", "article 14", "equality", "right to life")) {
            return "Fundamental Rights are basic rights guaranteed by the Constitution of India (Part III). Examples include the Right to Equality (Articles 14-18) and the Right to Life and Personal Liberty (Article 21).\n\nYou can explore these in the 'Know Your Rights' section, or read the official text on India Code: https://www.indiacode.nic.in/.";
        }
        if (containsAny(q, "consumer", "refund", "defective", "product", "seller")) {
            return "For a consumer problem (defective product or deficient service), keep your bill/invoice and records. You can first contact the seller/service provider. You may also use the National Consumer Helpline (https://consumerhelpline.gov.in/).\n\nFor formal disputes, Consumer Commissions exist under the Consumer Protection Act, 2019. See the Complaint Procedures section for a step-by-step guide. (General information only.)";
        }
        if (containsAny(q, "women", "domestic violence", "harassment", "woman", "181")) {
            return "If someone is in immediate danger, call 112. For women in distress, 181 is widely listed as the Women Helpline (verify on official sources).\n\nWomen are also eligible for free legal services under the Legal Services Authorities Act, 1987 (eligibility determined by the authority). See the Women's rights and complaint guide for general guidance.";
        }
        if (containsAny(q, "cyber", "online fraud", "scam", "hacked", "phishing", "1930", "cybercrime")) {
            return "For cybercrime, preserve evidence (screenshots, transaction IDs, messages). Report at the National Cyber Crime Reporting Portal: https://cybercrime.gov.in/.\n\nFor financial cyber fraud, 1930 is commonly listed as the helpline (verify on the official portal). Act quickly and also inform your bank.";
        }
        if (containsAny(q, "karnataka", "kslsa", "bhatkal", "uttara kannada", "dakshina kannada", "near me")) {
            return "For legal aid in Karnataka, you can contact the Karnataka State Legal Services Authority (KSLSA): https://karnataka.nalsa.gov.in/.\n\nTo find the nearest District/Taluk Legal Services office, check the official KSLSA/NALSA websites for the latest contact details. The Free Legal Aid section also has a directory with official links.";
        }
        if (containsAny(q, "arrest", "police", "fir", "detained", "custody")) {
            return "An arrested person has important safeguards (for example, under Articles 21 and 22 of the Constitution). In general, a person should be informed of grounds of arrest and has the right to consult a lawyer.\n\nFor emergencies call 112. For free legal aid guidance, contact a Legal Services Authority. This is general information only.";
        }
        if (containsAny(q, "labour", "worker", "wages", "salary", "employer", "unpaid")) {
            return "For unpaid wages or labour issues, keep records (appointment letter, wage slips, attendance, bank statements). You can raise the issue with the employer in writing and approach the appropriate Labour Office/authority.\n\nSee the Complaint Procedures (Labour) section for general steps. For legal aid, contact your DLSA/SLSA.";
        }
        if (containsAny(q, "senior", "elderly", "parents", "maintenance")) {
            return "Senior citizens and parents can seek maintenance and protection under the Maintenance and Welfare of Parents and Senior Citizens Act, 2007 (official text on India Code).\n\nFor local procedure, contact the designated authority in your area or a Legal Services Authority for guidance.";
        }
        if (containsAny(q, "quiz", "test")) {
            return "You can take the Awareness Quiz to test your knowledge of basic legal rights. It includes categories like Fundamental Rights, Consumer, Women's Rights, Cybercrime, and Legal Aid. Open the Quiz section from the menu.";
        }
        if (containsAny(q, "contact", "phone", "helpline", "number", "call")) {
            return "Important helplines (verify on official sites): 112 (Emergency), 181 (Women Helpline), 1930 (Cyber Crime - financial fraud), 15100 (NALSA).\n\nFor legal aid contacts, visit NALSA (https://nalsa.gov.in/) or your State Legal Services Authority website.";
        }
        if (containsAny(q, "eligibility", "eligible", "qualify")) {
            return "Eligibility for free legal aid depends on the category and criteria under the Legal Services Authorities Act, 1987 (e.g., women, children, SC/ST, persons with disabilities, and others listed in Section 12).\n\nThis portal cannot decide eligibility. Please contact the concerned Legal Services Authority (DLSA/SLSA) for confirmation.";
        }
        if (containsAny(q, "how to file", "file complaint", "complain", "complaint")) {
            return "There are step-by-step complaint guides for Consumer, Women/Domestic Violence support, Labour, Cybercrime, and General/Police matters. Open the 'Complaint Procedures' section to see the steps, a checklist, and official portals.\n\nNote: procedures and timelines can vary - always verify on the official website.";
        }
        if (containsAny(q, "thank", "thanks")) {
            return "You're welcome! If you have another question about legal rights or free legal aid, feel free to ask. For official information, you can also visit https://nalsa.gov.in/.";
        }

        // Try to find a matching right by keyword
        for (Right r : dataService.getAllRights()) {
            String hay = (r.getTitle() + " " + r.getCategory() + " " + r.getSummary()).toLowerCase(Locale.ROOT);
            for (String token : q.split("\\s+")) {
                if (token.length() > 4 && hay.contains(token)) {
                    return "I found a related topic: " + r.getTitle() + ".\n\n" + r.getSummary() + "\n\nYou can read more in the Know Your Rights section. (General information only, not legal advice.)";
                }
            }
        }

        return "I can help with general information about legal rights, free legal aid, consumer complaints, cybercrime reporting, and helplines.\n\nTry asking: \"What is free legal aid?\", \"What are fundamental rights?\", or \"How do I report cybercrime?\" For official details, visit https://nalsa.gov.in/ or https://www.indiacode.nic.in/.";
    }

    private boolean containsAny(String q, String... keywords) {
        for (String k : keywords) {
            if (q.contains(k)) return true;
        }
        return false;
    }
}
