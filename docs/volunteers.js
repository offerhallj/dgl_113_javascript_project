class VolunteerOpportunity {
    #title; #description; #startDate; #endDate; #startTime; #endTime; #contact; #contactEmail; #location;
    #jobID;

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
    }

    getOverviewElement() {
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
        button.addEventListener("click", e => showOpportunityDetails(this));

        item.appendChild(title);
        item.appendChild(location);
        item.appendChild(button);

        return item;
    }

    get dateRange() {
        if (this.#startDate.toDateString() == this.#endDate.toDateString()) return this.#startDate.toDateString();
        else return `${this.#startDate.toDateString()} - ${this.#endDate.toDateString()}`
    }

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
}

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

function showOpportunityDetails(opportunity) {
    detailTitle.textContent = opportunity.title;
    detailDescription.textContent = opportunity.description;
    detailLocation.textContent = opportunity.location;
    detailDates.textContent = opportunity.dateRange;
    detailTime.textContent = opportunity.timeRange;
    detailContactName.textContent = opportunity.contact;
    detailContactEmail.textContent = opportunity.contactEmail;
    detailMessage.textContent = getMessagePlaceholder(opportunity);
}

function getMessagePlaceholder(opportunity) {
    return `Hello, ${opportunity.contact.split(" ")[0]}.\nI'm interested in volunteering for the ${opportunity.title} position at ${opportunity.location} on ${opportunity.startDate.toDateString()}.`
}

const volunteerOpportunities = [];
const overviewContainer = document.getElementById("overview-scroller");
const opportunityCounter = document.getElementById("opportunity-counter");

const detailTitle = document.querySelector("#details-container #title"); 
const detailDescription = document.querySelector("#details-container #description"); 
const detailLocation = document.querySelector("#details-container #location"); 
const detailDates = document.querySelector("#details-container #dates"); 
const detailTime = document.querySelector("#details-container #time"); 
const detailContactName = document.querySelector("#details-container #contact-name"); 
const detailContactEmail = document.querySelector("#details-container #contact-email"); 
const detailMessage = document.querySelector("#details-container #message"); 

populateOpportunitiesFromLocalJson("./data/volunteer-opportunities.json");
