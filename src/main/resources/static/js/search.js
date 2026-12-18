/**
 * search.js - Client-side site search for the Legal Aid & Rights Awareness Portal.
 * Searches a local index of the website's content (no AI, no external API).
 * Used by the search overlay on every page and can be opened via window.openSiteSearch(query).
 */
(function () {
  'use strict';

  // -------------------- Local search index --------------------
  // This is static demo content mirroring what's on the site.
  // When connected to a backend, this could be replaced by an API call.
  const SITE_INDEX = [
    // Rights
    { type: 'Right', title: 'Right to Equality', url: '/rights/right-to-equality', category: 'Fundamental',
      text: 'Every person is equal before the law. Articles 14-18 Constitution of India. Discrimination religion caste sex place of birth. Fundamental right.' },
    { type: 'Right', title: 'Right to Life and Personal Liberty', url: '/rights/right-to-life', category: 'Fundamental',
      text: 'Article 21 Constitution of India. No person shall be deprived of life or personal liberty except according to procedure established by law. Fundamental right dignity.' },
    { type: 'Right', title: 'Right to Education (Children)', url: '/rights/right-to-education', category: "Children's",
      text: 'Children aged 6 to 14 free and compulsory elementary education. Article 21A RTE Act 2009. School admission.' },
    { type: 'Right', title: 'Consumer Rights', url: '/rights/consumer-rights', category: 'Consumer',
      text: 'Consumer protection right to be informed choose heard seek redressal. Defective product deficient service unfair trade practice. Consumer Protection Act 2019 complaint helpline.' },
    { type: 'Right', title: 'Free Legal Aid for Women', url: '/rights/women-free-legal-aid', category: "Women's",
      text: 'Women entitled to free legal services Legal Services Authorities Act 1987 Section 12. NALSA SLSA DLSA legal aid lawyer support.' },
    { type: 'Right', title: "Rights of an Arrested Person", url: '/rights/rights-of-arrested-person', category: 'Police & Legal Procedure',
      text: 'Arrested person safeguards informed grounds of arrest consult lawyer produced before magistrate Article 22 21 Constitution. Police procedure.' },
    { type: 'Right', title: 'Right to Fair Wages (Workers)', url: '/rights/worker-wages', category: 'Workers',
      text: 'Workers wages payment labour law Code on Wages 2019 unpaid wages complaint labour office employer.' },
    { type: 'Right', title: 'Right to Report Cybercrime', url: '/rights/cyber-crime-reporting', category: 'Cybercrime',
      text: 'Report cybercrime online fraud hacking identity theft harassment. National Cyber Crime Reporting Portal cybercrime.gov.in 1930 financial fraud helpline IT Act 2000.' },
    { type: 'Right', title: 'Maintenance and Welfare of Senior Citizens', url: '/rights/senior-citizen-maintenance', category: 'Senior Citizens',
      text: 'Senior citizens parents maintenance welfare protection Maintenance and Welfare of Parents and Senior Citizens Act 2007 tribunal.' },

    // Pages / guides
    { type: 'Page', title: 'Know Your Rights', url: '/rights', category: 'Rights',
      text: 'Browse legal rights by category fundamental consumer women children senior citizens workers police cybercrime. Simple explanations verified sources.' },
    { type: 'Page', title: 'Free Legal Aid', url: '/legal-aid', category: 'Legal Aid',
      text: 'Free legal aid legal services NALSA SLSA DLSA Taluk Legal Services Committee eligibility how to apply find nearest legal aid office Karnataka legal help near me.' },
    { type: 'Page', title: 'Complaint Procedures', url: '/complaints', category: 'Complaints',
      text: 'How to file complaint consumer women labour cyber police FIR grievance step by step documents where to file fees timeline follow up.' },
    { type: 'Page', title: 'Legal Resources & Contacts', url: '/resources', category: 'Resources',
      text: 'Official websites guidelines forms NALSA KSLSA India Code cybercrime portal consumer helpline legal services authorities act.' },
    { type: 'Page', title: 'Awareness Quiz', url: '/quiz', category: 'Quiz',
      text: 'Test your legal awareness quiz fundamental rights consumer women cybercrime legal aid score badge.' },
    { type: 'Page', title: 'Frequently Asked Questions', url: '/faq', category: 'FAQ',
      text: 'FAQ what is legal aid who can apply where to find legal assistance legal information vs legal advice contact legal services authority.' },
    { type: 'Page', title: 'About the Portal', url: '/about', category: 'About',
      text: 'About mission team AITM Bhatkal CSE project legal awareness disclaimer contact.' },

    // Legal aid specific
    { type: 'Legal Aid', title: 'Find Legal Help in Karnataka', url: '/legal-aid', category: 'Legal Aid',
      text: 'Karnataka KSLSA Bengaluru District Legal Services Authority DLSA Uttara Kannada Dakshina Kannada Bhatkal Taluk Legal Services Committee legal help Karnataka.' },
    { type: 'Legal Aid', title: 'NALSA - National Legal Services Authority', url: 'https://nalsa.gov.in/', category: 'Legal Aid', external: true,
      text: 'NALSA national legal services authority free legal aid schemes lok adalat contact official website.' },

    // Complaints
    { type: 'Complaint Guide', title: 'Consumer Complaint', url: '/complaints#consumer', category: 'Consumer',
      text: 'Consumer complaint defective product deficient service invoice bill where to file consumer helpline consumer commission fees timeline.' },
    { type: 'Complaint Guide', title: 'Women / Domestic Violence Support', url: '/complaints#women', category: "Women's",
      text: 'Women domestic violence complaint protection officer one stop centre 181 helpline 112 emergency support legal aid.' },
    { type: 'Complaint Guide', title: 'Labour / Wage Complaint', url: '/complaints#labour', category: 'Workers',
      text: 'Labour complaint unpaid wages employer labour office wage slips attendance records grievance.' },
    { type: 'Complaint Guide', title: 'Cybercrime Complaint', url: '/complaints#cyber', category: 'Cybercrime',
      text: 'Cybercrime complaint online fraud report cybercrime.gov.in 1930 evidence screenshots transaction ID bank.' },
    { type: 'Complaint Guide', title: 'General / Police Complaint', url: '/complaints#general', category: 'Police & Legal Procedure',
      text: 'Police complaint FIR grievance emergency 112 local police station acknowledgement.' },

    // FAQs
    { type: 'FAQ', title: 'What is legal aid?', url: '/faq', category: 'FAQ',
      text: 'Legal aid means providing free legal services to eligible persons to access justice Legal Services Authorities Act 1987 NALSA SLSA DLSA.' },
    { type: 'FAQ', title: 'Who can apply for free legal aid?', url: '/faq', category: 'FAQ',
      text: 'Women children SC ST persons with disabilities victims of trafficking industrial workmen persons in custody low income Section 12 Legal Services Authorities Act.' },
    { type: 'FAQ', title: 'Where can I find legal assistance near me?', url: '/faq', category: 'FAQ',
      text: 'Nearest District Legal Services Authority DLSA Taluk Legal Services Committee NALSA SLSA website Karnataka KSLSA.' },
    { type: 'FAQ', title: 'Legal information vs legal advice', url: '/faq', category: 'FAQ',
      text: 'Legal information explains law generally. Legal advice is guidance for a specific situation from a qualified lawyer.' },

    // Resources
    { type: 'Resource', title: 'India Code - Digital Repository of Laws', url: 'https://www.indiacode.nic.in/', category: 'Resource', external: true,
      text: 'India Code official repository central state acts constitution bare acts laws.' },
    { type: 'Resource', title: 'Karnataka State Legal Services Authority (KSLSA)', url: 'https://karnataka.nalsa.gov.in/', category: 'Resource', external: true,
      text: 'KSLSA Karnataka state legal services authority legal aid district contacts Bengaluru.' },
    { type: 'Resource', title: 'National Cyber Crime Reporting Portal', url: 'https://cybercrime.gov.in/', category: 'Resource', external: true,
      text: 'Cybercrime report online cyber fraud 1930 portal government of India.' },
    { type: 'Resource', title: 'National Consumer Helpline', url: 'https://consumerhelpline.gov.in/', category: 'Resource', external: true,
      text: 'Consumer helpline grievance complaint product service government portal.' }
  ];

  function normalize(str) {
    return (str || '')
      .toLowerCase()
      .replace(/[’'`]/g, '')
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function highlight(text, terms) {
    let safe = escapeHtml(text);
    terms.forEach(function (term) {
      if (!term || term.length < 2) return;
      const re = new RegExp('(' + term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig');
      safe = safe.replace(re, '<mark class="search-hl">$1</mark>');
    });
    return safe;
  }

  function scoreItem(item, terms, rawQuery) {
    const hayTitle = normalize(item.title);
    const hayText = normalize(item.text);
    const hayCat = normalize(item.category);
    const hayType = normalize(item.type);
    const qNorm = normalize(rawQuery);
    let score = 0;

    if (!qNorm) return 0;

    // Exact phrase boosts
    if (hayTitle.includes(qNorm)) score += 50;
    if (hayText.includes(qNorm)) score += 20;
    if (hayCat.includes(qNorm)) score += 15;

    terms.forEach(function (t) {
      if (!t) return;
      if (hayTitle.includes(t)) score += 12;
      if (hayCat.includes(t)) score += 8;
      if (hayType.includes(t)) score += 4;
      if (hayText.includes(t)) score += 5;
    });

    // Small bonus for shorter title matches (more specific)
    if (score > 0 && hayTitle === qNorm) score += 30;

    return score;
  }

  function makeSnippet(item) {
    const text = item.text || '';
    // Return a friendly snippet (trim to ~140 chars)
    if (text.length <= 150) return text;
    return text.slice(0, 147).trim() + '...';
  }

  function iconForType(type) {
    const map = {
      'Right': 'fa-scale-balanced',
      'Page': 'fa-file-lines',
      'Legal Aid': 'fa-hand-holding-heart',
      'Complaint Guide': 'fa-file-circle-check',
      'FAQ': 'fa-circle-question',
      'Resource': 'fa-link'
    };
    return map[type] || 'fa-magnifying-glass';
  }

  function renderResults(query, results) {
    const container = document.getElementById('globalSearchResults');
    if (!container) return;

    const q = (query || '').trim();
    if (!q) {
      container.innerHTML = '<div class="search-empty"><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i><strong>Search the portal</strong><p>Type a topic like "fundamental rights", "consumer complaint", or "legal help Karnataka".</p></div>';
      return;
    }

    if (!results.length) {
      container.innerHTML =
        '<div class="search-empty">' +
          '<i class="fa-regular fa-face-frown" aria-hidden="true"></i>' +
          '<strong>No results found for "' + escapeHtml(q) + '"</strong>' +
          '<p>Try different words, for example: <button class="suggestion-chip inline-suggestion" data-query="fundamental rights">fundamental rights</button> ' +
          '<button class="suggestion-chip inline-suggestion" data-query="free legal aid">free legal aid</button> ' +
          '<button class="suggestion-chip inline-suggestion" data-query="consumer rights">consumer rights</button></p>' +
        '</div>';
      // Wire up inline suggestion chips
      container.querySelectorAll('.inline-suggestion').forEach(function (chip) {
        chip.addEventListener('click', function () {
          const val = chip.getAttribute('data-query');
          const input = document.getElementById('globalSearchInput');
          if (input) input.value = val;
          window.performSiteSearch(val);
        });
      });
      return;
    }

    const terms = normalize(q).split(' ').filter(Boolean);
    let html = '<p class="search-meta">Showing <strong>' + results.length + '</strong> result' + (results.length === 1 ? '' : 's') + ' for "<strong>' + escapeHtml(q) + '</strong>"</p>';

    results.forEach(function (item) {
      const external = item.external ? ' target="_blank" rel="noopener noreferrer"' : '';
      const extIcon = item.external ? ' <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" style="font-size:0.75em;"></i>' : '';
      html +=
        '<article class="search-result-item">' +
          '<div class="search-result-icon"><i class="fa-solid ' + iconForType(item.type) + '" aria-hidden="true"></i></div>' +
          '<div class="search-result-body">' +
            '<div class="search-result-type">' + escapeHtml(item.type) + (item.category ? ' &bull; ' + escapeHtml(item.category) : '') + '</div>' +
            '<a class="search-result-title" href="' + escapeHtml(item.url) + '"' + external + '>' + highlight(item.title, terms) + extIcon + '</a>' +
            '<p class="search-result-snippet">' + highlight(makeSnippet(item), terms) + '</p>' +
          '</div>' +
        '</article>';
    });

    container.innerHTML = html;
  }

  window.performSiteSearch = function (query) {
    const q = (query || '').trim();
    const terms = normalize(q).split(' ').filter(Boolean);

    if (!q) {
      renderResults('', []);
      return;
    }

    const scored = SITE_INDEX
      .map(function (item) { return { item: item, score: scoreItem(item, terms, q) }; })
      .filter(function (x) { return x.score > 0; })
      .sort(function (a, b) { return b.score - a.score; })
      .map(function (x) { return x.item; });

    // De-duplicate by URL+title
    const seen = new Set();
    const unique = [];
    scored.forEach(function (item) {
      const key = item.url + '|' + item.title;
      if (seen.has(key)) return;
      seen.add(key);
      unique.push(item);
    });

    renderResults(q, unique.slice(0, 12));
  };

  // If the page loads with a query param ?q=, open search automatically (nice UX)
  document.addEventListener('DOMContentLoaded', function () {
    const params = new URLSearchParams(window.location.search);
    const q = params.get('q');
    if (q && window.openSiteSearch) {
      window.openSiteSearch(q);
    }
  });
})();
