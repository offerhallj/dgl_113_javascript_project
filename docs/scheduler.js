'use strict';

class Performance {
    #warmupTime; 
    #performanceTime;
    #numbers;
    #school;
    #city;
    #teacher;

    constructor(warmupTime, performanceTime, numbers, school, city, teacher) {
        this.#warmupTime = warmupTime;
        this.#performanceTime = performanceTime;
        this.#teacher = teacher;
        this.#numbers = numbers;
        this.#school = school;
        this.#city = city;
    }

    get warmupTime() { return this.#warmupTime; }
    get performanceTime() { return this.#performanceTime; }
    get numbers() { return this.#numbers; }
    get teacher() { return this.#teacher; }
    get school() { return this.#school; }
    get city() { return this.#city; }
}

const scheduleContainer = document.getElementById("schedule-container");

