# DGL-113 Project
## Final Project and Presentation
The project can be found here:
https://offerhallj.github.io/dgl_113_javascript_project/

A video presentation of features can be found here:
https://www.youtube.com/watch?v=woqXN4oXnjU 

### Notes
I was initially submitting this project to https://github.com/nic-dgl113-cvs2-2025wi/dgl-113-cvs2-2025wi-project-offerhallj but after you mentioned we were supposed to be submitting to the same repo that we submitted the original project proposal I had to find a way to move the project over there. I ended up using git rebase for this, which recommitted all of the changes to the new repo. Consequently, if you look at the time that each commit was done, it shows when the rebase was performed and not when the commit itself was actually performed. For a full picture of the development timeline, you'll have to look at the repository linked above to see the history for all commits made before the rebase. Apologies for any inconvenience.**

## Proposal
For this project, I am going to be using the final website which I created for DGL 103 as my starting point. This website was created as a landing page for the 2025 Comox Valley Band & Choir Festival. The site contains a small amount of javascript (used to open and close the hamburger menu on the mobile site), but is otherwise entirely comprised of html and css. I have included the site in full in the [/docs](/docs/) folder in the [GitHub repository](https://github.com/dgl113-wi26-cvs1/course-project-offerhallj).

For this project, I intend to implement the following features using Javascript:

### Dynamic schedule
In the site's current version, the Schedule section of the home page is hard-coded. This would make it tedious to update the schedule if events needed to be added, removed, or rearranged. I intend to implement a dynamic schedule using javascript which will populate the contents of the page based upon the contents of an Event list. Users will be able to filter events based upon school, date, event type, time, or other criteria.

### Ticket Price Calculator
I will implement a ticket price calculator to allow users to book tickets for the event. Users will be able to select the type and quantity of tickets that they'd like to purchase, with pricing options for children, adults, and seniors, and will be able to see the total cost of their purchase as they add and update their cart.

### Volunteer Opportunities
I will implement a new page for "volunteer opportunities" at the festival which will dynamically show available opportunities to the user. Users will be able to select an opportunity to view more details about it and to submit an application.


## AI Usage
I used AI to generate the content for [volunteer-opportunities.json](/docs/data/volunteer-opportunities.json) which is used in [volunteers.js](/docs/volunteers.js) to populate the volunteer opportunities table. 

The prompt and conversation can be found here:
https://copilot.microsoft.com/shares/EmZ1dn4WtGdEw9vhvFKPr

