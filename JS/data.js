
// SwiftTrack Logistics - Sample Shipment Records

const shipments = [

    {
        trackingNumber: "STL1001",
        recipient: "John Smith",
        destination: "Lagos, Nigeria",
        status: "In Transit",
        currentStage: 2
    },

    {
        trackingNumber: "STL1002",
        recipient: "Mary Johnson",
        destination: "Abuja, Nigeria",
        status: "Processing",
        currentStage: 1
    },

    {
        trackingNumber: "STL1003",
        recipient: "David Williams",
        destination: "Enugu, Nigeria",
        status: "Delivered",
        currentStage: 3
    },

    {
        trackingNumber: "STL1004",
        recipient: "Sarah Brown",
        destination: "Port Harcourt, Nigeria",
        status: "Order Received",
        currentStage: 0
    },

    {
        trackingNumber: "STL1005",
        recipient: "Michael James",
        destination: "Owerri, Nigeria",
        status: "In Transit",
        currentStage: 2
    }

];

// Shipment delivery stages
const deliveryStages = [
    "Order Received",
    "Processing",
    "In Transit",
    "Delivered"
];
