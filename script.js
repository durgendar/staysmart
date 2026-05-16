// Tab Switching Router Execution Engine
function switchTab(tabId) {
    const contents = document.querySelectorAll('.tab-content');
    contents.forEach(content => content.classList.remove('active'));

    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(button => button.classList.remove('active'));

    const targetContent = document.getElementById(tabId);
    if (targetContent) {
        targetContent.classList.add('active');
    }

    // Dynamic focus selection matching index positioning array criteria
    const indexMap = { 'rooms': 0, 'add-rooms': 1, 'add-students': 2, 'billing': 3, 'complaints': 4, 'mess': 5, 'visitors': 6 };
    if (buttons[indexMap[tabId]]) {
        buttons[indexMap[tabId]].classList.add('active');
    }
}

// ADVANCED MODULE: Admin Room Creator Engine
function createNewRoomAllocation(event) {
    event.preventDefault();

    const roomNo = document.getElementById('newRoomNo').value.trim();
    const roomType = document.getElementById('newRoomType').value;
    const inventoryContainer = document.getElementById('roomInventoryContainer');
    const registrationSelector = document.getElementById('regAssignRoom');

    // Prevent duplicate configuration indexing
    if (document.getElementById(`room-${roomNo}`)) {
        alert("Operation Aborted: Room index number already logged in active deployment matrix.");
        return;
    }

    // Build and insert HTML structure for the new room card
    const roomCard = document.createElement('div');
    roomCard.className = 'room-card available';
    roomCard.id = `room-${roomNo}`;
    roomCard.innerHTML = `
        <h4>Room ${roomNo}</h4>
        <p>Type: <strong>${roomType}</strong></p>
        <p>Status: <span class="status">Available</span></p>
        <button onclick="bookRoom('${roomNo}')">Book Now</button>
    `;
    inventoryContainer.appendChild(roomCard);

    // Update Student registration dropdown references dynamically
    const optionElement = document.createElement('option');
    optionElement.value = roomNo;
    optionElement.textContent = `Room ${roomNo} (${roomType.split(' ')[0]})`;
    registrationSelector.appendChild(optionElement);

    // Clean data state pipeline
    document.getElementById('roomCreationForm').reset();
    alert(`⚡ Inventory Expanded: Room ${roomNo} injected into system logs.`);
}

// ADVANCED MODULE: Dynamic Admissions Registration System
function registerNewStudentProfile(event) {
    event.preventDefault();

    const name = document.getElementById('regStudentName').value.trim();
    const email = document.getElementById('regStudentEmail').value.trim();
    const room = document.getElementById('regAssignRoom').value;
    const targetTableBody = document.getElementById('studentLogTable').querySelector('tbody');

    const calculatedId = Math.floor(1000 + Math.random() * 9000);

    // Construct registration row mapping reference
    const tableRow = document.createElement('tr');
    tableRow.innerHTML = `
        <td>#ST-${calculatedId}</td>
        <td><strong>${name}</strong></td>
        <td>${email}</td>
        <td>Room ${room}</td>
        <td><span class="badge paid">Active Resident</span></td>
    `;
    targetTableBody.insertBefore(tableRow, targetTableBody.firstChild);

    // Automation loop: If assigned room is on catalog list, dynamically book it
    if (room !== "Unassigned") {
        bookRoom(room);
    }

    document.getElementById('studentRegistrationForm').reset();
    alert(`👤 Profile Onboarded: ${name} provisioned system token credentials successfully.`);
}

// ADVANCED MODULE: Transaction Clearing Interface & Validation Execution
function executeTransactionSequence(event) {
    event.preventDefault();

    const messStatus = document.getElementById('messStatus');
    const paySubmitBtn = document.getElementById('paySubmitBtn');
    const activeOwedAmount = document.getElementById('activeOwedAmount');

    // Confirm liability state presence before ledger authorization attempts
    if (!messStatus || messStatus.textContent === 'Settled') {
        alert("Transaction Cancelled: Ledger registers no active outstanding balances for this profile.");
        return;
    }

    // Process sandbox security capture pass confirmation UI
    messStatus.textContent = 'Settled';
    messStatus.className = 'badge paid';
    activeOwedAmount.style.textDecoration = "line-through";
    activeOwedAmount.style.color = "#94a3b8";
    
    paySubmitBtn.textContent = "Processing Secured... Completed";
    paySubmitBtn.disabled = true;
    paySubmitBtn.style.background = "#64748b";

    alert("💳 Sandbox Gateway Verified: Transaction settled. Ledger updated successfully.");
}

// Standard Room Allotment Automation Engine
function bookRoom(roomNumber) {
    const roomCard = document.getElementById(`room-${roomNumber}`);
    if (roomCard) {
        const statusSpan = roomCard.querySelector('.status');
        const actionBtn = roomCard.querySelector('button');
        
        roomCard.classList.remove('available');
        roomCard.classList.add('occupied');
        if(statusSpan) statusSpan.textContent = 'Occupied';
        if(actionBtn) {
            actionBtn.textContent = 'Unavailable';
            actionBtn.disabled = true;
        }
    }
}

// Infrastructure Complaint Engine
function submitComplaint(event) {
    event.preventDefault();
    const studentName = document.getElementById('studentName').value;
    const issueType = document.getElementById('issueType').value;
    const issueDetails = document.getElementById('issueDetails').value;
    const ticketList = document.getElementById('ticketList');

    const newTicket = document.createElement('li');
    newTicket.innerHTML = `<span class="badge pending">Pending</span> <strong>${issueType}</strong> by ${studentName} - "${issueDetails}"`;
    ticketList.insertBefore(newTicket, ticketList.firstChild);

    document.getElementById('complaintForm').reset();
    alert('Ticket logged successfully.');
}

// Mess Schedule Logic Override
let isMealSkipped = false;
function toggleMealAttendance() {
    const statusText = document.getElementById('mealStatusText');
    const skipBtn = document.getElementById('skipMealBtn');

    if(!isMealSkipped) {
        isMealSkipped = true;
        statusText.innerHTML = `Status: <span class="badge skipped" style="background:#fee2e2; color:#dc2626;">Skipping</span>`;
        skipBtn.textContent = "Cancel Skip Request";
    } else {
        isMealSkipped = false;
        statusText.innerHTML = `Status: <strong>Attending</strong>`;
        skipBtn.textContent = "Skip Next Meal";
    }
}

// Security Pass Log System
function generateVisitorPass(event) {
    event.preventDefault();
    const visitorName = document.getElementById('visitorName').value;
    const visitorRelation = document.getElementById('visitorRelation').value;
    const container = document.getElementById('visitorLogContainer');

    const passId = Math.floor(1000 + Math.random() * 9000);
    const passCard = document.createElement('div');
    passCard.className = 'visitor-pass-card';
    passCard.innerHTML = `
        <h5>Pass #${passId}</h5>
        <p><strong>Guest:</strong> ${visitorName}</p>
        <p><strong>Relation:</strong> ${visitorRelation}</p>
        <span class="badge paid">Approved</span>
    `;
    container.insertBefore(passCard, container.firstChild);
    document.getElementById('visitorForm').reset();
    alert(`🎫 Token generated.`);
}