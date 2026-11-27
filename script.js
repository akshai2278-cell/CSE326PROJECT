// Sample Data
var sampleData = [
    { id: 1, name: "Aarav Sharma", regNo: "12601425", dept: "Computer Science", category: "Technical", year: "2026", event: "Smart India Hackathon", status: "Verified", desc: "Won 1st Prize for building a campus helpdesk app." },
    { id: 2, name: "Rohan Verma", regNo: "12502841", dept: "Mechanical Engineering", category: "Sports", year: "2025", event: "Inter-University Cricket", status: "Verified", desc: "Best Bowler and led team to final." },
    { id: 3, name: "Priya Nair", regNo: "12603910", dept: "Electronics & Comm.", category: "Technical", year: "2026", event: "National Robotics Challenge", status: "Pending", desc: "2nd position in robotics track." },
    { id: 4, name: "Ananya Gupta", regNo: "12405512", dept: "Management", category: "Cultural", year: "2024", event: "Annual Cultural Fest", status: "Verified", desc: "Winner in Classical Solo Dance." },
    { id: 5, name: "Kabir Malhotra", regNo: "12506188", dept: "Civil Engineering", category: "Academic", year: "2025", event: "Best Paper Presentation", status: "Pending", desc: "Research paper on eco-friendly concrete." },
    { id: 6, name: "Sneha Patel", regNo: "12304790", dept: "Computer Science", category: "Sports", year: "2023", event: "Inter-College Badminton", status: "Rejected", desc: "Reached women's singles semifinals." }
];

var achievements = [];
var editingId = null;

// Load data from LocalStorage
function loadData() {
    var saved = localStorage.getItem("achievements");
    if (saved) {
        achievements = JSON.parse(saved);
    } else {
        achievements = sampleData.slice();
        saveData();
    }
}

// Save data to LocalStorage
function saveData() {
    localStorage.setItem("achievements", JSON.stringify(achievements));
}

// Open and Close Modal
function openModal() {
    document.getElementById("modalOverlay").style.display = "flex";
}

function closeModal() {
    document.getElementById("modalOverlay").style.display = "none";
    document.getElementById("achievementForm").reset();
    document.getElementById("formHeading").textContent = "Add Achievement";
    document.getElementById("submitBtn").textContent = "Save";
    editingId = null;
}

// Update Dashboard Numbers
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
        if (item.status === "Pending") pending++;
        if (item.status === "Rejected") rejected++;

        if (item.category === "Academic") academic++;
        if (item.category === "Sports") sports++;
        if (item.category === "Cultural") cultural++;
        if (item.category === "Technical") technical++;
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

// Render Highlights on Dashboard
function renderHighlights() {
    var grid = document.getElementById("highlightsGrid");
    if (!grid) return;

    var html = "";
    var count = 0;

    for (var i = 0; i < achievements.length; i++) {
        var r = achievements[i];
        if (r.status === "Verified") {
            html += "<div class='highlight-card'>";
            html += "<p><b>" + r.category + " (" + r.year + ")</b></p>";
            html += "<h4>" + r.event + "</h4>";
            html += "<p>" + r.name + " - " + r.dept + "</p>";
            html += "<p>" + r.desc + "</p>";
            html += "</div>";
            count++;
            if (count >= 3) break;
        }
    }

    if (count === 0) {
        grid.innerHTML = "<p>No verified achievements yet.</p>";
    } else {
        grid.innerHTML = html;
    }
}

// Display Records in Table
function displayTable() {
    var tbody = document.getElementById("tableBody");
    if (!tbody) return;

    var search = document.getElementById("searchInput").value.toLowerCase();
    var category = document.getElementById("filterCategory").value;
    var year = document.getElementById("filterYear").value;
    var status = document.getElementById("filterStatus").value;

    var rows = "";
    var count = 0;

    for (var i = 0; i < achievements.length; i++) {
        var r = achievements[i];

        // Search in name, regNo, dept, event
        var matchSearch = (search === "") ||
            (r.name.toLowerCase().indexOf(search) > -1) ||
            (r.regNo.toLowerCase().indexOf(search) > -1) ||
            (r.dept.toLowerCase().indexOf(search) > -1) ||
            (r.event.toLowerCase().indexOf(search) > -1);

        // Check dropdown filters
        var matchCategory = (category === "All") || (r.category === category);
        var matchYear = (year === "All") || (r.year === year);
        var matchStatus = (status === "All") || (r.status === status);

        if (matchSearch && matchCategory && matchYear && matchStatus) {
            count++;
            var btnText = "Verify";
            if (r.status === "Verified") {
                btnText = "Unverify";
            }

            rows += "<tr>";
            rows += "<td><b>" + r.name + "</b><br>Reg: " + r.regNo + "</td>";
            rows += "<td>" + r.dept + "</td>";
            rows += "<td>" + r.category + "</td>";
            rows += "<td><b>" + r.event + "</b><br>" + r.desc + "</td>";
            rows += "<td>" + r.year + "</td>";
            rows += "<td>" + r.status + "</td>";
            rows += "<td>";
            rows += "<button onclick='toggleVerify(" + r.id + ")'>" + btnText + "</button> ";
            rows += "<button onclick='editRecord(" + r.id + ")'>Edit</button> ";
            rows += "<button onclick='deleteRecord(" + r.id + ")'>Delete</button>";
            rows += "</td>";
            rows += "</tr>";
        }
    }

    document.getElementById("resultsCount").textContent = "Showing " + count + " of " + achievements.length;

    if (count === 0) {
        tbody.innerHTML = "<tr><td colspan='7' style='text-align:center;'>No records found.</td></tr>";
    } else {
        tbody.innerHTML = rows;
    }
}

// Form Submit: Add or Edit
function handleSubmit(event) {
    event.preventDefault();

    var name = document.getElementById("studentName").value;
    var regNo = document.getElementById("regNo").value;
    var dept = document.getElementById("department").value;
    var category = document.getElementById("category").value;
    var year = document.getElementById("year").value;
    var status = document.getElementById("status").value;
    var eventTitle = document.getElementById("eventTitle").value;
    var desc = document.getElementById("description").value;

    // Simple validation
    if (name === "" || regNo === "" || dept === "" || category === "" || eventTitle === "" || desc === "") {
        alert("Please fill in all fields.");
        return;
    }

    if (editingId !== null) {
        // Edit existing
        for (var i = 0; i < achievements.length; i++) {
            if (achievements[i].id === editingId) {
                achievements[i].name = name;
                achievements[i].regNo = regNo;
                achievements[i].dept = dept;
                achievements[i].category = category;
                achievements[i].year = year;
                achievements[i].status = status;
                achievements[i].event = eventTitle;
                achievements[i].desc = desc;
                break;
            }
        }
        alert("Record updated successfully!");
    } else {
        // Add new
        var newRecord = {
            id: achievements.length + 1,
            name: name,
            regNo: regNo,
            dept: dept,
            category: category,
            year: year,
            status: status,
            event: eventTitle,
            desc: desc
        };
        achievements.push(newRecord);
        alert("Record added successfully!");
    }

    saveData();
    closeModal();
    updateDashboard();
    renderHighlights();
    displayTable();
}

// Edit Record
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

            document.getElementById("formHeading").textContent = "Edit Achievement";
            document.getElementById("submitBtn").textContent = "Update";
            openModal();
            break;
        }
    }
}

// Toggle Verify Status
function toggleVerify(id) {
    for (var i = 0; i < achievements.length; i++) {
        if (achievements[i].id === id) {
            if (achievements[i].status === "Verified") {
                achievements[i].status = "Pending";
            } else {
                achievements[i].status = "Verified";
            }
            break;
        }
    }
    saveData();
    updateDashboard();
    renderHighlights();
    displayTable();
}

// Delete Record
function deleteRecord(id) {
    if (confirm("Are you sure you want to delete this record?")) {
        for (var i = 0; i < achievements.length; i++) {
            if (achievements[i].id === id) {
                achievements.splice(i, 1);
                break;
            }
        }
        saveData();
        updateDashboard();
        renderHighlights();
        displayTable();
    }
}

// Reset Filters
function resetFilters() {
    document.getElementById("searchInput").value = "";
    document.getElementById("filterCategory").value = "All";
    document.getElementById("filterYear").value = "All";
    document.getElementById("filterStatus").value = "All";
    displayTable();
}

// Restore Initial Sample Data
function restoreData() {
    achievements = sampleData.slice();
    saveData();
    resetFilters();
    updateDashboard();
    renderHighlights();
    displayTable();
    alert("Sample data restored!");
}

// Run on page load
loadData();
updateDashboard();
renderHighlights();
displayTable();
