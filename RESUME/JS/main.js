const USER_KEY = "skillSphereUser";

let resumeData = {
    personal: {},
    education: [],
    skills: [],
    certifications: [],
    experience: [],
    summary: "",
};

let selectedTemplate = 1;

const loginBtn = document.getElementById("loginBtn");
const signupBtn = document.getElementById("signupBtn");
const logoutBtn = document.getElementById("logoutBtn");
const loginModal = document.getElementById("loginModal");
const signupModal = document.getElementById("signupModal");
const closeLogin = document.getElementById("closeLogin");
const closeSignup = document.getElementById("closeSignup");
const welcomeUser = document.getElementById("welcomeUser");
const bannerSection = document.getElementById("bannerSection");
const templatesSection = document.getElementById("templatesSection");
const builderSection = document.getElementById("builderSection");
const contentArea = document.getElementById("contentArea");
const resumePreview = document.getElementById("resume-preview");

document.addEventListener("DOMContentLoaded", () => {
    checkLogin();
});

function saveResumeDataToLocalStorage() {
    localStorage.setItem("skillSphereResumeData", JSON.stringify(resumeData));
}

function loadResumeDataFromLocalStorage() {
    const savedData = localStorage.getItem("skillSphereResumeData");
    if (savedData) {
        resumeData = JSON.parse(savedData);
    }
}

function checkLogin() {
    const user = JSON.parse(localStorage.getItem(USER_KEY));
    if (user) {
        loginBtn.style.display = "none";
        signupBtn.style.display = "none";
        logoutBtn.style.display = "inline-block";
        welcomeUser.style.display = "inline";
        welcomeUser.textContent = `Welcome, ${user.name}`;
        bannerSection.style.display = "none";
        templatesSection.style.display = "block";
        loadResumeDataFromLocalStorage();
        renderSectionForms();
        showSection("personal"); // Ensure first section is visible
    } else {
        loginBtn.style.display = "inline-block";
        signupBtn.style.display = "inline-block";
        logoutBtn.style.display = "none";
        welcomeUser.style.display = "none";
        bannerSection.style.display = "block";
        templatesSection.style.display = "none";
        builderSection.style.display = "none";
        resumePreview.style.display = "none";
        contentArea.innerHTML = "";
    }
}

// Modal logic
loginBtn.addEventListener("click", () => (loginModal.style.display = "flex"));
signupBtn.addEventListener("click", () => (signupModal.style.display = "flex"));

closeLogin.addEventListener("click", () => (loginModal.style.display = "none"));
closeSignup.addEventListener("click", () => (signupModal.style.display = "none"));

window.addEventListener("click", (e) => {
    if (e.target === loginModal) loginModal.style.display = "none";
    if (e.target === signupModal) signupModal.style.display = "none";
});

document.getElementById("signupSubmit").addEventListener("click", () => {
    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value.trim();

    if (!name || !email || !password) {
        alert("Please fill in all signup fields.");
        return;
    }
    if (localStorage.getItem(`user_${email}`)) {
        alert("Email already registered, please login.");
        return;
    }
    const user = { name, email, password };
    localStorage.setItem(`user_${email}`, JSON.stringify(user));
    alert("Signup successful. Please login.");
    signupModal.style.display = "none";
});

document.getElementById("loginSubmit").addEventListener("click", () => {
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();

    if (!email || !password) {
        alert("Please enter both email and password.");
        return;
    }
    const userJSON = localStorage.getItem(`user_${email}`);
    if (!userJSON) {
        alert("User not found. Please sign up.");
        return;
    }
    const user = JSON.parse(userJSON);
    if (user.password !== password) {
        alert("Incorrect password.");
        return;
    }
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    checkLogin();
    loginModal.style.display = "none";
});

logoutBtn.addEventListener("click", () => {
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem("skillSphereResumeData");
    resumeData = {
        personal: {},
        education: [],
        skills: [],
        certifications: [],
        experience: [],
        summary: "",
    };
    selectedTemplate = 1;
    builderSection.style.display = "none";
    templatesSection.style.display = "block";
    checkLogin();
    resumePreview.style.display = "none";
    contentArea.innerHTML = "";
});

// Resume template/section logic
function selectTemplate(num) {
    selectedTemplate = num;
    templatesSection.style.display = "none";
    builderSection.style.display = "block";
    renderSidebar();
    showSection("personal");
}

function renderSidebar() {
    document.querySelectorAll(".sidebar button").forEach((btn) => btn.classList.remove("active"));
    const firstBtn = document.querySelector(".sidebar button");
    if (firstBtn) firstBtn.classList.add("active");
    renderSectionForms();
}

function showSection(section) {
    document.querySelectorAll(".section-form").forEach((s) => s.classList.remove("active"));
    if (!document.getElementById("section-" + section)) return;
    document.getElementById("section-" + section).classList.add("active");

    document.querySelectorAll(".sidebar button").forEach((btn) => btn.classList.remove("active"));
    const activateBtn = document.querySelector(`.sidebar button[onclick="showSection('${section}')"]`);
    if (activateBtn) activateBtn.classList.add("active");
}

function renderSectionForms() {
    contentArea.innerHTML = `
    ${renderPersonalForm()}
    ${renderEducationForm()}
    ${renderSkillsForm()}
    ${renderCertificationsForm()}
    ${renderExperienceForm()}
    ${renderSummaryForm()}
  `;
}

// PROFILE PHOTO FEATURE START
function renderPersonalForm() {
    const p = resumeData.personal;
    return `<div id="section-personal" class="section-form">
        <h3>Personal Information</h3>
        <div style="margin-bottom:1.2rem;">
            <img
                id="profilePhotoPreview"
                src="${p.photo ? p.photo : ''}"
                alt="Profile Photo"
                class="profile-photo-preview"
                style="display:${p.photo ? 'block' : 'none'};"
            />
            <input type="file" accept="image/*" onchange="handlePhotoUpload(event)" />
            <div style="font-size:0.9em;color:#888;margin-bottom:0.5rem;">
                (JPG/PNG, will appear on your resume)
            </div>
        </div>
        <input type="text" placeholder="Full Name" value="${p.name || ""}" onchange="updatePersonal('name', this.value)" />
        <input type="text" placeholder="Job Title" value="${p.jobTitle || ""}" onchange="updatePersonal('jobTitle', this.value)" />
        <input type="email" placeholder="Email" value="${p.email || ""}" onchange="updatePersonal('email', this.value)" />
        <input type="text" placeholder="Phone" value="${p.phone || ""}" onchange="updatePersonal('phone', this.value)" />
        <input type="text" placeholder="Address" value="${p.address || ""}" onchange="updatePersonal('address', this.value)" />
        <input type="text" placeholder="LinkedIn" value="${p.linkedin || ""}" onchange="updatePersonal('linkedin', this.value)" />
    </div>`;
}

function handlePhotoUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (e) {
        resumeData.personal.photo = e.target.result;
        saveResumeDataToLocalStorage();
        const preview = document.getElementById("profilePhotoPreview");
        if (preview) {
            preview.src = e.target.result;
            preview.style.display = "block";
        }
    };
    reader.readAsDataURL(file);
}
// PROFILE PHOTO FEATURE END

function updatePersonal(field, value) {
    resumeData.personal[field] = value;
    saveResumeDataToLocalStorage();
}

function renderEducationForm() {
    const edus = resumeData.education || [];
    let html = `<div id="section-education" class="section-form">
    <h3>Education</h3>`;
    edus.forEach((edu, i) => {
        html += `<div class="entry-group">
          <input type="text" placeholder="Degree" value="${edu.degree || ""}" onchange="updateEducation(${i}, 'degree', this.value)" />
          <input type="text" placeholder="Institute" value="${edu.institute || ""}" onchange="updateEducation(${i}, 'institute', this.value)" />
          <input type="text" placeholder="Year" value="${edu.year || ""}" onchange="updateEducation(${i}, 'year', this.value)" />
          <button class="remove-btn" onclick="removeEducation(${i})">Remove</button>
        </div>`;
    });
    html += `<button class="add-btn" onclick="addEducation()">Add</button>`;
    html += `</div>`;
    return html;
}

function updateEducation(i, field, value) {
    resumeData.education[i][field] = value;
    saveResumeDataToLocalStorage();
}

function addEducation() {
    resumeData.education.push({ degree: "", institute: "", year: "" });
    renderSectionForms();
    showSection("education");
}

function removeEducation(i) {
    resumeData.education.splice(i, 1);
    renderSectionForms();
    showSection("education");
    saveResumeDataToLocalStorage();
}

function renderSkillsForm() {
    const skills = resumeData.skills || [];
    let html = `<div id="section-skills" class="section-form">
    <h3>Skills</h3>`;
    skills.forEach((sk, i) => {
        html += `<div class="entry-group">
          <input type="text" placeholder="Skill" value="${sk || ""}" onchange="updateSkill(${i}, this.value)"/>
          <button class="remove-btn" onclick="removeSkill(${i})">Remove</button>
        </div>`;
    });
    html += `<button class="add-btn" onclick="addSkill()">Add</button>`;
    html += `</div>`;
    return html;
}

function updateSkill(i, value) {
    resumeData.skills[i] = value;
    saveResumeDataToLocalStorage();
}

function addSkill() {
    resumeData.skills.push("");
    renderSectionForms();
    showSection("skills");
}

function removeSkill(i) {
    resumeData.skills.splice(i, 1);
    renderSectionForms();
    showSection("skills");
    saveResumeDataToLocalStorage();
}

function renderCertificationsForm() {
    const certs = resumeData.certifications || [];
    let html = `<div id="section-certifications" class="section-form">
    <h3>Certifications</h3>`;
    certs.forEach((c, i) => {
        html += `<div class="entry-group">
          <input type="text" placeholder="Title" value="${c.title || ""}" onchange="updateCertification(${i}, 'title', this.value)"/>
          <input type="text" placeholder="Organization" value="${c.org || ""}" onchange="updateCertification(${i}, 'org', this.value)"/>
          <button class="remove-btn" onclick="removeCertification(${i})">Remove</button>
        </div>`;
    });
    html += `<button class="add-btn" onclick="addCertification()">Add</button></div>`;
    return html;
}

function updateCertification(i, field, value) {
    resumeData.certifications[i][field] = value;
    saveResumeDataToLocalStorage();
}

function addCertification() {
    resumeData.certifications.push({ title: "", org: "" });
    renderSectionForms();
    showSection("certifications");
}

function removeCertification(i) {
    resumeData.certifications.splice(i, 1);
    renderSectionForms();
    showSection("certifications");
    saveResumeDataToLocalStorage();
}

function renderExperienceForm() {
    const exp = resumeData.experience || [];
    let html = `<div id="section-experience" class="section-form">
    <h3>Experience</h3>`;
    exp.forEach((e, i) => {
        html += `<div class="entry-group">
          <input type="text" placeholder="Role" value="${e.role || ""}" onchange="updateExperience(${i}, 'role', this.value)"/>
          <input type="text" placeholder="Company" value="${e.company || ""}" onchange="updateExperience(${i}, 'company', this.value)"/>
          <input type="text" placeholder="Period" value="${e.period || ""}" onchange="updateExperience(${i}, 'period', this.value)"/>
          <textarea placeholder="Description" onchange="updateExperience(${i}, 'desc', this.value)">${e.desc || ""}</textarea>
          <button class="remove-btn" onclick="removeExperience(${i})">Remove</button>
        </div>`;
    });
    html += `<button class="add-btn" onclick="addExperience()">Add</button></div>`;
    return html;
}

function updateExperience(i, field, value) {
    resumeData.experience[i][field] = value;
    saveResumeDataToLocalStorage();
}

function addExperience() {
    resumeData.experience.push({ role: "", company: "", period: "", desc: "" });
    renderSectionForms();
    showSection("experience");
}

function removeExperience(i) {
    resumeData.experience.splice(i, 1);
    renderSectionForms();
    showSection("experience");
    saveResumeDataToLocalStorage();
}

function renderSummaryForm() {
    return `<div id="section-summary" class="section-form">
        <h3>Professional Summary</h3>
        <textarea placeholder="Brief summary, objectives, etc." rows="5" oninput="updateSummary(this.value)">${resumeData.summary}</textarea>
    </div>`;
}

function updateSummary(value) {
    resumeData.summary = value;
    saveResumeDataToLocalStorage();
}

// ================================================

function getResumeHTML(template) {
    const p = resumeData.personal;
    const e = resumeData.education || [];
    const sk = resumeData.skills || [];
    const c = resumeData.certifications || [];
    const exp = resumeData.experience || [];
    let sum = resumeData.summary;

    if (!sum || !sum.trim()) {
        sum = "No summary provided";
    }

    let photoHtml = (p.photo && p.photo.length > 40)
        ? `<img src="${p.photo}" alt="Profile Photo" class="resume-profile-photo" />`
        : "";

    if (template === 1) {
        return `
        <div class="resume-template-1 flowcv-template">
            <aside class="left-sidebar">
                ${photoHtml}
                <h1>${p.name || ""}</h1>
                <div class="job-title">${p.jobTitle || ""}</div>
                <div class="contact-info">
                    <div>${p.email || ""}</div>
                    <div>${p.phone || ""}</div>
                    <div>${p.address || ""}</div>
                    <div>${p.linkedin || ""}</div>
                </div>
                ${sk.length ? `<section class="section skills"><h3>Skills</h3><ul>${sk.map(s => `<li>${s}</li>`).join("")}</ul></section>` : ""}
                ${c.length ? `<section class="section certifications"><h3>Awards</h3><ul>${c.map(cert => `<li>${cert.title}</li>`).join("")}</ul></section>` : ""}
            </aside>
            <section class="right-content">
                <section class="section summary">
                    <h2>Profile</h2>
                    <p>${sum}</p>
                </section>
                ${exp.length ? `<section class="section experience"><h2>Work Experience</h2><ul>${exp.map(ex => `<li><b>${ex.role}</b> at ${ex.company} (${ex.period})<br>${ex.desc || ""}</li>`).join("")}</ul></section>` : ""}
                ${e.length ? `<section class="section education"><h2>Education</h2><ul>${e.map(ed => `<li><b>${ed.degree}</b>, ${ed.institute} (${ed.year})</li>`).join("")}</ul></section>` : ""}
            </section>
        </div>`;
    }

    if (template === 2) {
        return `
        <div class="resume-template-2 flowcv-template">
            ${photoHtml ? `<div class="top-photo">${photoHtml}</div>` : ""}
            <header>
                <h1>${p.name || ""}</h1>
                <div class="job-title">${p.jobTitle || ""}</div>
                <div class="contact-info-header">
                    <span>${p.email || ""}</span> | <span>${p.phone || ""}</span> | <span>${p.linkedin || ""}</span>
                </div>
            </header>
            <section class="section summary">
                <h2>Profile</h2>
                <p>${sum}</p>
            </section>
            ${exp.length ? `<section class="section experience"><h2>Professional Experience</h2><ul>${exp.map(ex => `<li><b>${ex.role}</b> at ${ex.company} (${ex.period})<br>${ex.desc || ""}</li>`).join("")}</ul></section>` : ""}
            ${e.length ? `<section class="section education"><h2>Education</h2><ul>${e.map(ed => `<li><b>${ed.degree}</b>, ${ed.institute} (${ed.year})</li>`).join("")}</ul></section>` : ""}
            ${sk.length ? `<section class="section skills"><h2>Skills</h2><ul>${sk.map(s => `<li>${s}</li>`).join("")}</ul></section>` : ""}
            ${c.length ? `<section class="section awards"><h2>Awards</h2><ul>${c.map(cert => `<li>${cert.title}</li>`).join("")}</ul></section>` : ""}
        </div>`;
    }

    if (template === 3) {
        return `
        <div class="resume-template-3 flowcv-template">
            <aside class="left-sidebar blue-steel-sidebar">
                ${photoHtml}
                <h1>${p.name || ""}</h1>
                <div class="job-title">${p.jobTitle || ""}</div>
                <div class="contact-info">
                    <div>Email: ${p.email || ""}</div>
                    <div>Phone: ${p.phone || ""}</div>
                    <div>Address: ${p.address || ""}</div>
                    <div>LinkedIn: ${p.linkedin || ""}</div>
                </div>
                ${sk.length ? `<section class="section skills">
                    <h3>Skills</h3>
                    <ul>${sk.map(skill => `<li>${skill}</li>`).join("")}</ul>
                </section>` : ""}
                ${c.length ? `<section class="section awards">
                    <h3>Awards</h3>
                    <ul>${c.map(cert => `<li>${cert.title}</li>`).join("")}</ul>
                </section>` : ""}
            </aside>
            <section class="right-content">
                <section class="section summary">
                    <h2>Profile</h2>
                    <p>${sum}</p>
                </section>
                ${exp.length ? `<section class="section experience">
                    <h2>Work Experience</h2>
                    <ul>${exp.map(ex => `<li><b>${ex.role}</b> at ${ex.company} (${ex.period})<br>${ex.desc || ""}</li>`).join("")}</ul>
                </section>` : ""}
                ${e.length ? `<section class="section education">
                    <h2>Education</h2>
                    <ul>${e.map(ed => `<li><b>${ed.degree}</b>, ${ed.institute} (${ed.year})</li>`).join("")}</ul>
                </section>` : ""}
            </section>
        </div>`;
    }

    if (template === 4) {
        return `
        <div class="resume-template-4 flowcv-template">
            <header>
                <h1>${p.name || ""}</h1>
                <div class="job-title">${p.jobTitle || ""}</div>
                <div class="contact-info-header">
                    <span>${p.email || ""}</span> | <span>${p.phone || ""}</span> | <span>${p.linkedin || ""}</span>
                </div>
            </header>
            <section class="section summary">
                <h2>Summary</h2>
                <p>${sum}</p>
            </section>
            ${exp.length ? `<section class="section experience">
                <h2>Work Experience</h2>
                <ul>${exp.map(ex => `<li><b>${ex.role}</b> at ${ex.company} (${ex.period})<br>${ex.desc || ""}</li>`).join("")}</ul>
            </section>` : ""}
            ${e.length ? `<section class="section education">
                <h2>Education</h2>
                <ul>${e.map(ed => `<li><b>${ed.degree}</b>, ${ed.institute} (${ed.year})</li>`).join("")}</ul>
            </section>` : ""}
            ${sk.length ? `<section class="section skills">
                <h2>Skills</h2>
                <ul>${sk.map(s => `<li>${s}</li>`).join("")}</ul>
            </section>` : ""}
            ${c.length ? `<section class="section awards">
                <h2>Awards</h2>
                <ul>${c.map(cert => `<li>${cert.title}</li>`).join("")}</ul>
            </section>` : ""}
        </div>`;
    }

    if (template === 5) {
        return `
        <div class="resume-template-5 flowcv-template">
            <aside class="left-sidebar quicksilver-sidebar">
                ${photoHtml}
                <h1>${p.name || ""}</h1>
                <div class="job-title">${p.jobTitle || ""}</div>
                <div class="contact-info">
                    <div>Email: ${p.email || ""}</div>
                    <div>Phone: ${p.phone || ""}</div>
                    <div>LinkedIn: ${p.linkedin || ""}</div>
                </div>
                ${sk.length ? `<section class="section skills">
                    <h3>Skills</h3>
                    <ul>${sk.map(skill => `<li>${skill}</li>`).join("")}</ul>
                </section>` : ""}
                ${c.length ? `<section class="section awards">
                    <h3>Awards</h3>
                    <ul>${c.map(cert => `<li>${cert.title}</li>`).join("")}</ul>
                </section>` : ""}
            </aside>
            <section class="right-content">
                <section class="section summary">
                    <h2>Profile</h2>
                    <p>${sum}</p>
                </section>
                ${exp.length ? `<section class="section experience">
                    <h2>Work Experience</h2>
                    <ul>${exp.map(ex => `<li><b>${ex.role}</b> at ${ex.company} (${ex.period})<br>${ex.desc || ""}</li>`).join("")}</ul>
                </section>` : ""}
                ${e.length ? `<section class="section education">
                    <h2>Education</h2>
                    <ul>${e.map(ed => `<li><b>${ed.degree}</b>, ${ed.institute} (${ed.year})</li>`).join("")}</ul>
                </section>` : ""}
            </section>
        </div>`;
    }

    if (template === 6) {
        return `
        <div class="resume-template-6 flowcv-template">
            ${photoHtml ? `<div class="top-photo">${photoHtml}</div>` : ""}
            <header>
                <h1>${p.name || ""}</h1>
                <div class="job-title">${p.jobTitle || ""}</div>
                <div class="contact-info-header">
                    <span>${p.email || ""}</span> | <span>${p.phone || ""}</span> | <span>${p.linkedin || ""}</span>
                </div>
            </header>
            <section class="section summary">
                <h2>Summary</h2>
                <p>${sum}</p>
            </section>
            ${exp.length ? `<section class="section experience">
                <h2>Work Experience</h2>
                <ul>${exp.map(ex => `<li><b>${ex.role}</b> at ${ex.company} (${ex.period})<br>${ex.desc || ""}</li>`).join("")}</ul>
            </section>` : ""}
            ${e.length ? `<section class="section education">
                <h2>Education</h2>
                <ul>${e.map(ed => `<li><b>${ed.degree}</b>, ${ed.institute} (${ed.year})</li>`).join("")}</ul>
            </section>` : ""}
            ${sk.length ? `<section class="section skills">
                <h2>Skills</h2>
                <ul>${sk.map(s => `<li>${s}</li>`).join("")}</ul>
            </section>` : ""}
            ${c.length ? `<section class="section awards">
                <h2>Awards</h2>
                <ul>${c.map(cert => `<li>${cert.title}</li>`).join("")}</ul>
            </section>` : ""}
        </div>`;
    }


    return `<div>No template found</div>`;
}

function showPreview() {
    const html = getResumeHTML(selectedTemplate);
    resumePreview.innerHTML = html;
    resumePreview.style.display = "block";
    window.scrollTo({ top: resumePreview.offsetTop - 20, behavior: "smooth" });
}

function downloadResume() {
    showPreview();

    const element = resumePreview;
    // Hide footer and other non-resume elements before export
    const footer = document.querySelector('footer');
    if (footer) footer.style.display = "none";

    element.classList.add("pdf-export");

    // Set explicit width and height for A4 size
    element.style.width = "794px";
    element.style.height = "1100px"; // Slightly less than full A4 height to avoid page break

    const opt = {
        margin: [10, 15, 10, 15],  // top, left, bottom, right
        filename: "SkillSphere-Resume.pdf",
        image: { type: "jpeg", quality: 0.99 },
        html2canvas: { scale: 3, useCORS: true },
        jsPDF: { unit: "pt", format: "a4", orientation: "portrait" },
    };

    html2pdf()
        .set(opt)
        .from(element)
        .save()
        .then(() => {
            element.classList.remove("pdf-export");
            element.style.width = "";
            element.style.height = "";  // correct resetting of height property
            if (footer) footer.style.display = "";
        });
}

