'use strict';

// This script implements functionality to dynamically populate the schedule tables on the homepage without having to hardcode any of the schedule data into the html

class Performance {
    #warmupTime; #performanceStart; #performanceEnd;
    #numbers; #school;
    #city; #teacher;

    constructor(warmupTime, performanceStart, performanceEnd, numbers, school, city, teacher) {
        this.#warmupTime = warmupTime;
        this.#performanceStart = performanceStart;
        this.#performanceEnd = performanceEnd;
        this.#teacher = teacher;
        this.#numbers = numbers;
        this.#school = school;
        this.#city = city;
    }

    /** Create and return a tr HTML element populated with the Performance's data */
    drawTableRow() {
        let tr = document.createElement("tr");
        tr.appendChild(this.#createCell(this.#warmupTime))
        tr.appendChild(this.#createCell(`${this.#performanceStart}-${this.#performanceEnd}`))
        tr.appendChild(this.#createCell(this.#numbers))
        tr.appendChild(this.#createCell(this.#school))
        tr.appendChild(this.#createCell(this.#city))
        tr.appendChild(this.#createCell(this.#teacher))
        return tr;
    }

    // I separated this into its own function so I could avoid creating a bunch of td elements in the function above
    /** Create and return a td HTML element with the associated data applied to the cell's textcontent */
    #createCell(data) {
        let td = document.createElement("td");
        td.textContent = data;
        return td;
    }

    // I removed the getters since they aren't actually being used
}

class Venue {
    #location; #date; #typeOfPerformance; 
    #performances = [];
    
    constructor(typeOfPerformance, location, date) {
        this.#typeOfPerformance = typeOfPerformance;
        this.#location = location;
        this.#date = date;
    }

    addPerformance(performance) {
        this.#performances.push(performance);
    }

    removePerformance(performance) {
        let index = this.#performances.indexOf(performance);
        if (index < 0) return;
        this.#performances.splice(index, 1);
    }

    /** Create and return a table HTML element with the data from this venue and all scheduled performances */
    drawTable() {
        let table = document.createElement("table");
        let caption = document.createElement("caption");
        caption.textContent = `${this.#typeOfPerformance} - ${this.#date} - ${this.#location}`;
        
        let thead = document.createElement("thead");
        thead.innerHTML = "<tr><th>Warm Up</th><th>Performance</th><th>#'s</th><th>School</th><th>City</th><th>Teacher</th></tr>"
        
        let tbody = document.createElement("tbody");
        for (let performance of this.#performances) {
            tbody.appendChild(performance.drawTableRow());
        }
        
        table.appendChild(caption);
        table.appendChild(thead);
        table.appendChild(tbody);
        return table;
    }
}

const venues = [];

/** Create initial performance data to populate the schedule table when the page loads */
function createInitialPerformanceData() {
    const venue1 = new Venue("Concert Choir Festival", "Monday November 17, 2025", "Sid Williams Theatre");
    const venue2 = new Venue("Concert Band Festival", "Tuesday, November 18, 2025", "Sid Williams Theatre");
    const venue3 = new Venue("Concert Band Festival", "Wednesday, November 19, 2025", "Sid Williams Theatre");

    venue1.addPerformance(new Performance("8:30", "9:00", "9:55", "21", "Isfeld", "Courtenay", "Jen Riley"));
    venue1.addPerformance(new Performance("9:30", "10:00", "10:55", "20", "Highland", "Comox", "Carly Swain"));
    venue1.addPerformance(new Performance("10:30", "11:00", "11:55", "40", "Cedar High Middle School", "Victoria", "Melissa McKnight"));
    venue1.addPerformance(new Performance("11:45", "12:15", "13:10", "25", "Bella Voce Concert Choir", "Victoria", "Tina Horwood / Melissa McKnight"));
    venue1.addPerformance(new Performance("12:45", "13:15", "14:10", "50", "Belmont Concert Choir", "Victoria", "Glynis Dawson"));
    venue1.addPerformance(new Performance("1:45", "14:15", "15:10", "30", "Jazz Wave", "Victoria", "Tina Horwood"));
    venue1.addPerformance(new Performance("2:45", "15:15", "16:10", "15", "EMCS", "Langley", "Alice Maundrell"));
    venue1.addPerformance(new Performance("3:45", "16:15", "17:10", "50", "Royal Bay Concert Choir", "Victoria", "Karen Snowsell"));

    venue2.addPerformance(new Performance("8:00", "8:30", "9:30", "25", "EMCS Concert Band", "Sooke", "Alice Maundrell"));
    venue2.addPerformance(new Performance("9:00", "9:30", "10:30", "25", "Belmont Jr. Concert Band", "Victoria", "Izzy Spencer"));
    venue2.addPerformance(new Performance("10:00", "10:30", "11:30", "20", "NDSS Senior Concert Band", "Nanaimo", "Sherilene Quezada & Michael MacKinnon"));
    venue2.addPerformance(new Performance("11:00", "11:30", "12:30", "30", "NDSS Junior Concert Band", "Nanaimo", "Sherilene Quezada & Michael MacKinnon"));
    venue2.addPerformance(new Performance("12:00", "12:30", "13:30", "35", "Belmont Sr. Concert Band", "Victoria", "Izzy Spencer"));
    venue2.addPerformance(new Performance("1:00", "13:30", "14:30", "40", "Royal Bay Secondary 9/10 Concert Band", "Victoria", "Glenn Whitney"));
    venue2.addPerformance(new Performance("2:00", "14:30", "15:30", "34", "Highland Sr. Concert Band", "Comox Valley", "Carly Swain"));
    venue2.addPerformance(new Performance("3:00", "15:30", "16:30", "38", "Royal Bay Secondary Senior Concert Band", "Victoria", "Glenn Whitney"));

    venue3.addPerformance(new Performance("8:30", "9:00", "10:00", "40", "Mark Isfeld Sr. Concert Band", "Comox Valley", "Linsay Duncan"));
    venue3.addPerformance(new Performance("9:30", "10:00", "11:00", "50", "GP Vanier Jr. Concert Band", "Comox Valley", "Regan Livingstone"));
    venue3.addPerformance(new Performance("10:30", "11:00", "12:00", "?", "Highland Junior Concert Band", "Comox Valley", "Carly Swain"));
    venue3.addPerformance(new Performance("11:30", "12:00", "13:00", "50", "GP Vanier Sr. Concert Band", "Comox Valley", "Regan Livingstone"));

    venues.push(venue1);
    venues.push(venue2);
    venues.push(venue3);
}

/** The HTML object containing the schedule tables */
const scheduleContainer = document.getElementById("schedule-container");

document.addEventListener("DOMContentLoaded", e => {
    createInitialPerformanceData();
    scheduleContainer.innerHTML = "";
    for(let venue of venues) {
        let table = venue.drawTable();
        scheduleContainer.appendChild(table);
    }
})
