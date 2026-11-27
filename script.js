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
        showBanner("messageBox", "Unable to save data in browser storage.", "error");
    }
}

function escapeHtml(text) {
    return String(text)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function showBanner(elementId, text, type) {
    var box = document.getElementById(elementId);
    if (!box) return;
    box.textContent = text;
    if (type === "success") {
        box.className = "message-box message-success";
    } else {
        box.className = "message-box message-error";
    }
}

function hideBanner(elementId) {
    var box = document.getElementById(elementId);
    if (box) {
        box.textContent = "";
        box.className = "message-box";
    }
}

function openModal() {
    var overlay = document.getElementById("modalOverlay");
    if (overlay) {
        hideBanner("modalMessage");
        overlay.className = "modal-overlay show";
    }
}

function closeModal() {
    var overlay = document.getElementById("modalOverlay");
    if (overlay) {
        overlay.className = "modal-overlay";
    }
    resetForm();
}

function updateDashboard() {
    if (!document.getElementById("totalCount")) return;

    var total = achievements.length;
    var verified = 0;
    var pending = 0;
    var rejected = 0;
    var academic = 0;
    var sports = 0;
    var cultural = 0;
    var technical = 0;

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

    document.getElementById("totalCount").textContent = total;
    document.getElementById("verifiedCount").textContent = verified;
    document.getElementById("pendingCount").textContent = pending;
    document.getElementById("rejectedCount").textContent = rejected;

    document.getElementById("catAcademic").textContent = academic;
    document.getElementById("catSports").textContent = sports;
    document.getElementById("catCultural").textContent = cultural;
    document.getElementById("catTechnical").textContent = technical;

    var percent = total > 0 ? Math.round((verified / total) * 100) : 0;
    document.getElementById("progressLabel").textContent =
        "Verification Progress: " + percent + "% (" + verified + " of " + total + " Verified)";
    document.getElementById("progressFill").style.width = percent + "%";
}

function renderHighlights() {
    var grid = document.getElementById("highlightsGrid");
    if (!grid) return;

    var cardsHtml = "";
    var count = 0;

    for (var i = 0; i < achievements.length; i++) {
        if (achievements[i].status === "Verified") {
            var r = achievements[i];
            cardsHtml +=
                "<div class='highlight-card'>" +
                    "<div class='highlight-top'>" +
                        "<span class='tag'>" + escapeHtml(r.category) + "</span>" +
                        "<span class='year-text'>" + escapeHtml(r.year) + "</span>" +
                    "</div>" +
                    "<h4>" + escapeHtml(r.event) + "</h4>" +
                    "<p class='highlight-student'>" + escapeHtml(r.name) + " &bull; " + escapeHtml(r.dept) + "</p>" +
                    "<p class='highlight-desc'>" + escapeHtml(r.desc) + "</p>" +
                "</div>";
            count++;
            if (count === 3) break;
        }
    }

    if (count === 0) {
        grid.innerHTML = "<p class='empty-text'>No verified achievements yet.</p>";
    } else {
        grid.innerHTML = cardsHtml;
    }
}

function displayTable() {
    var tbody = document.getElementById("tableBody");
    if (!tbody) return;

    var query = document.getElementById("searchInput").value.trim().toLowerCase();
    var catFilter = document.getElementById("filterCategory").value;
    var yearFilter = document.getElementById("filterYear").value;
    var statusFilter = document.getElementById("filterStatus").value;

    var filtered = [];
    for (var i = 0; i < achievements.length; i++) {
        var rec = achievements[i];
        var matchSearch =
            query === "" ||
            rec.name.toLowerCase().indexOf(query) !== -1 ||
            rec.regNo.toLowerCase().indexOf(query) !== -1 ||
            rec.dept.toLowerCase().indexOf(query) !== -1 ||
            rec.event.toLowerCase().indexOf(query) !== -1 ||
            rec.desc.toLowerCase().indexOf(query) !== -1;

        var matchCat = (catFilter === "All" || rec.category === catFilter);
        var matchYear = (yearFilter === "All" || rec.year === yearFilter);
        var matchStatus = (statusFilter === "All" || rec.status === statusFilter);

        if (matchSearch && matchCat && matchYear && matchStatus) {
            filtered.push(rec);
        }
    }

    document.getElementById("resultsCount").textContent =
        "Showing " + filtered.length + " of " + achievements.length + " records";

    if (filtered.length === 0) {
        tbody.innerHTML = "<tr><td colspan='7' class='empty-cell'>No achievement records match your search or filters.</td></tr>";
        return;
    }

    var rowsHtml = "";
    for (var j = 0; j < filtered.length; j++) {
        var r = filtered[j];
        var verifyBtnText = (r.status === "Verified") ? "Unverify" : "Verify";
        rowsHtml +=
            "<tr>" +
                "<td><strong>" + escapeHtml(r.name) + "</strong><span class='sub-text'>Reg: " + escapeHtml(r.regNo) + "</span></td>" +
                "<td>" + escapeHtml(r.dept) + "</td>" +
                "<td>" + escapeHtml(r.category) + "</td>" +
                "<td><strong>" + escapeHtml(r.event) + "</strong><span class='sub-text'>" + escapeHtml(r.desc) + "</span></td>" +
                "<td>" + escapeHtml(r.year) + "</td>" +
                "<td><span class='badge badge-" + escapeHtml(r.status) + "'>" + escapeHtml(r.status) + "</span></td>" +
                "<td><div class='action-group'>" +
                    "<button type='button' class='action-btn' onclick='toggleVerify(" + r.id + ")'>" + verifyBtnText + "</button>" +
                    "<button type='button' class='action-btn' onclick='editRecord(" + r.id + ")'>Edit</button>" +
                    "<button type='button' class='action-btn action-delete' onclick='deleteRecord(" + r.id + ")'>Delete</button>" +
                "</div></td>" +
            "</tr>";
    }
    tbody.innerHTML = rowsHtml;
}

function clearErrors() {
    var ids = ["errName", "errRegNo", "errDept", "errCategory", "errYear", "errStatus", "errEvent", "errDesc"];
    for (var i = 0; i < ids.length; i++) {
        document.getElementById(ids[i]).textContent = "";
    }
}

function clearInputFields() {
    document.getElementById("achievementForm").reset();
    hideBanner("modalMessage");
    clearErrors();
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

    if (!/^[A-Za-z.\s]{3,50}$/.test(name)) {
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
        showBanner("modalMessage", "Please fix the validation errors below.", "error");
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
            if (achievements[i].id === editingId) {
                achievements[i] = recordData;
                break;
            }
        }
        showBanner("messageBox", "Updated achievement record for " + recordData.name + ".", "success");
    } else {
        achievements.unshift(recordData);
        showBanner("messageBox", "Added new achievement record for " + recordData.name + ".", "success");
    }

    saveAchievements();
    closeModal();
    updateDashboard();
    renderHighlights();
    displayTable();
}

function editRecord(id) {
    for (var i = 0; i < achievements.length; i++) {
        if (achievements[i].id === id) {
            var rec = achievements[i];
            editingId = id;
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
            if (achievements[i].status === "Verified") {
                achievements[i].status = "Pending";
            } else {
                achievements[i].status = "Verified";
            }
            saveAchievements();
            updateDashboard();
            renderHighlights();
            displayTable();
            showBanner("messageBox", "Updated status for " + achievements[i].name + " to " + achievements[i].status + ".", "success");
            break;
        }
    }
}

function deleteRecord(id) {
    var updatedList = [];
    var deletedName = "";
    for (var i = 0; i < achievements.length; i++) {
        if (achievements[i].id === id) {
            deletedName = achievements[i].name;
        } else {
            updatedList.push(achievements[i]);
        }
    }
    achievements = updatedList;
    if (editingId === id) {
        resetForm();
    }
    saveAchievements();
    updateDashboard();
    renderHighlights();
    displayTable();
    showBanner("messageBox", "Deleted achievement record for " + deletedName + ".", "success");
}

function resetForm() {
    editingId = null;
    if (!document.getElementById("achievementForm")) return;
    document.getElementById("achievementForm").reset();
    document.getElementById("formHeading").textContent = "Add Achievement Record";
    document.getElementById("submitBtn").textContent = "Add Achievement";
    hideBanner("modalMessage");
    clearErrors();
}

function resetFilters() {
    if (!document.getElementById("searchInput")) return;
    document.getElementById("searchInput").value = "";
    document.getElementById("filterCategory").value = "All";
    document.getElementById("filterYear").value = "All";
    document.getElementById("filterStatus").value = "All";
    displayTable();
}

function restoreSampleData() {
    achievements = JSON.parse(JSON.stringify(sampleAchievements));
    saveAchievements();
    resetForm();
    resetFilters();
    updateDashboard();
    renderHighlights();
    showBanner("messageBox", "Sample student achievement data restored.", "success");
}

function initApp() {
    loadAchievements();

    if (document.getElementById("achievementForm")) {
        document.getElementById("achievementForm").addEventListener("submit", handleFormSubmit);
        document.getElementById("clearFormBtn").addEventListener("click", clearInputFields);
        document.getElementById("cancelModalBtn").addEventListener("click", closeModal);
    }

    if (document.getElementById("searchInput")) {
        document.getElementById("searchInput").addEventListener("input", displayTable);
        document.getElementById("filterCategory").addEventListener("change", displayTable);
        document.getElementById("filterYear").addEventListener("change", displayTable);
        document.getElementById("filterStatus").addEventListener("change", displayTable);
        document.getElementById("resetFiltersBtn").addEventListener("click", resetFilters);
        document.getElementById("restoreDataBtn").addEventListener("click", restoreSampleData);
    }

    var openBtn = document.getElementById("openModalBtn");
    if (openBtn) {
        openBtn.addEventListener("click", function() {
            resetForm();
            openModal();
        });
    }

    var closeBtn = document.getElementById("closeModalBtn");
    if (closeBtn) {
        closeBtn.addEventListener("click", closeModal);
    }

    var overlay = document.getElementById("modalOverlay");
    if (overlay) {
        overlay.addEventListener("click", function(e) {
            if (e.target === overlay) {
                closeModal();
            }
        });
    }

    document.addEventListener("keydown", function(e) {
        if (e.key === "Escape") {
            closeModal();
        }
    });

    updateDashboard();
    renderHighlights();
    displayTable();
}

initApp();
