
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

actions.append(detailsButton, deleteButton);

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

});
