
/* =====================================
   TRIPLY - MAIN JAVASCRIPT
   ===================================== */

document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // THEME TOGGLE
    // =====================================

    const themeToggle = document.getElementById("themeToggle");
    const savedTheme = localStorage.getItem("triply-theme");

    if (savedTheme) {
        document.documentElement.setAttribute("data-theme", savedTheme);
    }

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            const currentTheme =
                document.documentElement.getAttribute("data-theme") || "dark";

            const newTheme = currentTheme === "dark" ? "light" : "dark";

            document.documentElement.setAttribute("data-theme", newTheme);
            localStorage.setItem("triply-theme", newTheme);
            const settingsTheme = document.getElementById("settingsTheme");

            if (settingsTheme) {
                settingsTheme.value = newTheme;
            }
        });
    }


    // =====================================
    // DESTINATION SEARCH
    // =====================================

    const destinationSearch =
        document.getElementById("destinationSearch");

    const destinationInput =
        document.getElementById("destinationInput");

    if (destinationSearch && destinationInput) {
        destinationSearch.addEventListener("submit", (event) => {
            event.preventDefault();

            const destination = destinationInput.value.trim();

            if (!destination) {
                destinationInput.focus();
                return;
            }

            window.location.href =
                `plan.html?destination=${encodeURIComponent(destination)}`;
        });
    }


    // =====================================
    // DESTINATION CARDS
    // =====================================

    const destinationCards =
        document.querySelectorAll(".destination-card");

    destinationCards.forEach((card) => {
        card.addEventListener("click", () => {
            const destination =
                card.dataset.destination ||
                card.querySelector("h3")?.textContent.trim();

            if (destination) {
                window.location.href =
                    `plan.html?destination=${encodeURIComponent(destination)}`;
            }
        });
    });


    // =====================================
    // LOAD DESTINATION FROM URL
    // =====================================

    const tripDestination =
        document.getElementById("tripDestination");

    if (tripDestination) {
        const params = new URLSearchParams(window.location.search);
        const destination = params.get("destination");

        if (destination) {
            tripDestination.value = destination;
        }
    }


    // =====================================
    // CREATE AND SAVE TRIP
    // =====================================

    const tripForm = document.getElementById("tripForm");

            // LOAD DEFAULT TRAVELER PREFERENCE
        const travelersInput = document.getElementById("travelers");
        const savedDefaultTravelers =
            localStorage.getItem("triply-default-travelers");

        if (travelersInput && savedDefaultTravelers) {
            travelersInput.value = savedDefaultTravelers;
        }
    if (tripForm) {

        tripForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const tripName =
                document.getElementById("tripName").value.trim();

            const destination =
                document.getElementById("tripDestination").value.trim();

            const startDate =
                document.getElementById("startDate").value;

            const endDate =
                document.getElementById("endDate").value;

            const travelers =
                Number(document.getElementById("travelers").value);

            const description =
                document.getElementById("tripDescription").value.trim();


            // Validate dates

            if (new Date(endDate) < new Date(startDate)) {
                showTripMessage(
                    "Your end date must be after your start date.",
                    "error"
                );
                return;
            }

            if (travelers < 1 || !Number.isInteger(travelers)) {
                showTripMessage(
                    "Please enter a valid number of travelers.",
                    "error"
                );
                return;
            }


            // Create trip object

            const newTrip = {
                id: crypto.randomUUID
                    ? crypto.randomUUID()
                    : Date.now().toString(),

                name: tripName,
                destination: destination,
                startDate: startDate,
                endDate: endDate,
                travelers: travelers,
                description: description,

                createdAt: new Date().toISOString()
            };


            // Get existing trips

            let trips = [];

            try {
                trips = JSON.parse(
                    localStorage.getItem("triply-trips") || "[]"
                );

                if (!Array.isArray(trips)) {
                    trips = [];
                }

            } catch (error) {
                trips = [];
            }


            // Save new trip

            trips.push(newTrip);

            try {
                localStorage.setItem(
                    "triply-trips",
                    JSON.stringify(trips)
                );

                localStorage.setItem(
                    "triply-active-trip",
                    newTrip.id
                );

                showTripMessage(
                    `Your trip to ${destination} has been created successfully!`,
                    "success"
                );

                tripForm.reset();

            } catch (error) {
                showTripMessage(
                    "We couldn't save your trip. Please try again.",
                    "error"
                );
            }

        });

    }


    // =====================================
    // TRIP FORM MESSAGE
    // =====================================

    function showTripMessage(message, type) {

        let messageElement =
            document.getElementById("tripMessage");

        if (!messageElement) {
            messageElement = document.createElement("p");
            messageElement.id = "tripMessage";
            messageElement.setAttribute("role", "status");

            tripForm.appendChild(messageElement);
        }

        messageElement.textContent = message;

        messageElement.style.marginTop = "18px";
        messageElement.style.fontWeight = "600";

        messageElement.style.color =
            type === "success" ? "var(--success)" : "var(--error)";
    }


    // =====================================
    // MY TRIPS DASHBOARD
    // =====================================

    const savedTripsContainer =
        document.getElementById("savedTrips");

    if (savedTripsContainer) {

        const emptyTrips =
            document.getElementById("emptyTrips");

        const totalTrips =
            document.getElementById("totalTrips");

        const totalTravelers =
            document.getElementById("totalTravelers");

        const totalDestinations =
            document.getElementById("totalDestinations");


        function displayTrips() {

            let trips = [];

            try {
                trips = JSON.parse(
                    localStorage.getItem("triply-trips") || "[]"
                );

                if (!Array.isArray(trips)) trips = [];

            } catch (error) {
                trips = [];
            }

            savedTripsContainer.innerHTML = "";

            // Update statistics

            totalTrips.textContent = trips.length;

            totalTravelers.textContent = trips.reduce(
                (total, trip) => total + Number(trip.travelers || 0),
                0
            );

            totalDestinations.textContent =
                new Set(
                    trips.map(trip =>
                        trip.destination.trim().toLowerCase()
                    )
                ).size;

            // Empty state

            emptyTrips.style.display =
                trips.length === 0 ? "block" : "none";

            // Display saved trips

            trips.forEach(trip => {

                const card = document.createElement("article");
                card.className = "saved-trip-card";

                const heading = document.createElement("h3");
                heading.textContent = trip.name;

                const destination = document.createElement("p");
                destination.className = "saved-trip-destination";
                destination.textContent = trip.destination;

                const info = document.createElement("div");
                info.className = "saved-trip-info";

                const start = document.createElement("div");
                start.innerHTML = "<span>Start Date</span>";

                const startValue = document.createElement("strong");
                startValue.textContent = trip.startDate;

                start.appendChild(startValue);

                const end = document.createElement("div");
                end.innerHTML = "<span>End Date</span>";

                const endValue = document.createElement("strong");
                endValue.textContent = trip.endDate;

                end.appendChild(endValue);

                const travelers = document.createElement("div");
                travelers.innerHTML = "<span>Travelers</span>";

                const travelerValue = document.createElement("strong");
                travelerValue.textContent = trip.travelers;

                travelers.appendChild(travelerValue);

                info.append(start, end, travelers);

                const description = document.createElement("p");
                description.className = "saved-trip-description";
                description.textContent =
                    trip.description || "No description added.";

                const actions = document.createElement("div");
                actions.className = "saved-trip-actions";

                const deleteButton = document.createElement("button");
                deleteButton.className = "delete-trip-btn";
                deleteButton.textContent = "Delete Trip";
                deleteButton.type = "button";

                deleteButton.addEventListener("click", () => {

                    const confirmed = confirm(
                        `Delete your trip to ${trip.destination}?`
                    );

                    if (!confirmed) return;

                    const updatedTrips = trips.filter(
                        item => item.id !== trip.id
                    );

                    localStorage.setItem(
                        "triply-trips",
                        JSON.stringify(updatedTrips)
                    );

                    displayTrips();
                });

                const detailsButton = document.createElement("a");
                detailsButton.className = "view-trip-btn";
                detailsButton.textContent = "View Details";
                detailsButton.href =
                    `details.html?id=${encodeURIComponent(trip.id)}`;
                const groupButton = document.createElement("a");
                groupButton.className = "view-trip-btn";
                groupButton.textContent = "Travel Group";
                groupButton.href =
                    `group.html?id=${encodeURIComponent(trip.id)}`;

                actions.append(detailsButton, groupButton, deleteButton);
                card.append(
                    heading,
                    destination,
                    info,
                    description,
                    actions
                );

                savedTripsContainer.appendChild(card);

            });

        }

        displayTrips();
    }


    // =====================================
    // TRIP DETAILS & ITINERARY
    // =====================================

    const activityForm = document.getElementById("activityForm");

    if (activityForm) {
        const params = new URLSearchParams(window.location.search);
        const tripId = params.get("id");

        const itineraryList = document.getElementById("itineraryList");
        const emptyItinerary = document.getElementById("emptyItinerary");
        const activityCount = document.getElementById("activityCount");

        const tripNameElement = document.getElementById("detailsTripName");
        const destinationElement = document.getElementById("detailsDestination");
        const startDateElement = document.getElementById("detailsStartDate");
        const endDateElement = document.getElementById("detailsEndDate");
        const travelersElement = document.getElementById("detailsTravelers");

        function getTrips() {
            try {
                const trips = JSON.parse(
                    localStorage.getItem("triply-trips") || "[]"
                );

                return Array.isArray(trips) ? trips : [];
            } catch (error) {
                return [];
            }
        }

        function saveTrips(trips) {
            localStorage.setItem("triply-trips", JSON.stringify(trips));
        }

        let trips = getTrips();
        let currentTrip = trips.find(trip => trip.id === tripId);

        // Check that the selected trip exists

        if (!currentTrip) {
            activityForm.style.display = "none";

            if (tripNameElement) {
                tripNameElement.textContent = "Trip Not Found";
            }

            if (itineraryList) {
                itineraryList.textContent =
                    "This trip could not be found. Please return to My Trips.";
            }

            if (emptyItinerary) {
                emptyItinerary.style.display = "none";
            }
        } else {

            // Display trip information

            tripNameElement.textContent = currentTrip.name;
            destinationElement.textContent = currentTrip.destination;
            startDateElement.textContent = currentTrip.startDate;
            endDateElement.textContent = currentTrip.endDate;
            travelersElement.textContent = currentTrip.travelers;

            if (!Array.isArray(currentTrip.activities)) {
                currentTrip.activities = [];
            }

            // Display saved activities

            function displayActivities() {
                itineraryList.innerHTML = "";

                const activities = [...currentTrip.activities].sort((a, b) => {
                    return (
                        a.date.localeCompare(b.date) ||
                        a.time.localeCompare(b.time)
                    );
                });

                activityCount.textContent =
                    `${activities.length} ${activities.length === 1 ? "activity" : "activities"}`;

                emptyItinerary.style.display =
                    activities.length === 0 ? "block" : "none";

                activities.forEach(activity => {
                    const card = document.createElement("article");
                    card.className = "activity-card";

                    const heading = document.createElement("h3");
                    heading.textContent = activity.name;

                    const dateTime = document.createElement("p");
                    dateTime.className = "activity-date-time";
                    dateTime.textContent =
                        `${activity.date} • ${activity.time}`;

                    const location = document.createElement("p");
                    location.className = "activity-location";
                    location.textContent =
                        activity.location || "No location added";

                    const notes = document.createElement("p");
                    notes.className = "activity-notes";
                    notes.textContent =
                        activity.notes || "No additional notes.";

                    const deleteButton = document.createElement("button");
                    deleteButton.type = "button";
                    deleteButton.className = "delete-activity-btn";
                    deleteButton.textContent = "Delete Activity";

                    deleteButton.addEventListener("click", () => {
                        currentTrip.activities =
                            currentTrip.activities.filter(
                                item => item.id !== activity.id
                            );

                        trips = getTrips();

                        const tripIndex = trips.findIndex(
                            trip => trip.id === tripId
                        );

                        if (tripIndex !== -1) {
                            trips[tripIndex] = currentTrip;
                            saveTrips(trips);
                        }

                        displayActivities();
                    });

                    card.append(
                        heading,
                        dateTime,
                        location,
                        notes,
                        deleteButton
                    );

                    itineraryList.appendChild(card);
                });
            }

            // Add a new activity

            activityForm.addEventListener("submit", event => {
                event.preventDefault();

                const name = document.getElementById("activityName").value.trim();
                const date = document.getElementById("activityDate").value;
                const time = document.getElementById("activityTime").value;
                const location = document.getElementById("activityLocation").value.trim();
                const notes = document.getElementById("activityNotes").value.trim();

                if (!name || !date || !time) {
                    alert("Please enter an activity name, date, and time.");
                    return;
                }

                if (date < currentTrip.startDate || date > currentTrip.endDate) {
                    alert("Choose a date within your trip dates.");
                    return;
                }

                const newActivity = {
                    id: crypto.randomUUID
                        ? crypto.randomUUID()
                        : Date.now().toString(),
                    name,
                    date,
                    time,
                    location,
                    notes
                };

                currentTrip.activities.push(newActivity);

                trips = getTrips();

                const tripIndex = trips.findIndex(
                    trip => trip.id === tripId
                );

                if (tripIndex === -1) {
                    alert("We couldn't find this trip. Please reopen it.");
                    return;
                }

                trips[tripIndex] = currentTrip;

                try {
                    saveTrips(trips);
                    activityForm.reset();
                    displayActivities();
                } catch (error) {
                    currentTrip.activities.pop();
                    alert("We couldn't save this activity. Please try again.");
                }
            });

            displayActivities();
        }
    }
    

    // =====================================
    // PLANNING WORKSPACE LINKS
    // =====================================

    const itineraryLink = document.getElementById("itineraryLink");
    const budgetLink = document.getElementById("budgetLink");
    const groupLink = document.getElementById("groupLink");

    function getActiveTripUrl(page) {
        const activeTripId = localStorage.getItem("triply-active-trip");

        if (!activeTripId) {
            alert("Please create a trip first.");
            return null;
        }

        const trips = JSON.parse(
            localStorage.getItem("triply-trips") || "[]"
        );

        const tripExists = trips.some(trip => trip.id === activeTripId);

        if (!tripExists) {
            alert("Your selected trip could not be found.");
            return null;
        }

        return `${page}?id=${encodeURIComponent(activeTripId)}`;
    }

    if (itineraryLink) {
        itineraryLink.href = "trip.html";

        itineraryLink.addEventListener("click", event => {
            event.preventDefault();

            const url = getActiveTripUrl("details.html");

            if (url) window.location.href = url;
        });
    }

    if (budgetLink) {
        budgetLink.href = "budget.html";

        budgetLink.addEventListener("click", event => {
            event.preventDefault();

            const url = getActiveTripUrl("budget.html");

            if (url) window.location.href = url;
        });
    }

    if (groupLink) {
    groupLink.addEventListener("click", event => {
        event.preventDefault();

        const url = getActiveTripUrl("group.html");

        if (url) window.location.href = url;
    });
}


    // =====================================
    // TRIP BUDGET & EXPENSE TRACKER
    // =====================================

    const budgetForm = document.getElementById("budgetForm");
    const expenseForm = document.getElementById("expenseForm");

    if (budgetForm && expenseForm) {

        const params = new URLSearchParams(window.location.search);
        const tripId = params.get("id");

        const destinationElement =
            document.getElementById("budgetTripDestination");

        const budgetTotal =
            document.getElementById("budgetTotal");

        const spentTotal =
            document.getElementById("spentTotal");

        const remainingTotal =
            document.getElementById("remainingTotal");

        const budgetPercentage =
            document.getElementById("budgetPercentage");

        const progressFill =
            document.getElementById("budgetProgressFill");

        const tripBudgetInput =
            document.getElementById("tripBudget");

        const expenseList =
            document.getElementById("expenseList");

        const expenseCount =
            document.getElementById("expenseCount");

        const emptyExpenses =
            document.getElementById("emptyExpenses");


        // LOAD TRIPS

        function getBudgetTrips() {
            try {
                const trips = JSON.parse(
                    localStorage.getItem("triply-trips") || "[]"
                );

                return Array.isArray(trips) ? trips : [];

            } catch (error) {
                return [];
            }
        }

        function saveBudgetTrips(trips) {
            localStorage.setItem(
                "triply-trips",
                JSON.stringify(trips)
            );
        }

        let trips = getBudgetTrips();

        let currentTrip = trips.find(
            trip => trip.id === tripId
        );


        // CHECK TRIP

        if (!currentTrip) {

            destinationElement.textContent =
                "Trip not found. Please return to My Trips.";

            budgetForm.style.display = "none";
            expenseForm.style.display = "none";

        } else {

            if (!Array.isArray(currentTrip.expenses)) {
                currentTrip.expenses = [];
            }

            if (typeof currentTrip.budget !== "number") {
                currentTrip.budget = 0;
            }

            destinationElement.textContent =
                `Managing expenses for ${currentTrip.destination}`;

            tripBudgetInput.value =
                currentTrip.budget || "";


            // SAVE CURRENT TRIP

            function updateSavedTrip() {

                trips = getBudgetTrips();

                const tripIndex = trips.findIndex(
                    trip => trip.id === tripId
                );

                if (tripIndex !== -1) {
                    trips[tripIndex] = currentTrip;
                    saveBudgetTrips(trips);
                }
            }


            // UPDATE BUDGET SUMMARY

            function updateBudgetSummary() {

                const totalBudget =
                    Number(currentTrip.budget) || 0;

                const totalSpent =
                    currentTrip.expenses.reduce(
                        (total, expense) =>
                            total + Number(expense.amount),
                        0
                    );

                const remaining =
                    totalBudget - totalSpent;

                const percentage =
                    totalBudget > 0
                        ? (totalSpent / totalBudget) * 100
                        : 0;

                budgetTotal.textContent =
                    `$${totalBudget.toFixed(2)}`;

                spentTotal.textContent =
                    `$${totalSpent.toFixed(2)}`;

                remainingTotal.textContent =
                    `$${remaining.toFixed(2)}`;

                budgetPercentage.textContent =
                    `${Math.round(percentage)}%`;

                progressFill.style.width =
                    `${Math.min(percentage, 100)}%`;

                if (remaining < 0) {
                    remainingTotal.style.color =
                        "var(--error)";
                } else {
                    remainingTotal.style.color =
                        "var(--success)";
                }
            }


            // DISPLAY EXPENSES

            function displayExpenses() {

                expenseList.innerHTML = "";

                const expenses = [...currentTrip.expenses].sort(
                    (a, b) => b.date.localeCompare(a.date)
                );

                expenseCount.textContent =
                    `${expenses.length} ${
                        expenses.length === 1
                            ? "expense"
                            : "expenses"
                    }`;

                emptyExpenses.style.display =
                    expenses.length === 0 ? "block" : "none";

                expenses.forEach(expense => {

                    const card = document.createElement("article");
                    card.className = "expense-card";

                    const info = document.createElement("div");
                    info.className = "expense-info";

                    const heading = document.createElement("h3");
                    heading.textContent = expense.name;

                    const category = document.createElement("p");
                    category.textContent =
                        `${expense.category} • ${expense.date}`;

                    const notes = document.createElement("p");
                    notes.textContent =
                        expense.notes || "No additional notes.";

                    const amount = document.createElement("strong");
                    amount.className = "expense-amount";
                    amount.textContent =
                        `$${Number(expense.amount).toFixed(2)}`;

                    const deleteButton =
                        document.createElement("button");

                    deleteButton.type = "button";
                    deleteButton.className = "delete-expense-btn";
                    deleteButton.textContent = "Delete";

                    deleteButton.addEventListener("click", () => {

                        const confirmed = confirm(
                            `Delete "${expense.name}"?`
                        );

                        if (!confirmed) return;

                        currentTrip.expenses =
                            currentTrip.expenses.filter(
                                item => item.id !== expense.id
                            );

                        updateSavedTrip();
                        displayExpenses();
                        updateBudgetSummary();
                    });

                    info.append(heading, category, notes);

                    card.append(
                        info,
                        amount,
                        deleteButton
                    );

                    expenseList.appendChild(card);

                });

            }


            // SAVE BUDGET

            budgetForm.addEventListener("submit", event => {

                event.preventDefault();

                const amount =
                    Number(tripBudgetInput.value);

                if (!Number.isFinite(amount) || amount < 0) {
                    alert("Please enter a valid budget.");
                    return;
                }

                currentTrip.budget = amount;

                updateSavedTrip();
                updateBudgetSummary();

                alert("Your trip budget has been saved!");
            });


            // ADD EXPENSE

            expenseForm.addEventListener("submit", event => {

                event.preventDefault();

                const name =
                    document.getElementById("expenseName")
                        .value.trim();

                const amount =
                    Number(document.getElementById("expenseAmount").value);

                const category =
                    document.getElementById("expenseCategory").value;

                const date =
                    document.getElementById("expenseDate").value;

                const notes =
                    document.getElementById("expenseNotes")
                        .value.trim();

                if (
                    !name ||
                    !Number.isFinite(amount) ||
                    amount <= 0 ||
                    !category ||
                    !date
                ) {
                    alert("Please complete all required expense fields.");
                    return;
                }

                if (
                    date < currentTrip.startDate ||
                    date > currentTrip.endDate
                ) {
                    alert("Choose a date within your trip dates.");
                    return;
                }

                const newExpense = {
                    id: crypto.randomUUID
                        ? crypto.randomUUID()
                        : Date.now().toString(),

                    name,
                    amount,
                    category,
                    date,
                    notes
                };

                currentTrip.expenses.push(newExpense);

                try {

                    updateSavedTrip();

                    expenseForm.reset();

                    displayExpenses();
                    updateBudgetSummary();

                } catch (error) {

                    currentTrip.expenses.pop();

                    alert(
                        "We couldn't save this expense. Please try again."
                    );
                }

            });


            // INITIAL DISPLAY

            displayExpenses();
            updateBudgetSummary();

        }

    }

    
    // =====================================
    // TRAVEL GROUP MANAGEMENT
    // =====================================

    const travelerForm = document.getElementById("travelerForm");
    const checklistForm = document.getElementById("checklistForm");

    if (travelerForm && checklistForm) {

        const params = new URLSearchParams(window.location.search);
        const tripId = params.get("id");

        const destinationElement =
            document.getElementById("groupTripDestination");

        const groupDestination =
            document.getElementById("groupDestination");

        const memberCount =
            document.getElementById("groupMemberCount");

        const travelerList =
            document.getElementById("travelerList");

        const emptyTravelers =
            document.getElementById("emptyTravelers");

        const checklistList =
            document.getElementById("checklistList");

        const emptyChecklist =
            document.getElementById("emptyChecklist");


        // LOAD TRIPS

        function getGroupTrips() {
            try {
                const trips = JSON.parse(
                    localStorage.getItem("triply-trips") || "[]"
                );

                return Array.isArray(trips) ? trips : [];

            } catch (error) {
                return [];
            }
        }

        function saveGroupTrips(trips) {
            localStorage.setItem(
                "triply-trips",
                JSON.stringify(trips)
            );
        }

        let trips = getGroupTrips();

        let currentTrip = trips.find(
            trip => trip.id === tripId
        );


        // CHECK TRIP

        if (!currentTrip) {

            destinationElement.textContent =
                "Trip not found. Please return to My Trips.";

            travelerForm.style.display = "none";
            checklistForm.style.display = "none";

        } else {

            if (!Array.isArray(currentTrip.members)) {
                currentTrip.members = [];
            }

            if (!Array.isArray(currentTrip.checklist)) {
                currentTrip.checklist = [];
            }

            destinationElement.textContent =
                `Organizing the group for ${currentTrip.destination}`;

            groupDestination.textContent =
                currentTrip.destination;


            // SAVE TRIP

            function updateGroupTrip() {

                trips = getGroupTrips();

                const tripIndex = trips.findIndex(
                    trip => trip.id === tripId
                );

                if (tripIndex !== -1) {
                    trips[tripIndex] = currentTrip;
                    saveGroupTrips(trips);
                }
            }


            // DISPLAY TRAVELERS

            function displayTravelers() {

                travelerList.innerHTML = "";

                memberCount.textContent =
                    currentTrip.members.length;

                emptyTravelers.style.display =
                    currentTrip.members.length === 0
                        ? "block"
                        : "none";

                currentTrip.members.forEach(member => {

                    const card = document.createElement("article");
                    card.className = "traveler-card";

                    const info = document.createElement("div");
                    info.className = "traveler-info";

                    const name = document.createElement("h3");
                    name.textContent = member.name;

                    const email = document.createElement("p");
                    email.textContent =
                        member.email || "No email provided";

                    info.append(name, email);

                    const deleteButton =
                        document.createElement("button");

                    deleteButton.type = "button";
                    deleteButton.className = "delete-traveler-btn";
                    deleteButton.textContent = "Remove";

                    deleteButton.addEventListener("click", () => {

                        const confirmed = confirm(
                            `Remove ${member.name} from this trip?`
                        );

                        if (!confirmed) return;

                        currentTrip.members =
                            currentTrip.members.filter(
                                item => item.id !== member.id
                            );

                        updateGroupTrip();
                        displayTravelers();
                    });

                    card.append(info, deleteButton);
                    travelerList.appendChild(card);

                });
            }


            // ADD TRAVELER

            travelerForm.addEventListener("submit", event => {

                event.preventDefault();

                const name =
                    document.getElementById("travelerName")
                        .value.trim();

                const email =
                    document.getElementById("travelerEmail")
                        .value.trim();

                if (!name) {
                    alert("Please enter a traveler's name.");
                    return;
                }

                const newMember = {
                    id: crypto.randomUUID
                        ? crypto.randomUUID()
                        : Date.now().toString(),
                    name,
                    email
                };

                currentTrip.members.push(newMember);

                try {

                    updateGroupTrip();

                    travelerForm.reset();
                    displayTravelers();

                } catch (error) {

                    currentTrip.members.pop();

                    alert("We couldn't save this traveler.");
                }

            });


            // DISPLAY CHECKLIST

            function displayChecklist() {

                checklistList.innerHTML = "";

                emptyChecklist.style.display =
                    currentTrip.checklist.length === 0
                        ? "block"
                        : "none";

                currentTrip.checklist.forEach(task => {

                    const item = document.createElement("article");
                    item.className = "checklist-item";

                    if (task.completed) {
                        item.classList.add("completed");
                    }

                    const taskLabel = document.createElement("label");
                    taskLabel.className = "checklist-task";

                    const checkbox = document.createElement("input");
                    checkbox.type = "checkbox";
                    checkbox.checked = task.completed;

                    const taskText = document.createElement("span");
                    taskText.textContent = task.name;

                    taskLabel.append(taskText, checkbox);

                    checkbox.addEventListener("change", () => {

                        task.completed = checkbox.checked;

                        updateGroupTrip();
                        displayChecklist();
                    });

                    const deleteButton =
                        document.createElement("button");

                    deleteButton.type = "button";
                    deleteButton.className = "delete-task-btn";
                    deleteButton.textContent = "Delete";

                    deleteButton.addEventListener("click", () => {

                        currentTrip.checklist =
                            currentTrip.checklist.filter(
                                existing => existing.id !== task.id
                            );

                        updateGroupTrip();
                        displayChecklist();
                    });

                    item.append(taskLabel, deleteButton);
                    checklistList.appendChild(item);

                });
            }


            // ADD CHECKLIST TASK

            checklistForm.addEventListener("submit", event => {

                event.preventDefault();

                const taskName =
                    document.getElementById("checklistTask")
                        .value.trim();

                if (!taskName) {
                    alert("Please enter a task.");
                    return;
                }

                const newTask = {
                    id: crypto.randomUUID
                        ? crypto.randomUUID()
                        : Date.now().toString(),
                    name: taskName,
                    completed: false
                };

                currentTrip.checklist.push(newTask);

                try {

                    updateGroupTrip();

                    checklistForm.reset();
                    displayChecklist();

                } catch (error) {

                    currentTrip.checklist.pop();

                    alert("We couldn't save this task.");
                }

            });


            // INITIAL DISPLAY

            displayTravelers();
            displayChecklist();

        }

    }


    // =====================================
    // FAQ ASSISTANT
    // =====================================

    const faqList = document.getElementById("faqList");
    const faqSearch = document.getElementById("faqSearch");
    const faqNoResults = document.getElementById("faqNoResults");
    const faqCategories = document.querySelectorAll(".faq-category");

    if (faqList && faqSearch) {

        const faqData = [
            {
                category: "trips",
                question: "How do I create a new trip?",
                answer: "Go to the Plan a Trip page and enter your trip name, destination, travel dates, and number of travelers. You can also add a description. Select the create trip button to save your trip."
            },
            {
                category: "trips",
                question: "Where can I find my saved trips?",
                answer: "Visit the My Trips page to see your saved trips. You can view their details, open the travel group workspace, or delete a trip."
            },
            {
                category: "trips",
                question: "Can I plan multiple trips?",
                answer: "Yes! You can create and save multiple trips. Each trip has its own itinerary, budget, expenses, and travel group checklist."
            },
            {
                category: "itinerary",
                question: "How do I add an activity to my itinerary?",
                answer: "Open a trip's itinerary from its details page. Enter the activity name, date, time, location, and any notes. Then save the activity to add it to your itinerary."
            },
            {
                category: "itinerary",
                question: "Can I organize activities by date?",
                answer: "Yes! Activities are automatically organized by date and time so you can easily follow your trip schedule."
            },
            {
                category: "itinerary",
                question: "Can I remove an activity?",
                answer: "Yes. Find the activity in your itinerary and select its Delete Activity button to remove it."
            },
            {
                category: "budget",
                question: "How do I set a trip budget?",
                answer: "Open the Budget workspace for your trip. Enter your planned spending limit and save it. Your budget summary will update automatically."
            },
            {
                category: "budget",
                question: "How do I track trip expenses?",
                answer: "Use the expense form in the Budget workspace. Enter the expense name, amount, category, and date. You can also add notes. Triply will update your total spending and remaining budget."
            },
            {
                category: "budget",
                question: "What happens if I go over my budget?",
                answer: "Triply updates your remaining budget and spending percentage as you add expenses. If spending exceeds your budget, the remaining amount is highlighted to help you notice."
            },
            {
                category: "group",
                question: "How do I add someone to my travel group?",
                answer: "Open the Travel Group workspace for your trip. Enter the traveler's name and email address, then add them to your group."
            },
            {
                category: "group",
                question: "What is the group checklist for?",
                answer: "The checklist helps organize tasks before and during your trip. Add tasks, mark them as completed, and delete tasks when they are no longer needed."
            },
            {
                category: "group",
                question: "Can I remove someone from my travel group?",
                answer: "Yes. Find the traveler in your group list and select Remove to take them off the trip."
            }
        ];

        let activeCategory = "all";

        // DISPLAY FAQ QUESTIONS

        function displayFAQs() {

            const searchTerm = faqSearch.value
                .trim()
                .toLowerCase();

            const filteredFAQs = faqData.filter(faq => {

                const matchesCategory =
                    activeCategory === "all" ||
                    faq.category === activeCategory;

                const matchesSearch =
                    faq.question.toLowerCase().includes(searchTerm) ||
                    faq.answer.toLowerCase().includes(searchTerm);

                return matchesCategory && matchesSearch;
            });

            faqList.innerHTML = "";

            faqNoResults.hidden = filteredFAQs.length > 0;

            filteredFAQs.forEach(faq => {

                const item = document.createElement("article");
                item.className = "faq-item";

                const questionButton =
                    document.createElement("button");

                questionButton.type = "button";
                questionButton.className = "faq-question";
                questionButton.setAttribute("aria-expanded", "false");

                const questionText = document.createElement("span");
                questionText.textContent = faq.question;

                const arrow = document.createElement("span");
                arrow.className = "faq-arrow";
                arrow.textContent = "⌄";
                arrow.setAttribute("aria-hidden", "true");

                questionButton.append(questionText, arrow);

                const answer = document.createElement("div");
                answer.className = "faq-answer";
                answer.textContent = faq.answer;

                questionButton.addEventListener("click", () => {

                    const isOpen = item.classList.toggle("open");

                    questionButton.setAttribute(
                        "aria-expanded",
                        String(isOpen)
                    );
                });

                item.append(questionButton, answer);
                faqList.appendChild(item);

            });
        }


        // SEARCH QUESTIONS

        faqSearch.addEventListener("input", displayFAQs);


        // FILTER CATEGORIES

        faqCategories.forEach(button => {

            button.addEventListener("click", () => {

                activeCategory = button.dataset.category;

                faqCategories.forEach(categoryButton => {
                    categoryButton.classList.remove("active");
                });

                button.classList.add("active");

                displayFAQs();
            });

        });


        // INITIAL DISPLAY

        displayFAQs();

    }


    /* =====================================
    TRIPLY - SERVICE WORKER REGISTRATION
    ===================================== */

    if ("serviceWorker" in navigator) {
        window.addEventListener("load", () => {
            navigator.serviceWorker.register("./sw.js")
                .then(registration => {
                    console.log(
                        "Triply service worker registered:",
                        registration.scope
                    );
                })
                .catch(error => {
                    console.error(
                        "Triply service worker registration failed:",
                        error
                    );
                });
        });
    }

});
