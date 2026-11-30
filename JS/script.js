
/* =====================================
   SWIFTTRACK LOGISTICS
   MAIN JAVASCRIPT FUNCTIONALITY
===================================== */

// Find a shipment using its tracking number
function findShipment(trackingNumber) {

    return shipments.find(function(shipment) {
        return shipment.trackingNumber.toLowerCase() ===
               trackingNumber.trim().toLowerCase();
    });

}


// =====================================
// HOMEPAGE TRACKING FORM
// =====================================

const trackingForm = document.getElementById("trackingForm");

if (trackingForm) {

    trackingForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const trackingInput = document.getElementById("trackingNumber");
        const errorMessage = document.getElementById("errorMessage");

        const trackingNumber = trackingInput.value.trim();

        // Check if input is empty
        if (trackingNumber === "") {

            errorMessage.textContent =
                "Please enter your tracking number.";

            trackingInput.focus();
            return;
        }

        // Check if tracking number exists
        const shipment = findShipment(trackingNumber);

        if (!shipment) {

            errorMessage.textContent =
                "Tracking number not found. Please check and try again.";

            return;
        }

        // Open the tracking page
        window.location.href =
            "track.html?trackingNumber=" +
            encodeURIComponent(trackingNumber);

    });

}


// =====================================
// TRACKING PAGE SEARCH
// =====================================

const parcelSearchForm =
    document.getElementById("parcelSearchForm");

if (parcelSearchForm) {

    parcelSearchForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const searchInput =
            document.getElementById("parcelTrackingInput");

        const trackingResult =
            document.getElementById("trackingResult");

        const trackError =
            document.getElementById("trackError");

        const trackingNumber = searchInput.value.trim();

        trackError.textContent = "";
        trackingResult.innerHTML = "";

        if (trackingNumber === "") {

            trackError.textContent =
                "Please enter a tracking number.";

            return;
        }

        const shipment = findShipment(trackingNumber);

        if (!shipment) {

            trackError.textContent =
                "Sorry, no shipment was found. Check your tracking number.";

            return;
        }

        // Display shipment information
        trackingResult.innerHTML = `
            <div class="tracking-card">

                <h2>Shipment Found!</h2>

                <p><strong>Tracking Number:</strong>
                ${shipment.trackingNumber}</p>

                <p><strong>Recipient:</strong>
                ${shipment.recipient}</p>

                <p><strong>Destination:</strong>
                ${shipment.destination}</p>

                <p><strong>Current Status:</strong>
                ${shipment.status}</p>

                <a href="shipment.html?trackingNumber=${encodeURIComponent(shipment.trackingNumber)}"
                class="details-button">
                View Shipment Details
                </a>

            </div>
        `;

    });

    // Automatically search if coming from homepage
    const searchParams = new URLSearchParams(window.location.search);

    const savedTrackingNumber =
        searchParams.get("trackingNumber");

    if (savedTrackingNumber) {

        document.getElementById("parcelTrackingInput").value =
            savedTrackingNumber;

        parcelSearchForm.dispatchEvent(
            new Event("submit", { bubbles: true, cancelable: true })
        );

    }

}


// =====================================
// SHIPMENT DETAILS PAGE
// =====================================

const shipmentDetails =
    document.getElementById("shipmentDetails");

if (shipmentDetails) {

    const searchParams = new URLSearchParams(window.location.search);

    const trackingNumber =
        searchParams.get("trackingNumber");

    const shipment = trackingNumber
        ? findShipment(trackingNumber)
        : null;

    if (!shipment) {

        shipmentDetails.innerHTML =
            "<p>Shipment not found. Please return to the tracking page.</p>";

    } else {

        const timeline = deliveryStages.map(function(stage, index) {

            const completed = index <= shipment.currentStage;

            return `
                <div class="timeline-item ${completed ? "completed" : ""}">
                    <span class="timeline-dot"></span>
                    <p>${stage}</p>
                </div>
            `;

        }).join("");

        shipmentDetails.innerHTML = `
            <div class="shipment-card">

                <h2>Shipment Summary</h2>

                <p><strong>Tracking Number:</strong>
                ${shipment.trackingNumber}</p>

                <p><strong>Recipient:</strong>
                ${shipment.recipient}</p>

                <p><strong>Destination:</strong>
                ${shipment.destination}</p>

                <p><strong>Current Status:</strong>
                ${shipment.status}</p>

                <h3>Delivery Progress</h3>

                <div class="timeline">
                    ${timeline}
                </div>

            </div>
        `;

    }

}
