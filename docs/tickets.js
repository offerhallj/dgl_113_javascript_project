"use strict";

// https://stackoverflow.com/questions/44447847/enums-in-javascript-with-es6
const TicketTypes = Object.freeze({
  Adult: { name: "Adult", price: 5.00, ageRange: [18, 54] },
  Child: { name: "Child", price: 1.50, ageRange: [0, 5] },
  Senior: { name: "Senior", price: 3.00, ageRange: [55, -1] },
  Student: { name: "Student", price: 2.50, ageRange: [5, 17]  },
});

/** Populate the ticket type option on the purchase screen with the values of the TicketType enum */
function populateTicketTypeOptions() {
    ticketTypeField.innerHTML = "";
    ticketTypeField.appendChild(getTicketTypeOption(TicketTypes.Child));
    ticketTypeField.appendChild(getTicketTypeOption(TicketTypes.Student));
    ticketTypeField.appendChild(getTicketTypeOption(TicketTypes.Adult));
    ticketTypeField.appendChild(getTicketTypeOption(TicketTypes.Senior));
}

/** Returns an option element for the given TicketType */
function getTicketTypeOption(ticketType) {
    const option = document.createElement("option");
    option.setAttribute("value", ticketType.name);
    option.textContent = `${ticketType.name} (${ticketType.ageRange[0]}${ticketType.ageRange[1] == -1 ? "+" : " - " + ticketType.ageRange[1]}) - $${ticketType.price.toFixed(2)}`;
    return option;
}

function calculateSubTotal() {
    const quantity = ticketQuantityField.value;
    const ticketType = ticketTypeField.value;
    subtotalLabel.textContent = `$${(quantity * TicketTypes[ticketType].price).toFixed(2)}`
}

const ticketTypeField = document.getElementById("ticket-type");
const subtotalLabel = document.getElementById("purchase-subtotal");
const ticketQuantityField = document.getElementById("ticket-quantity");

ticketTypeField.addEventListener("change", calculateSubTotal);
ticketQuantityField.addEventListener("change", calculateSubTotal);

populateTicketTypeOptions();
calculateSubTotal();