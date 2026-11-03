// Application initialization
document.addEventListener("DOMContentLoaded", function () {
    console.log("Application started successfully");

    checkProductionStatus();
});

// Button functionality
function showMessage() {
    alert("Welcome! Application is running successfully.");
}

// Production status check
function checkProductionStatus() {
    console.log("Production environment is active");
}

// Error monitoring
window.addEventListener("error", function (event) {
    console.error("Application Error:", event.message);
});

// Promise rejection monitoring
window.addEventListener("unhandledrejection", function (event) {
    console.error("Unhandled Error:", event.reason);
});