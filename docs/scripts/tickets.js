/*
 * Author: Jared Hall
 * Purpose: This script handles ticket management and "purchases" on ticket.html
 * Last Updated: March 30th, 2026
*/

"use strict";

// ===== Class Declarations ===== //

class Ticket {
    #ticketType; #quantity;

    constructor(ticketType, quantity) {
        this.#ticketType = ticketType;
        this.#quantity = quantity;
    }

    /** Update the quantity of the ticket by the given value */
    updateQuantity(value) { 
        this.#quantity += value; 
    }

    /** Return the total price of the ticket accounting for the quantity */
    getTotal() {
        return TicketTypes[this.#ticketType].price * this.#quantity;
    }

    get quantity() { return this.#quantity; }
    get ticketType() { return this.#ticketType; }
}

// I wanted to create a enum for the ticket type so I google it and found the following page
// https://stackoverflow.com/questions/44447847/enums-in-javascript-with-es6
const TicketTypes = Object.freeze({
  Adult: { name: "Adult", price: 5.00, ageRange: [18, 54] },
  Child: { name: "Child", price: 1.50, ageRange: [0, 5] },
  Senior: { name: "Senior", price: 3.00, ageRange: [55, -1] },
  Student: { name: "Student", price: 2.50, ageRange: [5, 17]  }
});

// ===== Define Functions ===== //

/** Populate the ticket type selector with the values of the TicketType enum */
function populateTicketTypeOptions() {
    ticketTypeField.innerHTML = "";
    ticketTypeField.appendChild(getTicketTypeOption(TicketTypes.Child));
    ticketTypeField.appendChild(getTicketTypeOption(TicketTypes.Student));
    ticketTypeField.appendChild(getTicketTypeOption(TicketTypes.Adult));
    ticketTypeField.appendChild(getTicketTypeOption(TicketTypes.Senior));
}

/** Returns an "option" html element for the given TicketType */
function getTicketTypeOption(ticketType) {
    const option = document.createElement("option");
    option.setAttribute("value", ticketType.name);
    option.textContent = `${ticketType.name} (${ticketType.ageRange[0]}${ticketType.ageRange[1] == -1 ? "+" : " - " + ticketType.ageRange[1]}) - $${ticketType.price.toFixed(2)}`;
    return option;
}

/** Calculate the subtotal of the 'add ticket' form */
function calculateSubTotal() {
    const quantity = ticketQuantityField.value;
    const ticketType = ticketTypeField.value;
    subtotalLabel.textContent = `$${(quantity * TicketTypes[ticketType].price).toFixed(2)}`
}

/** Add the values selected in the 'add ticket' form to the shopping cart */
function addTicketToCart() {
    const quantity = parseInt(ticketQuantityField.value);
    const ticketType = ticketTypeField.value;
    
    // first, determine if a line already exists for this ticket type
    for (let ticket of tickets) {
        if (ticket.ticketType != ticketType) continue;
        ticket.updateQuantity(quantity);
        updateTicketLine(ticket)
        calculateTotal();
        return;
    }
    
    const newTicket = new Ticket(ticketType, quantity);
    tickets.push(newTicket);
    addTicketLine(newTicket);
    calculateTotal();
}

/** Calculate the total cost of all tickets in the tickets list */
function calculateTotal() {
    let total = 0;
    for (let ticket of tickets) {
        total += ticket.getTotal();
    }

    totalLabel.textContent = `$${total.toFixed(2)}`;
}

/** Add a new line to the ticket table to display the tickets which have been added by the user */
function addTicketLine(newTicket) {
    const tr = document.createElement("tr");
    tr.setAttribute("id", `ticket-type-${newTicket.ticketType}`);
    const quantCell = document.createElement("td");
    quantCell.textContent = newTicket.quantity;
    quantCell.classList.add("quantity-cell");
    const typeCell = document.createElement("td");
    typeCell.textContent = newTicket.ticketType;
    const subtotalCell = document.createElement("td");
    subtotalCell.textContent = `$${newTicket.getTotal().toFixed(2)}`;
    subtotalCell.classList.add("subtotalCell-cell");
    
    const actionCell = document.createElement("td");
    const deleteButton = document.createElement("button");
    deleteButton.classList.add("button");
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", e => removeTicket(newTicket.ticketType));
    actionCell.appendChild(deleteButton);

    tr.appendChild(quantCell);
    tr.appendChild(typeCell);
    tr.appendChild(subtotalCell);
    tr.appendChild(actionCell);
    addedTicketsContainer.appendChild(tr);
    tr.classList.add("on-added");
    setTimeout(e => tr.classList.remove("on-added"), 250);
}


/** Update an exiting ticket line in the ticket table */
function updateTicketLine(ticket) {
    const line = document.getElementById(`ticket-type-${ticket.ticketType}`);
    const subtotalCell = line.querySelector(".subtotalCell-cell");
    const quantCell = line.querySelector(".quantity-cell");
    quantCell.textContent = ticket.quantity;
    subtotalCell.textContent = `$${ticket.getTotal().toFixed(2)}`;
    
    line.classList.add("on-updated");
    setTimeout(e => line.classList.remove("on-updated"), 250);
}


/** Remove a ticket from the table and the tickets list */
function removeTicket(ticketType) {
    const line = document.getElementById(`ticket-type-${ticketType}`);
    const button = line.querySelector("button");
    button.disabled = true;

    let indexToRemove = null;
    for (let i in tickets) {
        if (tickets[i].ticketType == ticketType) {
            indexToRemove = i;
            break;
        }
    }
    
    tickets.splice(indexToRemove, 1);
    calculateTotal();

    line.classList.add("on-removed");
    setTimeout(e => addedTicketsContainer.removeChild(line), 125);
}

// ===== Define Variables and Cache Document Elements ===== //

const ticketTypeField = document.getElementById("ticket-type");
const ticketQuantityField = document.getElementById("ticket-quantity");
const subtotalLabel = document.getElementById("purchase-subtotal");
const totalLabel = document.getElementById("total");

const addedTicketsContainer = document.getElementById("added-tickets-container");
const addTicketButton = document.getElementById("add-ticket");

const tickets = [];

// ===== Create Event Listeners ===== //

ticketTypeField.addEventListener("change", calculateSubTotal);
ticketQuantityField.addEventListener("change", calculateSubTotal);
addTicketButton.addEventListener("click", addTicketToCart);

document.addEventListener("DOMContentLoaded", () => {
    populateTicketTypeOptions();
    calculateSubTotal();
})
