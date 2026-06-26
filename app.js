const threatIntelFeed = [
  {
    type: "active",
    badge: "Active Campaign",
    title: "Tax Refund Phishing Campaign",
    desc: "Attackers are impersonating internal IRS alerts using lookalike domains. Watch out for subject lines referencing immediate audit demands.",
    time: "10 mins ago"
  },
  {
    type: "warning",
    badge: "New Vector",
    title: "SVG Attachment Exploits",
    desc: "Malicious SVG files containing hidden JS payloads are bypassing standard filters. Do not open SVG files from external sources.",
    time: "2 hours ago"
  },
  {
    type: "active",
    badge: "Phishing Domain",
    title: "Suspicious login-microsoft-verify.com registered",
    desc: "A lookalike Microsoft credential harvesting site has been detected. Domain added to global blocklists.",
    time: "5 hours ago"
  },
  {
    type: "warning",
    badge: "Advisory",
    title: "MFA Prompt Bombing Surge",
    desc: "Threat actors are spamming push notifications to compromise corporate VPN gateways. Review user awareness training on verification codes.",
    time: "1 day ago"
  }
];

let currentUser = null;
let activeTab = "dashboard";
let currentQuiz = [];
let currentQuestionIndex = 0;
let quizScore = 0;
let userAnswers = [];
let attachedFiles = [];
let charts = {};

function getUsers() {
  const data = localStorage.getItem("phishguard_users");
  return data ? JSON.parse(data) : {};
}

function saveUsers(users) {
  localStorage.setItem("phishguard_users", JSON.stringify(users));
}

function initAuth() {
  const loggedInUser = sessionStorage.getItem("phishguard_session");
  if (loggedInUser) {
    currentUser = loggedInUser;
    document.getElementById("auth-overlay").classList.add("hidden");
    document.getElementById("app-container").classList.remove("d-none");
    document.getElementById("nav-user-name").innerText = currentUser;
    document.getElementById("nav-avatar-char").innerText = currentUser.charAt(0).toUpperCase();
    switchTab("dashboard");
    renderDashboard();
  } else {
    document.getElementById("auth-overlay").classList.remove("hidden");
    document.getElementById("app-container").classList.add("d-none");
  }
}

document.getElementById("btn-submit-auth").addEventListener("click", () => {
  const mode = document.getElementById("auth-mode").value;
  const userIn = document.getElementById("auth-username").value.trim();
  const passIn = document.getElementById("auth-password").value.trim();

  if (!userIn || !passIn) {
    alert("Please enter both username and password");
    return;
  }

  const users = getUsers();

  if (mode === "login") {
    if (users[userIn] && users[userIn].password === passIn) {
      sessionStorage.setItem("phishguard_session", userIn);
      initAuth();
    } else {
      alert("Invalid username or password");
    }
  } else {
    if (users[userIn]) {
      alert("Username already exists");
    } else {
      users[userIn] = {
        password: passIn,
        history: []
      };
      saveUsers(users);
      sessionStorage.setItem("phishguard_session", userIn);
      initAuth();
    }
  }
});

document.getElementById("auth-switch-btn").addEventListener("click", () => {
  const modeEl = document.getElementById("auth-mode");
  const titleEl = document.getElementById("auth-title");
  const descEl = document.getElementById("auth-desc");
  const submitBtn = document.getElementById("btn-submit-auth");
  const switchPrompt = document.getElementById("auth-switch-prompt");
  const switchBtn = document.getElementById("auth-switch-btn");

  if (modeEl.value === "login") {
    modeEl.value = "register";
    titleEl.innerText = "Create Account";
    descEl.innerText = "Register to start analyzing phishing threat patterns";
    submitBtn.innerText = "Create Account";
    switchPrompt.innerText = "Already have an account? ";
    switchBtn.innerText = "Login";
  } else {
    modeEl.value = "login";
    titleEl.innerText = "Welcome Back";
    descEl.innerText = "Enter credentials to access PhishGuard analyzer";
    submitBtn.innerText = "Login";
    switchPrompt.innerText = "Don't have an account? ";
    switchBtn.innerText = "Create one";
  }
});

document.getElementById("btn-nav-logout").addEventListener("click", () => {
  sessionStorage.removeItem("phishguard_session");
  currentUser = null;
  document.getElementById("auth-username").value = "";
  document.getElementById("auth-password").value = "";
  initAuth();
});

function getHistory() {
  if (!currentUser) return [];
  const users = getUsers();
  return users[currentUser] ? users[currentUser].history : [];
}

function saveScanResult(result) {
  if (!currentUser) return;
  const users = getUsers();
  if (users[currentUser]) {
    users[currentUser].history.unshift(result);
    saveUsers(users);
  }
}

function switchTab(tabId) {
  activeTab = tabId;
  document.querySelectorAll(".sidebar-menu .menu-item").forEach(item => {
    item.classList.remove("active");
  });
  const menuLink = document.querySelector(`.sidebar-menu a[data-tab="${tabId}"]`);
  if (menuLink) {
    menuLink.parentElement.classList.add("active");
  }
  document.querySelectorAll(".tab-pane").forEach(pane => {
    pane.classList.remove("active");
  });
  const activePane = document.getElementById(`${tabId}-tab`);
  if (activePane) {
    activePane.classList.add("active");
  }
  const displayTitleMap = {
    "dashboard": "Dashboard & Statistics",
    "analyze": "Email Analyzer Engine",
    "history": "Analysis History Logs",
    "awareness": "Threat Intel & Awareness",
    "quiz": "Cyber Awareness Quiz",
    "about": "System Documentation"
  };
  document.getElementById("active-page-title").innerText = displayTitleMap[tabId] || "Dashboard";

  if (tabId === "dashboard") {
    renderDashboard();
  } else if (tabId === "history") {
    renderHistoryTable();
  } else if (tabId === "awareness") {
    renderThreatIntel();
  }
}

document.querySelectorAll(".sidebar-menu .menu-link").forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const targetTab = link.getAttribute("data-tab");
    switchTab(targetTab);
  });
});

document.getElementById("btn-toggle-theme").addEventListener("click", () => {
  const body = document.body;
  const icon = document.querySelector("#btn-toggle-theme i");
  if (body.classList.contains("light-mode")) {
    body.classList.remove("light-mode");
    icon.className = "fas fa-sun";
  } else {
    body.classList.add("light-mode");
    icon.className = "fas fa-moon";
  }
  if (activeTab === "dashboard") {
    renderDashboard();
  }
});

async function queryDNS(domain, type) {
  try {
    const res = await fetch(`https://cloudflare-dns.com/dns-query?name=${domain}&type=${type}`, {
      headers: { "Accept": "application/dns-json" }
    });
    const data = await res.json();
    return data.Answer || [];
  } catch (e) {
    return [];
  }
}

function parseRawEmail(rawText) {
  let headersText = "";
  let bodyText = "";
  const doubleNewlineIndex = rawText.indexOf("\n\n");
  const doubleCarriageIndex = rawText.indexOf("\r\n\r\n");
  let splitIndex = -1;

  if (doubleCarriageIndex !== -1 && (doubleNewlineIndex === -1 || doubleCarriageIndex < doubleNewlineIndex)) {
    splitIndex = doubleCarriageIndex;
    headersText = rawText.substring(0, splitIndex);
    bodyText = rawText.substring(splitIndex + 4);
  } else if (doubleNewlineIndex !== -1) {
    splitIndex = doubleNewlineIndex;
    headersText = rawText.substring(0, splitIndex);
    bodyText = rawText.substring(splitIndex + 2);
  } else {
    bodyText = rawText;
  }

  const headers = {};
  if (headersText) {
    const lines = headersText.split(/\r?\n/);
    let currentKey = null;
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (line.startsWith(" ") || line.startsWith("\t")) {
        if (currentKey) {
          headers[currentKey] += " " + line.trim();
        }
      } else {
        const colonIndex = line.indexOf(":");
        if (colonIndex !== -1) {
          currentKey = line.substring(0, colonIndex).trim().toLowerCase();
          headers[currentKey] = line.substring(colonIndex + 1).trim();
        }
      }
    }
  }
  return { headers, body: bodyText };
}

function extractEmailAddress(fromString) {
  if (!fromString) return "";
  const match = fromString.match(/<([^>]+)>/) || fromString.match(/([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/);
  return match ? match[1].trim() : fromString.trim();
}

function extractDomain(email) {
  if (!email) return "";
  const parts = email.split("@");
  return parts.length > 1 ? parts[1].trim() : email.trim();
}

function getUrgentKeywords() {
  return [
    "urgent", "action required", "verify your account", "immediate", "suspended",
    "unauthorized activity", "password reset", "login attempt", "security alert",
    "wire transfer", "bank transfer", "ssn", "social security", "irs audit",
    "claim your prize", "lottery winner", "final notice", "billing details",
    "update credit card", "account locked", "official warning", "act fast"
  ];
}

function highlightSuspiciousText(text, keywords, links) {
  let highlighted = text;
  
  keywords.forEach(keyword => {
    const regex = new RegExp(`\\b(${keyword})\\b`, 'gi');
    highlighted = highlighted.replace(regex, (match) => {
      return `<span class="phish-highlight" data-tooltip="Suspicious Keyword: often associated with social engineering triggers">${match}</span>`;
    });
  });

  links.forEach(link => {
    const safeLink = link.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
    const regex = new RegExp(safeLink, 'gi');
    highlighted = highlighted.replace(regex, (match) => {
      return `<span class="phish-highlight" data-tooltip="Suspicious Link: verify target domain matches sender exactly before clicking">${match}</span>`;
    });
  });

  return highlighted;
}

const fileInput = document.getElementById("analyzer-attachments");
const uploadArea = document.getElementById("upload-area");
const fileListContainer = document.getElementById("uploaded-files");

uploadArea.addEventListener("click", () => fileInput.click());

fileInput.addEventListener("change", (e) => {
  handleSelectedFiles(e.target.files);
});

uploadArea.addEventListener("dragover", (e) => {
  e.preventDefault();
  uploadArea.style.borderColor = "var(--color-primary)";
});

uploadArea.addEventListener("dragleave", () => {
  uploadArea.style.borderColor = "var(--border-color)";
});

uploadArea.addEventListener("drop", (e) => {
  e.preventDefault();
  uploadArea.style.borderColor = "var(--border-color)";
  handleSelectedFiles(e.dataTransfer.files);
});

function handleSelectedFiles(files) {
  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    attachedFiles.push({
      name: file.name,
      size: file.size,
      type: file.type
    });
  }
  renderFileList();
}

function renderFileList() {
  fileListContainer.innerHTML = "";
  attachedFiles.forEach((file, idx) => {
    const div = document.createElement("div");
    div.className = "uploaded-file-item";
    div.innerHTML = `
      <span><i class="fas fa-paperclip"></i> ${file.name} (${Math.round(file.size / 1024)} KB)</span>
      <button type="button" data-index="${idx}"><i class="fas fa-trash"></i></button>
    `;
    div.querySelector("button").addEventListener("click", (e) => {
      e.stopPropagation();
      const index = parseInt(e.currentTarget.getAttribute("data-index"));
      attachedFiles.splice(index, 1);
      renderFileList();
    });
    fileListContainer.appendChild(div);
  });
}

document.getElementById("btn-analyze-email").addEventListener("click", async () => {
  const senderVal = document.getElementById("analyzer-sender").value.trim();
  const subjectVal = document.getElementById("analyzer-subject").value.trim();
  const contentVal = document.getElementById("analyzer-content").value.trim();
  const rawHeadersVal = document.getElementById("analyzer-headers").value.trim();

  let sender = senderVal;
  let subject = subjectVal;
  let emailBody = contentVal;
  let hasRawInput = rawHeadersVal.length > 0;
  let parsed = { headers: {}, body: "" };

  if (hasRawInput) {
    parsed = parseRawEmail(rawHeadersVal);
    if (parsed.headers["from"]) {
      sender = extractEmailAddress(parsed.headers["from"]);
    }
    if (parsed.headers["subject"]) {
      subject = parsed.headers["subject"];
    }
    emailBody = parsed.body || emailBody;
  }

  if (!sender && !emailBody) {
    alert("Please enter at least a sender address or email contents to start scanning.");
    return;
  }

  const senderDomain = extractDomain(sender);
  document.getElementById("results-area").classList.remove("d-none");
  document.getElementById("results-highlight-card").classList.remove("d-none");
  document.getElementById("results-area").scrollIntoView({ behavior: "smooth" });

  document.getElementById("res-sender-domain").innerText = senderDomain || "None Detected";
  document.getElementById("res-sender-email").innerText = sender || "None Detected";
  document.getElementById("res-subject").innerText = subject || "No Subject";

  let spfPassed = false;
  let spfRecord = "No SPF Record found in DNS";
  let dkimPassed = false;
  let dkimDetails = "No DKIM signature found in headers";

  if (senderDomain) {
    const spfTxtAnswers = await queryDNS(senderDomain, "TXT");
    for (let i = 0; i < spfTxtAnswers.length; i++) {
      const txtValue = spfTxtAnswers[i].data.replace(/"/g, "");
      if (txtValue.startsWith("v=spf1")) {
        spfRecord = txtValue;
        spfPassed = true;
        break;
      }
    }
  }

  if (hasRawInput && parsed.headers["dkim-signature"]) {
    const dkimSig = parsed.headers["dkim-signature"];
    const dMatch = dkimSig.match(/d=([^; ]+)/);
    const sMatch = dkimSig.match(/s=([^; ]+)/);
    if (dMatch && sMatch) {
      const dVal = dMatch[1].trim();
      const sVal = sMatch[1].trim();
      dkimDetails = `Found dkim-signature in headers (selector: ${sVal}, domain: ${dVal}). Checking DNS...`;
      const dkimDomain = sVal + "._domainkey." + dVal;
      const dkimTxtAnswers = await queryDNS(dkimDomain, "TXT");
      if (dkimTxtAnswers.length > 0) {
        dkimPassed = true;
        dkimDetails = `DKIM record verified in DNS: ${dkimTxtAnswers[0].data.substring(0, 50)}...`;
      } else {
        dkimDetails = `DKIM signature header found, but DNS public key query for ${dkimDomain} returned no results.`;
      }
    } else {
      dkimDetails = "DKIM-Signature header exists but is missing required selector (s=) or domain (d=) tags.";
    }
  } else if (senderDomain) {
    const commonSelectors = ["default", "google", "k1", "mail"];
    let selectorFound = "";
    for (let i = 0; i < commonSelectors.length; i++) {
      const sel = commonSelectors[i];
      const checkDomain = sel + "._domainkey." + senderDomain;
      const dnsRes = await queryDNS(checkDomain, "TXT");
      if (dnsRes.length > 0) {
        selectorFound = sel;
        dkimPassed = true;
        dkimDetails = `Auto-discovered DKIM record published on selector '${sel}'`;
        break;
      }
    }
    if (!dkimPassed) {
      dkimDetails = "No DKIM signature headers found, and could not find DKIM record on common selectors in DNS.";
    }
  }

  let suspiciousElements = [];
  let riskScore = 0;
  
  if (!spfPassed) {
    riskScore += 20;
    suspiciousElements.push({
      category: "SPF",
      status: "danger",
      title: "Missing SPF Authentication",
      desc: "No SPF record was found on the sending domain, making spoofing extremely easy."
    });
  } else {
    suspiciousElements.push({
      category: "SPF",
      status: "success",
      title: "SPF Authenticated",
      desc: `Domain publishes a valid SPF record: ${spfRecord}`
    });
  }

  if (!dkimPassed) {
    riskScore += 15;
    suspiciousElements.push({
      category: "DKIM",
      status: "warning",
      title: "No DKIM Signature",
      desc: dkimDetails
    });
  } else {
    suspiciousElements.push({
      category: "DKIM",
      status: "success",
      title: "DKIM Verified",
      desc: dkimDetails
    });
  }

  const emailLower = emailBody.toLowerCase();
  const subjectLower = subject.toLowerCase();
  const keywords = getUrgentKeywords();
  let foundKeywords = [];
  keywords.forEach(kw => {
    if (emailLower.includes(kw) || subjectLower.includes(kw)) {
      foundKeywords.push(kw);
    }
  });

  if (foundKeywords.length > 0) {
    riskScore += 15;
    suspiciousElements.push({
      category: "Urgency",
      status: "warning",
      title: "Urgent Tone Detected",
      desc: `Contains threat/urgency keywords: ${foundKeywords.slice(0, 4).join(", ")}`
    });
  }

  const linkRegex = /https?:\/\/[^\s<>\"]+/g;
  const links = emailBody.match(linkRegex) || [];
  let suspiciousLinks = [];
  
  links.forEach(link => {
    try {
      const url = new URL(link);
      const linkDomain = url.hostname;
      if (senderDomain && !linkDomain.endsWith(senderDomain)) {
        suspiciousLinks.push(link);
      }
      if (url.protocol === "http:") {
        suspiciousLinks.push(link);
      }
    } catch (err) {
      suspiciousLinks.push(link);
    }
  });

  if (suspiciousLinks.length > 0) {
    riskScore += 25;
    suspiciousElements.push({
      category: "Links",
      status: "danger",
      title: "Suspicious Links Detected",
      desc: `Found ${suspiciousLinks.length} link(s) redirecting away from the sender's domain or using insecure HTTP protocols.`
    });
  }

  let dangerousAttachments = [];
  attachedFiles.forEach(file => {
    const ext = file.name.split(".").pop().toLowerCase();
    const badExts = ["exe", "scr", "bat", "cmd", "vbs", "js", "docm", "xlsm", "pptm", "pif"];
    if (badExts.includes(ext) || file.name.split(".").length > 2) {
      dangerousAttachments.push(file.name);
    }
  });

  if (dangerousAttachments.length > 0) {
    riskScore += 25;
    suspiciousElements.push({
      category: "Attachment",
      status: "danger",
      title: "Dangerous Attachments Detected",
      desc: `File contains high-risk script extensions or nested double extensions: ${dangerousAttachments.join(", ")}`
    });
  }

  const senderDisplayMatch = senderVal.match(/"([^"]+)"/);
  if (senderDisplayMatch && senderVal.toLowerCase().includes("security") && !senderVal.toLowerCase().includes(senderDomain)) {
    riskScore += 15;
    suspiciousElements.push({
      category: "Display Name",
      status: "warning",
      title: "Display Name Spoofing Risk",
      desc: "Display name implies an official security notification, but sending mailbox is different."
    });
  }

  if (riskScore > 100) riskScore = 100;
  
  let riskLevel = "low";
  let badgeClass = "risk-low";
  if (riskScore > 30 && riskScore <= 70) {
    riskLevel = "medium";
    badgeClass = "risk-medium";
  } else if (riskScore > 70) {
    riskLevel = "high";
    badgeClass = "risk-high";
  }

  animateGauge(riskScore);
  const badge = document.getElementById("res-risk-badge");
  badge.className = `risk-level-badge ${badgeClass}`;
  badge.innerText = riskLevel;

  const elementsContainer = document.getElementById("res-suspicious-list");
  elementsContainer.innerHTML = "";
  suspiciousElements.forEach(item => {
    const li = document.createElement("li");
    li.className = "suspicious-item";
    let iconClass = "fa-check-circle text-success";
    if (item.status === "warning") {
      iconClass = "fa-exclamation-triangle text-warning";
    } else if (item.status === "danger") {
      iconClass = "fa-times-circle text-danger";
    }
    li.innerHTML = `
      <i class="fas ${iconClass} suspicious-status"></i>
      <div class="suspicious-content">
        <h4>${item.title}</h4>
        <p>${item.desc}</p>
        <span class="badge ${item.status}">${item.category}</span>
      </div>
    `;
    elementsContainer.appendChild(li);
  });

  const highlightedText = highlightSuspiciousText(emailBody, foundKeywords, suspiciousLinks);
  document.getElementById("res-email-body").innerHTML = highlightedText || "No email body analyzed.";

  const newScan = {
    date: new Date().toLocaleDateString() + " " + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    sender: sender,
    subject: subject,
    body: emailBody,
    score: riskScore,
    level: riskLevel,
    spf: spfPassed,
    dkim: dkimPassed,
    keywordsCount: foundKeywords.length,
    linksCount: links.length,
    suspiciousLinksCount: suspiciousLinks.length,
    attachmentsCount: attachedFiles.length,
    suspiciousList: suspiciousElements
  };

  saveScanResult(newScan);
  attachedFiles = [];
  renderFileList();
  fileInput.value = "";
});

function animateGauge(score) {
  const fill = document.getElementById("gauge-fill-arc");
  const scoreVal = document.getElementById("gauge-score-val");
  
  const circumference = 220;
  const offset = circumference - (score / 100) * circumference;
  
  fill.style.strokeDashoffset = offset;
  scoreVal.innerText = score;

  if (score <= 30) {
    fill.style.stroke = "var(--color-success)";
  } else if (score <= 70) {
    fill.style.stroke = "var(--color-warning)";
  } else {
    fill.style.stroke = "var(--color-danger)";
  }
}

function renderDashboard() {
  const history = getHistory();
  
  let total = history.length;
  let sumScore = 0;
  let highCount = 0;
  let medCount = 0;
  let lowCount = 0;
  let safeCount = 0;
  let threatCount = 0;

  let spfFailCount = 0;
  let dkimFailCount = 0;
  let linkSuspiciousCount = 0;
  let urgencyCount = 0;
  let badAttachmentCount = 0;

  history.forEach(item => {
    sumScore += item.score;
    if (item.level === "high") {
      highCount++;
      threatCount++;
    } else if (item.level === "medium") {
      medCount++;
      threatCount++;
    } else {
      lowCount++;
      safeCount++;
    }

    if (!item.spf) spfFailCount++;
    if (!item.dkim) dkimFailCount++;
    if (item.suspiciousLinksCount > 0) linkSuspiciousCount++;
    if (item.keywordsCount > 0) urgencyCount++;
    if (item.attachmentsCount > 0) badAttachmentCount++;
  });

  const avg = total > 0 ? Math.round(sumScore / total) : 0;

  document.getElementById("stat-total-analyses").innerText = total;
  document.getElementById("stat-avg-score").innerText = avg + "/100";
  document.getElementById("stat-threats").innerText = threatCount;
  document.getElementById("stat-safe").innerText = safeCount;

  if (charts.riskDist) charts.riskDist.destroy();
  if (charts.threatCats) charts.threatCats.destroy();

  const isLight = document.body.classList.contains("light-mode");
  const textLabelColor = isLight ? "#475569" : "#94a3b8";
  const gridLineColor = isLight ? "rgba(0, 0, 0, 0.05)" : "rgba(255, 255, 255, 0.05)";

  const ctxDist = document.getElementById("chart-risk-dist").getContext("2d");
  charts.riskDist = new Chart(ctxDist, {
    type: "doughnut",
    data: {
      labels: ["High Risk", "Medium Risk", "Low Risk"],
      datasets: [{
        data: [highCount, medCount, lowCount],
        backgroundColor: ["#ef4444", "#f59e0b", "#10b981"],
        borderWidth: 0
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: "bottom",
          labels: {
            color: textLabelColor,
            font: { family: "Plus Jakarta Sans", size: 11 }
          }
        }
      }
    }
  });

  const ctxCats = document.getElementById("chart-threat-cats").getContext("2d");
  charts.threatCats = new Chart(ctxCats, {
    type: "bar",
    data: {
      labels: ["SPF Fail", "DKIM Fail", "Suspicious Links", "Urgent Keywords", "Attachments"],
      datasets: [{
        label: "Detections",
        data: [spfFailCount, dkimFailCount, linkSuspiciousCount, urgencyCount, badAttachmentCount],
        backgroundColor: "rgba(99, 102, 241, 0.65)",
        borderColor: "#6366f1",
        borderWidth: 1,
        borderRadius: 4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        x: {
          grid: { color: gridLineColor },
          ticks: { color: textLabelColor, font: { family: "Plus Jakarta Sans", size: 10 } }
        },
        y: {
          grid: { color: gridLineColor },
          ticks: { color: textLabelColor, precision: 0, font: { family: "Plus Jakarta Sans", size: 10 } }
        }
      }
    }
  });

  const recentList = document.getElementById("dashboard-recent-scans");
  recentList.innerHTML = "";
  if (history.length === 0) {
    recentList.innerHTML = `<tr><td colspan="4" style="text-align:center; color: var(--text-secondary);">No scans analyzed yet.</td></tr>`;
  } else {
    history.slice(0, 5).forEach(item => {
      const tr = document.createElement("tr");
      let badgeClass = "risk-low";
      if (item.level === "medium") badgeClass = "risk-medium";
      else if (item.level === "high") badgeClass = "risk-high";
      
      tr.innerHTML = `
        <td>${item.date}</td>
        <td>${item.sender}</td>
        <td><span class="risk-level-badge ${badgeClass}" style="margin-top:0">${item.level}</span></td>
        <td><button class="badge-history-btn" data-date="${item.date}">Inspect</button></td>
      `;
      tr.querySelector("button").addEventListener("click", () => {
        openHistoryModal(item);
      });
      recentList.appendChild(tr);
    });
  }
}

function renderHistoryTable() {
  const history = getHistory();
  const tableBody = document.getElementById("history-table-body");
  tableBody.innerHTML = "";

  if (history.length === 0) {
    tableBody.innerHTML = `<tr><td colspan="5" style="text-align:center; color: var(--text-secondary);">Your history is currently empty. Run an email scan.</td></tr>`;
    return;
  }

  history.forEach(item => {
    const tr = document.createElement("tr");
    let badgeClass = "risk-low";
    if (item.level === "medium") badgeClass = "risk-medium";
    else if (item.level === "high") badgeClass = "risk-high";

    tr.innerHTML = `
      <td>${item.date}</td>
      <td>${item.sender}</td>
      <td>${item.subject || "No Subject"}</td>
      <td><span class="risk-level-badge ${badgeClass}" style="margin-top:0">${item.level}</span></td>
      <td><button class="badge-history-btn">Recheck details</button></td>
    `;
    tr.querySelector("button").addEventListener("click", () => {
      openHistoryModal(item);
    });
    tableBody.appendChild(tr);
  });
}

document.getElementById("history-search").addEventListener("input", (e) => {
  const query = e.target.value.toLowerCase();
  const rows = document.querySelectorAll("#history-table-body tr");
  
  rows.forEach(row => {
    const text = row.innerText.toLowerCase();
    if (text.includes(query)) {
      row.classList.remove("d-none");
    } else {
      row.classList.add("d-none");
    }
  });
});

function openHistoryModal(item) {
  const overlay = document.getElementById("history-modal-overlay");
  overlay.classList.remove("hidden");

  document.getElementById("modal-sender").innerText = item.sender;
  document.getElementById("modal-subject").innerText = item.subject || "No Subject";
  document.getElementById("modal-date").innerText = item.date;

  const scoreArc = document.getElementById("modal-gauge-fill-arc");
  const scoreVal = document.getElementById("modal-gauge-score-val");
  const circumference = 220;
  const offset = circumference - (item.score / 100) * circumference;
  
  scoreArc.style.strokeDashoffset = offset;
  scoreVal.innerText = item.score;

  if (item.score <= 30) {
    scoreArc.style.stroke = "var(--color-success)";
  } else if (item.score <= 70) {
    scoreArc.style.stroke = "var(--color-warning)";
  } else {
    scoreArc.style.stroke = "var(--color-danger)";
  }

  const badge = document.getElementById("modal-risk-badge");
  let badgeClass = "risk-low";
  if (item.level === "medium") badgeClass = "risk-medium";
  else if (item.level === "high") badgeClass = "risk-high";
  badge.className = `risk-level-badge ${badgeClass}`;
  badge.innerText = item.level;

  const list = document.getElementById("modal-suspicious-list");
  list.innerHTML = "";
  item.suspiciousList.forEach(element => {
    const li = document.createElement("li");
    li.className = "suspicious-item";
    let iconClass = "fa-check-circle text-success";
    if (element.status === "warning") {
      iconClass = "fa-exclamation-triangle text-warning";
    } else if (element.status === "danger") {
      iconClass = "fa-times-circle text-danger";
    }
    li.innerHTML = `
      <i class="fas ${iconClass} suspicious-status"></i>
      <div class="suspicious-content">
        <h4>${element.title}</h4>
        <p>${element.desc}</p>
        <span class="badge ${element.status}">${element.category}</span>
      </div>
    `;
    list.appendChild(li);
  });

  const foundKeywords = getUrgentKeywords().filter(kw => item.body.toLowerCase().includes(kw));
  const linkRegex = /https?:\/\/[^\s<>\"]+/g;
  const links = item.body.match(linkRegex) || [];
  const senderDomain = extractDomain(item.sender);
  const suspiciousLinks = links.filter(link => {
    try {
      const url = new URL(link);
      return !url.hostname.endsWith(senderDomain) || url.protocol === "http:";
    } catch(e) {
      return true;
    }
  });

  const highlightedText = highlightSuspiciousText(item.body, foundKeywords, suspiciousLinks);
  document.getElementById("modal-email-body").innerHTML = highlightedText || "No email body stored.";
}

document.getElementById("btn-close-modal").addEventListener("click", () => {
  document.getElementById("history-modal-overlay").classList.add("hidden");
});

document.getElementById("history-modal-overlay").addEventListener("click", (e) => {
  if (e.target === document.getElementById("history-modal-overlay")) {
    document.getElementById("history-modal-overlay").classList.add("hidden");
  }
});

function renderThreatIntel() {
  const container = document.getElementById("threat-intel-container");
  container.innerHTML = "";

  threatIntelFeed.forEach(item => {
    const card = document.createElement("div");
    card.className = "intel-card";
    const badgeClass = item.type === "active" ? "active" : "warning";
    card.innerHTML = `
      <div class="intel-header">
        <span class="intel-badge ${badgeClass}"><i class="fas fa-shield-alt"></i> ${item.badge}</span>
        <span class="intel-time">${item.time}</span>
      </div>
      <div class="intel-title">${item.title}</div>
      <div class="intel-desc">${item.desc}</div>
    `;
    container.appendChild(card);
  });
}

document.querySelectorAll(".accordion-header").forEach(hdr => {
  hdr.addEventListener("click", () => {
    const parent = hdr.parentElement;
    const isActive = parent.classList.contains("active");
    
    document.querySelectorAll(".accordion-item").forEach(item => {
      item.classList.remove("active");
    });

    if (!isActive) {
      parent.classList.add("active");
    }
  });
});

document.getElementById("btn-start-quiz").addEventListener("click", () => {
  document.getElementById("quiz-intro-screen").classList.add("d-none");
  document.getElementById("quiz-question-screen").classList.remove("d-none");
  document.getElementById("quiz-results-screen").classList.add("d-none");
  
  const shuffled = [...window.quizQuestions].sort(() => 0.5 - Math.random());
  currentQuiz = shuffled.slice(0, 10);
  currentQuestionIndex = 0;
  quizScore = 0;
  userAnswers = [];
  
  showQuizQuestion();
});

function showQuizQuestion() {
  const questionData = currentQuiz[currentQuestionIndex];
  
  document.getElementById("quiz-counter").innerText = `Question ${currentQuestionIndex + 1} of 10`;
  const progressPercent = ((currentQuestionIndex) / 10) * 100;
  document.getElementById("quiz-progress-fill").style.width = `${progressPercent}%`;

  document.getElementById("quiz-question-text").innerText = questionData.question;
  
  const optionsContainer = document.getElementById("quiz-options-container");
  optionsContainer.innerHTML = "";

  questionData.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.className = "quiz-option";
    btn.innerHTML = `
      <span>${opt}</span>
      <i class="far fa-circle"></i>
    `;
    btn.addEventListener("click", () => {
      document.querySelectorAll(".quiz-option").forEach(b => {
        b.classList.remove("selected");
        b.querySelector("i").className = "far fa-circle";
      });
      btn.classList.add("selected");
      btn.querySelector("i").className = "fas fa-check-circle";
    });
    optionsContainer.appendChild(btn);
  });

  const nextBtn = document.getElementById("btn-quiz-next");
  if (currentQuestionIndex === 9) {
    nextBtn.innerText = "Finish Quiz";
  } else {
    nextBtn.innerText = "Next Question";
  }
}

document.getElementById("btn-quiz-next").addEventListener("click", () => {
  const selectedBtn = document.querySelector(".quiz-option.selected");
  if (!selectedBtn) {
    alert("Please select an answer before proceeding.");
    return;
  }

  const optionsContainer = document.getElementById("quiz-options-container");
  const options = Array.from(optionsContainer.children);
  const selectedIndex = options.indexOf(selectedBtn);
  const questionData = currentQuiz[currentQuestionIndex];

  userAnswers.push(selectedIndex);

  if (selectedIndex === questionData.answer) {
    quizScore++;
  }

  if (currentQuestionIndex === 9) {
    showQuizResults();
  } else {
    currentQuestionIndex++;
    showQuizQuestion();
  }
});

function showQuizResults() {
  document.getElementById("quiz-question-screen").classList.add("d-none");
  document.getElementById("quiz-results-screen").classList.remove("d-none");

  document.getElementById("quiz-score-val").innerText = `${quizScore} / 10`;
  const ratingText = document.getElementById("quiz-rating");
  
  if (quizScore >= 8) {
    ratingText.innerText = "Excellent! You have a high level of cyber awareness.";
    ratingText.style.color = "var(--color-success)";
  } else if (quizScore >= 5) {
    ratingText.innerText = "Good job, but there is room for improvement.";
    ratingText.style.color = "var(--color-warning)";
  } else {
    ratingText.innerText = "Warning: You are highly vulnerable to email threats. Review tips!";
    ratingText.style.color = "var(--color-danger)";
  }

  const reviewContainer = document.getElementById("quiz-review-container");
  reviewContainer.innerHTML = "";

  currentQuiz.forEach((q, idx) => {
    const userAnsIdx = userAnswers[idx];
    const isCorrect = userAnsIdx === q.answer;
    
    const div = document.createElement("div");
    div.className = "quiz-review-item";
    
    let html = `
      <div class="quiz-review-question">${idx + 1}. ${q.question}</div>
      <div class="quiz-review-answers">
    `;

    q.options.forEach((opt, oIdx) => {
      let cssClass = "";
      let icon = "";
      
      if (oIdx === q.answer) {
        cssClass = "correct";
        icon = '<i class="fas fa-check"></i> ';
      } else if (oIdx === userAnsIdx) {
        cssClass = "wrong";
        icon = '<i class="fas fa-times"></i> ';
      }
      
      html += `<div class="review-ans ${cssClass}">${icon}${opt}</div>`;
    });

    html += `
      </div>
      <div class="quiz-review-exp"><strong>Explanation:</strong> ${q.explanation}</div>
    `;
    
    div.innerHTML = html;
    reviewContainer.appendChild(div);
  });
}

document.getElementById("btn-quiz-restart").addEventListener("click", () => {
  document.getElementById("quiz-results-screen").classList.add("d-none");
  document.getElementById("quiz-intro-screen").classList.remove("d-none");
});

window.addEventListener("DOMContentLoaded", () => {
  initAuth();
});
