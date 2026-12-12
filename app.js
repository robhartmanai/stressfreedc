(() => {
  "use strict";

  // -------------------------------------------------------------------------
  // CSORT Batch 01 — configuration
  // -------------------------------------------------------------------------
  // OpenApps form endpoint. Submissions are stored on the form and readable
  // with the private owner key; no third-party inbox is involved.
  const FORM_ENDPOINT =
    "https://functions.openapps.xyz/apps/cf614aedcf4cdabfa9c45095/api/forms/Asss99Uyvrq8FzumaVqY/responses";

  // Standalone version of the same application, used as a no-JS fallback.
  const FORM_FALLBACK = "https://forms-free.openapps.xyz/f/Asss99Uyvrq8FzumaVqY";

  // Paste your Stripe / PayPal payment link here. Leave empty to use the
  // "request your payment link" email fallback while the checkout is connected.
  const PAYMENT_LINK = "";

  // Contact address used by the fallback link. Set up hello@stressfreedc.org
  // (or change this) before launch.
  const ORG_EMAIL = "hello@stressfreedc.org";

  // Increment after each completed $139 payment. At 8 the form closes.
  const SEATS_TAKEN = 0;

  // OpenApps question IDs for the Batch 01 application.
  const Q = {
    name: "PDbm7iSy",
    email: "RR56s8Fr",
    school: "xkdfvLWy",
    level: "z4afsae6",
    phone: "hHfNQaaX",
    message: "6LYP5jtk",
    role: "cCKuxAj2",
    agreement: "cBCssgj8"
  };

  // -------------------------------------------------------------------------

  const form = document.getElementById("apply-form");
  const formCard = document.getElementById("form-card");
  const success = document.getElementById("success");
  const errorBox = document.getElementById("form-error");
  const submitBtn = document.getElementById("submit-btn");
  const paymentBtn = document.getElementById("payment-btn");
  const fallbackBtn = document.getElementById("payment-fallback");
  const successName = document.getElementById("success-name");
  const seatStatus = document.getElementById("seat-status");

  if (!form || !success || !formCard) return;

  const firstName = (value) => {
    const clean = String(value || "").trim().split(/\s+/)[0];
    return clean || "friend";
  };

  function showError(message) {
    errorBox.textContent = message;
    errorBox.hidden = false;
  }

  function clearError() {
    errorBox.textContent = "";
    errorBox.hidden = true;
  }

  function paymentLinks(name, email) {
    if (PAYMENT_LINK) {
      paymentBtn.href = PAYMENT_LINK;
      paymentBtn.hidden = false;
      fallbackBtn.hidden = true;
      return;
    }

    paymentBtn.hidden = true;
    fallbackBtn.hidden = false;

    const subject = encodeURIComponent("Payment link request — CSORT Batch 01");
    const body = encodeURIComponent(
      `Hi CSORT,\n\nI just applied to Batch 01. Please send my $139 payment link.\n\nName: ${name}\nEmail: ${email}\n`
    );
    fallbackBtn.href = `mailto:${ORG_EMAIL}?subject=${subject}&body=${body}`;
  }

  if (seatStatus) {
    seatStatus.textContent = SEATS_TAKEN >= 8
      ? "batch full"
      : SEATS_TAKEN === 0
        ? "First batch"
        : `${Math.max(0, 8 - SEATS_TAKEN)} seats open`;
  }

  if (SEATS_TAKEN >= 8) {
    form.hidden = true;
    const full = document.createElement("div");
    full.className = "success";
    full.innerHTML = `
      <div class="success-icon" aria-hidden="true">
        <svg viewBox="0 0 48 48"><path d="M12 24h24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>
      </div>
      <p class="eyebrow">Batch 01 · full</p>
      <h3>The first eight seats are taken.</h3>
      <p>Applications are still welcome. We'll contact you about the next batch and your place on the waitlist.</p>
      <a class="btn btn-primary" href="#apply">Join the waitlist</a>
    `;
    formCard.appendChild(full);
    return;
  }

  paymentLinks("", "");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    clearError();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const data = new FormData(form);
    const name = firstName(data.get(Q.name));
    const email = String(data.get(Q.email) || "").trim();

    const answers = {
      [Q.name]: String(data.get(Q.name) || "").trim(),
      [Q.email]: email,
      [Q.school]: String(data.get(Q.school) || "").trim(),
      [Q.level]: String(data.get(Q.level) || "").trim(),
      [Q.message]: String(data.get(Q.message) || "").trim(),
      [Q.role]: String(data.get(Q.role) || "Student").trim(),
      [Q.agreement]: "yes"
    };

    const phone = String(data.get(Q.phone) || "").trim();
    if (phone) answers[Q.phone] = phone;

    submitBtn.disabled = true;
    const originalLabel = submitBtn.textContent;
    submitBtn.textContent = "Submitting…";

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({ answers })
      });

      const payload = await response.json().catch(() => ({}));
      const ok = response.ok && payload && payload.ok === true;

      if (!ok) {
        const message = String(payload.message || payload.error || "");
        throw new Error(
          message ||
          `Submission failed (${response.status}). Please try again, open the standalone application, or email hello@stressfreedc.org.`
        );
      }

      form.hidden = true;
      success.hidden = false;
      successName.textContent = name;
      paymentLinks(name, email);
      success.focus();
      success.scrollIntoView({ behavior: "smooth", block: "center" });
    } catch (error) {
      showError(error.message || "Something went wrong submitting your application. Please try again or email hello@stressfreedc.org.");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalLabel;
    }
  });
})();
