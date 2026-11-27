// ===== Sample Data =====
var sampleData = [
    { id: 1, name: "Aarav Sharma", regNo: "12601425", dept: "Computer Science", category: "Technical", year: "2026", event: "Smart India Hackathon", status: "Verified", desc: "Won 1st Prize for building a campus helpdesk app." },
    { id: 2, name: "Rohan Verma", regNo: "12502841", dept: "Mechanical Engineering", category: "Sports", year: "2025", event: "Inter-University Cricket", status: "Verified", desc: "Best Bowler and led the team to the final." },
    { id: 3, name: "Priya Nair", regNo: "12603910", dept: "Electronics & Comm.", category: "Technical", year: "2026", event: "National Robotics Challenge", status: "Pending", desc: "2nd position in autonomous robot track." },
    { id: 4, name: "Ananya Gupta", regNo: "12405512", dept: "Management", category: "Cultural", year: "2024", event: "Annual Cultural Fest", status: "Verified", desc: "Winner in Classical Solo Dance competition." },
    { id: 5, name: "Kabir Malhotra", regNo: "12506188", dept: "Civil Engineering", category: "Academic", year: "2025", event: "Best Paper Presentation", status: "Pending", desc: "Research paper on eco-friendly concrete blocks." },
    { id: 6, name: "Sneha Patel", regNo: "12304790", dept: "Computer Science", category: "Sports", year: "2023", event: "Inter-College Badminton", status: "Rejected", desc: "Reached women's singles semifinals." }
];

var achievements = [];
var editingId = null;


// ===== Load & Save =====

function loadData() {
    var saved = localStorage.getItem("achievements");
    if (saved) {
        achievements = JSON.parse(saved);
    } else {
        achievements = JSON.parse(JSON.stringify(sampleData));
        saveData();
    }
}

function saveData() {
    localStorage.setItem("achievements", JSON.stringify(achievements));
}


// ===== Modal Open & Close =====

function openModal() {
    document.getElementById("modalOverlay").style.display = "flex";
}

function closeModal() {
    document.getElementById("modalOverlay").style.display = "none";
    document.getElementById("achievementForm").reset();
    document.getElementById("formHeading").textContent = "Add Achievement";
    document.getElementById("submitBtn").textContent = "Add";
    editingId = null;
}


// ===== Dashboard =====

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
        if (achievements[i].status === "Verified") verified++;
        if (achievements[i].status === "Pending") pending++;
        if (achievements[i].status === "Rejected") rejected++;
        if (achievements[i].category === "Academic") academic++;
        if (achievements[i].category === "Sports") sports++;
        if (achievements[i].category === "Cultural") cultural++;
        if (achievements[i].category === "Technical") technical++;
    }

    document.getElementById("totalCount").textContent = total;
    document.getElementById("verifiedCount").textContent = verified;
    document.getElementById("pendingCount").textContent = pending;
    document.getElementById("rejectedCount").textContent = rejected;
    document.getElementById("catAcademic").textContent = academic;
    document.getElementById("catSports").textContent = sports;
    document.getElementById("catCultural").textContent = cultural;
    document.getElementById("catTechnical").textContent = technical;

    var percent = 0;
    if (total > 0) {
        percent = Math.round((verified / total) * 100);
    }
    document.getElementById("progressLabel").textContent = "Verified: " + percent + "% (" + verified + " of " + total + ")";
    document.getElementById("progressFill").style.width = percent + "%";
}


// ===== Highlight Cards =====

function renderHighlights() {
    var grid = document.getElementById("highlightsGrid");
    if (!grid) return;

    var html = "";
    var count = 0;

    for (var i = 0; i < achievements.length; i++) {
        if (achievements[i].status === "Verified" && count < 3) {
            var r = achievements[i];
            html += "<div class='highlight-card'>";
            html += "<span class='tag'>" + r.category + " | " + r.year + "</span>";
            html += "<h4>" + r.event + "</h4>";
            html += "<p><b>" + r.name + "</b> - " + r.dept + "</p>";
            html += "<p>" + r.desc + "</p>";
            html += "</div>";
            count++;
        }
    }

    if (count === 0) {
        grid.innerHTML = "<p>No verified achievements yet.</p>";
    } else {
        grid.innerHTML = html;
    }
}


// ===== Table =====

function displayTable() {
    var tbody = document.getElementById("tableBody");
    if (!tbody) return;

    var query = document.getElementById("searchInput").value.toLowerCase();
    var catFilter = document.getElementById("filterCategory").value;
    var yearFilter = document.getElementById("filterYear").value;
    var statusFilter = document.getElementById("filterStatus").value;

    var filtered = [];

    for (var i = 0; i < achievements.length; i++) {
        var r = achievements[i];

        // Search check
        var matchSearch = true;
        if (query !== "") {
            matchSearch = r.name.toLowerCase().indexOf(query) !== -1 ||
                          r.regNo.toLowerCase().indexOf(query) !== -1 ||
                          r.dept.toLowerCase().indexOf(query) !== -1 ||
                          r.event.toLowerCase().indexOf(query) !== -1;
        }

        // Filter check
        var matchCat = (catFilter === "All" || r.category === catFilter);
        var matchYear = (yearFilter === "All" || r.year === yearFilter);
        var matchStatus = (statusFilter === "All" || r.status === statusFilter);

        if (matchSearch && matchCat && matchYear && matchStatus) {
            filtered.push(r);
        }
    }

    document.getElementById("resultsCount").textContent = "Showing " + filtered.length + " of " + achievements.length;

    if (filtered.length === 0) {
        tbody.innerHTML = "<tr><td colspan='7' style='text-align:center;'>No records found.</td></tr>";
        return;
    }

    var rows = "";
    for (var i = 0; i < filtered.length; i++) {
        var r = filtered[i];
        var btnText = "Verify";
        if (r.status === "Verified") btnText = "Unverify";

        rows += "<tr>";
        rows += "<td><b>" + r.name + "</b><br><small>Reg: " + r.regNo + "</small></td>";
        rows += "<td>" + r.dept + "</td>";
        rows += "<td>" + r.category + "</td>";
        rows += "<td><b>" + r.event + "</b><br><small>" + r.desc + "</small></td>";
        rows += "<td>" + r.year + "</td>";
        rows += "<td><span class='badge badge-" + r.status + "'>" + r.status + "</span></td>";
        rows += "<td>";
        rows += "<button onclick='toggleVerify(" + r.id + ")'>" + btnText + "</button> ";
        rows += "<button onclick='editRecord(" + r.id + ")'>Edit</button> ";
        rows += "<button onclick='deleteRecord(" + r.id + ")'>Delete</button>";
        rows += "</td>";
        rows += "</tr>";
    }

    tbody.innerHTML = rows;
}


// ===== Form Validation =====

function validateForm() {
    var name = document.getElementById("studentName").value;
    var regNo = document.getElementById("regNo").value;
    var dept = document.getElementById("department").value;
    var category = document.getElementById("category").value;
    var eventTitle = document.getElementById("eventTitle").value;
    var desc = document.getElementById("description").value;

    if (name === "") { alert("Please enter student name."); return false; }
    if (regNo === "") { alert("Please enter registration number."); return false; }
    if (dept === "") { alert("Please select a department."); return false; }
    if (category === "") { alert("Please select a category."); return false; }
    if (eventTitle === "") { alert("Please enter event title."); return false; }
    if (desc === "") { alert("Please enter description."); return false; }
    return true;
}


// ===== Add or Update Record =====

function handleSubmit(event) {
    event.preventDefault();
    if (!validateForm()) return;

    var record = {
        id: editingId !== null ? editingId : Date.now(),
        name: document.getElementById("studentName").value,
        regNo: document.getElementById("regNo").value,
        dept: document.getElementById("department").value,
        category: document.getElementById("category").value,
        year: document.getElementById("year").value,
        status: document.getElementById("status").value,
        event: document.getElementById("eventTitle").value,
        desc: document.getElementById("description").value
    };

    if (editingId !== null) {
        for (var i = 0; i < achievements.length; i++) {
            if (achievements[i].id === editingId) {
                achievements[i] = record;
                break;
            }
        }
        alert("Record updated!");
    } else {
        achievements.unshift(record);
        alert("Record added!");
    }

    saveData();
    closeModal();
    updateDashboard();
    renderHighlights();
    displayTable();
}


// ===== Edit Record =====

function editRecord(id) {
    for (var i = 0; i < achievements.length; i++) {
        if (achievements[i].id === id) {
            var r = achievements[i];
            editingId = id;
            document.getElementById("studentName").value = r.name;
            document.getElementById("regNo").value = r.regNo;
            document.getElementById("department").value = r.dept;
            document.getElementById("category").value = r.category;
            document.getElementById("year").value = r.year;
            document.getElementById("status").value = r.status;
            document.getElementById("eventTitle").value = r.event;
            document.getElementById("description").value = r.desc;
            document.getElementById("formHeading").textContent = "Update Achievement";
            document.getElementById("submitBtn").textContent = "Update";
            openModal();
            break;
        }
    }
}


// ===== Toggle Verify =====

function toggleVerify(id) {
    for (var i = 0; i < achievements.length; i++) {
        if (achievements[i].id === id) {
            if (achievements[i].status === "Verified") {
                achievements[i].status = "Pending";
            } else {
                achievements[i].status = "Verified";
            }
            saveData();
            updateDashboard();
            renderHighlights();
            displayTable();
            break;
        }
    }
}


// ===== Delete Record =====

function deleteRecord(id) {
    var newList = [];
    for (var i = 0; i < achievements.length; i++) {
        if (achievements[i].id !== id) {
            newList.push(achievements[i]);
        }
    }
    achievements = newList;
    saveData();
    updateDashboard();
    renderHighlights();
    displayTable();
}


// ===== Reset Filters =====

function resetFilters() {
    document.getElementById("searchInput").value = "";
    document.getElementById("filterCategory").value = "All";
    document.getElementById("filterYear").value = "All";
    document.getElementById("filterStatus").value = "All";
    displayTable();
}


// ===== Restore Sample Data =====

function restoreData() {
    achievements = JSON.parse(JSON.stringify(sampleData));
    saveData();
    resetFilters();
    updateDashboard();
    renderHighlights();
    alert("Sample data restored!");
}


// ===== Start the App =====
loadData();
updateDashboard();
renderHighlights();
displayTable();
