
/*
    ZA SHOP - JAVASCRIPT PLAN

    The HTML and CSS handle how the website looks at this stage.
    This file is where I'll plan out how the ordering process
    and the different buttons will work once I start adding JavaScript.
*/


// --------------------------------------------------
// 1. INFORMATION THE WEBSITE NEEDS TO REMEMBER
// --------------------------------------------------

// I'll need a variable to keep track of which pizza the customer picks.
// The same goes for their cooking preference and delivery information.

// Each completed order should have:
// - A unique ID so I can find it again later.
// - The pizza flavour.
// - The cooking preference.
// - The customer's name.
// - Their delivery address.
// - Their phone number.
// - Their email address.
// - The date the order was placed.

// I'll keep all completed orders together in an array.
// This will make it easier to display, delete and reorder them.

// I'll also need a few variables for the current order.
// These will change as the customer moves through the ordering process.


// --------------------------------------------------
// 2. FINDING THE HTML ELEMENTS
// --------------------------------------------------

// Before adding any button functionality, I'll select the elements
// that JavaScript will need to work with.

// These include:
// - The pizza selection buttons.
// - The cooking preference buttons.
// - The delivery form and its input fields.
// - The submit buttons.
// - The different ordering screens.
// - The Past Orders section.
// - The Delete and Reorder buttons.
// - The Clear All Orders button.
// - The messages used for errors and confirmations.

// I'll use their IDs and classes to connect the JavaScript
// to the correct parts of the HTML.


// --------------------------------------------------
// 3. WHAT HAPPENS WHEN THE WEBSITE FIRST OPENS
// --------------------------------------------------

// When someone opens Za Shop, I want the website to check
// whether they have placed any orders before.

// I'll check Local Storage for the saved orders.

// If there are orders saved:
// - I'll load them into the orders array.
// - I'll display them in the Past Orders section.
// - I'll show the pizza flavour, cooking preference and order date.

// If there aren't any saved orders:
// - I'll keep the orders array empty.
// - I'll display the message "No Past Orders Yet!".
// - I'll give the customer a button to start a new order.

// This way, refreshing the website won't make their old orders disappear.

// I'll also make sure that refreshing the page doesn't accidentally
// create another copy of their most recent order.


// --------------------------------------------------
// 4. MOVING BETWEEN THE DIFFERENT SCREENS
// --------------------------------------------------

// The customer should be able to move through the website
// one step at a time, following the same order as the wireframes.

// I'll use the navigation links and buttons to show the correct screen.

// The planned order is:
// 1. Home.
// 2. Choose Your Pizza.
// 3. Cooking Options.
// 4. Cooking Progress.
// 5. Set Destination.
// 6. Order Received.

// I'll also make sure customers can go back to previous steps
// before completing their order.

// The Past Orders button in the header should always give customers
// a way to check their previous orders.


// --------------------------------------------------
// 5. CHOOSING A PIZZA
// --------------------------------------------------

// When the customer selects Cheese, Pepperoni or Veggie,
// I'll save that choice as the current pizza.

// Only one pizza should be selected at a time.

// I'll also update the screen so it's clear which pizza
// the customer has picked.

// If the customer hasn't selected anything yet,
// the Submit button should stay grey and they shouldn't
// be able to move on.

// Once a pizza has been selected, I'll allow them to continue
// to the cooking options.

// If they go back, they should still be able to change their choice.


// --------------------------------------------------
// 6. CHOOSING HOW THE PIZZA IS COOKED
// --------------------------------------------------

// The customer will have three choices:
// - Lightly Done.
// - Normal.
// - Well Done.

// When one of these is selected, I'll save it as the
// cooking preference for the current order.

// I'll then show the pizza going into the oven.

// The cooking animation can be broken into three simple stages:
// 1. The pizza is shown before it goes into the oven.
// 2. The oven closes and a cooking message appears.
// 3. The finished pizza comes back out looking different.

// The final appearance should depend on the cooking preference.
// Lightly Done will look lighter, Normal will have a golden colour,
// and Well Done will look darker.

// Once the cooking process is finished, I'll show a Next button
// so the customer can continue to the delivery form.


// --------------------------------------------------
// 7. FILLING OUT THE DELIVERY FORM
// --------------------------------------------------

// When the customer reaches the delivery screen,
// I'll collect their name, address, phone number and email.

// All four fields need to be filled in before the order can be submitted.

// I'll check that:
// - The name isn't empty.
// - The delivery address isn't empty.
// - The phone number contains exactly 10 digits.
// - The email address has a valid email format.

// If something is missing or entered incorrectly,
// I'll show a message explaining what needs to be fixed.

// The customer should stay on the delivery screen
// until everything is entered correctly.

// I won't clear their information if there's an error.
// They should only have to fix the field that's wrong.


// --------------------------------------------------
// 8. SUBMITTING AND SAVING A COMPLETED ORDER
// --------------------------------------------------

// Once the delivery information is correct and the customer
// presses Submit Order, I'll put all the information together
// into one order.

// I'll give the order a unique ID and add the current date.

// Before saving anything, I'll make sure the order hasn't
// already been submitted. This will help prevent duplicates.

// I'll then add the new order to the orders array
// and save the updated array in Local Storage.

// While the order is being submitted, I'll temporarily
// disable the submit button so it can't be pressed twice.

// Once everything is finished, the customer will move
// to the Order Received screen.

// I'll display:
// - A large image of their selected pizza.
// - "Thank you for your order!"
// - "Pizza will take 20–30 minutes to make and deliver."

// I'll also make sure the new order appears in Past Orders.


// --------------------------------------------------
// 9. VIEWING PAST ORDERS
// --------------------------------------------------

// When the customer presses View Past Orders,
// I'll check the orders array and display the saved orders.

// Each order should show:
// - The pizza image.
// - The pizza flavour.
// - The cooking preference.
// - The date it was ordered.

// If there aren't any orders, I'll show:
// "No Past Orders Yet!"

// I'll also include an Order a Pizza button
// so the customer can easily start again.

// The list should update whenever an order is added or deleted.


// --------------------------------------------------
// 10. DELETING AN OLD ORDER
// --------------------------------------------------

// When the customer presses Delete beside an order,
// I'll first ask them to confirm that they actually want to remove it.

// If they cancel, nothing should change.

// If they confirm:
// - I'll find the order using its unique ID.
// - I'll remove only that order from the array.
// - I'll save the updated array in Local Storage.
// - I'll refresh the Past Orders display.

// I'll then show the message:
// "Order deleted successfully!"

// If that was their last saved order,
// the Past Orders screen should return to its empty state.


// --------------------------------------------------
// 11. CLEARING ALL PAST ORDERS
// --------------------------------------------------

// There will also be a Clear All Orders button.

// Before removing anything, I'll ask the customer
// if they're sure they want to delete every saved order.

// If they cancel, all their orders will stay exactly as they are.

// If they confirm:
// - I'll empty the orders array.
// - I'll remove the saved orders from Local Storage.
// - I'll update the Past Orders screen.

// The customer should then see:
// "No Past Orders Yet!"

// Refreshing the page should not bring the deleted orders back.


// --------------------------------------------------
// 12. REORDERING A PREVIOUS PIZZA
// --------------------------------------------------

// If the customer presses Reorder beside an old order,
// I'll find that order using its ID.

// I'll take the pizza flavour and cooking preference
// from the selected order and use them for the new order.

// I'll show the message:
// "Your previous pizza has been selected!"

// The customer will then continue to the delivery screen.

// I'll ask them to confirm their delivery information again
// rather than automatically submitting the old order.

// Once the new order is completed, I'll save it as a completely
// separate order with a new ID and a new date.

// This means the customer can reorder the same pizza
// as many times as they want.


// --------------------------------------------------
// 13. HANDLING ERRORS AND KEEPING THINGS CLEAR
// --------------------------------------------------

// I'll make sure the customer always knows what's happening.

// If a required field is missing, I'll show an error beside the form.

// If the website has trouble reading saved orders,
// I'll show a helpful message instead of leaving the Past Orders
// section completely blank.

// If an order is being submitted, I'll show a loading message
// and temporarily disable the submit button.

// If something goes wrong while saving an order,
// I'll let the customer know and keep their current information
// available so they don't have to start all over again.

// There isn't going to be an outside restaurant or delivery API,
// because Za Shop is only a pizza ordering simulation.
// All the order information will be handled in the browser
// using Local Storage.


// --------------------------------------------------
// END OF JAVASCRIPT PLAN
// --------------------------------------------------
