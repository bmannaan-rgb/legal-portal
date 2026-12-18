(function () {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const API_BASE = window.PORTAL_API_BASE || (location.protocol === 'file:'
    ? 'http://localhost:8080/api'
    : location.origin + '/api');

  const PAGE_IDS = ['home', 'rights', 'right-detail', 'legal-aid', 'complaints', 'resources', 'quiz', 'faq', 'about'];

  const state = {
    rights: [], categories: [], faqs: [], resources: [], aids: [], complaints: [],
    quiz: { categories: [], questions: [] },
    rightCategory: 'All', rightQuery: '',
    resourceCategory: 'All', resourceQuery: '',
    aidState: 'All', aidDistrict: 'All', aidType: 'All', aidQuery: '',
    activeComplaint: 'consumer',
    online: false, loaded: false, pendingCategory: null
  };

  const quizState = {
    selectedCategory: 'All', questions: [], current: 0, answers: [],
    timer: null, timeLeft: 30, running: false
  };

  // ---------------------------------------------------------------------
  // Offline fallback data. This mirrors the backend sample data only.
  // No invented legal information or contact details are added here.
  // ---------------------------------------------------------------------
  function R(id, title, category, summary, whatIsIt, whyItMatters, simpleExplanation,
            whoIsProtected, relevantLaw, example, whatYouCanDo,
            officialSourceName, officialSourceUrl, icon) {
    return { id, title, category, summary, whatIsIt, whyItMatters, simpleExplanation,
      whoIsProtected, relevantLaw, example, whatYouCanDo,
      officialSourceName, officialSourceUrl, icon };
  }

  const FALLBACK_RIGHTS = [
    R('right-to-equality', 'Right to Equality', 'Fundamental',
      'Every person is equal before the law and entitled to equal protection of the laws.',
      'The Right to Equality means the State must treat people equally and not discriminate unfairly. It is a core promise of the Constitution of India.',
      'It protects dignity and fairness. Without equality before the law, people could be treated unfairly because of religion, caste, sex, or place of birth.',
      'In simple words: the same law applies to everyone. Public places and opportunities should not be denied to someone because of who they are.',
      'All persons in India. Certain provisions focus on citizens (for example, equality of opportunity in public employment).',
      'Constitution of India, Articles 14 to 18 (Right to Equality). See official text on India Code.',
      'If a public office refuses to consider a qualified applicant only because of their caste or religion, that goes against the idea of equality before the law.',
      'Read the official text on India Code. If you believe you faced unlawful discrimination, you can seek guidance from a Legal Services Authority (NALSA/SLSA/DLSA) or approach the appropriate forum. This portal gives general information only.',
      'India Code - Constitution of India', 'https://www.indiacode.nic.in/handle/123456789/15240', 'fa-scale-balanced'),
    R('right-to-life', 'Right to Life and Personal Liberty', 'Fundamental',
      'No person shall be deprived of life or personal liberty except according to procedure established by law.',
      "This right protects a person's life and personal freedom. It is one of the most important fundamental rights in the Constitution.",
      "It ensures the State cannot take away a person's life or liberty in an arbitrary way. Courts have read it to include living with dignity.",
      'In simple words: your life and personal freedom are protected. Any action against them must follow a fair legal process.',
      'All persons in India (citizens and non-citizens).',
      'Constitution of India, Article 21 (Protection of Life and Personal Liberty). See official text on India Code.',
      'A person cannot be detained or punished without a lawful procedure. Authorities must follow the law when taking action that affects liberty.',
      'If you or someone you know needs legal help, contact a District/State Legal Services Authority. For emergencies call 112. For general information, see official sources.',
      'India Code - Constitution of India', 'https://www.indiacode.nic.in/handle/123456789/15240', 'fa-heart-pulse'),
    R('right-to-education', 'Right to Education (Children)', "Children's",
      'Children aged 6 to 14 years have the right to free and compulsory elementary education.',
      'The Constitution provides that the State shall provide free and compulsory education to children of the age of six to fourteen years.',
      'Education helps children grow, stay safe, and build a future. Making it free and compulsory reduces barriers for families.',
      'In simple words: every child between 6 and 14 should be in school, and elementary education should be free.',
      'Children aged 6 to 14 years.',
      'Constitution of India, Article 21A (Right to Education). Also see the Right of Children to Free and Compulsory Education Act, 2009 on India Code.',
      'If a child in the neighbourhood aged 6-14 is not in school, the family can approach the local school or education authorities to seek admission as per rules.',
      'Contact local education authorities or the school. For legal awareness or assistance, you can reach your State/District Legal Services Authority. Verify details on official sites.',
      'India Code - RTE Act, 2009', 'https://www.indiacode.nic.in/handle/123456789/2086', 'fa-graduation-cap'),
    R('consumer-rights', 'Consumer Rights', 'Consumer',
      'Consumers have the right to be informed, to choose, to be heard, and to seek redressal for unfair trade practices.',
      'Consumer rights protect people who buy goods or services. The Consumer Protection Act, 2019 recognises consumer rights and provides for consumer dispute redressal.',
      'It helps consumers get fair treatment, correct information, and a way to raise complaints when goods or services are defective or services are deficient.',
      'In simple words: when you pay for a product or service, you deserve honest information, fair dealing, and a way to complain if something goes wrong.',
      'Consumers who buy goods or use services for consideration (with some exclusions under the law).',
      'Consumer Protection Act, 2019. See official text on India Code. For filing complaints, see the official consumer portal.',
      'If you buy a phone that turns out defective and the seller refuses to help, you can keep your bill and complaint records and use the official consumer grievance channels.',
      'Keep invoices and records. You may file a complaint through the National Consumer Helpline/consumer portal or approach the appropriate Consumer Commission. Check official sources for the current process.',
      'India Code - Consumer Protection Act, 2019', 'https://www.indiacode.nic.in/handle/123456789/15256', 'fa-cart-shopping'),
    R('women-free-legal-aid', 'Free Legal Aid for Women', "Women's",
      'Women are entitled to free legal services under the Legal Services Authorities Act, subject to the Act\'s provisions.',
      'The Legal Services Authorities Act provides for free legal services to certain categories of persons, including women, to ensure access to justice.',
      'Legal costs can stop people from seeking justice. Free legal aid helps women get legal advice and representation when they qualify under the scheme.',
      'In simple words: if you are a woman and need legal help, you may be eligible for free legal services through Legal Services Authorities.',
      "Women, as a category listed under Section 12 of the Legal Services Authorities Act, 1987 (eligibility is determined by the concerned Legal Services Authority as per the Act).",
      'Legal Services Authorities Act, 1987, Section 12 (criteria for giving legal services). See official text on India Code / NALSA.',
      'A woman facing a family or work-related legal issue can contact the nearest District Legal Services Authority to ask about free legal aid and the application process.',
      'Contact the nearest DLSA/SLSA or visit NALSA\'s website for guidance. Carry identity and relevant documents. The authority will explain eligibility under the Act.',
      'NALSA - National Legal Services Authority', 'https://nalsa.gov.in/', 'fa-hand-holding-heart'),
    R('rights-of-arrested-person', 'Rights of an Arrested Person', 'Police & Legal Procedure',
      'An arrested person has important safeguards, including being informed of grounds of arrest and the right to consult a lawyer.',
      'The Constitution and criminal procedure laws provide safeguards for arrested persons. These include protection against arbitrary arrest and detention and the right to legal assistance.',
      'These safeguards prevent misuse of power and protect personal liberty. Knowing them helps people ask for lawful treatment.',
      'In simple words: if someone is arrested, they must be told why, they can contact a lawyer, and they must be produced before a magistrate within the time required by law.',
      'Any person who is arrested or detained.',
      'Constitution of India, Articles 21 and 22. For procedure, see the Code of Criminal Procedure, 1973 and related laws on India Code. (Procedures are subject to applicable law; verify current provisions.)',
      'If a family member is arrested, the family can ask for the grounds of arrest and seek legal help. A Legal Services Authority can provide guidance on free legal aid where applicable.',
      'Stay calm and ask for the reason for arrest. Seek a lawyer. Contact the nearest Legal Services Authority for legal aid information. For emergencies call 112.',
      'India Code - Constitution of India', 'https://www.indiacode.nic.in/handle/123456789/15240', 'fa-shield-halved'),
    R('worker-wages', 'Right to Fair Wages (Workers)', 'Workers',
      'Workers are entitled to wages as provided by law, including protections under wage-related labour laws.',
      'Indian labour laws set rules about payment of wages and minimum wages in covered employments. The exact rules depend on the law and the type of work.',
      'Fair and timely wages protect workers and their families from exploitation and hardship.',
      'In simple words: employers must pay wages as required by law. If wages are not paid properly, workers can use official complaint channels.',
      'Workers/employees covered under applicable labour laws (coverage depends on the specific law and employment).',
      'See labour laws on India Code (for example, the Code on Wages, 2019). Applicability and rules depend on the situation; verify on official sources.',
      'A worker who is not paid the agreed wages can keep records (attendance, wage slips, messages) and contact the labour office or official grievance portal for guidance.',
      'Keep written records. Contact the appropriate Labour Office or use official labour grievance portals. For legal aid, contact your DLSA/SLSA. Verify procedures on official websites.',
      'India Code - Code on Wages, 2019', 'https://www.indiacode.nic.in/handle/123456789/13037', 'fa-briefcase'),
    R('cyber-crime-reporting', 'Right to Report Cybercrime', 'Cybercrime',
      'Anyone can report cybercrime through official channels. For financial cyber fraud, the national helpline 1930 is available (verify on official site).',
      'Cybercrime includes offences involving computers, phones, or the internet, such as online fraud, identity theft, and harassment. India has official reporting mechanisms.',
      'Quick reporting can help stop further harm, especially in financial fraud. It also helps authorities take action under the law.',
      'In simple words: if something illegal happens online - like fraud, hacking, or harassment - you can report it using official cybercrime portals or helplines.',
      'Any person affected by or aware of a cybercrime.',
      'Information Technology Act, 2000 (see India Code). For reporting, use the National Cyber Crime Reporting Portal.',
      'If someone loses money to an online scam, they should immediately contact 1930 (financial cyber fraud helpline, verify on official site) and report on the cybercrime portal with transaction details.',
      'Preserve evidence (screenshots, messages, transaction IDs). Report at the National Cyber Crime Reporting Portal. For emergencies call 112. Verify steps on the official portal.',
      'National Cyber Crime Reporting Portal', 'https://cybercrime.gov.in/', 'fa-shield-virus'),
    R('senior-citizen-maintenance', 'Maintenance and Welfare of Senior Citizens', 'Senior Citizens',
      'Senior citizens and parents can seek maintenance and protection under the Maintenance and Welfare of Parents and Senior Citizens Act, 2007.',
      'The Act provides a legal mechanism for senior citizens and parents to claim maintenance from children/relatives in certain cases, and for their welfare and protection.',
      'It supports dignity and security for older persons, especially when they are unable to maintain themselves.',
      'In simple words: if a senior citizen or parent is not being supported, they can apply for maintenance through the prescribed authorities under this law.',
      'Parents and senior citizens (as defined in the Act).',
      'Maintenance and Welfare of Parents and Senior Citizens Act, 2007. See official text on India Code.',
      'A senior citizen who is not receiving basic support can approach the concerned Maintenance Tribunal/authority as per the Act and local procedure.',
      'Collect identity/age proof and details of the situation. Contact the local authority designated under the Act or a Legal Services Authority for guidance. Verify local procedure on official sources.',
      'India Code - MWPSC Act, 2007', 'https://www.indiacode.nic.in/handle/123456789/2022', 'fa-person-cane')
  ];

  const FALLBACK_CATEGORIES = ['Fundamental', 'Consumer', "Women's", "Children's",
    'Senior Citizens', 'Workers', 'Police & Legal Procedure', 'Cybercrime'];

  const FALLBACK_FAQS = [
    ['What is legal aid?', 'Legal aid means providing free legal services to eligible persons so they can access justice. In India, legal services authorities (NALSA/SLSA/DLSA/Taluk committees) organise legal aid under the Legal Services Authorities Act, 1987. This is general information; see nalsa.gov.in for official details.', 'aid'],
    ['Who can apply for free legal aid?', 'The Legal Services Authorities Act, 1987 (Section 12) lists categories of persons who may be entitled to free legal services, such as women, children, members of Scheduled Castes/Scheduled Tribes, persons with disabilities, victims of trafficking, industrial workmen, persons in custody, and others specified in the Act. Eligibility is determined by the concerned Legal Services Authority. Verify on the official NALSA website.', 'aid'],
    ['Where can I find legal assistance near me?', 'You can contact your nearest District Legal Services Authority (DLSA) or Taluk Legal Services Committee. NALSA and State Legal Services Authorities provide contact information on their official websites. Visit https://nalsa.gov.in/ and your State SLSA website (e.g., https://karnataka.nalsa.gov.in/ for Karnataka) to locate the nearest office.', 'aid'],
    ['What is the difference between legal information and legal advice?', 'Legal information explains the law and general options in a neutral way (like this portal does). Legal advice is guidance about what a specific person should do in their specific situation, based on the facts of their case. For legal advice, consult a qualified lawyer or an authorised Legal Services Authority.', 'general'],
    ['Where can I learn about my basic rights?', 'You can read the Constitution of India and other laws on the official India Code website (https://www.indiacode.nic.in/). For rights awareness and free legal aid information, see NALSA (https://nalsa.gov.in/). This portal also summarises well-known basics in simple language for awareness.', 'general'],
    ['How do I contact a Legal Services Authority?', 'You can find contact details on the official websites of NALSA (national) and your State Legal Services Authority (state level). For Karnataka, see https://karnataka.nalsa.gov.in/. Because contact details can change, always verify phone numbers and addresses on the official website before visiting or calling.', 'aid'],
    ['Is this website a substitute for a lawyer?', 'No. This portal provides general legal information and awareness only. It is not a law firm and does not provide legal advice, does not connect users with lawyers, and does not decide eligibility for legal aid. For advice about your situation, contact a qualified lawyer or a Legal Services Authority.', 'general'],
    ['What should I do in an emergency?', 'If you are in immediate danger or need urgent help, call 112 (Emergency). For women in distress, 181 (Women Helpline) may be available. For financial cyber fraud, 1930 is commonly listed (verify on the official cybercrime portal). This portal is for information only and cannot respond to emergencies.', 'general']
  ].map(x => ({ question: x[0], answer: x[1], category: x[2] }));

  function Res(title, category, typeBadge, description, url, icon) {
    return { title, category, typeBadge, description, url, icon };
  }
  const FALLBACK_RESOURCES = [
    Res('National Legal Services Authority (NALSA)', 'Official Websites', 'Link', 'National authority for legal services. Information on free legal aid, schemes, and Lok Adalats.', 'https://nalsa.gov.in/', 'fa-scale-balanced'),
    Res('Karnataka State Legal Services Authority (KSLSA)', 'Official Websites', 'Link', 'State Legal Services Authority for Karnataka. Find district contacts and legal aid information.', 'https://karnataka.nalsa.gov.in/', 'fa-landmark'),
    Res('India Code - Digital Repository of Laws', 'Official Websites', 'Link', 'Official repository of Central and State Acts. Use it to read the authentic text of laws.', 'https://www.indiacode.nic.in/', 'fa-book'),
    Res('National Cyber Crime Reporting Portal', 'Official Websites', 'Link', 'Official portal to report cybercrime. For financial fraud emergencies, see helpline 1930 (verify on site).', 'https://cybercrime.gov.in/', 'fa-shield-virus'),
    Res('Department of Consumer Affairs', 'Official Websites', 'Link', 'Government information on consumer protection and related services.', 'https://consumeraffairs.nic.in/', 'fa-cart-shopping'),
    Res('National Consumer Helpline', 'Official Websites', 'Link', 'Consumer grievance guidance and information from the Department of Consumer Affairs.', 'https://consumerhelpline.gov.in/', 'fa-headset'),
    Res('NALSA - Legal Aid Schemes & Guidelines', 'Guidelines', 'Link', 'Information on NALSA schemes and guidelines for legal services (see official site for latest).', 'https://nalsa.gov.in/legal-aid/legal-services-authorities-act-1987', 'fa-file-lines'),
    Res('Legal Services Authorities Act, 1987 (India Code)', 'Guidelines', 'PDF/Link', 'Official text of the Legal Services Authorities Act, 1987 on India Code.', 'https://www.indiacode.nic.in/handle/123456789/19023', 'fa-gavel'),
    Res('Consumer Protection Act, 2019 (India Code)', 'Guidelines', 'PDF/Link', 'Official text of the Consumer Protection Act, 2019 on India Code.', 'https://www.indiacode.nic.in/handle/123456789/15256', 'fa-file-contract'),
    Res('NALSA - Application for Legal Aid (check official source)', 'Forms', 'Form', 'Legal aid applications are handled by Legal Services Authorities. Check NALSA/SLSA/DLSA for the applicable form and process.', 'https://nalsa.gov.in/', 'fa-file-pen'),
    Res('Consumer Complaint Portal (INGRAM)', 'Forms', 'Form', 'Official portal for lodging consumer grievances. Verify current process on the portal.', 'https://consumerhelpline.gov.in/', 'fa-file-circle-check'),
    Res('Cybercrime Complaint Reporting', 'Forms', 'Form', 'Report cyber complaints online through the official National Cyber Crime Reporting Portal.', 'https://cybercrime.gov.in/', 'fa-file-shield')
  ];

  function A(name, type, stateName, district, address, phone, email, website, timings, sample) {
    return { name, type, state: stateName, district, address, phone, email, website, timings, sample };
  }
  const FALLBACK_AIDS = [
    A('National Legal Services Authority (NALSA)', 'NALSA', 'Delhi', 'New Delhi', '12/11, Jam Nagar House, Shahjahan Road, New Delhi - 110011 (verify on official site)', '[Verify on official website]', 'nalsa-dla@nic.in', 'https://nalsa.gov.in/', '[Verify on official website]', false),
    A('Karnataka State Legal Services Authority (KSLSA)', 'SLSA', 'Karnataka', 'Bengaluru', 'Nyaya Degula, 1st Floor, H. Siddaiah Road, Bengaluru - 560027 (verify on official site)', '[Verify on official website]', '[Verify on official website]', 'https://karnataka.nalsa.gov.in/', '[Verify on official website]', false),
    A('District Legal Services Authority, Uttara Kannada (Sample Listing)', 'DLSA', 'Karnataka', 'Uttara Kannada', '[Sample address - verify on KSLSA/DLSA official website]', '[Verify on official website]', '[Verify on official website]', 'https://karnataka.nalsa.gov.in/', '[Verify on official website]', true),
    A('District Legal Services Authority, Dakshina Kannada (Sample Listing)', 'DLSA', 'Karnataka', 'Dakshina Kannada', '[Sample address - verify on KSLSA/DLSA official website]', '[Verify on official website]', '[Verify on official website]', 'https://karnataka.nalsa.gov.in/', '[Verify on official website]', true),
    A('Taluk Legal Services Committee, Bhatkal (Sample Listing)', 'Taluk', 'Karnataka', 'Uttara Kannada', '[Sample address - verify on KSLSA/DLSA official website]', '[Verify on official website]', '[Verify on official website]', 'https://karnataka.nalsa.gov.in/', '[Verify on official website]', true),
    A('Maharashtra State Legal Services Authority (Sample Listing)', 'SLSA', 'Maharashtra', 'Mumbai', '[Sample address - verify on official SLSA website]', '[Verify on official website]', '[Verify on official website]', 'https://nalsa.gov.in/', '[Verify on official website]', true)
  ];

  function G(id, title, icon, summary, steps, checklist, portalName, portalUrl) {
    return { id, title, icon, summary,
      steps: steps.map(s => ({ heading: s[0], detail: s[1] })),
      checklist, officialPortalName: portalName, officialPortalUrl: portalUrl };
  }
  const FALLBACK_COMPLAINTS = [
    G('consumer', 'Consumer Complaint', 'fa-cart-shopping',
      'For problems with goods or services you paid for (defective product, deficient service, unfair practice).',
      [
        ['Gather documents', 'Keep the bill/invoice, warranty card, order confirmation, emails/messages, photos, and a short note of what went wrong and when.'],
        ['Where to file', 'You can first contact the seller/service provider. You may also use the National Consumer Helpline (consumerhelpline.gov.in) or the consumer grievance portal. For formal disputes, complaints may be filed before the appropriate Consumer Commission under the Consumer Protection Act, 2019. Check the official portal for the current process and jurisdiction.'],
        ['Fees and timeline', '[Verify on official site] Fee rules and timelines can depend on the claim value, forum, and case. Check the official consumer portal/commission website for the latest information.'],
        ['Follow-up', 'Save your complaint/reference number. Respond to any requests for documents. If you need legal guidance, you may contact a Legal Services Authority (NALSA/SLSA/DLSA).']
      ],
      ['Invoice/bill/receipt', 'Warranty or service contract (if any)', 'Photos/screenshots of the defect', 'Written complaint/notes with dates', 'Copy of messages/emails with seller', 'Identity/address proof (as required by portal/forum)'],
      'National Consumer Helpline', 'https://consumerhelpline.gov.in/'),
    G('women', 'Women / Domestic Violence Support', 'fa-hand-holding-heart',
      'For situations involving violence, harassment, or threats. If there is immediate danger, call 112.',
      [
        ['Ensure safety and gather documents', 'If you are in danger, contact emergency services (112). When safe, keep any medical records, photos of injuries (if any), messages, and details of incidents (dates, places).'],
        ['Where to file / seek help', 'You can approach the local police, a Protection Officer (under the Protection of Women from Domestic Violence Act, 2005), or a One Stop Centre where available. You may also contact helplines such as 181 (Women Helpline) for support. Verify local contacts on official government sites.'],
        ['Fees and timeline', '[Verify on official site] In emergencies act immediately. Keep copies of any complaint or diary number. Requirements vary by authority and case.'],
        ['Follow-up', 'Keep records of all reports and reference numbers. You can seek free legal aid from a District/State Legal Services Authority (women are an eligible category under the Legal Services Authorities Act).']
      ],
      ['Identity and address proof (if available)', 'Notes of incidents (dates/places)', 'Medical reports (if any)', 'Photos/messages/call records (if any)', 'Details of witnesses (if any)', 'Any previous complaints/reports'],
      'NALSA / Women Helpline', 'https://nalsa.gov.in/'),
    G('labour', 'Labour / Wage Complaint', 'fa-briefcase',
      'For issues like unpaid wages, unfair deductions, or workplace disputes (coverage depends on the law and employment).',
      [
        ['Gather documents', 'Collect appointment letter (if any), wage slips, attendance records, bank statements showing payments, messages/emails, and a note of dues owed.'],
        ['Where to file', 'You can raise the issue with the employer in writing. You may also approach the appropriate Labour Office/authority in your area or use official labour grievance portals where available. The correct forum depends on the issue and the law that applies.'],
        ['Fees and timeline', '[Verify on official site] Fees, procedures, and timelines vary by forum and state. Check the official labour department website for your state.'],
        ['Follow-up', 'Keep acknowledgement numbers and copies of submissions. For legal assistance, contact a Legal Services Authority or a labour law aid clinic if available.']
      ],
      ['Identity proof', 'Employment/appointment letter (if any)', 'Wage slips / pay records', 'Attendance record', 'Bank statements', 'Written complaint with dates and amount due'],
      'India Code (Labour Laws)', 'https://www.indiacode.nic.in/'),
    G('cyber', 'Cybercrime Complaint', 'fa-shield-virus',
      'For online fraud, hacking, identity theft, cyber harassment, or other cyber offences.',
      [
        ['Gather evidence', 'Take screenshots, save messages/emails, note URLs, phone numbers, transaction IDs, bank reference numbers, and the date/time of the incident. Do not delete evidence.'],
        ['Where to file', 'Report online at the National Cyber Crime Reporting Portal (cybercrime.gov.in). For financial cyber fraud, you may also call 1930 (verify on the official portal). You can also approach the local police/cyber police station as appropriate.'],
        ['Fees and timeline', 'Filing a complaint on the official cybercrime portal does not require a payment. [Verify on official site] Act quickly, especially for financial fraud. Investigation timelines vary by case.'],
        ['Follow-up', 'Save the complaint acknowledgement number. Keep your phone/bank informed as per official guidance. For legal aid, contact a DLSA/SLSA if needed.']
      ],
      ['Screenshots/screen recordings', 'URLs, usernames, phone numbers', 'Transaction IDs / UTR / bank reference', 'Date and time of incident', 'Bank statement showing fraud (if any)', 'Identity proof (as required)'],
      'National Cyber Crime Reporting Portal', 'https://cybercrime.gov.in/'),
    G('general', 'General / Police Complaint (FIR / Grievance)', 'fa-file-circle-exclamation',
      'For reporting a cognizable offence or raising a general grievance. For emergencies, call 112.',
      [
        ['Gather documents and facts', 'Write down what happened, when, where, and who was involved. Keep any supporting documents, photos, or messages. Carry ID proof if you go to a police station.'],
        ['Where to file', 'For emergencies call 112. For a cognizable offence, you can approach the local police station to report the matter. Procedures and terminology (FIR/complaint) depend on the facts and applicable law. You can also use state police online services where available (verify official state portals).'],
        ['Fees and timeline', 'Filing a police complaint/FIR does not require a fee. [Verify on official site] Timelines depend on the nature of the case and procedure. Ask for an acknowledgement/receipt where applicable.'],
        ['Follow-up', 'Keep a copy/number of your complaint. If you need legal help, contact a Legal Services Authority. For legal advice about your specific situation, consult a qualified lawyer.']
      ],
      ['Written summary of incident (date/time/place)', 'Identity and address proof', 'Supporting photos/videos/messages', 'Names/contact of witnesses (if any)', 'Any relevant documents (bills, receipts, etc.)'],
      'Emergency / Legal Aid', 'https://nalsa.gov.in/')
  ];

  function Q(id, category, difficulty, question, options, correctIndex, explanation) {
    return { id, category, difficulty, question, options, correctIndex, explanation };
  }
  const FALLBACK_QUIZ = {
    categories: ['Fundamental', 'Consumer', "Women's", 'Cybercrime', 'Legal Aid'],
    questions: [
      Q(1, 'Fundamental', 'Beginner', 'Which Article of the Constitution of India protects the Right to Life and Personal Liberty?', ['Article 14', 'Article 19', 'Article 21', 'Article 32'], 2, 'Article 21 states that no person shall be deprived of his life or personal liberty except according to procedure established by law.'),
      Q(2, 'Fundamental', 'Beginner', 'The Right to Equality is guaranteed under which Articles of the Constitution of India?', ['Articles 14-18', 'Articles 19-22', 'Articles 23-24', 'Articles 25-28'], 0, 'Articles 14 to 18 of the Constitution of India deal with the Right to Equality.'),
      Q(3, 'Fundamental', 'Beginner', 'Fundamental Rights are contained in which Part of the Constitution of India?', ['Part II', 'Part III', 'Part IV', 'Part V'], 1, 'Fundamental Rights are in Part III of the Constitution of India.'),
      Q(4, 'Fundamental', 'Intermediate', "Which Article is known as the 'Right to Constitutional Remedies'?", ['Article 21', 'Article 32', 'Article 226', 'Article 14'], 1, 'Article 32 provides the right to move the Supreme Court for enforcement of Fundamental Rights.'),
      Q(5, 'Fundamental', 'Beginner', 'Which of the following is a Fundamental Right under the Constitution of India?', ['Right to Property (as a Fundamental Right today)', 'Right to Freedom of Speech and Expression', 'Right to Vote in every election', 'Right to a Government Job'], 1, 'Freedom of Speech and Expression is a Fundamental Right under Article 19(1)(a). Right to Property is a constitutional/legal right under Article 300A.'),
      Q(6, 'Consumer', 'Beginner', 'Which law primarily governs consumer protection in India?', ['Consumer Protection Act, 2019', 'Sale of Goods Act, 1930', 'Indian Contract Act, 1872', 'Companies Act, 2013'], 0, 'The Consumer Protection Act, 2019 is the main law for consumer protection in India, replacing the 1986 Act.'),
      Q(7, 'Consumer', 'Beginner', 'Which of these is a recognised consumer right under the Consumer Protection Act, 2019?', ['Right to be informed', 'Right to free products', 'Right to ignore bills', 'Right to unlimited refunds without conditions'], 0, 'The Act recognises rights such as the right to be informed about goods/services, among others.'),
      Q(8, 'Consumer', 'Intermediate', 'Where can a consumer in India find an official portal for consumer grievance redressal guidance?', ['National Consumer Helpline (consumerhelpline.gov.in)', 'A random social media page', 'An unofficial messaging group', 'None of these'], 0, 'The National Consumer Helpline (consumerhelpline.gov.in) is an official government platform for consumer grievance guidance.'),
      Q(9, 'Consumer', 'Beginner', 'What should you keep as proof when making a consumer complaint?', ['Nothing is needed', 'Invoice/bill and records of the issue', 'Only a verbal promise', "Only a friend's message"], 1, 'Bills, invoices, and records of communication or defects help support a consumer complaint.'),
      Q(10, 'Consumer', 'Intermediate', 'Consumer disputes in India can be taken to which type of forum established under the Consumer Protection Act?', ['Consumer Commissions', 'Traffic Police only', 'Income Tax Department', 'Election Commission'], 0, 'Consumer Commissions (District, State, National) are established under the Consumer Protection Act for dispute redressal.'),
      Q(11, "Women's", 'Beginner', 'Under the Legal Services Authorities Act, 1987, are women a category eligible for free legal services (subject to the Authority\'s process)?', ['Yes', 'No', 'Only women above 60', 'Only government employees'], 0, 'Section 12 of the Legal Services Authorities Act, 1987 includes women among the categories entitled to legal services.'),
      Q(12, "Women's", 'Beginner', 'Which helpline number is widely listed in India for women in distress (verify on official site)?', ['181', '100', '139', '108'], 0, '181 is widely listed as the Women Helpline in India. Always verify current helpline details on official sources.'),
      Q(13, "Women's", 'Intermediate', 'Which law provides protection to women from domestic violence in India?', ['Protection of Women from Domestic Violence Act, 2005', 'Motor Vehicles Act, 1988', 'Negotiable Instruments Act, 1881', 'Indian Evidence Act, 1872'], 0, 'The Protection of Women from Domestic Violence Act, 2005 provides civil remedies for protection against domestic violence.'),
      Q(14, "Women's", 'Beginner', 'In an emergency where a woman is in immediate danger in India, which number should be called?', ['112', '1912', '155', '1234'], 0, '112 is the all-India emergency number.'),
      Q(15, "Women's", 'Intermediate', 'Free legal aid for eligible women can be sought from which authority?', ['District/State Legal Services Authority (DLSA/SLSA)', 'A private shopping mall', 'Any random website', 'None of these'], 0, 'Legal Services Authorities (DLSA/SLSA/NALSA) provide free legal services to eligible persons, including women.'),
      Q(16, 'Cybercrime', 'Beginner', 'What is the official portal in India for reporting cybercrime?', ['cybercrime.gov.in', 'socialmedia.com', 'randomreport.in', 'none.gov'], 0, 'The National Cyber Crime Reporting Portal is https://cybercrime.gov.in/.'),
      Q(17, 'Cybercrime', 'Beginner', 'Which number is commonly listed for reporting financial cyber fraud in India (verify on official site)?', ['1930', '999', '555', '101'], 0, '1930 is commonly listed as the national helpline for financial cyber fraud. Verify on the official cybercrime portal.'),
      Q(18, 'Cybercrime', 'Intermediate', 'What is a good first step if you face online financial fraud?', ['Wait for a week', 'Immediately report on the cybercrime portal / call 1930 and inform your bank', 'Delete all messages', 'Post your bank details publicly'], 1, 'Act quickly: report through official channels and inform your bank. Preserve evidence like transaction IDs and screenshots.'),
      Q(19, 'Cybercrime', 'Beginner', 'Which of these is an example of cybercrime?', ['Online phishing/fraud to steal money', 'Reading a printed newspaper', 'Walking in a park', 'Buying groceries in a shop'], 0, 'Phishing and online fraud are examples of cybercrime.'),
      Q(20, 'Cybercrime', 'Intermediate', 'Which Indian law is the primary legislation dealing with cybercrime and electronic commerce?', ['Information Technology Act, 2000', 'Indian Forest Act, 1927', 'Registration Act, 1908', 'Stamp Act, 1899'], 0, 'The Information Technology Act, 2000 is the primary law dealing with cybercrime and electronic records in India.'),
      Q(21, 'Legal Aid', 'Beginner', 'What does NALSA stand for?', ['National Legal Services Authority', 'National Law and Safety Agency', 'New All-India Legal Support Association', 'National Legal Students Association'], 0, 'NALSA stands for National Legal Services Authority.'),
      Q(22, 'Legal Aid', 'Beginner', 'What is the main purpose of Legal Services Authorities in India?', ['To provide free legal services to eligible persons and organise Lok Adalats', 'To sell legal forms for profit', 'To run private courts', 'To replace the police'], 0, 'Legal Services Authorities provide free legal services to eligible persons and organise Lok Adalats, among other functions.'),
      Q(23, 'Legal Aid', 'Intermediate', 'Which Act provides the statutory basis for legal services authorities in India?', ['Legal Services Authorities Act, 1987', 'Right to Information Act, 2005', 'Companies Act, 2013', 'Evidence Act, 1872'], 0, 'The Legal Services Authorities Act, 1987 constitutes legal services authorities at national, state, district and taluk levels.'),
      Q(24, 'Legal Aid', 'Beginner', 'Does this portal decide whether you are eligible for free legal aid?', ['No, eligibility is determined by the concerned Legal Services Authority', 'Yes, automatically', 'Yes, by a chatbot', 'Yes, by email'], 0, 'This portal provides general information only. Eligibility is determined by the concerned Legal Services Authority under the law.'),
      Q(25, 'Legal Aid', 'Intermediate', 'Where is the official website of NALSA?', ['https://nalsa.gov.in/', 'https://nalsa.com/', 'https://legalaid-example.in/', 'https://nalsa.org.in/'], 0, 'The official website of NALSA is https://nalsa.gov.in/.')
    ]
  };

  // ---------------------------------------------------------------------
  // Utilities
  // ---------------------------------------------------------------------
  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function norm(value) { return String(value || '').toLowerCase().replace(/\s+/g, ' ').trim(); }
  function textOf(value) { return String(value == null ? '' : value); }
  function unique(array) { return Array.from(new Set(array.filter(Boolean))); }
  function iconHtml(icon, className) {
    return '<i class="fa-solid ' + esc(icon || 'fa-circle-info') + (className ? ' ' + className : '') + '" aria-hidden="true"></i>';
  }

  function showToast(message, type) {
    const c = $('toastContainer');
    if (!c) return;
    const t = document.createElement('div');
    t.className = 'toast ' + (type || '');
    t.textContent = message;
    c.appendChild(t);
    setTimeout(() => t.remove(), 3800);
  }

  function setApiStatus(status, text) {
    const dot = $('apiDot'), label = $('apiStatusText');
    if (dot) dot.className = 'api-dot ' + (status || '');
    if (label) label.textContent = text;
  }

  async function api(path, options) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    try {
      const response = await fetch(API_BASE + path, Object.assign({ signal: controller.signal }, options || {}));
      if (!response.ok) throw new Error('HTTP ' + response.status);
      return await response.json();
    } finally {
      clearTimeout(timeout);
    }
  }

  async function safeApi(path, fallback) {
    if (!state.online) return fallback;
    try {
      const value = await api(path);
      return (value == null) ? fallback : value;
    } catch (e) {
      return fallback;
    }
  }

  function formatMessage(text) {
    let html = esc(text);
    html = html.replace(/(https?:\/\/[^\s]+)/g, (url) =>
      '<a class="chat-link" href="' + url + '" target="_blank" rel="noopener noreferrer">' + url + '</a>');
    return html.split(/\n\n+/).map(p => '<p>' + p.replace(/\n/g, '<br>') + '</p>').join('');
  }

  function highlight(text, terms) {
    let safe = esc(text);
    (terms || []).forEach(term => {
      term = String(term || '').trim();
      if (term.length < 2) return;
      const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      safe = safe.replace(new RegExp('(' + escaped + ')', 'ig'), '<mark class="search-hl">$1</mark>');
    });
    return safe;
  }

  // ---------------------------------------------------------------------
  // Theme and accessibility
  // ---------------------------------------------------------------------
  function initTheme() {
    const saved = localStorage.getItem('lap-theme');
    if (saved === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
    const font = parseInt(localStorage.getItem('lap-font-size'), 10);
    if (!isNaN(font) && font >= 85 && font <= 130) document.documentElement.style.fontSize = font + '%';

    const btn = $('themeToggle');
    if (btn) {
      const sync = () => {
        const dark = document.documentElement.getAttribute('data-theme') === 'dark';
        const icon = $('themeIcon');
        if (icon) icon.className = dark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
        btn.setAttribute('aria-pressed', String(dark));
        btn.setAttribute('title', dark ? 'Switch to light mode' : 'Switch to dark mode');
      };
      sync();
      btn.addEventListener('click', () => {
        const dark = document.documentElement.getAttribute('data-theme') === 'dark';
        if (dark) {
          document.documentElement.removeAttribute('data-theme');
          localStorage.setItem('lap-theme', 'light');
        } else {
          document.documentElement.setAttribute('data-theme', 'dark');
          localStorage.setItem('lap-theme', 'dark');
        }
        sync();
        showToast(dark ? 'Light mode enabled.' : 'Dark mode enabled.', 'success');
      });
    }

    const setFont = (delta) => {
      const current = parseInt(localStorage.getItem('lap-font-size'), 10) || 100;
      const next = Math.max(85, Math.min(130, current + delta));
      document.documentElement.style.fontSize = next + '%';
      localStorage.setItem('lap-font-size', String(next));
      showToast('Text size: ' + next + '%');
    };
    if ($('fontDecrease')) $('fontDecrease').addEventListener('click', () => setFont(-5));
    if ($('fontIncrease')) $('fontIncrease').addEventListener('click', () => setFont(5));
    if ($('fontReset')) $('fontReset').addEventListener('click', () => {
      document.documentElement.style.fontSize = '100%';
      localStorage.setItem('lap-font-size', '100');
      showToast('Text size reset to default.');
    });
  }

  // ---------------------------------------------------------------------
  // Reveal animations and counters
  // ---------------------------------------------------------------------
  let revealObserver = null;
  function observeReveals() {
    const els = document.querySelectorAll('.reveal:not(.visible)');
    if (!('IntersectionObserver' in window)) {
      els.forEach(el => el.classList.add('visible'));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08 });
    }
    els.forEach(el => revealObserver.observe(el));
  }

  function animateCounters() {
    document.querySelectorAll('.stat-number:not(.counted)').forEach(el => {
      el.classList.add('counted');
      const target = parseInt(el.getAttribute('data-target'), 10) || 0;
      const suffix = el.getAttribute('data-suffix') || '';
      const start = performance.now();
      const duration = 900;
      const tick = (now) => {
        const progress = Math.min(1, (now - start) / duration);
        el.textContent = Math.round(target * progress) + (progress === 1 ? suffix : '');
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  function bindAccordions(root) {
    const scope = root || document;
    scope.querySelectorAll('.accordion-trigger').forEach(btn => {
      if (btn.dataset.accordionBound) return;
      btn.dataset.accordionBound = '1';
      btn.addEventListener('click', () => {
        const panel = $(btn.getAttribute('aria-controls'));
        if (!panel) return;
        const open = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!open));
        panel.classList.toggle('open', !open);
      });
    });
  }

  // ---------------------------------------------------------------------
  // Navigation / routing
  // ---------------------------------------------------------------------
  function parseHash() {
    let raw = String(location.hash || '').replace(/^#/, '');
    if (!raw) raw = 'home';
    const parts = raw.split('?');
    const path = parts[0] || 'home';
    const params = new URLSearchParams(parts[1] || '');
    if (path.indexOf('right/') === 0) {
      return { route: 'right-detail', id: decodeURIComponent(path.slice(6)), params };
    }
    return { route: PAGE_IDS.indexOf(path) !== -1 ? path : 'home', id: null, params };
  }

  function showPage(route) {
    PAGE_IDS.forEach(id => {
      const el = $('page-' + id);
      if (el) el.style.display = (id === route) ? '' : 'none';
    });
    document.querySelectorAll('.nav-links a[data-route]').forEach(a => {
      const r = a.getAttribute('data-route');
      a.classList.toggle('active', r === route || (route === 'right-detail' && r === 'rights'));
    });
    if (route !== 'quiz') stopQuizTimer();
    window.scrollTo({ top: 0, behavior: 'auto' });
    observeReveals();
    if (route === 'home') animateCounters();
  }

  function navigateTo(route, params) {
    let hash = '#' + route;
    if (params && Object.keys(params).length) hash += '?' + new URLSearchParams(params).toString();
    if (location.hash === hash) handleRoute(); else location.hash = hash;
  }

  function handleRoute() {
    const parsed = parseHash();
    showPage(parsed.route);
    if (!state.loaded) return;
    if (parsed.route === 'right-detail' && parsed.id) {
      renderRightDetail(parsed.id);
    } else if (parsed.route === 'rights' && state.pendingCategory) {
      state.rightCategory = state.pendingCategory;
      state.pendingCategory = null;
      const search = $('rightsSearch');
      if (search) search.value = state.rightQuery || '';
      renderRights();
    } else if (parsed.route === 'complaints' && parsed.params.get('tab')) {
      const tab = parsed.params.get('tab');
      if (state.complaints.some(g => g.id === tab)) {
        state.activeComplaint = tab;
        renderComplaints();
      }
    }
  }

  function closeMobileMenu() {
    const toggle = $('navToggle'), menu = $('navMenu');
    if (menu) menu.classList.remove('open');
    if (toggle) {
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  }

  function handleSituation(kind) {
    if (kind === 'legal-aid') navigateTo('legal-aid');
    else if (kind === 'wages') navigateTo('complaints', { tab: 'labour' });
    else if (kind === 'harassment') navigateTo('complaints', { tab: 'women' });
    else if (kind === 'consumer') navigateTo('complaints', { tab: 'consumer' });
  }

  function initNav() {
    const toggle = $('navToggle'), menu = $('navMenu');
    if (toggle && menu) {
      toggle.addEventListener('click', () => {
        const open = menu.classList.toggle('open');
        toggle.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', String(open));
      });
    }

    document.addEventListener('click', (e) => {
      const scroll = e.target.closest('[data-scroll]');
      if (scroll) {
        const target = $(String(scroll.getAttribute('data-scroll')).replace(/^#/, ''));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          closeMobileMenu();
          return;
        }
      }

      const cat = e.target.closest('.category-card[data-category]');
      if (cat) {
        state.pendingCategory = cat.getAttribute('data-category') || 'All';
        state.rightQuery = '';
      }

      const situation = e.target.closest('.situation-card[data-situation]');
      if (situation) {
        e.preventDefault();
        handleSituation(situation.getAttribute('data-situation'));
        closeMobileMenu();
        return;
      }

      const anchor = e.target.closest('a[href^="#"]');
      if (anchor && !anchor.hasAttribute('data-route')) {
        const href = anchor.getAttribute('href');
        if (href && href !== '#' && href.indexOf('#right/') !== 0) {
          const id = href.slice(1);
          if ($(id)) {
            e.preventDefault();
            $(id).scrollIntoView({ behavior: 'smooth', block: 'start' });
            return;
          }
        }
      }

      const link = e.target.closest('a[href^="#"], button[data-route]');
      if (link) {
        const href = link.getAttribute('href') || ('#' + link.getAttribute('data-route'));
        if (href && href.charAt(0) === '#') {
          e.preventDefault();
          if (location.hash === href) handleRoute(); else location.hash = href;
          closeMobileMenu();
        }
      }
    });

    window.addEventListener('hashchange', handleRoute);
  }

  // ---------------------------------------------------------------------
  // Rendering helpers
  // ---------------------------------------------------------------------
  function rightCard(right, compact) {
    const cls = compact ? 'topic-card' : 'topic-card right-card reveal visible';
    return '<article class="' + cls + '"' + (compact ? '' : ' data-id="' + esc(right.id) + '"') + '>' +
      '<div class="topic-card-top"><span class="topic-icon">' + iconHtml(right.icon) + '</span><span class="badge">' + esc(right.category) + '</span></div>' +
      '<h3 class="topic-card-title">' + esc(right.title) + '</h3>' +
      '<p class="topic-card-text">' + esc(right.summary) + '</p>' +
      '<div class="topic-card-footer"><a class="card-link" href="#right/' + encodeURIComponent(right.id) + '">Read more ' + iconHtml('fa-arrow-right') + '</a></div>' +
    '</article>';
  }

  function resourceCard(resource, compact) {
    const cls = compact ? 'resource-card' : 'resource-list-card reveal visible resource-item';
    return '<article class="' + cls + '" data-category="' + esc(resource.category) + '" data-title="' + esc(resource.title) + '" data-desc="' + esc(resource.description) + '" data-type="' + esc(resource.typeBadge) + '">' +
      (compact
        ? '<div class="resource-type">' + esc(resource.typeBadge) + '</div>'
        : '<div class="resource-list-top"><span class="resource-icon">' + iconHtml(resource.icon) + '</span><span class="badge badge-outline">' + esc(resource.typeBadge) + '</span></div><div class="mb-8"><span class="badge">' + esc(resource.category) + '</span></div>') +
      '<h3>' + esc(resource.title) + '</h3><p>' + esc(resource.description) + '</p>' +
      '<a class="card-link" href="' + esc(resource.url) + '" target="_blank" rel="noopener noreferrer">Open official source ' + iconHtml('fa-arrow-up-right-from-square') + '</a>' +
    '</article>';
  }

  function faqAccordion(faqs, idPrefix) {
    if (!faqs.length) return '<div class="no-results">No FAQs available right now.</div>';
    return faqs.map((f, i) => '<div class="accordion-item">' +
      '<button class="accordion-trigger" aria-expanded="' + (i === 0 ? 'true' : 'false') + '" aria-controls="' + idPrefix + '-panel-' + i + '" id="' + idPrefix + '-btn-' + i + '"><span>' + esc(f.question) + '</span>' + iconHtml('fa-chevron-down', 'accordion-icon') + '</button>' +
      '<div class="accordion-panel' + (i === 0 ? ' open' : '') + '" id="' + idPrefix + '-panel-' + i + '" aria-labelledby="' + idPrefix + '-btn-' + i + '"><div class="accordion-panel-inner"><p>' + esc(f.answer) + '</p></div></div>' +
    '</div>').join('');
  }

  function renderHome() {
    const featured = $('homeFeaturedRights');
    if (featured) featured.innerHTML = state.rights.slice(0, 4).map(r => rightCard(r, true)).join('');
    const res = $('homeResources');
    if (res) res.innerHTML = state.resources.slice(0, 3).map(r => resourceCard(r, true)).join('');
    const faq = $('homeFaqAccordion');
    if (faq) faq.innerHTML = faqAccordion(state.faqs.slice(0, 4), 'home-faq');
    const cats = $('heroCategorySelect');
    if (cats) cats.innerHTML = '<option value="All">All categories</option>' + state.categories.map(c => '<option value="' + esc(c) + '">' + esc(c) + '</option>').join('');
    const rightCount = $('rightsCountMeta');
    if (rightCount) rightCount.textContent = state.rights.length + ' topics';
    bindAccordions();
    observeReveals();
  }

  function renderRightsCategoryList() {
    const list = $('rightsCategoryList');
    if (!list) return;
    const cats = state.categories.length ? state.categories : unique(state.rights.map(r => r.category));
    list.innerHTML = '<button type="button" class="category-filter active" data-category="All">All categories</button>' +
      cats.map(c => '<button type="button" class="category-filter" data-category="' + esc(c) + '">' + esc(c) + '</button>').join('');
  }

  function renderRights() {
    const grid = $('rightsGrid');
    if (!grid) return;
    const q = norm(state.rightQuery);
    const list = state.rights.filter(r => {
      const catOk = state.rightCategory === 'All' || r.category === state.rightCategory;
      const hay = norm((r.title || '') + ' ' + (r.category || '') + ' ' + (r.summary || ''));
      return catOk && (!q || hay.indexOf(q) !== -1);
    });
    grid.innerHTML = list.map(r => rightCard(r, false)).join('');
    const count = $('rightsCount');
    if (count) count.textContent = String(list.length);
    const none = $('rightsNoResults');
    if (none) none.style.display = list.length ? 'none' : 'block';
    document.querySelectorAll('#rightsCategoryList .category-filter').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-category') === state.rightCategory);
    });
    observeReveals();
  }

  function initRightsFilters() {
    const list = $('rightsCategoryList');
    if (list && !list.dataset.bound) {
      list.dataset.bound = '1';
      list.addEventListener('click', (e) => {
        const btn = e.target.closest('.category-filter');
        if (!btn) return;
        state.rightCategory = btn.getAttribute('data-category') || 'All';
        renderRights();
      });
    }
    const search = $('rightsSearch');
    if (search && !search.dataset.bound) {
      search.dataset.bound = '1';
      search.addEventListener('input', () => { state.rightQuery = search.value; renderRights(); });
    }
    ['clearRightsFilters', 'noResultsClear'].forEach(id => {
      const el = $(id);
      if (el && !el.dataset.bound) {
        el.dataset.bound = '1';
        el.addEventListener('click', () => {
          state.rightCategory = 'All'; state.rightQuery = '';
          if (search) search.value = '';
          renderRights();
        });
      }
    });
  }

  function renderRightDetail(id) {
    const r = state.rights.find(x => x.id === id);
    if (!r) {
      showToast('That rights topic was not found.', 'error');
      navigateTo('rights');
      return;
    }
    const map = {
      detailCategory: r.category, detailCategoryPill: r.category, detailTitle: r.title,
      detailSummary: r.summary, detailBreadcrumb: r.title, detailBadge: r.category,
      detailWhat: r.whatIsIt, detailWhy: r.whyItMatters, detailSimple: r.simpleExplanation,
      detailWho: r.whoIsProtected, detailLaw: r.relevantLaw, detailExample: r.example,
      detailDo: r.whatYouCanDo
    };
    Object.keys(map).forEach(key => {
      const el = $(key);
      if (el) el.textContent = textOf(map[key]);
    });
    const source = $('detailSource');
    if (source) {
      source.textContent = r.officialSourceName || 'Official source';
      source.href = r.officialSourceUrl || '#';
    }
    const related = $('relatedRights');
    if (related) {
      const items = state.rights.filter(x => x.category === r.category && x.id !== r.id).slice(0, 3);
      related.innerHTML = items.length
        ? items.map(x => '<a href="#right/' + encodeURIComponent(x.id) + '">' + iconHtml('fa-arrow-right') + esc(x.title) + '</a>').join('')
        : '<p class="muted-note">No other topics in this category yet.</p>';
    }
    observeReveals();
  }

  function initDetailActions() {
    const printBtn = $('printDetailBtn');
    if (printBtn) printBtn.addEventListener('click', () => window.print());
    const shareBtn = $('shareDetailBtn');
    if (shareBtn) shareBtn.addEventListener('click', async () => {
      const data = { title: document.title, text: $('detailTitle') ? $('detailTitle').textContent : '', url: location.href };
      try {
        if (navigator.share) {
          await navigator.share(data);
        } else if (navigator.clipboard) {
          await navigator.clipboard.writeText(location.href);
          showToast('Page link copied.', 'success');
        } else {
          showToast('Copy this page URL from the address bar.', 'warn');
        }
      } catch (e) {
        showToast('Sharing was cancelled.', 'warn');
      }
    });
  }

  function renderLegalAid() {
    const states = unique(state.aids.map(a => a.state));
    const districts = unique(state.aids.map(a => a.district));
    const s = $('aidState'), d = $('aidDistrict');
    const prevState = s ? s.value : 'All';
    const prevDistrict = d ? d.value : 'All';
    if (s) s.innerHTML = '<option value="All">All states</option>' + states.map(x => '<option value="' + esc(x) + '">' + esc(x) + '</option>').join('');
    if (d) d.innerHTML = '<option value="All">All districts</option>' + districts.map(x => '<option value="' + esc(x) + '">' + esc(x) + '</option>').join('');
    if (s) s.value = states.indexOf(prevState) !== -1 ? prevState : 'All';
    if (d) d.value = districts.indexOf(prevDistrict) !== -1 ? prevDistrict : 'All';
    state.aidState = s ? s.value : 'All';
    state.aidDistrict = d ? d.value : 'All';
    renderAids();
  }

  function renderAids() {
    const grid = $('aidGrid');
    if (!grid) return;
    const q = norm(state.aidQuery);
    const list = state.aids.filter(a => {
      const hay = norm((a.name || '') + ' ' + (a.state || '') + ' ' + (a.district || '') + ' ' + (a.type || '') + ' ' + (a.address || ''));
      return (state.aidState === 'All' || a.state === state.aidState) &&
        (state.aidDistrict === 'All' || a.district === state.aidDistrict) &&
        (state.aidType === 'All' || a.type === state.aidType) &&
        (!q || hay.indexOf(q) !== -1);
    });
    grid.innerHTML = list.map(a => '<article class="centre-card reveal visible">' +
      '<div class="centre-head"><span class="centre-icon">' + iconHtml(a.type === 'NALSA' ? 'fa-landmark' : 'fa-building-columns') + '</span><div><div class="centre-name">' + esc(a.name) + '</div><div style="margin-top:6px; display:flex; gap:8px; flex-wrap:wrap;"><span class="badge">' + esc(a.type) + '</span>' + (a.sample ? '<span class="badge sample-flag">Sample listing</span>' : '') + '</div></div></div>' +
      '<div class="centre-row">' + iconHtml('fa-location-dot') + '<span>' + esc(a.address) + '</span></div>' +
      '<div class="centre-row">' + iconHtml('fa-phone') + '<span>' + esc(a.phone) + '</span></div>' +
      '<div class="centre-row">' + iconHtml('fa-envelope') + '<span>' + esc(a.email) + '</span></div>' +
      '<div class="centre-row">' + iconHtml('fa-clock') + '<span>' + esc(a.timings) + '</span></div>' +
      '<div class="centre-actions"><a class="btn btn-primary btn-sm" href="' + esc(a.website) + '" target="_blank" rel="noopener noreferrer">' + iconHtml('fa-arrow-up-right-from-square') + ' Official website</a>' +
      '<a class="btn btn-secondary btn-sm" href="#legal-aid" data-route="legal-aid">' + iconHtml('fa-circle-info') + ' Verify details</a></div>' +
    '</article>').join('');
    const count = $('aidCount');
    if (count) count.textContent = String(list.length);
    const none = $('aidNoResults');
    if (none) none.style.display = list.length ? 'none' : 'block';
    observeReveals();
  }

  function initAidFilters() {
    const bind = (id, key) => {
      const el = $(id);
      if (el && !el.dataset.bound) {
        el.dataset.bound = '1';
        el.addEventListener('change', () => { state[key] = el.value; renderAids(); });
      }
    };
    bind('aidState', 'aidState');
    bind('aidDistrict', 'aidDistrict');
    bind('aidType', 'aidType');
    const search = $('aidSearch');
    if (search && !search.dataset.bound) {
      search.dataset.bound = '1';
      search.addEventListener('input', () => { state.aidQuery = search.value; renderAids(); });
    }
    const clear = $('aidClear');
    if (clear && !clear.dataset.bound) {
      clear.dataset.bound = '1';
      clear.addEventListener('click', () => {
        state.aidState = 'All'; state.aidDistrict = 'All'; state.aidType = 'All'; state.aidQuery = '';
        if ($('aidState')) $('aidState').value = 'All';
        if ($('aidDistrict')) $('aidDistrict').value = 'All';
        if ($('aidType')) $('aidType').value = 'All';
        if (search) search.value = '';
        renderAids();
      });
    }
  }

  function renderComplaints() {
    const root = $('complaintPanels');
    if (!root) return;
    root.innerHTML = state.complaints.map(g => '<div class="tab-panel" id="ctab-' + esc(g.id) + '" style="display:' + (state.activeComplaint === g.id ? 'block' : 'none') + '">' +
      '<div class="content-card">' +
      '<div class="guide-header"><div class="guide-icon">' + iconHtml(g.icon) + '</div><div><h2>' + esc(g.title) + '</h2><p>' + esc(g.summary) + '</p></div></div>' +
      '<div class="stepper">' + (g.steps || []).map((s, i) => '<div class="stepper-item"><div class="stepper-marker"><div class="stepper-num">' + (i + 1) + '</div><div class="stepper-line"></div></div><div class="stepper-content"><h3>' + esc(s.heading) + '</h3><p>' + esc(s.detail) + '</p></div></div>').join('') + '</div>' +
      '<div class="checklist-box"><div style="display:flex; justify-content:space-between; gap:16px; align-items:flex-start; flex-wrap:wrap; margin-bottom:14px;"><div><h3>' + iconHtml('fa-clipboard-check') + ' Document checklist</h3><p class="muted-note">Keep these ready where applicable. Requirements vary by case and forum.</p></div><button type="button" class="btn btn-outline btn-sm download-checklist-btn" data-guide-id="' + esc(g.id) + '">' + iconHtml('fa-download') + ' Download checklist</button></div><ul>' + (g.checklist || []).map(item => '<li>' + iconHtml('fa-square-check') + '<span>' + esc(item) + '</span></li>').join('') + '</ul></div>' +
      '<div class="detail-actions no-print"><a class="btn btn-primary" href="' + esc(g.officialPortalUrl) + '" target="_blank" rel="noopener noreferrer">' + iconHtml('fa-arrow-up-right-from-square') + ' Visit: ' + esc(g.officialPortalName) + '</a><a class="btn btn-secondary" href="#legal-aid" data-route="legal-aid">' + iconHtml('fa-hand-holding-heart') + ' Find free legal aid</a><button type="button" class="btn btn-secondary print-guide-btn">' + iconHtml('fa-print') + ' Print this guide</button></div>' +
      '</div></div>').join('');
    document.querySelectorAll('#complaintTabs .tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-ctab') === state.activeComplaint);
    });
    bindAccordions();
  }

  function initComplaints() {
    const tabs = $('complaintTabs');
    if (tabs && !tabs.dataset.bound) {
      tabs.dataset.bound = '1';
      tabs.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-ctab]');
        if (!btn) return;
        state.activeComplaint = btn.getAttribute('data-ctab');
        document.querySelectorAll('[id^="ctab-"]').forEach(panel => {
          panel.style.display = panel.id === 'ctab-' + state.activeComplaint ? 'block' : 'none';
        });
        document.querySelectorAll('#complaintTabs .tab-btn').forEach(b => b.classList.toggle('active', b === btn));
      });
    }
    if (!document.body.dataset.complaintActionsBound) {
      document.body.dataset.complaintActionsBound = '1';
      document.addEventListener('click', (e) => {
        const dl = e.target.closest('.download-checklist-btn');
        if (dl) {
          const guide = state.complaints.find(g => g.id === dl.getAttribute('data-guide-id'));
          if (!guide) return;
          const content = guide.title + '\n\nDocument checklist\n\n' +
            (guide.checklist || []).map(x => '- ' + x).join('\n') +
            '\n\nGeneral information only. Verify requirements on the official portal.';
          const url = URL.createObjectURL(new Blob([content], { type: 'text/plain;charset=utf-8' }));
          const a = document.createElement('a');
          a.href = url; a.download = guide.id + '-checklist.txt';
          document.body.appendChild(a); a.click(); a.remove();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
          showToast('Checklist downloaded.', 'success');
        }
        if (e.target.closest('.print-guide-btn')) window.print();
      });
    }
  }

  function renderResources() {
    const grid = $('resourceGrid');
    if (!grid) return;
    const q = norm(state.resourceQuery);
    const list = state.resources.filter(r => {
      const hay = norm((r.title || '') + ' ' + (r.description || '') + ' ' + (r.category || '') + ' ' + (r.typeBadge || ''));
      return (state.resourceCategory === 'All' || r.category === state.resourceCategory) && (!q || hay.indexOf(q) !== -1);
    });
    grid.innerHTML = list.map(r => resourceCard(r, false)).join('');
    const count = $('resourceCount');
    if (count) count.textContent = String(list.length);
    const none = $('resourceNoResults');
    if (none) none.style.display = list.length ? 'none' : 'block';
    document.querySelectorAll('#resourceTabs .tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-res-tab') === state.resourceCategory);
    });
    observeReveals();
  }

  function initResourceFilters() {
    const search = $('resourceSearch');
    if (search && !search.dataset.bound) {
      search.dataset.bound = '1';
      search.addEventListener('input', () => { state.resourceQuery = search.value; renderResources(); });
    }
    const select = $('resourceTypeFilter');
    if (select && !select.dataset.bound) {
      select.dataset.bound = '1';
      select.addEventListener('change', () => { state.resourceCategory = select.value; renderResources(); });
    }
    const tabs = $('resourceTabs');
    if (tabs && !tabs.dataset.bound) {
      tabs.dataset.bound = '1';
      tabs.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-res-tab]');
        if (!btn) return;
        state.resourceCategory = btn.getAttribute('data-res-tab') || 'All';
        if (select) select.value = state.resourceCategory;
        renderResources();
      });
    }
    const clear = $('clearResourceFilters');
    if (clear && !clear.dataset.bound) {
      clear.dataset.bound = '1';
      clear.addEventListener('click', () => {
        state.resourceCategory = 'All'; state.resourceQuery = '';
        if (search) search.value = '';
        if (select) select.value = 'All';
        renderResources();
      });
    }
  }

  function renderFaq() {
    const root = $('faqAccordion');
    if (root) {
      root.innerHTML = faqAccordion(state.faqs, 'faq');
      bindAccordions(root);
    }
  }

  // ---------------------------------------------------------------------
  // Search overlay
  // ---------------------------------------------------------------------
  function initialSearchMarkup() {
    return '<div class="search-empty"><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i><strong>Search the portal</strong><p>Type a topic like "fundamental rights", "consumer complaint", or "legal help Karnataka".</p></div>';
  }

  function openSearch(prefill, run) {
    const overlay = $('searchOverlay'), input = $('globalSearchInput');
    if (!overlay) return;
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    if (input) {
      input.value = prefill || '';
      setTimeout(() => { input.focus(); input.select(); }, 40);
    }
    if (run) runSearch();
    else {
      const results = $('globalSearchResults');
      if (results && !input.value.trim()) results.innerHTML = initialSearchMarkup();
    }
  }

  function closeSearch() {
    const overlay = $('searchOverlay');
    if (!overlay) return;
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
  }

  function localSearch(q) {
    const needle = norm(q);
    const out = [];
    const add = (type, title, snippet, target, category) => out.push({ type, title, snippet, target, category });
    state.rights.forEach(r => {
      if (norm((r.title || '') + ' ' + (r.summary || '') + ' ' + (r.category || '') + ' ' + (r.simpleExplanation || '')).indexOf(needle) !== -1) {
        add('Right', r.title, r.summary, 'right:' + r.id, r.category);
      }
    });
    state.aids.forEach(c => {
      if (norm((c.name || '') + ' ' + (c.state || '') + ' ' + (c.district || '') + ' ' + (c.type || '')).indexOf(needle) !== -1) {
        add('Legal Aid', c.name, c.type + ' - ' + c.district + ', ' + c.state, 'legal-aid', c.type);
      }
    });
    state.resources.forEach(r => {
      if (norm((r.title || '') + ' ' + (r.description || '') + ' ' + (r.category || '')).indexOf(needle) !== -1) {
        add('Resource', r.title, r.description, r.url, r.category);
      }
    });
    state.faqs.forEach(f => {
      if (norm((f.question || '') + ' ' + (f.answer || '')).indexOf(needle) !== -1) {
        add('FAQ', f.question, f.answer, 'faq', 'FAQ');
      }
    });
    state.complaints.forEach(g => {
      if (norm((g.title || '') + ' ' + (g.summary || '')).indexOf(needle) !== -1) {
        add('Complaint Guide', g.title, g.summary, 'complaints:' + g.id, 'Complaints');
      }
    });
    return out;
  }

  function renderSearchResults(q, results) {
    const root = $('globalSearchResults');
    if (!root) return;
    if (!q) { root.innerHTML = initialSearchMarkup(); return; }
    if (!results.length) {
      root.innerHTML = '<div class="search-empty"><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i><strong>No results found</strong><p>Try a different keyword such as "legal aid", "consumer", "cybercrime", or "fundamental rights".</p></div>';
      return;
    }
    const terms = q.split(/\s+/).filter(Boolean);
    root.innerHTML = '<p class="search-meta">' + results.length + ' result(s) for <strong>' + esc(q) + '</strong></p>' + results.map(item =>
      '<button type="button" class="search-result-item search-result-link" data-target="' + esc(item.target) + '">' +
        '<span class="search-result-icon">' + iconHtml(item.type === 'Right' ? 'fa-book-open' : item.type === 'Legal Aid' ? 'fa-hand-holding-heart' : item.type === 'FAQ' ? 'fa-circle-question' : 'fa-link') + '</span>' +
        '<span class="search-result-body"><span class="search-result-type">' + esc(item.type) + (item.category ? ' &bull; ' + esc(item.category) : '') + '</span>' +
        '<span class="search-result-title">' + highlight(item.title, terms) + '</span>' +
        '<span class="search-result-snippet">' + highlight(item.snippet, terms) + '</span></span>' +
      '</button>').join('');
  }

  async function runSearch() {
    const input = $('globalSearchInput');
    if (!input) return;
    const q = input.value.trim();
    if (!q) { renderSearchResults('', []); return; }
    const results = $('globalSearchResults');
    if (results) results.innerHTML = '<div class="search-empty"><i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i><strong>Searching...</strong></div>';
    let data;
    if (state.online) {
      try {
        data = await api('/search?q=' + encodeURIComponent(q));
        renderSearchResults(q, data.results || []);
        return;
      } catch (e) {
        // fall through to local search
      }
    }
    renderSearchResults(q, localSearch(q));
  }

  function handleSearchTarget(target) {
    if (!target) return;
    if (target.indexOf('http://') === 0 || target.indexOf('https://') === 0) {
      window.open(target, '_blank', 'noopener,noreferrer');
      return;
    }
    if (target.indexOf('right:') === 0) {
      const id = target.slice(6);
      const hash = '#right/' + encodeURIComponent(id);
      if (location.hash === hash) handleRoute(); else location.hash = hash;
      return;
    }
    if (target.indexOf('complaints:') === 0) {
      navigateTo('complaints', { tab: target.slice(11) });
      return;
    }
    if (target === 'faq' || target === 'legal-aid' || target === 'rights' || target === 'resources' || target === 'home' || target === 'about') {
      navigateTo(target);
    }
  }

  function initSearch() {
    const openBtn = $('searchOpenBtn'), closeBtn = $('searchCloseBtn'), overlay = $('searchOverlay');
    const input = $('globalSearchInput'), btn = $('globalSearchBtn'), results = $('globalSearchResults');
    if (openBtn) openBtn.addEventListener('click', () => openSearch('', false));
    if (closeBtn) closeBtn.addEventListener('click', closeSearch);
    if (overlay) overlay.addEventListener('click', (e) => { if (e.target === overlay) closeSearch(); });
    if (btn) btn.addEventListener('click', runSearch);
    if (input) input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); runSearch(); } });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && overlay && overlay.classList.contains('open')) closeSearch();
    });
    const suggestions = $('searchSuggestions');
    if (suggestions) suggestions.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-query]');
      if (!chip) return;
      if (input) input.value = chip.getAttribute('data-query') || '';
      runSearch();
    });
    if (results) results.addEventListener('click', (e) => {
      const item = e.target.closest('[data-target]');
      if (!item) return;
      const target = item.getAttribute('data-target');
      closeSearch();
      handleSearchTarget(target);
    });
    const heroForm = $('heroSearchForm'), heroInput = $('heroSearchInput'), heroCat = $('heroCategorySelect');
    if (heroForm) heroForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = (heroInput ? heroInput.value.trim() : '');
      const cat = heroCat ? heroCat.value : 'All';
      openSearch(q, false);
      if (cat && cat !== 'All') {
        state.pendingCategory = cat;
        state.rightQuery = '';
      }
      runSearch();
    });
  }

  // ---------------------------------------------------------------------
  // Carousel, back-to-top, contact form
  // ---------------------------------------------------------------------
  function initCarousel() {
    const slides = document.querySelectorAll('#tipsCarousel .tip-slide');
    if (!slides.length) return;
    let index = 0;
    const dots = document.querySelectorAll('#tipsDots .dot');
    const show = (i) => {
      index = (i + slides.length) % slides.length;
      slides.forEach((s, n) => s.classList.toggle('active', n === index));
      dots.forEach((d, n) => d.classList.toggle('active', n === index));
    };
    const prev = $('tipsPrev'), next = $('tipsNext');
    if (prev) prev.addEventListener('click', () => show(index - 1));
    if (next) next.addEventListener('click', () => show(index + 1));
    dots.forEach(d => d.addEventListener('click', () => show(parseInt(d.getAttribute('data-slide'), 10) || 0)));
    setInterval(() => show(index + 1), 7000);
  }

  function initBackToTop() {
    const btn = $('backToTop');
    if (!btn) return;
    const sync = () => btn.classList.toggle('show', window.scrollY > 400);
    window.addEventListener('scroll', sync, { passive: true });
    sync();
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  function initContactForm() {
    const form = $('contactForm'), count = $('msgCount'), message = $('cMessage'), success = $('contactSuccess');
    if (message && count) {
      const sync = () => count.textContent = String(message.value.length);
      message.addEventListener('input', sync);
      sync();
    }
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('cName'), email = $('cEmail'), msg = $('cMessage');
      if (!name.value.trim() || !email.value.trim() || !msg.value.trim()) {
        showToast('Please fill in your name, email, and message.', 'warn');
        return;
      }
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value.trim())) {
        showToast('Please enter a valid email address.', 'warn');
        email.focus();
        return;
      }
      if (success) success.classList.add('show');
      form.reset();
      if (count) count.textContent = '0';
      showToast('Demo message recorded (not sent).', 'success');
    });
  }

  // ---------------------------------------------------------------------
  // Quiz
  // ---------------------------------------------------------------------
  function filteredQuizQuestions(category) {
    const all = state.quiz.questions || [];
    return category === 'All' ? all.slice() : all.filter(q => q.category === category);
  }

  function renderQuizCategories() {
    const grid = $('quizCategoryGrid');
    if (!grid) return;
    const cats = state.quiz.categories && state.quiz.categories.length ? state.quiz.categories : unique((state.quiz.questions || []).map(q => q.category));
    grid.innerHTML = '<button type="button" class="quiz-cat-card selected" data-category="All"><h3>All Categories</h3><p>Mixed questions from all topics</p></button>' +
      cats.map(c => '<button type="button" class="quiz-cat-card" data-category="' + esc(c) + '"><h3>' + esc(c) + '</h3><p>Practice ' + esc(c.toLowerCase()) + ' basics</p></button>').join('');
    updateQuizSummary();
  }

  function updateQuizSummary() {
    const label = $('selectedCategoryLabel'), count = $('quizQuestionCount');
    if (label) label.textContent = quizState.selectedCategory === 'All' ? 'All categories' : quizState.selectedCategory;
    if (count) count.textContent = String(filteredQuizQuestions(quizState.selectedCategory).length);
  }

  function selectQuizCategory(category) {
    quizState.selectedCategory = category || 'All';
    document.querySelectorAll('#quizCategoryGrid .quiz-cat-card').forEach(btn => {
      btn.classList.toggle('selected', btn.getAttribute('data-category') === quizState.selectedCategory);
    });
    updateQuizSummary();
  }

  function stopQuizTimer() {
    if (quizState.timer) clearInterval(quizState.timer);
    quizState.timer = null;
    quizState.running = false;
  }

  function updateTimerDisplay() {
    const v = $('timerValue'), box = $('timerBox');
    if (v) v.textContent = String(Math.max(0, quizState.timeLeft));
    if (box) {
      box.classList.toggle('warning', quizState.timeLeft <= 10 && quizState.timeLeft > 5);
      box.classList.toggle('danger', quizState.timeLeft <= 5);
    }
  }

  function startTimer() {
    stopQuizTimer();
    quizState.timeLeft = 30;
    quizState.running = true;
    updateTimerDisplay();
    quizState.timer = setInterval(() => {
      quizState.timeLeft -= 1;
      updateTimerDisplay();
      if (quizState.timeLeft <= 0) {
        stopQuizTimer();
        showToast('Time up. Moving to the next question.', 'warn');
        nextQuestion();
      }
    }, 1000);
  }

  function renderQuestion() {
    const q = quizState.questions[quizState.current];
    if (!q) return;
    const set = (id, value) => { const el = $(id); if (el) el.textContent = textOf(value); };
    set('progressText', 'Question ' + (quizState.current + 1) + ' of ' + quizState.questions.length);
    set('questionCounter', (quizState.current + 1) + ' / ' + quizState.questions.length);
    set('questionCategory', q.category);
    set('questionDifficulty', q.difficulty);
    set('questionText', q.question);
    const fill = $('progressFill');
    if (fill) fill.style.width = (((quizState.current + 1) / quizState.questions.length) * 100).toFixed(1) + '%';
    const opts = $('optionsWrap');
    if (opts) {
      opts.innerHTML = (q.options || []).map((o, i) => '<button type="button" class="quiz-option' + (quizState.answers[quizState.current] === i ? ' selected' : '') + '" data-option="' + i + '"><span class="quiz-option-letter">' + String.fromCharCode(65 + i) + '</span><span class="quiz-option-text">' + esc(o) + '</span></button>').join('');
    }
    const prev = $('prevBtn'), next = $('nextBtn'), submit = $('submitBtn');
    if (prev) prev.disabled = quizState.current === 0;
    if (next) next.style.display = quizState.current === quizState.questions.length - 1 ? 'none' : '';
    if (submit) submit.style.display = quizState.current === quizState.questions.length - 1 ? '' : 'none';
    startTimer();
  }

  function startQuiz() {
    const qs = filteredQuizQuestions(quizState.selectedCategory);
    if (!qs.length) { showToast('No questions available for this category.', 'warn'); return; }
    quizState.questions = qs;
    quizState.current = 0;
    quizState.answers = new Array(qs.length).fill(null);
    if ($('quizSetup')) $('quizSetup').style.display = 'none';
    if ($('quizPanel')) $('quizPanel').style.display = '';
    if ($('quizResultPanel')) $('quizResultPanel').style.display = 'none';
    renderQuestion();
  }

  function nextQuestion() {
    if (quizState.current < quizState.questions.length - 1) {
      quizState.current += 1;
      renderQuestion();
    } else {
      submitQuiz();
    }
  }

  function prevQuestion() {
    if (quizState.current > 0) {
      quizState.current -= 1;
      renderQuestion();
    }
  }

  function submitQuiz() {
    stopQuizTimer();
    const total = quizState.questions.length;
    let correct = 0;
    quizState.questions.forEach((q, i) => { if (quizState.answers[i] === q.correctIndex) correct += 1; });
    const wrong = total - correct;
    const pct = total ? Math.round((correct / total) * 100) : 0;
    if ($('quizPanel')) $('quizPanel').style.display = 'none';
    if ($('quizResultPanel')) $('quizResultPanel').style.display = '';
    const set = (id, value) => { const el = $(id); if (el) el.textContent = textOf(value); };
    set('scoreValue', pct + '%');
    set('scoreLabel', correct + ' / ' + total + ' correct');
    set('resultMessage', pct >= 80 ? 'Excellent awareness! Keep learning and share what you know.' : pct >= 60 ? 'Good effort. Review the explanations to strengthen your basics.' : pct >= 40 ? 'Keep learning. The review below explains each answer.' : 'Everyone starts somewhere. Review the answers and try again.');
    set('statCorrect', correct);
    set('statWrong', wrong);
    set('statTotal', total);
    set('resultCategoryLabel', quizState.selectedCategory === 'All' ? 'All categories' : quizState.selectedCategory);
    const badge = $('resultBadge');
    if (badge) {
      const label = pct >= 80 ? 'Excellent' : pct >= 60 ? 'Good work' : pct >= 40 ? 'Keep learning' : 'Beginner';
      badge.innerHTML = iconHtml('fa-seedling') + ' ' + label;
    }
    const ring = $('scoreRing');
    if (ring) ring.style.background = 'conic-gradient(var(--gold) 0deg, var(--gold) ' + (pct * 3.6) + 'deg, #e6edf5 ' + (pct * 3.6) + 'deg)';
    const review = $('reviewList');
    if (review) {
      review.innerHTML = quizState.questions.map((q, i) => {
        const user = quizState.answers[i];
        const isCorrect = user === q.correctIndex;
        return '<div class="review-item' + (isCorrect ? '' : ' wrong') + '">' +
          '<div class="review-q">' + (i + 1) + '. ' + esc(q.question) + '</div>' +
          '<div class="review-a">Your answer: ' + esc(user == null ? 'Not answered' : q.options[user]) + ' &nbsp;|&nbsp; Correct answer: ' + esc(q.options[q.correctIndex]) + '</div>' +
          '<div style="margin-top:8px;">' + (q.options || []).map((o, n) => '<div class="option-review' + (n === q.correctIndex ? ' is-correct' : '') + (user === n && n !== q.correctIndex ? ' is-wrong' : '') + (user === n ? ' is-user' : '') + '">' + String.fromCharCode(65 + n) + '. ' + esc(o) + '</div>').join('') + '</div>' +
          '<div class="review-explanation">' + esc(q.explanation) + '</div>' +
        '</div>';
      }).join('');
    }
    observeReveals();
  }

  function backToQuizSetup() {
    stopQuizTimer();
    if ($('quizSetup')) $('quizSetup').style.display = '';
    if ($('quizPanel')) $('quizPanel').style.display = 'none';
    if ($('quizResultPanel')) $('quizResultPanel').style.display = 'none';
  }

  function initQuizControls() {
    const grid = $('quizCategoryGrid');
    if (grid && !grid.dataset.bound) {
      grid.dataset.bound = '1';
      grid.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-category]');
        if (btn) selectQuizCategory(btn.getAttribute('data-category') || 'All');
      });
    }
    if ($('startQuizBtn')) $('startQuizBtn').addEventListener('click', startQuiz);
    if ($('nextBtn')) $('nextBtn').addEventListener('click', nextQuestion);
    if ($('prevBtn')) $('prevBtn').addEventListener('click', prevQuestion);
    if ($('submitBtn')) $('submitBtn').addEventListener('click', submitQuiz);
    if ($('changeCategoryBtn')) $('changeCategoryBtn').addEventListener('click', backToQuizSetup);
    if ($('retakeBtn')) $('retakeBtn').addEventListener('click', backToQuizSetup);
    const opts = $('optionsWrap');
    if (opts && !opts.dataset.bound) {
      opts.dataset.bound = '1';
      opts.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-option]');
        if (!btn) return;
        quizState.answers[quizState.current] = parseInt(btn.getAttribute('data-option'), 10);
        renderQuestion();
      });
    }
  }

  // ---------------------------------------------------------------------
  // Chatbot (rule-based demo, not AI)
  // ---------------------------------------------------------------------
  function localChatReply(message) {
    const q = norm(message);
    if (!q) return 'Please type a question so I can help.';
    if (q.indexOf('hello') !== -1 || q.indexOf('hi ') === 0 || q.indexOf('namaste') !== -1) {
      return "Hello! I'm the Legal Awareness Assistant (demo). I can share general information about legal rights, free legal aid, and complaint procedures in India. How can I help you today?";
    }
    if (q.indexOf('legal aid') !== -1 || q.indexOf('nalsa') !== -1 || q.indexOf('slsa') !== -1 || q.indexOf('dlsa') !== -1) {
      return 'Free legal aid means free legal services for eligible persons under the Legal Services Authorities Act, 1987. Eligibility is decided by the concerned Legal Services Authority. Learn more at https://nalsa.gov.in/. (General information only.)';
    }
    if (q.indexOf('fundamental') !== -1 || q.indexOf('article 21') !== -1 || q.indexOf('equality') !== -1) {
      return 'Fundamental Rights are basic rights in Part III of the Constitution of India. Examples include the Right to Equality (Articles 14-18) and the Right to Life and Personal Liberty (Article 21). Read the official text at https://www.indiacode.nic.in/.';
    }
    if (q.indexOf('consumer') !== -1 || q.indexOf('refund') !== -1 || q.indexOf('defective') !== -1) {
      return 'For a consumer problem, keep your bill/invoice and records. You can first contact the seller/service provider or use the National Consumer Helpline: https://consumerhelpline.gov.in/. For formal disputes, Consumer Commissions exist under the Consumer Protection Act, 2019.';
    }
    if (q.indexOf('cyber') !== -1 || q.indexOf('online fraud') !== -1 || q.indexOf('1930') !== -1) {
      return 'Preserve evidence (screenshots, transaction IDs, messages). Report at the National Cyber Crime Reporting Portal: https://cybercrime.gov.in/. For financial cyber fraud, 1930 is commonly listed - verify on the official portal.';
    }
    if (q.indexOf('women') !== -1 || q.indexOf('181') !== -1 || q.indexOf('harassment') !== -1) {
      return 'If someone is in immediate danger, call 112. For women in distress, 181 is widely listed as the Women Helpline (verify on official sources). Legal Services Authorities may help eligible women with free legal services.';
    }
    if (q.indexOf('karnataka') !== -1 || q.indexOf('near me') !== -1) {
      return 'For legal aid in Karnataka, see the Karnataka State Legal Services Authority: https://karnataka.nalsa.gov.in/. Check the official site for the latest district/taluk contact details.';
    }
    if (q.indexOf('helpline') !== -1 || q.indexOf('phone') !== -1 || q.indexOf('call') !== -1) {
      return 'Important helplines (verify on official sites): 112 Emergency, 181 Women Helpline, 1930 Cyber Financial Fraud, 15100 NALSA. For contacts, visit https://nalsa.gov.in/.';
    }
    if (q.indexOf('quiz') !== -1) {
      return 'You can take the Awareness Quiz from the menu. It covers Fundamental Rights, Consumer, Women\'s Rights, Cybercrime, and Legal Aid. It is for awareness only.';
    }
    return 'I can help with general information about legal rights, free legal aid, consumer complaints, cybercrime reporting, and helplines. Try asking "What is free legal aid?" or "How do I report cybercrime?" For official details, visit https://nalsa.gov.in/ or https://www.indiacode.nic.in/.';
  }

  function appendChatMessage(who, text) {
    const root = $('chatbotMessages');
    if (!root) return null;
    const div = document.createElement('div');
    div.className = 'chat-msg ' + who;
    div.innerHTML = formatMessage(text);
    root.appendChild(div);
    root.scrollTop = root.scrollHeight;
    return div;
  }

  async function sendChatMessage(message) {
    const text = String(message || '').trim();
    if (!text) return;
    appendChatMessage('user', text);
    const input = $('chatbotInput');
    if (input) input.value = '';
    const typing = appendChatMessage('bot', 'Thinking...');
    if (typing) typing.classList.add('typing');
    let reply = localChatReply(text);
    if (state.online) {
      try {
        const data = await api('/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: text })
        });
        if (data && data.reply) reply = data.reply;
      } catch (e) {
        // keep local reply
      }
    }
    if (typing) {
      typing.classList.remove('typing');
      typing.innerHTML = formatMessage(reply);
    } else {
      appendChatMessage('bot', reply);
    }
    const root = $('chatbotMessages');
    if (root) root.scrollTop = root.scrollHeight;
  }

  function renderChatSuggestions(list) {
    const root = $('chatbotSuggestions');
    if (!root) return;
    const items = list && list.length ? list : ['What is free legal aid?', 'What are fundamental rights?', 'How do I file a consumer complaint?', 'Legal aid in Karnataka'];
    root.innerHTML = items.map(q => '<button class="suggestion-btn" type="button" data-question="' + esc(q) + '">' + esc(q) + '</button>').join('');
  }

  function initChatbot() {
    const toggle = $('chatbotToggle'), win = $('chatbotWindow'), close = $('chatbotClose'), clear = $('chatbotClear');
    const setOpen = (open) => {
      if (win) {
        win.classList.toggle('open', open);
        win.setAttribute('aria-hidden', String(!open));
      }
      if (toggle) {
        toggle.setAttribute('aria-expanded', String(open));
        const icon = $('chatbotToggleIcon');
        if (icon) icon.className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-comments';
      }
      if (open) {
        const input = $('chatbotInput');
        if (input) setTimeout(() => input.focus(), 40);
      }
    };
    if (toggle) toggle.addEventListener('click', () => setOpen(!(win && win.classList.contains('open'))));
    if (close) close.addEventListener('click', () => setOpen(false));
    if (clear) clear.addEventListener('click', () => {
      const root = $('chatbotMessages');
      if (root) root.innerHTML = '';
      appendChatMessage('bot', "Hello! I'm the Legal Awareness Assistant (demo). I share general information only, not legal advice. What would you like to know?");
    });

    const form = $('chatbotForm');
    if (form) form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = $('chatbotInput');
      sendChatMessage(input ? input.value : '');
    });
    const suggestions = $('chatbotSuggestions');
    if (suggestions) suggestions.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-question]');
      if (btn) sendChatMessage(btn.getAttribute('data-question'));
    });

    appendChatMessage('bot', "Hello! I'm the Legal Awareness Assistant (demo). I share general information only, not legal advice. What would you like to know?");
    renderChatSuggestions(null);
    safeApi('/chat/suggestions', null).then(list => {
      if (Array.isArray(list) && list.length) renderChatSuggestions(list);
    });
  }

  // ---------------------------------------------------------------------
  // Data loading
  // ---------------------------------------------------------------------
  async function loadData() {
    setApiStatus('', 'Connecting to backend...');
    try {
      await api('/health');
      state.online = true;
      setApiStatus('ok', 'Backend connected');
    } catch (e) {
      state.online = false;
      setApiStatus('err', 'Offline demo mode');
    }

    const [rights, categories, faqs, resources, aids, complaints, quiz] = await Promise.all([
      safeApi('/rights', FALLBACK_RIGHTS),
      safeApi('/rights/categories', FALLBACK_CATEGORIES),
      safeApi('/faqs', FALLBACK_FAQS),
      safeApi('/resources', FALLBACK_RESOURCES),
      safeApi('/legal-aid', FALLBACK_AIDS),
      safeApi('/complaints', FALLBACK_COMPLAINTS),
      safeApi('/quiz?category=All', FALLBACK_QUIZ)
    ]);

    state.rights = Array.isArray(rights) && rights.length ? rights : FALLBACK_RIGHTS;
    state.categories = Array.isArray(categories) && categories.length ? categories : FALLBACK_CATEGORIES;
    state.faqs = Array.isArray(faqs) && faqs.length ? faqs : FALLBACK_FAQS;
    state.resources = Array.isArray(resources) && resources.length ? resources : FALLBACK_RESOURCES;
    state.aids = Array.isArray(aids) && aids.length ? aids : FALLBACK_AIDS;
    state.complaints = Array.isArray(complaints) && complaints.length ? complaints : FALLBACK_COMPLAINTS;
    state.quiz = (quiz && Array.isArray(quiz.questions) && quiz.questions.length)
      ? { categories: quiz.categories || FALLBACK_QUIZ.categories, questions: quiz.questions }
      : FALLBACK_QUIZ;

    state.loaded = true;
    renderHome();
    renderRightsCategoryList();
    renderRights();
    renderLegalAid();
    renderComplaints();
    renderResources();
    renderFaq();
    renderQuizCategories();
    handleRoute();
  }

  function init() {
    initTheme();
    initNav();
    bindAccordions();
    initRightsFilters();
    initAidFilters();
    initResourceFilters();
    initComplaints();
    initDetailActions();
    initQuizControls();
    initSearch();
    initCarousel();
    initBackToTop();
    initContactForm();
    initChatbot();
    handleRoute();
    loadData();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
