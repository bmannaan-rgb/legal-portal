/**
 * chatbot.js - Demo rule-based chatbot for the Legal Aid & Rights Awareness Portal.
 * NOT connected to any AI or external API.
 * Uses keyword matching against predefined replies based on site content.
 *
 * To connect a real API later:
 * - Replace getBotReply(text) with an async function that calls your backend endpoint.
 * - Keep the same return shape (string) and the UI code will continue to work.
 */
(function () {
  'use strict';

  // -------------------- Knowledge base (rule-based) --------------------
  const KB = [
    {
      keywords: ['hello', 'hi', 'hey', 'namaste', 'good morning', 'good evening'],
      answer: "Hello! I'm the Legal Awareness Assistant (demo). I can share general information about legal rights, free legal aid, and complaint procedures in India. How can I help you today?"
    },
    {
      keywords: ['free legal aid', 'legal aid', 'nalsa', 'slsa', 'dlsa', 'free lawyer', 'legal services'],
      answer: "Free legal aid means free legal services for eligible persons under the Legal Services Authorities Act, 1987. Legal Services Authorities (NALSA/SLSA/DLSA/Taluk Committees) may provide legal advice, representation, and other help.\n\nEligibility is determined by the concerned Legal Services Authority (this portal does not decide eligibility). You can learn more on our Free Legal Aid page or visit https://nalsa.gov.in/."
    },
    {
      keywords: ['fundamental right', 'fundamental rights', 'constitution', 'article 21', 'article 14', 'equality', 'right to life'],
      answer: "Fundamental Rights are basic rights guaranteed by the Constitution of India (Part III). Examples include the Right to Equality (Articles 14-18) and the Right to Life and Personal Liberty (Article 21).\n\nYou can explore these in simple language on our 'Know Your Rights' page, or read the official text on India Code: https://www.indiacode.nic.in/."
    },
    {
      keywords: ['consumer', 'refund', 'defective', 'product', 'service', 'seller', 'complaint consumer'],
      answer: "For a consumer problem (defective product or deficient service), keep your bill/invoice and records. You can first contact the seller/service provider. You may also use the National Consumer Helpline (https://consumerhelpline.gov.in/).\n\nFor formal disputes, Consumer Commissions exist under the Consumer Protection Act, 2019. See our Complaint Procedures page for a step-by-step guide. (General information only.)"
    },
    {
      keywords: ['women', 'domestic violence', 'harassment', 'woman', '181'],
      answer: "If someone is in immediate danger, call 112. For women in distress, 181 is widely listed as the Women Helpline (verify on official sources).\n\nWomen are also eligible for free legal services under the Legal Services Authorities Act, 1987 (eligibility determined by the authority). See our Women's rights topics and Complaint Procedures page for general guidance."
    },
    {
      keywords: ['cyber', 'online fraud', 'scam', 'hacked', 'phishing', '1930', 'cybercrime'],
      answer: "For cybercrime, preserve evidence (screenshots, transaction IDs, messages). Report at the National Cyber Crime Reporting Portal: https://cybercrime.gov.in/.\n\nFor financial cyber fraud, 1930 is commonly listed as the helpline (verify on the official portal). Act quickly and also inform your bank. See our Cybercrime guide for steps."
    },
    {
      keywords: ['karnataka', 'kslsa', 'bhatkal', 'uttara kannada', 'dakshina kannada', 'near me'],
      answer: "For legal aid in Karnataka, you can contact the Karnataka State Legal Services Authority (KSLSA): https://karnataka.nalsa.gov.in/.\n\nTo find the nearest District/Taluk Legal Services office, check the official KSLSA/NALSA websites for the latest contact details. Our Free Legal Aid page also has a sample directory with official links."
    },
    {
      keywords: ['arrest', 'police', 'fir', 'detained', 'custody'],
      answer: "An arrested person has important safeguards (for example, under Articles 21 and 22 of the Constitution). In general, a person should be informed of grounds of arrest and has the right to consult a lawyer.\n\nFor emergencies call 112. For free legal aid guidance, contact a Legal Services Authority. This is general information only — for advice about a specific case, consult a qualified lawyer."
    },
    {
      keywords: ['labour', 'worker', 'wages', 'salary', 'employer', 'unpaid'],
      answer: "For unpaid wages or labour issues, keep records (appointment letter, wage slips, attendance, bank statements). You can raise the issue with the employer in writing and approach the appropriate Labour Office/authority.\n\nSee our Complaint Procedures (Labour) page for general steps. For legal aid, contact your DLSA/SLSA. Verify procedures on official state labour websites."
    },
    {
      keywords: ['senior citizen', 'elderly', 'parents', 'maintenance'],
      answer: "Senior citizens and parents can seek maintenance and protection under the Maintenance and Welfare of Parents and Senior Citizens Act, 2007 (official text on India Code).\n\nFor local procedure, contact the designated authority in your area or a Legal Services Authority for guidance. See our 'Know Your Rights' page for a simple summary."
    },
    {
      keywords: ['quiz', 'test'],
      answer: "You can take our Awareness Quiz to test your knowledge of basic legal rights. It includes categories like Fundamental Rights, Consumer, Women's Rights, Cybercrime, and Legal Aid. Visit the Quiz page from the menu."
    },
    {
      keywords: ['contact', 'phone', 'helpline', 'number', 'call'],
      answer: "Important helplines (verify on official sites): 112 (Emergency), 181 (Women Helpline), 1930 (Cyber Crime - financial fraud), 15100 (NALSA). \n\nFor legal aid contacts, visit NALSA (https://nalsa.gov.in/) or your State Legal Services Authority website."
    },
    {
      keywords: ['eligibility', 'eligible', 'qualify'],
      answer: "Eligibility for free legal aid depends on the category and criteria under the Legal Services Authorities Act, 1987 (e.g., women, children, SC/ST, persons with disabilities, and others listed in Section 12).\n\nThis portal cannot decide eligibility. Please contact the concerned Legal Services Authority (DLSA/SLSA) for confirmation."
    },
    {
      keywords: ['how to file', 'file complaint', 'complain', 'complaint'],
      answer: "We have step-by-step complaint guides for Consumer, Women/Domestic Violence support, Labour, Cybercrime, and General/Police matters. Open the 'Complaint Procedures' page to see the steps, a checklist, and official portals.\n\nNote: procedures and timelines can vary — always verify on the official website."
    },
    {
      keywords: ['thank', 'thanks'],
      answer: "You're welcome! If you have another question about legal rights or free legal aid, feel free to ask. For official information, you can also visit https://nalsa.gov.in/."
    }
  ];

  const FALLBACK = "I can help with general information about legal rights, free legal aid, consumer complaints, cybercrime reporting, and helplines.\n\nTry asking: \"What is free legal aid?\", \"What are fundamental rights?\", or \"How do I report cybercrime?\" For official details, visit https://nalsa.gov.in/ or https://www.indiacode.nic.in/.";

  function normalize(str) {
    return (str || '').toLowerCase().replace(/[’'`]/g, '').replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  /**
   * getBotReply(text) - returns a string reply.
   * Replace this function with an async API call later if you connect a backend/AI.
   */
  function getBotReply(text) {
    const q = normalize(text);
    if (!q) return "Please type a question so I can help.";

    let best = null;
    let bestScore = 0;

    KB.forEach(function (entry) {
      let score = 0;
      entry.keywords.forEach(function (kw) {
        const k = normalize(kw);
        if (!k) return;
        if (q.includes(k)) {
          // longer keyword matches are more specific
          score += Math.min(10, k.split(' ').length * 3);
        }
      });
      if (score > bestScore) {
        bestScore = score;
        best = entry;
      }
    });

    if (best && bestScore >= 3) return best.answer;
    return FALLBACK;
  }

  // -------------------- UI --------------------
  document.addEventListener('DOMContentLoaded', function () {
    const toggle = document.getElementById('chatbotToggle');
    const windowEl = document.getElementById('chatbotWindow');
    const close = document.getElementById('chatbotClose');
    const form = document.getElementById('chatbotForm');
    const input = document.getElementById('chatbotInput');
    const messages = document.getElementById('chatbotMessages');
    const suggestions = document.getElementById('chatbotSuggestions');

    if (!toggle || !windowEl || !messages) return;

    let greeted = false;

    function openChat() {
      windowEl.classList.add('open');
      windowEl.setAttribute('aria-hidden', 'false');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.querySelector('.chatbot-toggle-label').textContent = 'Close';
      const icon = document.getElementById('chatbotToggleIcon');
      if (icon) icon.className = 'fa-solid fa-xmark';
      if (!greeted) {
        addBotMessage("Hello! I'm the Legal Awareness Assistant (demo). I can share general information about rights, free legal aid, and complaint procedures. This is not legal advice.");
        greeted = true;
      }
      setTimeout(() => { if (input) input.focus(); }, 100);
    }

    function closeChat() {
      windowEl.classList.remove('open');
      windowEl.setAttribute('aria-hidden', 'true');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.querySelector('.chatbot-toggle-label').textContent = 'Ask';
      const icon = document.getElementById('chatbotToggleIcon');
      if (icon) icon.className = 'fa-solid fa-comments';
    }

    toggle.addEventListener('click', function () {
      if (windowEl.classList.contains('open')) closeChat(); else openChat();
    });
    if (close) close.addEventListener('click', closeChat);

    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function formatMessage(text) {
      // Escape then convert URLs and newlines to safe HTML
      let html = escapeHtml(text);
      // linkify URLs
      html = html.replace(/(https?:\/\/[^\s]+)/g, function (url) {
        return '<a class="chat-link" href="' + url + '" target="_blank" rel="noopener noreferrer">' + url + '</a>';
      });
      // paragraphs
      const parts = html.split(/\n\n+/).map(p => '<p>' + p.replace(/\n/g, '<br>') + '</p>');
      return parts.join('');
    }

    function addMessage(text, who) {
      const div = document.createElement('div');
      div.className = 'chat-msg ' + who;
      div.innerHTML = formatMessage(text);
      messages.appendChild(div);
      messages.scrollTop = messages.scrollHeight;
    }

    function addBotMessage(text) { addMessage(text, 'bot'); }
    function addUserMessage(text) { addMessage(text, 'user'); }

    function handleUserInput(text) {
      const trimmed = (text || '').trim();
      if (!trimmed) return;
      addUserMessage(trimmed);
      // Simulate small "thinking" delay for a natural feel
      setTimeout(function () {
        const reply = getBotReply(trimmed);
        addBotMessage(reply);
      }, 300);
    }

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        const val = input ? input.value : '';
        if (input) input.value = '';
        handleUserInput(val);
      });
    }

    // Suggestion buttons
    if (suggestions) {
      suggestions.addEventListener('click', function (e) {
        const btn = e.target.closest('.suggestion-btn');
        if (!btn) return;
        const q = btn.getAttribute('data-question') || btn.textContent.trim();
        handleUserInput(q);
      });
    }

    // Clear chat
    const clearBtn = document.getElementById('chatbotClear');
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        messages.innerHTML = '';
        greeted = false;
        addBotMessage("Chat cleared. I'm the Legal Awareness Assistant (demo). Ask me about rights, free legal aid, or complaint procedures. General information only.");
        greeted = true;
        if (input) input.focus();
      });
    }
  });
})();
