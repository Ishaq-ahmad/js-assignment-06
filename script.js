
// ======================================
// STEP 2: EMPLOYEE ROLE ACCESS SYSTEM
// ======================================

// Ask the employee to enter their role
let role = prompt("Enter your role (admin / manager / developer / intern)");

// Check the employee role
switch (role.toLowerCase()) {

    case "admin":
        alert("Full system access");
        break;

    case "manager":
        alert("Team management access");
        break;

    case "developer":
        alert("Code access");
        break;

    case "intern":
        alert("Limited access");
        break;

    default:
        alert("Invalid input. Please try again.");
}


// ======================================
// STEP 3: ONLINE PAYMENT METHOD
// ======================================

// Ask the user to select a payment method
let paymentMethod = prompt("Choose payment method (credit / debit / upi / cod)");

// Check the selected payment method
switch (paymentMethod.toLowerCase()) {

    case "credit":
        alert("You selected Credit Card Payment");
        break;

    case "debit":
        alert("You selected Debit Card Payment");
        break;

    case "upi":
        alert("You selected UPI Payment");
        break;

    case "cod":
        alert("You selected Cash on Delivery");
        break;

    default:
        alert("Invalid input. Please try again.");
}


// ======================================
// STEP 4: ORDER STATUS CHECKER
// ======================================

// Ask the customer for their order status
let orderStatus = prompt("Enter order status (placed / packed / shipped / delivered / cancelled)");

// Check the order status
switch (orderStatus.toLowerCase()) {

    case "placed":
        alert("Your order has been placed successfully.");
        break;

    case "packed":
        alert("Your order has been packed.");
        break;

    case "shipped":
        alert("Your order is on the way.");
        break;

    case "delivered":
        alert("Your order has been delivered.");
        break;

    case "cancelled":
        alert("Your order has been cancelled.");
        break;

    default:
        alert("Invalid input. Please try again.");
}


// ======================================
// STEP 5: OFFICE WORKING DAY CHECKER
// ======================================

// Ask the employee to enter a day
let day = prompt("Enter day name (Monday - Sunday)");

// Convert input to lowercase and check the day
switch (day.toLowerCase()) {

    case "monday":
    case "tuesday":
    case "wednesday":
    case "thursday":
    case "friday":
        alert("Working Day");
        break;

    case "saturday":
        alert("Half Day");
        break;

    case "sunday":
        alert("Holiday");
        break;

    default:
        alert("Invalid input. Please try again.");
}
