/*
 * Author: Jared Hall
 * Purpose: This script displays volunteer opportunities to the user and tracks which opportunities have been applied for
 * Last Updated: March 30th, 2025
*/

'use strict';

// ===== Class Declarations ===== //

class VolunteerOpportunity {
    #title; #description; #startDate; #endDate; #startTime; #endTime; #contact; #contactEmail; #location; #jobID;
    
    // #activeElement is used to keep track of which element is highlighted in the UI so that I can unhighlight it when a new element is selected
    static #activeElement = null;
    #element = null;

    constructor(jobID, title, description, startDate, endDate, startTime, endTime, contact, contactEmail, location) {
        this.#jobID = jobID;
        this.#title = title;
        this.#description = description;
        this.#startDate = startDate;
        this.#endDate = endDate;
        this.#startTime = startTime;
        this.#endTime = endTime;
        this.#contact = contact;
        this.#contactEmail = contactEmail;
        this.#location = location;
        this.#element = this.createOverviewElement(); 
    }

    /** Create and return the overviewElement for this opportunity */
    createOverviewElement() {
        let item = document.createElement("div");
        item.classList.add("overview-item");
        let title = document.createElement("p"); 
        title.classList.add("title");
        title.textContent = this.#title;
        let location = document.createElement("p");
        location.classList.add("location");
        location.textContent = this.#location;
        let button = document.createElement("button");
        button.classList.add("button");
        button.textContent = "View Details";

        // button.addEventListener("click", this.selectElement);
        button.addEventListener("click", () => this.selectElement(this));

        item.appendChild(title);
        item.appendChild(location);
        item.appendChild(button);
        return item;
    }

    /** Get the html overview element to display this opportunity in the overview sidebar */
    getOverviewElement() {
        return this.#element;
    }
    
    /** Set whether the ui element has the highlight class applied */
    setHighlight(value) {
        if (this.#element == null) return;
        if (value) this.#element.classList.add("highlight");
        else this.#element.classList.remove("highlight");
    }

    // I had initially written this function to use "this" instead of having the "instance" parameter, 
    // but I kept getting an error that "this.setHighlight" was not a function. Eventually I realized that 
    // the event listener in the constructor was setting "this" to the button rather than the instance of the class,
    // so I'm feeding in the instance explicitly to fix that
    /** Select an instance of VolunteerOpportunity and display its details */
    selectElement(instance) {
        // console.log(this);

        // if an element is already active, unhighlight it
        if (VolunteerOpportunity.#activeElement != null) 
            VolunteerOpportunity.#activeElement.setHighlight(false);
        
        // set this element to active, highlight it, and show its details
        VolunteerOpportunity.#activeElement = instance;
        instance.setHighlight(true);
        showOpportunityDetails(instance)
    }

    /** Format the start and end dates to display them in the details window */
    get dateRange() {
        if (this.#startDate.toDateString() == this.#endDate.toDateString()) return this.#startDate.toDateString();
        else return `${this.#startDate.toDateString()} - ${this.#endDate.toDateString()}`
    }

    /** Format the start and end times to display them in the details window */
    get timeRange() {
        if (this.#startTime == this.#endTime) return this.#startTime;
        else return `${this.#startTime} to ${this.#endTime}`
    }

    get title() { return this.#title; }
    get description() { return this.#description; }
    get startDate() { return this.#startDate; }
    get endDate() { return this.#endDate; }
    get startTime() { return this.#startTime; }
    get endTime() { return this.#endTime; }
    get contact() { return this.#contact; }
    get contactEmail() { return this.#contactEmail; }
    get location() { return this.#location; }
    get jobID() { return this.#jobID; }
}

// ===== Define Functions ===== //

/** Populate the volunteerOpportunities list with the values of a local json file */
function populateOpportunitiesFromLocalJson(res) {
    // I got the code for this fetch from the following stackoverflow discussion
    // https://stackoverflow.com/questions/49481934/fetching-local-json
    fetch(res)
        .then(res => res.json())
        .then(data => {
            for(let opportunity of data.volunteerOpportunities) {
                let oppInstance = new VolunteerOpportunity(
                    // I used AI to generate the json file to populate the volunteer opportunities
                    // and it added "for {location}" to the title for each opporunitiy
                    // so this is just to remove that part without having to reprompt the ai
                    opportunity.jobID,
                    opportunity.title.split(" for ")[0],
                    opportunity.description,
                    new Date(Date.parse(opportunity.startDate)),
                    new Date(Date.parse(opportunity.endDate)),
                    opportunity.startTime,
                    opportunity.endTime,
                    opportunity.contact,
                    opportunity.contactEmail,
                    opportunity.location
                )

                volunteerOpportunities.push(oppInstance);
            }
 
            displayOpportunityOverview();
            let initialOpp = volunteerOpportunities[0]
            initialOpp.selectElement(initialOpp);
        });
}
 
/** Draw overview items for each volunteer opportunity in the list */
function displayOpportunityOverview() {
    overviewContainer.innerHTML = "";
    opportunityCounter.textContent = volunteerOpportunities.length;

    for (let opp of volunteerOpportunities) {
        overviewContainer.appendChild(opp.getOverviewElement());
    }
}

/** Display the details of the currently selected opportunity in the details container */
function showOpportunityDetails(opportunity) {
    detailTitle.textContent = opportunity.title;
    detailDescription.textContent = opportunity.description;
    detailLocation.textContent = opportunity.location;
    detailDates.textContent = opportunity.dateRange;
    detailTime.textContent = opportunity.timeRange;
    detailContactName.textContent = opportunity.contact;
    detailContactEmail.textContent = opportunity.contactEmail;
    detailMessage.textContent = getMessagePlaceholder(opportunity);
    applyButton.setAttribute("value", opportunity.jobID);

    // if we have submitted an application for this position, show a warning to indicate it
    // otherwise, ensure the warning is hidden
    if (applicationsSent.indexOf(opportunity.jobID) < 0) alreadyAppliedMessage.classList.add("hidden");
    else  alreadyAppliedMessage.classList.remove("hidden");
}

/** Get placeholder text for the current opportunity to fill the message textarea */
function getMessagePlaceholder(opportunity) {
    return `Hello, ${opportunity.contact.split(" ")[0]}.\nI'm interested in volunteering for the ${opportunity.title} position at ${opportunity.location} on ${opportunity.startDate.toDateString()}.`
}

/** In local storage, flag that the position has been applied for */
function applyForPosition() {
    alert("Thank you for your application!");
    alreadyAppliedMessage.classList.remove("hidden");
    const jobID = applyButton.getAttribute("value");
    if (applicationsSent.indexOf(jobID) >= 0) return;
    applicationsSent.push(jobID);
    localStorage.setItem(APPLICATION_KEY, applicationsSent.toString());
}

// ===== Define Variables and Cache Document Elements ===== //

/** The key used to store the application list in local storage */
const APPLICATION_KEY = "applications";

/** All available Volunteer Opportunities */
const volunteerOpportunities = [];

/** A list of jobIDs for Volunteer Opportunities which have been applied for */
let applicationsSent = [];

const overviewContainer = document.getElementById("overview-scroller");
const opportunityCounter = document.getElementById("opportunity-counter");
const applyButton = document.getElementById("apply-button");

// I'm sure this isn't best practice, but I got lazy with my id names and didn't want to change the html and css, 
// so I just used a query selector to target the correct instances
const detailTitle = document.querySelector("#details-container #title"); 
const detailDescription = document.querySelector("#details-container #description"); 
const detailLocation = document.querySelector("#details-container #location"); 
const detailDates = document.querySelector("#details-container #dates"); 
const detailTime = document.querySelector("#details-container #time"); 
const detailContactName = document.querySelector("#details-container #contact-name"); 
const detailContactEmail = document.querySelector("#details-container #contact-email"); 
const detailMessage = document.querySelector("#details-container #message"); 
const alreadyAppliedMessage = document.querySelector("#details-container form small"); 

// ===== Create Event Listeners ===== //

document.addEventListener("DOMContentLoaded", () => {
    let applications = localStorage.getItem(APPLICATION_KEY);
    if (applications != null) applicationsSent = applications.split(",");
    populateOpportunitiesFromLocalJson("./data/volunteer-opportunities.json");
})

