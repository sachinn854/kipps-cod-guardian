(() => {
  "use strict";

  /* ------------------------------------------------------------------
     Config: edit only this block. Never put API keys or secrets here.
     ------------------------------------------------------------------ */

  // n8n production webhook URL. Use the URL with /webhook/ (not /webhook-test/).
  const N8N_WEBHOOK_URL = "https://kipps-cod-guardian.app.n8n.cloud/webhook/new-order";

  // Set to true to skip the network call and show the success state (UI testing only).
  const DEMO_MODE = false;

  // Owner's test WhatsApp number. Pre-filled and always editable.
  const DEMO_TEST_PHONE = "8298196139";

  // Public GitHub repo, shown in the footer.
  const GITHUB_REPO_URL = "https://github.com/sachinn854/kipps-cod-guardian";

  const REQUEST_TIMEOUT_MS = 20000;
  const LANG_KEY = "cod-guardian-lang";

  /* ------------------------------------------------------------------
     Catalogue and demo presets
     ------------------------------------------------------------------ */

  const PRODUCTS = [
    { name: "Cotton Kurta", price: 499 },
    { name: "Wireless Earbuds", price: 2499 },
    { name: "Smart Watch", price: 3999 },
    { name: "Premium Air Fryer", price: 6999 },
  ];

  // Low = score 0, Medium = score 1, High = score 5 (see README risk rules).
  const PRESETS = {
    low: {
      name: "Sachin",
      product: "Cotton Kurta",
      amount: 499,
      address: "Flat 12, MG Road, Hazratganj, Lucknow, Uttar Pradesh 226001",
    },
    medium: {
      name: "Sachin",
      product: "Wireless Earbuds",
      amount: 2499,
      address: "12 MG Road, Lucknow 226001",
    },
    high: {
      name: "Sachin",
      product: "Premium Air Fryer",
      amount: 6999,
      address: "MG Road Lucknow",
    },
  };

  /* ------------------------------------------------------------------
     Copy (English and Hindi)
     ------------------------------------------------------------------ */

  const I18N = {
    en: {
      skipToForm: "Skip to order form",
      brandTag: "Confirm before you ship",
      langToggleAria: "Switch language to Hindi",
      eyebrow: "Kipps.AI Hackathon · Customer Support",
      heroTitle: "Place your COD order",
      heroSub: "We confirm every Cash-on-Delivery order on WhatsApp before it ships, so your parcel reaches you without the back-and-forth.",
      point1: "WhatsApp confirmation before shipping",
      point2: "AI agent that fixes your address in chat",
      point3: "A human steps in when you ask",
      formTitle: "Order details",
      formSub: "All fields are required. Takes less than a minute.",
      codChip: "Cash on Delivery",
      demoLabel: "Fill demo data:",
      demoLow: "Low risk",
      demoMedium: "Medium risk",
      demoHigh: "High risk",
      demoHint: "Demo fills name, product, amount and address. Your phone number is never changed by a preset.",
      labelName: "Full name",
      placeholderName: "e.g. Sachin",
      labelPhone: "WhatsApp number",
      placeholderPhone: "10-digit number",
      hintPhone: "10 digits, starting with 6–9. No +91.",
      labelProduct: "Product",
      placeholderProduct: "Select a product",
      labelAmount: "Amount (Rs.)",
      placeholderAmount: "e.g. 2499",
      hintAmount: "Auto-filled from the product. You can edit it.",
      labelAddress: "Delivery address",
      placeholderAddress: "House / flat, street, area, city, state, 6-digit pincode",
      hintAddress: "At least 10 characters. Include your 6-digit pincode for a smoother confirmation.",
      labelConsent: "I agree to get order updates on WhatsApp",
      submit: "Place order",
      placing: "Placing order...",
      errName: "Enter your full name (2 to 60 characters).",
      errPhone: "Enter a valid 10-digit WhatsApp number starting with 6, 7, 8 or 9. Don't add +91.",
      errProduct: "Choose a product.",
      errAmount: "Enter an amount greater than 0.",
      errAddress: "Enter your full delivery address (at least 10 characters).",
      errConsent: "Please agree to receive order updates on WhatsApp.",
      errGeneric: "Something went wrong. Please try again.",
      errInvalid: "Please check your name, WhatsApp number and amount, then try again.",
      errNetworkDetail: "If this keeps happening, the n8n webhook needs to allow this site's origin (CORS).",
      errTimeoutDetail: "The request took too long and was stopped. Please try again.",
      errConfig: "The order form isn't connected to n8n yet. Set N8N_WEBHOOK_URL at the top of app.js.",
      successBadge: "Order placed",
      successTitle: "Order placed. We have sent a confirmation on WhatsApp. Please reply there to confirm.",
      successBody: "Open WhatsApp on your phone and tap Confirm order, Change address or Cancel order.",
      successOrderIdLabel: "Order ID",
      successSummaryTitle: "Order summary",
      summaryName: "Name",
      summaryPhone: "WhatsApp",
      summaryProduct: "Product",
      summaryAmount: "Amount",
      summaryRisk: "Risk level",
      riskLow: "Low",
      riskMedium: "Medium",
      riskHigh: "High",
      summaryAddress: "Delivery address",
      successWindow: "Messages are sent between 9 AM and 8 PM IST.",
      placeAnother: "Place another order",
      howTitle: "How it works",
      howSub: "Five steps from this form to a confirmed delivery.",
      step1Title: "You place the order",
      step1Body: "The form sends one request to an n8n webhook.",
      step2Title: "Risk check",
      step2Body: "n8n scores the order: Low, Medium or High risk.",
      step3Title: "Saved in Kipps Contacts",
      step3Body: "A contact is created with stage New and the order details.",
      step4Title: "WhatsApp confirmation",
      step4Body: "A template message arrives with Confirm order, Change address and Cancel order.",
      step5Title: "AI agent + human handoff",
      step5Body: "COD Guardian confirms, updates the address, cancels, or escalates to a human with a team alert.",
      footerMade: "Built for Kipps.AI Hackathon Season 2 · Customer Support track",
      footerHours: "Messages only between 9 AM and 8 PM IST",
      footerGithub: "GitHub repo",
    },
    hi: {
      skipToForm: "ऑर्डर फ़ॉर्म पर जाएँ",
      brandTag: "शिपिंग से पहले पुष्टि",
      langToggleAria: "भाषा अंग्रेज़ी में बदलें",
      eyebrow: "Kipps.AI हैकाथॉन · कस्टमर सपोर्ट",
      heroTitle: "अपना COD ऑर्डर करें",
      heroSub: "हम हर Cash-on-Delivery ऑर्डर की शिपिंग से पहले WhatsApp पर पुष्टि करते हैं, ताकि आपका पार्सल बिना भागदौड़ के आप तक पहुँचे।",
      point1: "शिपिंग से पहले WhatsApp पुष्टि",
      point2: "AI एजेंट जो चैट में ही आपका पता ठीक कर देता है",
      point3: "ज़रूरत पड़ने पर इंसान मदद के लिए आता है",
      formTitle: "ऑर्डर की जानकारी",
      formSub: "सभी फ़ील्ड ज़रूरी हैं। एक मिनट से भी कम समय लगेगा।",
      codChip: "कैश ऑन डिलीवरी",
      demoLabel: "डेमो डेटा भरें:",
      demoLow: "कम जोखिम",
      demoMedium: "मध्यम जोखिम",
      demoHigh: "ज़्यादा जोखिम",
      demoHint: "डेमो नाम, प्रोडक्ट, रकम और पता भरता है। प्रीसेट आपका फ़ोन नंबर कभी नहीं बदलता।",
      labelName: "पूरा नाम",
      placeholderName: "जैसे सचिन",
      labelPhone: "WhatsApp नंबर",
      placeholderPhone: "10 अंकों का नंबर",
      hintPhone: "10 अंक, 6–9 से शुरू। +91 न जोड़ें।",
      labelProduct: "प्रोडक्ट",
      placeholderProduct: "प्रोडक्ट चुनें",
      labelAmount: "रकम (रु.)",
      placeholderAmount: "जैसे 2499",
      hintAmount: "प्रोडक्ट चुनने पर अपने आप भर जाती है। आप इसे बदल सकते हैं।",
      labelAddress: "डिलीवरी पता",
      placeholderAddress: "मकान / फ़्लैट, गली, इलाका, शहर, राज्य, 6 अंकों का पिनकोड",
      hintAddress: "कम से कम 10 अक्षर। आसान पुष्टि के लिए 6 अंकों का पिनकोड ज़रूर लिखें।",
      labelConsent: "मैं WhatsApp पर ऑर्डर अपडेट पाने के लिए सहमत हूँ",
      submit: "ऑर्डर करें",
      placing: "ऑर्डर किया जा रहा है...",
      errName: "अपना पूरा नाम लिखें (2 से 60 अक्षर)।",
      errPhone: "6, 7, 8 या 9 से शुरू होने वाला सही 10 अंकों का WhatsApp नंबर डालें। +91 न लगाएँ।",
      errProduct: "कोई प्रोडक्ट चुनें।",
      errAmount: "0 से ज़्यादा रकम डालें।",
      errAddress: "अपना पूरा डिलीवरी पता लिखें (कम से कम 10 अक्षर)।",
      errConsent: "कृपया WhatsApp पर ऑर्डर अपडेट पाने की सहमति दें।",
      errGeneric: "कुछ गड़बड़ हो गई। कृपया फिर कोशिश करें।",
      errInvalid: "कृपया अपना नाम, WhatsApp नंबर और रकम जाँचें, फिर कोशिश करें।",
      errNetworkDetail: "अगर बार-बार ऐसा हो, तो n8n वेबहुक में इस साइट की CORS अनुमति चाहिए।",
      errTimeoutDetail: "रिक्वेस्ट बहुत लंबी हो गई और रोक दी गई। कृपया फिर कोशिश करें।",
      errConfig: "ऑर्डर फ़ॉर्म अभी n8n से जुड़ा नहीं है। app.js के ऊपर N8N_WEBHOOK_URL सेट करें।",
      successBadge: "ऑर्डर हो गया",
      successTitle: "ऑर्डर हो गया। हमने WhatsApp पर पुष्टि का मैसेज भेजा है। कृपया वहीं जवाब देकर पुष्टि करें।",
      successBody: "फ़ोन पर WhatsApp खोलें और Confirm order, Change address या Cancel order दबाएँ।",
      successOrderIdLabel: "ऑर्डर ID",
      successSummaryTitle: "ऑर्डर का सार",
      summaryName: "नाम",
      summaryPhone: "WhatsApp",
      summaryProduct: "प्रोडक्ट",
      summaryAmount: "रकम",
      summaryRisk: "जोखिम स्तर",
      riskLow: "कम",
      riskMedium: "मध्यम",
      riskHigh: "ज़्यादा",
      summaryAddress: "डिलीवरी पता",
      successWindow: "मैसेज सिर्फ़ सुबह 9 बजे से रात 8 बजे IST के बीच भेजे जाते हैं।",
      placeAnother: "एक और ऑर्डर करें",
      howTitle: "यह कैसे काम करता है",
      howSub: "इस फ़ॉर्म से पक्की डिलीवरी तक पाँच कदम।",
      step1Title: "आप ऑर्डर करते हैं",
      step1Body: "फ़ॉर्म n8n वेबहुक पर एक रिक्वेस्ट भेजता है।",
      step2Title: "जोखिम की जाँच",
      step2Body: "n8n ऑर्डर को कम, मध्यम या ज़्यादा जोखिम का स्कोर देता है।",
      step3Title: "Kipps Contacts में सेव",
      step3Body: "स्टेज New के साथ कॉन्टैक्ट बनता है और ऑर्डर की जानकारी सेव होती है।",
      step4Title: "WhatsApp पुष्टि",
      step4Body: "टेम्पलेट मैसेज आता है — Confirm order, Change address और Cancel order बटन के साथ।",
      step5Title: "AI एजेंट + इंसानी मदद",
      step5Body: "COD Guardian पुष्टि करता है, पता बदलता है, रद्द करता है, या टीम अलर्ट के साथ इंसान को सौंपता है।",
      footerMade: "Kipps.AI हैकाथॉन सीज़न 2 · कस्टमर सपोर्ट ट्रैक के लिए बनाया गया",
      footerHours: "मैसेज सिर्फ़ सुबह 9 – रात 8 बजे IST",
      footerGithub: "GitHub रेपो",
    },
  };

  /* ------------------------------------------------------------------
     Element references
     ------------------------------------------------------------------ */

  const $ = (id) => document.getElementById(id);

  const form = $("order-form");
  const formPanel = $("form-panel");
  const successPanel = $("success-panel");
  const successTitle = $("success-title");
  const successOrderId = $("success-order-id");
  const newOrderBtn = $("new-order-btn");
  const submitBtn = $("submit-btn");
  const submitLabel = $("submit-label");
  const formError = $("form-error");
  const formErrorText = $("form-error-text");
  const formErrorDetail = $("form-error-detail");
  const langToggle = $("lang-toggle");
  const langToggleLabel = $("lang-toggle-label");
  const githubLink = $("github-link");

  const nameInput = $("name");
  const phoneInput = $("phone");
  const productSelect = $("product");
  const amountInput = $("amount");
  const addressInput = $("address");
  const consentInput = $("consent");
  const honeypot = $("website");

  const summaryName = $("summary-name");
  const summaryPhone = $("summary-phone");
  const summaryProduct = $("summary-product");
  const summaryAmount = $("summary-amount");
  const summaryRiskRow = $("summary-risk-row");
  const summaryRisk = $("summary-risk");
  const summaryAddress = $("summary-address");

  const FIELD_ORDER = ["name", "phone", "product", "amount", "address", "consent"];
  const controls = {
    name: nameInput,
    phone: phoneInput,
    product: productSelect,
    amount: amountInput,
    address: addressInput,
    consent: consentInput,
  };

  /* ------------------------------------------------------------------
     State
     ------------------------------------------------------------------ */

  let currentLang = "en";
  let isSubmitting = false;
  let attempted = false;
  let currentErrors = {};
  let formErrorState = null;
  let lastOrder = null;

  /* ------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------ */

  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  function t(key) {
    const table = I18N[currentLang] || I18N.en;
    return table[key] || I18N.en[key] || key;
  }

  function normalizePhone(value) {
    return String(value || "").replace(/\D/g, "");
  }

  function makeOrderId() {
    return "ORD" + String(Date.now()).slice(-6);
  }

  function formatINR(amount) {
    try {
      return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
      }).format(amount);
    } catch (error) {
      return "Rs. " + Number(amount).toLocaleString("en-IN");
    }
  }

  function isWebhookConfigured(url) {
    return (
      typeof url === "string" &&
      /^https?:\/\//i.test(url) &&
      !/YOUR-N8N-HOST|YOUR-PRODUCTION-WEBHOOK-ID/i.test(url)
    );
  }

  function normalizeRiskLevel(value) {
    const level = String(value || "").trim().toLowerCase();
    if (level === "low") return "Low";
    if (level === "medium") return "Medium";
    if (level === "high") return "High";
    return "";
  }

  // DEMO_MODE only: mirror the n8n risk rules so the success state shows a level.
  function estimateRiskLevel(payload) {
    let score = 0;
    if (!/\b\d{6}\b/.test(payload.address)) score += 2;
    if (payload.address.length < 20) score += 1;
    if (payload.amount >= 2000) score += 1;
    if (payload.amount >= 5000) score += 1;
    return score >= 3 ? "High" : score >= 1 ? "Medium" : "Low";
  }

  /* ------------------------------------------------------------------
     Validation
     ------------------------------------------------------------------ */

  function validate() {
    const errors = {};

    const name = nameInput.value.trim();
    if (name.length < 2 || name.length > 60) errors.name = "errName";

    const phone = normalizePhone(phoneInput.value);
    if (!/^[6-9]\d{9}$/.test(phone)) errors.phone = "errPhone";

    if (!PRODUCTS.some((product) => product.name === productSelect.value)) {
      errors.product = "errProduct";
    }

    const amountRaw = amountInput.value.trim();
    const amount = Number(amountRaw);
    if (amountRaw === "" || !Number.isFinite(amount) || amount <= 0) {
      errors.amount = "errAmount";
    }

    if (addressInput.value.trim().length < 10) errors.address = "errAddress";

    if (!consentInput.checked) errors.consent = "errConsent";

    return errors;
  }

  function showFieldError(field, key) {
    const control = controls[field];
    const errorEl = $(field + "-error");
    if (!control || !errorEl) return;
    errorEl.textContent = t(key);
    errorEl.hidden = false;
    control.setAttribute("aria-invalid", "true");
    const wrapper = control.closest(".field");
    if (wrapper) wrapper.classList.add("has-error");
  }

  function clearFieldError(field) {
    const control = controls[field];
    const errorEl = $(field + "-error");
    if (!control || !errorEl) return;
    errorEl.textContent = "";
    errorEl.hidden = true;
    control.removeAttribute("aria-invalid");
    const wrapper = control.closest(".field");
    if (wrapper) wrapper.classList.remove("has-error");
  }

  function renderErrors(errors) {
    FIELD_ORDER.forEach((field) => {
      if (errors[field]) showFieldError(field, errors[field]);
      else clearFieldError(field);
    });
    currentErrors = errors;
  }

  function renderFormError() {
    if (!formErrorState) {
      formError.hidden = true;
      return;
    }
    formErrorText.textContent = t(formErrorState.key);
    const detail =
      formErrorState.detailText ||
      (formErrorState.detailKey ? t(formErrorState.detailKey) : "");
    formErrorDetail.textContent = detail;
    formErrorDetail.hidden = !detail;
    formError.hidden = false;
  }

  function showFormError(key, options) {
    formErrorState = {
      key,
      detailKey: options && options.detailKey,
      detailText: options && options.detailText,
    };
    renderFormError();
  }

  function clearFormError() {
    formErrorState = null;
    formError.hidden = true;
    formErrorDetail.hidden = true;
  }

  /* ------------------------------------------------------------------
     Loading, success and language
     ------------------------------------------------------------------ */

  function updateSubmitLabel() {
    submitLabel.textContent = t(isSubmitting ? "placing" : "submit");
  }

  function setLoading(loading) {
    submitBtn.disabled = loading;
    submitBtn.classList.toggle("is-loading", loading);
    submitBtn.setAttribute("aria-busy", loading ? "true" : "false");
    updateSubmitLabel();
  }

  function renderSuccess(order) {
    successOrderId.textContent = order.order_id;
    summaryName.textContent = order.name;
    summaryPhone.textContent = "+91 " + order.phone;
    summaryProduct.textContent = order.product;
    summaryAmount.textContent = formatINR(order.amount);
    summaryAddress.textContent = order.address;

    if (order.risk_level) {
      summaryRisk.textContent = t("risk" + order.risk_level);
      summaryRisk.className = "risk-pill risk-" + order.risk_level.toLowerCase();
      summaryRiskRow.hidden = false;
    } else {
      summaryRisk.textContent = "";
      summaryRisk.className = "risk-pill";
      summaryRiskRow.hidden = true;
    }
  }

  function showSuccess(order, response) {
    const riskLevel = normalizeRiskLevel(response && response.risk_level);
    const responseOrderId =
      response && typeof response.order_id === "string" && response.order_id.trim()
        ? response.order_id.trim()
        : order.order_id;

    lastOrder = { ...order, order_id: responseOrderId, risk_level: riskLevel };
    renderSuccess(lastOrder);
    clearFormError();
    formPanel.hidden = true;
    successPanel.hidden = false;
    successTitle.focus();
  }

  function applyLanguage(lang) {
    currentLang = lang === "hi" ? "hi" : "en";
    document.documentElement.lang = currentLang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.setAttribute("placeholder", t(el.dataset.i18nPlaceholder));
    });

    langToggleLabel.textContent = currentLang === "hi" ? "English" : "हिंदी";
    langToggle.setAttribute("aria-label", t("langToggleAria"));

    if (attempted) renderErrors(validate());
    if (formErrorState) renderFormError();
    if (!successPanel.hidden && lastOrder) renderSuccess(lastOrder);
    updateSubmitLabel();

    try {
      localStorage.setItem(LANG_KEY, currentLang);
    } catch (error) {
      /* storage can be blocked; language still switches for this page view */
    }
  }

  /* ------------------------------------------------------------------
     Network
     ------------------------------------------------------------------ */

  async function postOrder(payload) {
    if (!isWebhookConfigured(N8N_WEBHOOK_URL)) throw new Error("CONFIG");

    if (/\/webhook-test\//i.test(N8N_WEBHOOK_URL)) {
      console.warn(
        "COD Guardian: N8N_WEBHOOK_URL points at the test webhook. Use the production /webhook/ URL."
      );
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    let response;

    try {
      response = await fetch(N8N_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
    } catch (error) {
      if (error && error.name === "AbortError") throw new Error("TIMEOUT");
      throw error;
    } finally {
      clearTimeout(timer);
    }

    // 400 is a validation failure; other non-2xx statuses are generic failures.
    if (response.status === 400) {
      let serverMessage = "";
      try {
        const data = await response.json();
        if (data && typeof data.error === "string") serverMessage = data.error;
      } catch (error) {
        serverMessage = "";
      }
      const invalid = new Error("INVALID");
      invalid.serverMessage = serverMessage;
      throw invalid;
    }

    if (!response.ok) throw new Error("HTTP " + response.status);

    try {
      const data = await response.json();
      return data && typeof data === "object" ? data : {};
    } catch (error) {
      return {};
    }
  }

  /* ------------------------------------------------------------------
     Events
     ------------------------------------------------------------------ */

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (isSubmitting) return;
    if (!successPanel.hidden) return;
    if (honeypot.value.trim() !== "") return;

    clearFormError();

    const errors = validate();
    attempted = true;
    renderErrors(errors);

    const firstInvalid = FIELD_ORDER.find((field) => errors[field]);
    if (firstInvalid) {
      controls[firstInvalid].focus();
      return;
    }

    const payload = {
      name: nameInput.value.trim(),
      phone: normalizePhone(phoneInput.value),
      order_id: makeOrderId(),
      product: productSelect.value,
      address: addressInput.value.trim(),
      amount: Number(amountInput.value.trim()),
    };

    isSubmitting = true;
    setLoading(true);

    try {
      let response;
      if (DEMO_MODE) {
        await wait(650);
        response = {
          status: "order_received",
          order_id: payload.order_id,
          risk_level: estimateRiskLevel(payload),
        };
      } else {
        response = await postOrder(payload);
      }
      showSuccess(payload, response);
    } catch (error) {
      const message = error && error.message ? String(error.message) : "";
      if (message === "CONFIG") {
        showFormError("errConfig");
      } else if (message === "INVALID") {
        showFormError("errInvalid", {
          detailText: error && typeof error.serverMessage === "string" ? error.serverMessage : "",
        });
      } else if (message === "TIMEOUT") {
        showFormError("errGeneric", { detailKey: "errTimeoutDetail" });
      } else if (/^HTTP \d+$/.test(message)) {
        showFormError("errGeneric", { detailText: message });
      } else {
        showFormError("errGeneric", { detailKey: "errNetworkDetail" });
      }
    } finally {
      isSubmitting = false;
      setLoading(false);
    }
  });

  function handleLiveValidation(event) {
    const field = event.target && event.target.name;
    if (!attempted || !field || !(field in controls)) return;
    const errors = validate();
    if (errors[field]) showFieldError(field, errors[field]);
    else clearFieldError(field);
    currentErrors = errors;
  }

  form.addEventListener("input", handleLiveValidation);
  form.addEventListener("change", handleLiveValidation);

  productSelect.addEventListener("change", () => {
    const selected = PRODUCTS.find((product) => product.name === productSelect.value);
    if (!selected) return;
    amountInput.value = String(selected.price);
    if (attempted) {
      clearFieldError("amount");
      currentErrors = validate();
    }
  });

  document.querySelectorAll("[data-preset]").forEach((button) => {
    button.addEventListener("click", () => {
      const preset = PRESETS[button.dataset.preset];
      if (!preset) return;

      if (!nameInput.value.trim()) nameInput.value = preset.name;
      productSelect.value = preset.product;
      amountInput.value = String(preset.amount);
      addressInput.value = preset.address;

      attempted = false;
      currentErrors = {};
      FIELD_ORDER.forEach(clearFieldError);
      clearFormError();
    });
  });

  newOrderBtn.addEventListener("click", () => {
    form.reset();
    attempted = false;
    currentErrors = {};
    clearFormError();
    FIELD_ORDER.forEach(clearFieldError);
    phoneInput.value = DEMO_TEST_PHONE;
    lastOrder = null;
    successPanel.hidden = true;
    formPanel.hidden = false;
    nameInput.focus();
  });

  langToggle.addEventListener("click", () => {
    applyLanguage(currentLang === "en" ? "hi" : "en");
  });

  /* ------------------------------------------------------------------
     Init
     ------------------------------------------------------------------ */

  PRODUCTS.forEach((product) => {
    const option = document.createElement("option");
    option.value = product.name;
    option.textContent = product.name + " · " + formatINR(product.price);
    productSelect.appendChild(option);
  });

  phoneInput.value = DEMO_TEST_PHONE;
  githubLink.href = GITHUB_REPO_URL;

  let savedLang = "en";
  try {
    const stored = localStorage.getItem(LANG_KEY);
    if (stored === "en" || stored === "hi") savedLang = stored;
  } catch (error) {
    /* ignore blocked storage */
  }
  applyLanguage(savedLang);
})();
