package com.legalaid.service;

import com.legalaid.model.*;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

/**
 * Central place for sample/demo data used by the portal.
 *
 * IMPORTANT: This is NOT a database. It provides in-memory placeholder data so the
 * Thymeleaf templates render without MySQL.
 *
 * HOW TO CONNECT A REAL DATABASE LATER:
 * 1. Add spring-boot-starter-data-jpa and a MySQL driver to pom.xml.
 * 2. Turn models into @Entity classes (add @Id, @GeneratedValue, etc.).
 * 3. Create Repository interfaces (e.g. RightRepository extends JpaRepository<Right, Long>).
 * 4. Replace the methods below with repository.findAll() / findById() calls.
 * 5. The templates and controllers can stay mostly the same because they already
 *    read data from model attributes like ${rights}, ${centres}, ${faqs}, ${resources}.
 */
@Service
public class DataService {

    // ---------------------------------------------------------------------
    // RIGHTS
    // ---------------------------------------------------------------------
    public List<Right> getAllRights() {
        List<Right> list = new ArrayList<>();

        list.add(new Right(
                "right-to-equality",
                "Right to Equality",
                "Fundamental",
                "Every person is equal before the law and entitled to equal protection of the laws.",
                "The Right to Equality means the State must treat people equally and not discriminate unfairly. It is a core promise of the Constitution of India.",
                "It protects dignity and fairness. Without equality before the law, people could be treated unfairly because of religion, caste, sex, or place of birth.",
                "In simple words: the same law applies to everyone. Public places and opportunities should not be denied to someone because of who they are.",
                "All persons in India. Certain provisions focus on citizens (for example, equality of opportunity in public employment).",
                "Constitution of India, Articles 14 to 18 (Right to Equality). See official text on India Code.",
                "If a public office refuses to consider a qualified applicant only because of their caste or religion, that goes against the idea of equality before the law.",
                "Read the official text on India Code. If you believe you faced unlawful discrimination, you can seek guidance from a Legal Services Authority (NALSA/SLSA/DLSA) or approach the appropriate forum. This portal gives general information only.",
                "India Code - Constitution of India",
                "https://www.indiacode.nic.in/handle/123456789/15240",
                "fa-scale-balanced"
        ));

        list.add(new Right(
                "right-to-life",
                "Right to Life and Personal Liberty",
                "Fundamental",
                "No person shall be deprived of life or personal liberty except according to procedure established by law.",
                "This right protects a person's life and personal freedom. It is one of the most important fundamental rights in the Constitution.",
                "It ensures the State cannot take away a person's life or liberty in an arbitrary way. Courts have read it to include living with dignity.",
                "In simple words: your life and personal freedom are protected. Any action against them must follow a fair legal process.",
                "All persons in India (citizens and non-citizens).",
                "Constitution of India, Article 21 (Protection of Life and Personal Liberty). See official text on India Code.",
                "A person cannot be detained or punished without a lawful procedure. Authorities must follow the law when taking action that affects liberty.",
                "If you or someone you know needs legal help, contact a District/State Legal Services Authority. For emergencies call 112. For general information, see official sources.",
                "India Code - Constitution of India",
                "https://www.indiacode.nic.in/handle/123456789/15240",
                "fa-heart-pulse"
        ));

        list.add(new Right(
                "right-to-education",
                "Right to Education (Children)",
                "Children's",
                "Children aged 6 to 14 years have the right to free and compulsory elementary education.",
                "The Constitution provides that the State shall provide free and compulsory education to children of the age of six to fourteen years.",
                "Education helps children grow, stay safe, and build a future. Making it free and compulsory reduces barriers for families.",
                "In simple words: every child between 6 and 14 should be in school, and elementary education should be free.",
                "Children aged 6 to 14 years.",
                "Constitution of India, Article 21A (Right to Education). Also see the Right of Children to Free and Compulsory Education Act, 2009 on India Code.",
                "If a child in the neighbourhood aged 6-14 is not in school, the family can approach the local school or education authorities to seek admission as per rules.",
                "Contact local education authorities or the school. For legal awareness or assistance, you can reach your State/District Legal Services Authority. Verify details on official sites.",
                "India Code - RTE Act, 2009",
                "https://www.indiacode.nic.in/handle/123456789/2086",
                "fa-graduation-cap"
        ));

        list.add(new Right(
                "consumer-rights",
                "Consumer Rights",
                "Consumer",
                "Consumers have the right to be informed, to choose, to be heard, and to seek redressal for unfair trade practices.",
                "Consumer rights protect people who buy goods or services. The Consumer Protection Act, 2019 recognises consumer rights and provides for consumer dispute redressal.",
                "It helps consumers get fair treatment, correct information, and a way to raise complaints when goods or services are defective or services are deficient.",
                "In simple words: when you pay for a product or service, you deserve honest information, fair dealing, and a way to complain if something goes wrong.",
                "Consumers who buy goods or use services for consideration (with some exclusions under the law).",
                "Consumer Protection Act, 2019. See official text on India Code. For filing complaints, see the official consumer portal.",
                "If you buy a phone that turns out defective and the seller refuses to help, you can keep your bill and complaint records and use the official consumer grievance channels.",
                "Keep invoices and records. You may file a complaint through the National Consumer Helpline/consumer portal or approach the appropriate Consumer Commission. Check official sources for the current process.",
                "India Code - Consumer Protection Act, 2019",
                "https://www.indiacode.nic.in/handle/123456789/15256",
                "fa-cart-shopping"
        ));

        list.add(new Right(
                "women-free-legal-aid",
                "Free Legal Aid for Women",
                "Women's",
                "Women are entitled to free legal services under the Legal Services Authorities Act, subject to the Act's provisions.",
                "The Legal Services Authorities Act provides for free legal services to certain categories of persons, including women, to ensure access to justice.",
                "Legal costs can stop people from seeking justice. Free legal aid helps women get legal advice and representation when they qualify under the scheme.",
                "In simple words: if you are a woman and need legal help, you may be eligible for free legal services through Legal Services Authorities.",
                "Women, as a category listed under Section 12 of the Legal Services Authorities Act, 1987 (eligibility is determined by the concerned Legal Services Authority as per the Act).",
                "Legal Services Authorities Act, 1987, Section 12 (criteria for giving legal services). See official text on India Code / NALSA.",
                "A woman facing a family or work-related legal issue can contact the nearest District Legal Services Authority to ask about free legal aid and the application process.",
                "Contact the nearest DLSA/SLSA or visit NALSA's website for guidance. Carry identity and relevant documents. The authority will explain eligibility under the Act.",
                "NALSA - National Legal Services Authority",
                "https://nalsa.gov.in/",
                "fa-hand-holding-heart"
        ));

        list.add(new Right(
                "rights-of-arrested-person",
                "Rights of an Arrested Person",
                "Police & Legal Procedure",
                "An arrested person has important safeguards, including being informed of grounds of arrest and the right to consult a lawyer.",
                "The Constitution and criminal procedure laws provide safeguards for arrested persons. These include protection against arbitrary arrest and detention and the right to legal assistance.",
                "These safeguards prevent misuse of power and protect personal liberty. Knowing them helps people ask for lawful treatment.",
                "In simple words: if someone is arrested, they must be told why, they can contact a lawyer, and they must be produced before a magistrate within the time required by law.",
                "Any person who is arrested or detained.",
                "Constitution of India, Articles 21 and 22. For procedure, see the Code of Criminal Procedure, 1973 and related laws on India Code. (Procedures are subject to applicable law; verify current provisions.)",
                "If a family member is arrested, the family can ask for the grounds of arrest and seek legal help. A Legal Services Authority can provide guidance on free legal aid where applicable.",
                "Stay calm and ask for the reason for arrest. Seek a lawyer. Contact the nearest Legal Services Authority for legal aid information. For emergencies call 112.",
                "India Code - Constitution of India",
                "https://www.indiacode.nic.in/handle/123456789/15240",
                "fa-shield-halved"
        ));

        list.add(new Right(
                "worker-wages",
                "Right to Fair Wages (Workers)",
                "Workers",
                "Workers are entitled to wages as provided by law, including protections under wage-related labour laws.",
                "Indian labour laws set rules about payment of wages and minimum wages in covered employments. The exact rules depend on the law and the type of work.",
                "Fair and timely wages protect workers and their families from exploitation and hardship.",
                "In simple words: employers must pay wages as required by law. If wages are not paid properly, workers can use official complaint channels.",
                "Workers/employees covered under applicable labour laws (coverage depends on the specific law and employment).",
                "See labour laws on India Code (for example, the Code on Wages, 2019). Applicability and rules depend on the situation; verify on official sources.",
                "A worker who is not paid the agreed wages can keep records (attendance, wage slips, messages) and contact the labour office or official grievance portal for guidance.",
                "Keep written records. Contact the appropriate Labour Office or use official labour grievance portals. For legal aid, contact your DLSA/SLSA. Verify procedures on official websites.",
                "India Code - Code on Wages, 2019",
                "https://www.indiacode.nic.in/handle/123456789/13037",
                "fa-briefcase"
        ));

        list.add(new Right(
                "cyber-crime-reporting",
                "Right to Report Cybercrime",
                "Cybercrime",
                "Anyone can report cybercrime through official channels. For financial cyber fraud, the national helpline 1930 is available (verify on official site).",
                "Cybercrime includes offences involving computers, phones, or the internet, such as online fraud, identity theft, and harassment. India has official reporting mechanisms.",
                "Quick reporting can help stop further harm, especially in financial fraud. It also helps authorities take action under the law.",
                "In simple words: if something illegal happens online — like fraud, hacking, or harassment — you can report it using official cybercrime portals or helplines.",
                "Any person affected by or aware of a cybercrime.",
                "Information Technology Act, 2000 (see India Code). For reporting, use the National Cyber Crime Reporting Portal.",
                "If someone loses money to an online scam, they should immediately contact 1930 (financial cyber fraud helpline, verify on official site) and report on the cybercrime portal with transaction details.",
                "Preserve evidence (screenshots, messages, transaction IDs). Report at the National Cyber Crime Reporting Portal. For emergencies call 112. Verify steps on the official portal.",
                "National Cyber Crime Reporting Portal",
                "https://cybercrime.gov.in/",
                "fa-shield-virus"
        ));

        list.add(new Right(
                "senior-citizen-maintenance",
                "Maintenance and Welfare of Senior Citizens",
                "Senior Citizens",
                "Senior citizens and parents can seek maintenance and protection under the Maintenance and Welfare of Parents and Senior Citizens Act, 2007.",
                "The Act provides a legal mechanism for senior citizens and parents to claim maintenance from children/relatives in certain cases, and for their welfare and protection.",
                "It supports dignity and security for older persons, especially when they are unable to maintain themselves.",
                "In simple words: if a senior citizen or parent is not being supported, they can apply for maintenance through the prescribed authorities under this law.",
                "Parents and senior citizens (as defined in the Act).",
                "Maintenance and Welfare of Parents and Senior Citizens Act, 2007. See official text on India Code.",
                "A senior citizen who is not receiving basic support can approach the concerned Maintenance Tribunal/authority as per the Act and local procedure.",
                "Collect identity/age proof and details of the situation. Contact the local authority designated under the Act or a Legal Services Authority for guidance. Verify local procedure on official sources.",
                "India Code - MWPSC Act, 2007",
                "https://www.indiacode.nic.in/handle/123456789/2022",
                "fa-person-cane"
        ));

        return list;
    }

    public Right getRightById(String id) {
        return getAllRights().stream()
                .filter(r -> r.getId().equalsIgnoreCase(id))
                .findFirst()
                .orElse(null);
    }

    public List<String> getRightCategories() {
        return Arrays.asList("Fundamental", "Consumer", "Women's", "Children's",
                "Senior Citizens", "Workers", "Police & Legal Procedure", "Cybercrime");
    }

    // ---------------------------------------------------------------------
    // LEGAL AID CENTRES (sample/placeholder data clearly labelled)
    // ---------------------------------------------------------------------
    public List<LegalAidCentre> getLegalAidCentres() {
        List<LegalAidCentre> list = new ArrayList<>();

        // Verified national authority (official website). Contact details should be confirmed on site.
        list.add(new LegalAidCentre(
                "National Legal Services Authority (NALSA)",
                "NALSA",
                "Delhi",
                "New Delhi",
                "12/11, Jam Nagar House, Shahjahan Road, New Delhi - 110011 (verify on official site)",
                "[Verify on official website]",
                "nalsa-dla@nic.in",
                "https://nalsa.gov.in/",
                "[Verify on official website]",
                false
        ));

        list.add(new LegalAidCentre(
                "Karnataka State Legal Services Authority (KSLSA)",
                "SLSA",
                "Karnataka",
                "Bengaluru",
                "Nyaya Degula, 1st Floor, H. Siddaiah Road, Bengaluru - 560027 (verify on official site)",
                "[Verify on official website]",
                "[Verify on official website]",
                "https://karnataka.nalsa.gov.in/",
                "[Verify on official website]",
                false
        ));

        // Clearly labelled sample entries for the directory demo (no invented phone numbers)
        list.add(new LegalAidCentre(
                "District Legal Services Authority, Uttara Kannada (Sample Listing)",
                "DLSA",
                "Karnataka",
                "Uttara Kannada",
                "[Sample address - verify on KSLSA/DLSA official website]",
                "[Verify on official website]",
                "[Verify on official website]",
                "https://karnataka.nalsa.gov.in/",
                "[Verify on official website]",
                true
        ));

        list.add(new LegalAidCentre(
                "District Legal Services Authority, Dakshina Kannada (Sample Listing)",
                "DLSA",
                "Karnataka",
                "Dakshina Kannada",
                "[Sample address - verify on KSLSA/DLSA official website]",
                "[Verify on official website]",
                "[Verify on official website]",
                "https://karnataka.nalsa.gov.in/",
                "[Verify on official website]",
                true
        ));

        list.add(new LegalAidCentre(
                "Taluk Legal Services Committee, Bhatkal (Sample Listing)",
                "Taluk",
                "Karnataka",
                "Uttara Kannada",
                "[Sample address - verify on KSLSA/DLSA official website]",
                "[Verify on official website]",
                "[Verify on official website]",
                "https://karnataka.nalsa.gov.in/",
                "[Verify on official website]",
                true
        ));

        list.add(new LegalAidCentre(
                "Maharashtra State Legal Services Authority (Sample Listing)",
                "SLSA",
                "Maharashtra",
                "Mumbai",
                "[Sample address - verify on official SLSA website]",
                "[Verify on official website]",
                "[Verify on official website]",
                "https://nalsa.gov.in/",
                "[Verify on official website]",
                true
        ));

        return list;
    }

    // ---------------------------------------------------------------------
    // RESOURCES
    // ---------------------------------------------------------------------
    public List<ResourceLink> getResources() {
        List<ResourceLink> list = new ArrayList<>();
        list.add(new ResourceLink("National Legal Services Authority (NALSA)", "Official Websites", "Link",
                "National authority for legal services. Information on free legal aid, schemes, and Lok Adalats.",
                "https://nalsa.gov.in/", "fa-scale-balanced"));
        list.add(new ResourceLink("Karnataka State Legal Services Authority (KSLSA)", "Official Websites", "Link",
                "State Legal Services Authority for Karnataka. Find district contacts and legal aid information.",
                "https://karnataka.nalsa.gov.in/", "fa-landmark"));
        list.add(new ResourceLink("India Code - Digital Repository of Laws", "Official Websites", "Link",
                "Official repository of Central and State Acts. Use it to read the authentic text of laws.",
                "https://www.indiacode.nic.in/", "fa-book"));
        list.add(new ResourceLink("National Cyber Crime Reporting Portal", "Official Websites", "Link",
                "Official portal to report cybercrime. For financial fraud emergencies, see helpline 1930 (verify on site).",
                "https://cybercrime.gov.in/", "fa-shield-virus"));
        list.add(new ResourceLink("Department of Consumer Affairs", "Official Websites", "Link",
                "Government information on consumer protection and related services.",
                "https://consumeraffairs.nic.in/", "fa-cart-shopping"));
        list.add(new ResourceLink("National Consumer Helpline", "Official Websites", "Link",
                "Consumer grievance guidance and information from the Department of Consumer Affairs.",
                "https://consumerhelpline.gov.in/", "fa-headset"));

        list.add(new ResourceLink("NALSA - Legal Aid Schemes & Guidelines", "Guidelines", "Link",
                "Information on NALSA schemes and guidelines for legal services (see official site for latest).",
                "https://nalsa.gov.in/legal-aid/legal-services-authorities-act-1987", "fa-file-lines"));
        list.add(new ResourceLink("Legal Services Authorities Act, 1987 (India Code)", "Guidelines", "PDF/Link",
                "Official text of the Legal Services Authorities Act, 1987 on India Code.",
                "https://www.indiacode.nic.in/handle/123456789/19023", "fa-gavel"));
        list.add(new ResourceLink("Consumer Protection Act, 2019 (India Code)", "Guidelines", "PDF/Link",
                "Official text of the Consumer Protection Act, 2019 on India Code.",
                "https://www.indiacode.nic.in/handle/123456789/15256", "fa-file-contract"));

        list.add(new ResourceLink("NALSA - Application for Legal Aid (check official source)", "Forms", "Form",
                "Legal aid applications are handled by Legal Services Authorities. Check NALSA/SLSA/DLSA for the applicable form and process.",
                "https://nalsa.gov.in/", "fa-file-pen"));
        list.add(new ResourceLink("Consumer Complaint Portal (INGRAM)", "Forms", "Form",
                "Official portal for lodging consumer grievances. Verify current process on the portal.",
                "https://consumerhelpline.gov.in/", "fa-file-circle-check"));
        list.add(new ResourceLink("Cybercrime Complaint Reporting", "Forms", "Form",
                "Report cyber complaints online through the official National Cyber Crime Reporting Portal.",
                "https://cybercrime.gov.in/", "fa-file-shield"));
        return list;
    }

    // ---------------------------------------------------------------------
    // FAQs
    // ---------------------------------------------------------------------
    public List<FaqItem> getFaqs() {
        List<FaqItem> list = new ArrayList<>();
        list.add(new FaqItem(
                "What is legal aid?",
                "Legal aid means providing free legal services to eligible persons so they can access justice. In India, legal services authorities (NALSA/SLSA/DLSA/Taluk committees) organise legal aid under the Legal Services Authorities Act, 1987. This is general information; see nalsa.gov.in for official details.",
                "aid"));
        list.add(new FaqItem(
                "Who can apply for free legal aid?",
                "The Legal Services Authorities Act, 1987 (Section 12) lists categories of persons who may be entitled to free legal services, such as women, children, members of Scheduled Castes/Scheduled Tribes, persons with disabilities, victims of trafficking, industrial workmen, persons in custody, and others specified in the Act (including persons with limited income, subject to conditions). Eligibility is determined by the concerned Legal Services Authority. Verify on the official NALSA website.",
                "aid"));
        list.add(new FaqItem(
                "Where can I find legal assistance near me?",
                "You can contact your nearest District Legal Services Authority (DLSA) or Taluk Legal Services Committee. NALSA and State Legal Services Authorities provide contact information on their official websites. Visit https://nalsa.gov.in/ and your State SLSA website (e.g., https://karnataka.nalsa.gov.in/ for Karnataka) to locate the nearest office.",
                "aid"));
        list.add(new FaqItem(
                "What is the difference between legal information and legal advice?",
                "Legal information explains the law and general options in a neutral way (like this portal does). Legal advice is guidance about what a specific person should do in their specific situation, based on the facts of their case. For legal advice, consult a qualified lawyer or an authorised Legal Services Authority.",
                "general"));
        list.add(new FaqItem(
                "Where can I learn about my basic rights?",
                "You can read the Constitution of India and other laws on the official India Code website (https://www.indiacode.nic.in/). For rights awareness and free legal aid information, see NALSA (https://nalsa.gov.in/). This portal also summarises well-known basics in simple language for awareness.",
                "general"));
        list.add(new FaqItem(
                "How do I contact a Legal Services Authority?",
                "You can find contact details on the official websites of NALSA (national) and your State Legal Services Authority (state level). For Karnataka, see https://karnataka.nalsa.gov.in/. Because contact details can change, always verify phone numbers and addresses on the official website before visiting or calling.",
                "aid"));
        list.add(new FaqItem(
                "Is this website a substitute for a lawyer?",
                "No. This portal provides general legal information and awareness only. It is not a law firm and does not provide legal advice, does not connect users with lawyers, and does not decide eligibility for legal aid. For advice about your situation, contact a qualified lawyer or a Legal Services Authority.",
                "general"));
        list.add(new FaqItem(
                "What should I do in an emergency?",
                "If you are in immediate danger or need urgent help, call 112 (Emergency). For women in distress, 181 (Women Helpline) may be available. For financial cyber fraud, 1930 is commonly listed (verify on the official cybercrime portal). This portal is for information only and cannot respond to emergencies.",
                "general"));
        return list;
    }

    // ---------------------------------------------------------------------
    // COMPLAINT GUIDES
    // ---------------------------------------------------------------------
    public List<ComplaintGuide> getComplaintGuides() {
        List<ComplaintGuide> list = new ArrayList<>();

        list.add(new ComplaintGuide(
                "consumer",
                "Consumer Complaint",
                "fa-cart-shopping",
                "For problems with goods or services you paid for (defective product, deficient service, unfair practice).",
                Arrays.asList(
                        new ComplaintGuide.Step("Gather documents",
                                "Keep the bill/invoice, warranty card, order confirmation, emails/messages, photos, and a short note of what went wrong and when. These help show what you bought and the problem you faced."),
                        new ComplaintGuide.Step("Where to file",
                                "You can first contact the seller/service provider. You may also use the National Consumer Helpline (consumerhelpline.gov.in) or the consumer grievance portal. For formal disputes, complaints may be filed before the appropriate Consumer Commission under the Consumer Protection Act, 2019. Check the official portal for the current process and jurisdiction."),
                        new ComplaintGuide.Step("Fees",
                                "[Verify on official site] Fee rules can depend on the claim value and the forum. Check the official consumer portal/commission website for the latest fee information."),
                        new ComplaintGuide.Step("Timeline",
                                "[Verify on official site] Timelines vary by case and forum. Keep acknowledgement/complaint numbers and follow the instructions on the official portal."),
                        new ComplaintGuide.Step("Follow-up",
                                "Save your complaint/reference number. Respond to any requests for documents. If you need legal guidance, you may contact a Legal Services Authority (NALSA/SLSA/DLSA).")
                ),
                Arrays.asList("Invoice/bill/receipt", "Warranty or service contract (if any)", "Photos/screenshots of the defect", "Written complaint/notes with dates", "Copy of messages/emails with seller", "Identity/address proof (as required by portal/forum)"),
                "National Consumer Helpline",
                "https://consumerhelpline.gov.in/"
        ));

        list.add(new ComplaintGuide(
                "women",
                "Women / Domestic Violence Support",
                "fa-hand-holding-heart",
                "For situations involving violence, harassment, or threats. If there is immediate danger, call 112.",
                Arrays.asList(
                        new ComplaintGuide.Step("Ensure safety and gather documents",
                                "If you are in danger, contact emergency services (112). When safe, keep any medical records, photos of injuries (if any), messages, and details of incidents (dates, places)."),
                        new ComplaintGuide.Step("Where to file / seek help",
                                "You can approach the local police, a Protection Officer (under the Protection of Women from Domestic Violence Act, 2005), or a One Stop Centre where available. You may also contact helplines such as 181 (Women Helpline) for support. Verify local contacts on official government sites."),
                        new ComplaintGuide.Step("Fees",
                                "Approaching the police or a Protection Officer for help under applicable schemes does not usually require a court fee in the same way as private filing. [Verify on official site] for any specific application requirements."),
                        new ComplaintGuide.Step("Timeline",
                                "[Verify on official site] Timelines depend on the authority and the case. In emergencies act immediately. Keep copies of any complaint or diary number."),
                        new ComplaintGuide.Step("Follow-up",
                                "Keep records of all reports and reference numbers. You can seek free legal aid from a District/State Legal Services Authority (women are an eligible category under the Legal Services Authorities Act).")
                ),
                Arrays.asList("Identity and address proof (if available)", "Notes of incidents (dates/places)", "Medical reports (if any)", "Photos/messages/call records (if any)", "Details of witnesses (if any)", "Any previous complaints/reports"),
                "NALSA / Women Helpline",
                "https://nalsa.gov.in/"
        ));

        list.add(new ComplaintGuide(
                "labour",
                "Labour / Wage Complaint",
                "fa-briefcase",
                "For issues like unpaid wages, unfair deductions, or workplace disputes (coverage depends on the law and employment).",
                Arrays.asList(
                        new ComplaintGuide.Step("Gather documents",
                                "Collect appointment letter (if any), wage slips, attendance records, bank statements showing payments, messages/emails, and a note of dues owed."),
                        new ComplaintGuide.Step("Where to file",
                                "You can raise the issue with the employer in writing. You may also approach the appropriate Labour Office/authority in your area or use official labour grievance portals where available. The correct forum depends on the issue and the law that applies."),
                        new ComplaintGuide.Step("Fees",
                                "[Verify on official site] Fees and procedures vary by forum and state. Check the official labour department website for your state."),
                        new ComplaintGuide.Step("Timeline",
                                "[Verify on official site] Timelines vary. Act promptly and keep written proof of when you raised the complaint."),
                        new ComplaintGuide.Step("Follow-up",
                                "Keep acknowledgement numbers and copies of submissions. For legal assistance, contact a Legal Services Authority or a labour law aid clinic if available.")
                ),
                Arrays.asList("Identity proof", "Employment/appointment letter (if any)", "Wage slips / pay records", "Attendance record", "Bank statements", "Written complaint with dates and amount due"),
                "India Code (Labour Laws)",
                "https://www.indiacode.nic.in/"
        ));

        list.add(new ComplaintGuide(
                "cyber",
                "Cybercrime Complaint",
                "fa-shield-virus",
                "For online fraud, hacking, identity theft, cyber harassment, or other cyber offences.",
                Arrays.asList(
                        new ComplaintGuide.Step("Gather evidence",
                                "Take screenshots, save messages/emails, note URLs, phone numbers, transaction IDs, bank reference numbers, and the date/time of the incident. Do not delete evidence."),
                        new ComplaintGuide.Step("Where to file",
                                "Report online at the National Cyber Crime Reporting Portal (cybercrime.gov.in). For financial cyber fraud, you may also call 1930 (verify on the official portal). You can also approach the local police/cyber police station as appropriate."),
                        new ComplaintGuide.Step("Fees",
                                "Filing a complaint on the official cybercrime portal does not require a payment. [Verify on official site] for any service-specific details."),
                        new ComplaintGuide.Step("Timeline",
                                "Act quickly, especially for financial fraud (immediate reporting can help). [Verify on official site] Investigation timelines vary by case."),
                        new ComplaintGuide.Step("Follow-up",
                                "Save the complaint acknowledgement number. Keep your phone/bank informed as per official guidance. For legal aid, contact a DLSA/SLSA if needed.")
                ),
                Arrays.asList("Screenshots/screen recordings", "URLs, usernames, phone numbers", "Transaction IDs / UTR / bank reference", "Date and time of incident", "Bank statement showing fraud (if any)", "Identity proof (as required)"),
                "National Cyber Crime Reporting Portal",
                "https://cybercrime.gov.in/"
        ));

        list.add(new ComplaintGuide(
                "general",
                "General / Police Complaint (FIR / Grievance)",
                "fa-file-circle-exclamation",
                "For reporting a cognizable offence or raising a general grievance. For emergencies, call 112.",
                Arrays.asList(
                        new ComplaintGuide.Step("Gather documents and facts",
                                "Write down what happened, when, where, and who was involved. Keep any supporting documents, photos, or messages. Carry ID proof if you go to a police station."),
                        new ComplaintGuide.Step("Where to file",
                                "For emergencies call 112. For a cognizable offence, you can approach the local police station to report the matter. Procedures and terminology (FIR/complaint) depend on the facts and applicable law. You can also use state police online services where available (verify official state portals)."),
                        new ComplaintGuide.Step("Fees",
                                "Filing a police complaint/FIR does not require a fee. [Verify on official site] for any state-specific online service details."),
                        new ComplaintGuide.Step("Timeline",
                                "[Verify on official site] Timelines depend on the nature of the case and procedure. Ask for an acknowledgement/receipt where applicable."),
                        new ComplaintGuide.Step("Follow-up",
                                "Keep a copy/number of your complaint. If you need legal help, contact a Legal Services Authority. For legal advice about your specific situation, consult a qualified lawyer.")
                ),
                Arrays.asList("Written summary of incident (date/time/place)", "Identity and address proof", "Supporting photos/videos/messages", "Names/contact of witnesses (if any)", "Any relevant documents (bills, receipts, etc.)"),
                "Emergency / Legal Aid",
                "https://nalsa.gov.in/"
        ));

        return list;
    }

    // ---------------------------------------------------------------------
    // QUIZ QUESTIONS (factually safe, well-known basics)
    // ---------------------------------------------------------------------
    public List<QuizQuestion> getQuizQuestions(String category) {
        List<QuizQuestion> all = new ArrayList<>();

        // Fundamental Rights
        all.add(new QuizQuestion(1, "Fundamental", "Beginner",
                "Which Article of the Constitution of India protects the Right to Life and Personal Liberty?",
                Arrays.asList("Article 14", "Article 19", "Article 21", "Article 32"),
                2,
                "Article 21 states that no person shall be deprived of his life or personal liberty except according to procedure established by law."));

        all.add(new QuizQuestion(2, "Fundamental", "Beginner",
                "The Right to Equality is guaranteed under which Articles of the Constitution of India?",
                Arrays.asList("Articles 14-18", "Articles 19-22", "Articles 23-24", "Articles 25-28"),
                0,
                "Articles 14 to 18 of the Constitution of India deal with the Right to Equality."));

        all.add(new QuizQuestion(3, "Fundamental", "Beginner",
                "Fundamental Rights are contained in which Part of the Constitution of India?",
                Arrays.asList("Part II", "Part III", "Part IV", "Part V"),
                1,
                "Fundamental Rights are in Part III of the Constitution of India."));

        all.add(new QuizQuestion(4, "Fundamental", "Intermediate",
                "Which Article is known as the 'Right to Constitutional Remedies' (the right to move the Supreme Court for enforcement of Fundamental Rights)?",
                Arrays.asList("Article 21", "Article 32", "Article 226", "Article 14"),
                1,
                "Article 32 provides the right to move the Supreme Court for enforcement of Fundamental Rights. Dr. B.R. Ambedkar called it the heart and soul of the Constitution."));

        all.add(new QuizQuestion(5, "Fundamental", "Beginner",
                "Which of the following is a Fundamental Right under the Constitution of India?",
                Arrays.asList("Right to Property (as a Fundamental Right today)", "Right to Freedom of Speech and Expression", "Right to Vote in every election", "Right to a Government Job"),
                1,
                "Freedom of Speech and Expression is a Fundamental Right under Article 19(1)(a). (Note: Right to Property is a constitutional/legal right under Article 300A, not a Fundamental Right.)"));

        // Consumer
        all.add(new QuizQuestion(6, "Consumer", "Beginner",
                "Which law primarily governs consumer protection in India (as of the widely known 2019 replacement of the 1986 Act)?",
                Arrays.asList("Consumer Protection Act, 2019", "Sale of Goods Act, 1930", "Indian Contract Act, 1872", "Companies Act, 2013"),
                0,
                "The Consumer Protection Act, 2019 is the main law for consumer protection in India, replacing the 1986 Act."));

        all.add(new QuizQuestion(7, "Consumer", "Beginner",
                "Which of these is a recognised consumer right under the Consumer Protection Act, 2019?",
                Arrays.asList("Right to be informed", "Right to free products", "Right to ignore bills", "Right to unlimited refunds without conditions"),
                0,
                "The Act recognises rights such as the right to be informed about goods/services, among others."));

        all.add(new QuizQuestion(8, "Consumer", "Intermediate",
                "Where can a consumer in India find an official portal for consumer grievance redressal guidance?",
                Arrays.asList("National Consumer Helpline (consumerhelpline.gov.in)", "A random social media page", "An unofficial messaging group", "None of these"),
                0,
                "The National Consumer Helpline (consumerhelpline.gov.in) is an official government platform for consumer grievance guidance."));

        all.add(new QuizQuestion(9, "Consumer", "Beginner",
                "What should you keep as proof when making a consumer complaint?",
                Arrays.asList("Nothing is needed", "Invoice/bill and records of the issue", "Only a verbal promise", "Only a friend's message"),
                1,
                "Bills, invoices, and records of communication or defects help support a consumer complaint."));

        all.add(new QuizQuestion(10, "Consumer", "Intermediate",
                "Consumer disputes in India can be taken to which type of forum established under the Consumer Protection Act?",
                Arrays.asList("Consumer Commissions", "Traffic Police only", "Income Tax Department", "Election Commission"),
                0,
                "Consumer Commissions (District, State, National) are established under the Consumer Protection Act for dispute redressal."));

        // Women's Rights
        all.add(new QuizQuestion(11, "Women's", "Beginner",
                "Under the Legal Services Authorities Act, 1987, are women a category eligible for free legal services (subject to the Authority's process)?",
                Arrays.asList("Yes", "No", "Only women above 60", "Only government employees"),
                0,
                "Section 12 of the Legal Services Authorities Act, 1987 includes women among the categories entitled to legal services."));

        all.add(new QuizQuestion(12, "Women's", "Beginner",
                "Which helpline number is widely listed in India for women in distress (verify on official site)?",
                Arrays.asList("181", "100", "139", "108"),
                0,
                "181 is widely listed as the Women Helpline in India. Always verify current helpline details on official sources."));

        all.add(new QuizQuestion(13, "Women's", "Intermediate",
                "Which law provides protection to women from domestic violence in India?",
                Arrays.asList("Protection of Women from Domestic Violence Act, 2005", "Motor Vehicles Act, 1988", "Negotiable Instruments Act, 1881", "Indian Evidence Act, 1872"),
                0,
                "The Protection of Women from Domestic Violence Act, 2005 provides civil remedies for protection against domestic violence."));

        all.add(new QuizQuestion(14, "Women's", "Beginner",
                "In an emergency where a woman is in immediate danger in India, which number should be called?",
                Arrays.asList("112", "1912", "155", "1234"),
                0,
                "112 is the all-India emergency number."));

        all.add(new QuizQuestion(15, "Women's", "Intermediate",
                "Free legal aid for eligible women can be sought from which authority?",
                Arrays.asList("District/State Legal Services Authority (DLSA/SLSA)", "A private shopping mall", "Any random website", "None of these"),
                0,
                "Legal Services Authorities (DLSA/SLSA/NALSA) provide free legal services to eligible persons, including women."));

        // Cybercrime
        all.add(new QuizQuestion(16, "Cybercrime", "Beginner",
                "What is the official portal in India for reporting cybercrime?",
                Arrays.asList("cybercrime.gov.in", "socialmedia.com", "randomreport.in", "none.gov"),
                0,
                "The National Cyber Crime Reporting Portal is https://cybercrime.gov.in/."));

        all.add(new QuizQuestion(17, "Cybercrime", "Beginner",
                "Which number is commonly listed for reporting financial cyber fraud in India (verify on official site)?",
                Arrays.asList("1930", "999", "555", "101"),
                0,
                "1930 is commonly listed as the national helpline for financial cyber fraud. Verify on the official cybercrime portal."));

        all.add(new QuizQuestion(18, "Cybercrime", "Intermediate",
                "What is a good first step if you face online financial fraud?",
                Arrays.asList("Wait for a week", "Immediately report on the cybercrime portal / call 1930 and inform your bank", "Delete all messages", "Post your bank details publicly"),
                1,
                "Act quickly: report through official channels and inform your bank. Preserve evidence like transaction IDs and screenshots."));

        all.add(new QuizQuestion(19, "Cybercrime", "Beginner",
                "Which of these is an example of cybercrime?",
                Arrays.asList("Online phishing/fraud to steal money", "Reading a printed newspaper", "Walking in a park", "Buying groceries in a shop"),
                0,
                "Phishing and online fraud are examples of cybercrime."));

        all.add(new QuizQuestion(20, "Cybercrime", "Intermediate",
                "Which Indian law is the primary legislation dealing with cybercrime and electronic commerce?",
                Arrays.asList("Information Technology Act, 2000", "Indian Forest Act, 1927", "Registration Act, 1908", "Stamp Act, 1899"),
                0,
                "The Information Technology Act, 2000 is the primary law dealing with cybercrime and electronic records in India."));

        // Legal Aid
        all.add(new QuizQuestion(21, "Legal Aid", "Beginner",
                "What does NALSA stand for?",
                Arrays.asList("National Legal Services Authority", "National Law and Safety Agency", "New All-India Legal Support Association", "National Legal Students Association"),
                0,
                "NALSA stands for National Legal Services Authority."));

        all.add(new QuizQuestion(22, "Legal Aid", "Beginner",
                "What is the main purpose of Legal Services Authorities in India?",
                Arrays.asList("To provide free legal services to eligible persons and organise Lok Adalats", "To sell legal forms for profit", "To run private courts", "To replace the police"),
                0,
                "Legal Services Authorities provide free legal services to eligible persons and organise Lok Adalats, among other functions."));

        all.add(new QuizQuestion(23, "Legal Aid", "Intermediate",
                "Which Act provides the statutory basis for legal services authorities in India?",
                Arrays.asList("Legal Services Authorities Act, 1987", "Right to Information Act, 2005", "Companies Act, 2013", "Evidence Act, 1872"),
                0,
                "The Legal Services Authorities Act, 1987 constitutes legal services authorities at national, state, district and taluk levels."));

        all.add(new QuizQuestion(24, "Legal Aid", "Beginner",
                "Does this portal decide whether you are eligible for free legal aid?",
                Arrays.asList("No, eligibility is determined by the concerned Legal Services Authority", "Yes, automatically", "Yes, by a chatbot", "Yes, by email"),
                0,
                "This portal provides general information only. Eligibility is determined by the concerned Legal Services Authority under the law."));

        all.add(new QuizQuestion(25, "Legal Aid", "Intermediate",
                "Where is the official website of NALSA?",
                Arrays.asList("https://nalsa.gov.in/", "https://nalsa.com/", "https://legalaid-example.in/", "https://nalsa.org.in/"),
                0,
                "The official website of NALSA is https://nalsa.gov.in/."));

        if (category == null || category.isBlank() || category.equalsIgnoreCase("All")) {
            return all;
        }
        return all.stream()
                .filter(q -> q.getCategory().equalsIgnoreCase(category))
                .collect(Collectors.toList());
    }

    public List<String> getQuizCategories() {
        return Arrays.asList("Fundamental", "Consumer", "Women's", "Cybercrime", "Legal Aid");
    }
}
