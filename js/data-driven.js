(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const records = [];
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));

  const recordForm = $("recordForm");
  const recordRows = $("recordRows");
  const recordCount = $("recordCount");
  const recordFeedback = $("recordFeedback");

  function renderRecords() {
    recordCount.textContent = `${records.length} ${records.length === 1 ? "record" : "records"}`;
    if (!records.length) {
      recordRows.innerHTML = '<tr class="dd-empty"><td colspan="5">No records yet. Submit the form to add the first row.</td></tr>';
      return;
    }
    recordRows.innerHTML = records.map((record, index) => `
      <tr>
        <td>${index + 1}</td>
        <td><strong>${escapeHtml(record.name)}</strong></td>
        <td>${escapeHtml(record.email)}</td>
        <td><span class="dd-role-pill">${escapeHtml(record.role)}</span></td>
        <td><button type="button" class="dd-row-remove" data-remove="${index}" aria-label="Remove ${escapeHtml(record.name)}">Remove</button></td>
      </tr>`).join("");
  }

  recordForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!recordForm.reportValidity()) return;
    const name = $("recordName").value.trim();
    const email = $("recordEmail").value.trim();
    if (!name) {
      recordFeedback.textContent = "Please enter a name.";
      recordFeedback.className = "dd-inline-feedback error";
      $("recordName").focus();
      return;
    }
    records.push({ name, email, role: $("recordRole").value });
    renderRecords();
    recordForm.reset();
    $("recordName").focus();
    recordFeedback.textContent = "Record added successfully. It is now visible in the table.";
    recordFeedback.className = "dd-inline-feedback success";
  });

  recordRows.addEventListener("click", (event) => {
    const button = event.target.closest("[data-remove]");
    if (!button) return;
    records.splice(Number(button.dataset.remove), 1);
    renderRecords();
    recordFeedback.textContent = "Selected record removed. The table has been updated.";
    recordFeedback.className = "dd-inline-feedback";
  });

  $("clearRecords").addEventListener("click", () => {
    records.length = 0;
    renderRecords();
    recordFeedback.textContent = "The table has been cleared.";
    recordFeedback.className = "dd-inline-feedback";
  });

  const registrationForm = $("registrationForm");
  const registrationFeedback = $("registrationFeedback");
  const registrationResult = $("registrationResult");
  const dob = $("regDob");
  const today = new Date();
  dob.max = `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,"0")}-${String(today.getDate()).padStart(2,"0")}`;

  registrationForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = $("regName").value.trim();
    const email = $("regEmail").value.trim();
    const phone = $("regPhone").value.trim();
    const birthDate = dob.value;
    const gender = registrationForm.querySelector('input[name="gender"]:checked')?.value;
    const password = $("regPassword").value;
    const confirm = $("regConfirm").value;
    const terms = $("regTerms").checked;

    if (!registrationForm.reportValidity()) return;
    if (!/^\d{10}$/.test(phone)) {
      registrationFeedback.textContent = "Enter a valid 10-digit phone number.";
      registrationFeedback.className = "dd-registration-feedback error";
      $("regPhone").focus();
      return;
    }
    if (!gender) {
      registrationFeedback.textContent = "Please select Male or Female.";
      registrationFeedback.className = "dd-registration-feedback error";
      return;
    }
    if (password !== confirm) {
      registrationFeedback.textContent = "Passwords do not match. Please check both password fields.";
      registrationFeedback.className = "dd-registration-feedback error";
      $("regConfirm").focus();
      return;
    }
    if (!terms) {
      registrationFeedback.textContent = "Please agree to the demo terms to continue.";
      registrationFeedback.className = "dd-registration-feedback error";
      return;
    }
    const dobLabel = new Date(`${birthDate}T00:00:00`).toLocaleDateString("en-IN", {
      day: "2-digit", month: "short", year: "numeric"
    });
    registrationResult.innerHTML = `
      <div class="dd-profile-success"><span>✓</span><strong>Registration successful</strong><small>Demo account created for this practice session.</small></div>
      <dl class="dd-profile-details">
        <div><dt>Full name</dt><dd>${escapeHtml(name)}</dd></div>
        <div><dt>Email</dt><dd>${escapeHtml(email)}</dd></div>
        <div><dt>Phone</dt><dd>${escapeHtml(phone)}</dd></div>
        <div><dt>Date of birth</dt><dd>${escapeHtml(dobLabel)}</dd></div>
        <div><dt>Gender</dt><dd>${escapeHtml(gender)}</dd></div>
        <div><dt>Terms</dt><dd>Accepted</dd></div>
      </dl>`;
    registrationFeedback.textContent = "Success! Your demo registration has been validated. Passwords are not displayed or stored.";
    registrationFeedback.className = "dd-registration-feedback success";
    $("regPassword").value = "";
    $("regConfirm").value = "";
  });
})();
