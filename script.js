var STORAGE_KEY = "student_achievement_portal_data";

var sampleAchievements = [
    { id: 101, name: "Aarav Sharma", regNo: "12601425", dept: "Computer Science", category: "Technical", year: "2026", event: "Smart India Hackathon", status: "Verified", desc: "Won 1st Prize in Software Edition for building a campus helpdesk app." },
    { id: 102, name: "Rohan Verma", regNo: "12502841", dept: "Mechanical Engineering", category: "Sports", year: "2025", event: "Inter-University Cricket Tournament", status: "Verified", desc: "Selected as Best Bowler and led the university team to the final." },
    { id: 103, name: "Priya Nair", regNo: "12603910", dept: "Electronics & Comm.", category: "Technical", year: "2026", event: "National Robotics Challenge", status: "Pending", desc: "Secured 2nd position in autonomous line-follower robot track." },
    { id: 104, name: "Ananya Gupta", regNo: "12405512", dept: "Management", category: "Cultural", year: "2024", event: "Annual Cultural Fest", status: "Verified", desc: "Winner in Classical Solo Dance competition among 25 colleges." },
    { id: 105, name: "Kabir Malhotra", regNo: "12506188", dept: "Civil Engineering", category: "Academic", year: "2025", event: "Best Paper Presentation", status: "Pending", desc: "Presented research paper on eco-friendly concrete blocks at tech seminar." },
    { id: 106, name: "Sneha Patel", regNo: "12304790", dept: "Computer Science", category: "Sports", year: "2023", event: "Inter-College Badminton", status: "Rejected", desc: "Reached women's singles semifinals; waiting for signed certificate upload." }
];

var achievements = [];
var editingId = null;

function loadAchievements() {
    try {
        var saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            achievements = JSON.parse(saved);
        } else {
            achievements = JSON.parse(JSON.stringify(sampleAchievements));
            saveAchievements();
        }
    } catch (error) {
        achievements = JSON.parse(JSON.stringify(sampleAchievements));
    }
}

function saveAchievements() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(achievements));
    } catch (error) {
        showMessage("Unable to save data in browser storage.", "error");
    }
}

function escapeHtml(text) {
    return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function showMessage(text, type) {
    var box = document.getElementById("modalMessage");
    if (!box) box = document.getElementById("messageBox");
    if (!box) return;
    box.textContent = text;
    box.className = (type === "success") ? "message-box message-success" : "message-box message-error";
}

function showPageMessage(text, type) {
    var box = document.getElementById("messageBox");
    if (!box) return;
    box.textContent = text;
    box.className = (type === "success") ? "message-box message-success" : "message-box message-error";
}

function openModal() {
    var overlay = document.getElementById("modalOverlay");
    if (overlay) overlay.className = "modal-overlay show";
}

function closeModal() {
    var overlay = document.getElementById("modalOverlay");
    if (overlay) overlay.className = "modal-overlay";
    resetForm();
}

function updateDashboard() {
    var total = achievements.length;
    var verified = 0, pending = 0, rejected = 0;
    var academic = 0, sports = 0, cultural = 0, technical = 0;

    for (var i = 0; i < achievements.length; i++) {
        var item = achievements[i];
        if (item.status === "Verified") verified++;
        else if (item.status === "Pending") pending++;
        else if (item.status === "Rejected") rejected++;

        if (item.category === "Academic") academic++;
        else if (item.category === "Sports") sports++;
        else if (item.category === "Cultural") cultural++;
        else if (item.category === "Technical") technical++;
    }

    var el;
    el = document.getElementById("totalCount"); if (el) el.textContent = total;
    el = document.getElementById("verifiedCount"); if (el) el.textContent = verified;
    el = document.getElementById("pendingCount"); if (el) el.textContent = pending;
    el = document.getElementById("rejectedCount"); if (el) el.textContent = rejected;
    el = document.getElementById("catAcademic"); if (el) el.textContent = academic;
    el = document.getElementById("catSports"); if (el) el.textContent = sports;
    el = document.getElementById("catCultural"); if (el) el.textContent = cultural;
    el = document.getElementById("catTechnical"); if (el) el.textContent = technical;

    var percent = total > 0 ? Math.round((verified / total) * 100) : 0;
    el = document.getElementById("progressLabel");
    if (el) el.textContent = "Verification Progress: " + percent + "% (" + verified + " of " + total + " Verified)";
    el = document.getElementById("progressFill");
    if (el) el.style.width = percent + "%";
}

function displayTable() {
    var tbody = document.getElementById("tableBody");
    if (!tbody) return;

    var searchEl = document.getElementById("searchInput");
    var catEl = document.getElementById("filterCategory");
    var yearEl = document.getElementById("filterYear");
    var statusEl = document.getElementById("filterStatus");

    var query = searchEl ? searchEl.value.trim().toLowerCase() : "";
    var catFilter = catEl ? catEl.value : "All";
    var yearFilter = yearEl ? yearEl.value : "All";
    var statusFilter = statusEl ? statusEl.value : "All";

    var filtered = [];
    for (var i = 0; i < achievements.length; i++) {
        var rec = achievements[i];
        var matchSearch = query === "" ||
            rec.name.toLowerCase().indexOf(query) !== -1 ||
            rec.regNo.toLowerCase().indexOf(query) !== -1 ||
            rec.dept.toLowerCase().indexOf(query) !== -1 ||
            rec.event.toLowerCase().indexOf(query) !== -1;

        if (matchSearch && (catFilter === "All" || rec.category === catFilter) &&
            (yearFilter === "All" || rec.year === yearFilter) &&
            (statusFilter === "All" || rec.status === statusFilter)) {
            filtered.push(rec);
        }
    }

    var countEl = document.getElementById("resultsCount");
    if (countEl) countEl.textContent = "Showing " + filtered.length + " of " + achievements.length + " records";

    if (filtered.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding:20px; color:#6b6560;">No records match your search.</td></tr>';
        return;
    }

    var rowsHtml = "";
    for (var j = 0; j < filtered.length; j++) {
        var r = filtered[j];
        var vBtn = (r.status === "Verified") ? "Unverify" : "Verify";
        rowsHtml += "<tr>" +
            "<td><strong>" + escapeHtml(r.name) + "</strong><span class='sub-text'>Reg: " + escapeHtml(r.regNo) + "</span></td>" +
            "<td>" + escapeHtml(r.dept) + "</td>" +
            "<td>" + escapeHtml(r.category) + "</td>" +
            "<td><strong>" + escapeHtml(r.event) + "</strong><span class='sub-text'>" + escapeHtml(r.desc) + "</span></td>" +
            "<td>" + escapeHtml(r.year) + "</td>" +
            "<td><span class='badge badge-" + escapeHtml(r.status) + "'>" + escapeHtml(r.status) + "</span></td>" +
            "<td><div class='action-group'>" +
            "<button type='button' class='action-btn' onclick='toggleVerify(" + r.id + ")'>" + vBtn + "</button>" +
            "<button type='button' class='action-btn' onclick='editRecord(" + r.id + ")'>Edit</button>" +
            "<button type='button' class='action-btn' onclick='deleteRecord(" + r.id + ")'>Delete</button>" +
            "</div></td></tr>";
    }
    tbody.innerHTML = rowsHtml;
}

function clearErrors() {
    var ids = ["errName", "errRegNo", "errDept", "errCategory", "errYear", "errStatus", "errEvent", "errDesc"];
    for (var i = 0; i < ids.length; i++) {
        var el = document.getElementById(ids[i]);
        if (el) el.textContent = "";
    }
}

function validateForm() {
    clearErrors();
    var valid = true;
    var name = document.getElementById("studentName").value.trim();
    var regNo = document.getElementById("regNo").value.trim();
    var dept = document.getElementById("department").value;
    var category = document.getElementById("category").value;
    var eventTitle = document.getElementById("eventTitle").value.trim();
    var desc = document.getElementById("description").value.trim();

    if (!/^[A-Za-z\s]{3,50}$/.test(name)) {
        document.getElementById("errName").textContent = "Enter 3 to 50 letters only.";
        valid = false;
    }
    if (!/^[0-9]{6,10}$/.test(regNo)) {
        document.getElementById("errRegNo").textContent = "Enter 6 to 10 digits only.";
        valid = false;
    }
    if (dept === "") {
        document.getElementById("errDept").textContent = "Please select a department.";
        valid = false;
    }
    if (category === "") {
        document.getElementById("errCategory").textContent = "Please select a category.";
        valid = false;
    }
    if (eventTitle.length < 3) {
        document.getElementById("errEvent").textContent = "Event title must be at least 3 characters.";
        valid = false;
    }
    if (desc.length < 10) {
        document.getElementById("errDesc").textContent = "Description must be at least 10 characters.";
        valid = false;
    }
    return valid;
}

function handleFormSubmit(event) {
    event.preventDefault();
    if (!validateForm()) {
        showMessage("Please fix the errors below.", "error");
        return;
    }

    var recordData = {
        id: editingId !== null ? editingId : Date.now(),
        name: document.getElementById("studentName").value.trim(),
        regNo: document.getElementById("regNo").value.trim(),
        dept: document.getElementById("department").value,
        category: document.getElementById("category").value,
        year: document.getElementById("year").value,
        status: document.getElementById("status").value,
        event: document.getElementById("eventTitle").value.trim(),
        desc: document.getElementById("description").value.trim()
    };

    if (editingId !== null) {
        for (var i = 0; i < achievements.length; i++) {
            if (achievements[i].id === editingId) { achievements[i] = recordData; break; }
        }
        showPageMessage("Record updated successfully.", "success");
    } else {
        achievements.unshift(recordData);
        showPageMessage("New achievement added successfully.", "success");
    }

    saveAchievements();
    resetForm();
    closeModal();
    updateDashboard();
    displayTable();
}

function editRecord(id) {
    for (var i = 0; i < achievements.length; i++) {
        if (achievements[i].id === id) {
            var rec = achievements[i];
            editingId = id;
            document.getElementById("editId").value = id;
            document.getElementById("studentName").value = rec.name;
            document.getElementById("regNo").value = rec.regNo;
            document.getElementById("department").value = rec.dept;
            document.getElementById("category").value = rec.category;
            document.getElementById("year").value = rec.year;
            document.getElementById("status").value = rec.status;
            document.getElementById("eventTitle").value = rec.event;
            document.getElementById("description").value = rec.desc;
            document.getElementById("formHeading").textContent = "Update Achievement Record";
            document.getElementById("submitBtn").textContent = "Update Achievement";
            clearErrors();
            openModal();
            break;
        }
    }
}

function toggleVerify(id) {
    for (var i = 0; i < achievements.length; i++) {
        if (achievements[i].id === id) {
            achievements[i].status = (achievements[i].status === "Verified") ? "Pending" : "Verified";
            saveAchievements();
            updateDashboard();
            displayTable();
            showPageMessage("Status updated for " + achievements[i].name + ".", "success");
            break;
        }
    }
}

function deleteRecord(id) {
    var updatedList = [];
    var deletedName = "";
    for (var i = 0; i < achievements.length; i++) {
        if (achievements[i].id === id) deletedName = achievements[i].name;
        else updatedList.push(achievements[i]);
    }
    achievements = updatedList;
    if (editingId === id) resetForm();
    saveAchievements();
    updateDashboard();
    displayTable();
    showPageMessage("Deleted record for " + deletedName + ".", "success");
}

function resetForm() {
    editingId = null;
    var el;
    el = document.getElementById("editId"); if (el) el.value = "";
    el = document.getElementById("achievementForm"); if (el) el.reset();
    el = document.getElementById("formHeading"); if (el) el.textContent = "Add Achievement Record";
    el = document.getElementById("submitBtn"); if (el) el.textContent = "Add Achievement";
    el = document.getElementById("modalMessage"); if (el) el.className = "message-box";
    clearErrors();
}

function resetFilters() {
    var el;
    el = document.getElementById("searchInput"); if (el) el.value = "";
    el = document.getElementById("filterCategory"); if (el) el.value = "All";
    el = document.getElementById("filterYear"); if (el) el.value = "All";
    el = document.getElementById("filterStatus"); if (el) el.value = "All";
    displayTable();
}

function restoreSampleData() {
    achievements = JSON.parse(JSON.stringify(sampleAchievements));
    saveAchievements();
    resetForm();
    resetFilters();
    updateDashboard();
    showPageMessage("Sample data restored.", "success");
}

function initApp() {
    loadAchievements();

    var form = document.getElementById("achievementForm");
    if (form) form.addEventListener("submit", handleFormSubmit);

    var clearBtn = document.getElementById("clearFormBtn");
    if (clearBtn) clearBtn.addEventListener("click", resetForm);

    var searchInput = document.getElementById("searchInput");
    if (searchInput) searchInput.addEventListener("input", displayTable);

    var filterCat = document.getElementById("filterCategory");
    if (filterCat) filterCat.addEventListener("change", displayTable);

    var filterYear = document.getElementById("filterYear");
    if (filterYear) filterYear.addEventListener("change", displayTable);

    var filterStatus = document.getElementById("filterStatus");
    if (filterStatus) filterStatus.addEventListener("change", displayTable);

    var resetBtn = document.getElementById("resetFiltersBtn");
    if (resetBtn) resetBtn.addEventListener("click", resetFilters);

    var restoreBtn = document.getElementById("restoreDataBtn");
    if (restoreBtn) restoreBtn.addEventListener("click", restoreSampleData);

    var openBtn = document.getElementById("openModalBtn");
    if (openBtn) openBtn.addEventListener("click", openModal);

    var closeBtn = document.getElementById("closeModalBtn");
    if (closeBtn) closeBtn.addEventListener("click", closeModal);

    var overlay = document.getElementById("modalOverlay");
    if (overlay) {
        overlay.addEventListener("click", function(e) {
            if (e.target === overlay) closeModal();
        });
    }

    updateDashboard();
    displayTable();
}

initApp();
