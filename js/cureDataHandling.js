
// Finds the table body in the HTML, where the rows will go
const tableBody = document.getElementById("remedies-table-body");

/* Async Function */

async function loadRemedies() {
    // Request the JSON file and wait for thre response
    const response = await fetch("../data/cures.json");

    //Read the response body and turn it into a JavaScript object
    const data = await response.json();
    
    // Step into the object so we can get the array of "problems"
    const problems = data.people[0].remedies;

    // Go through the "problems" one at a time and make one row each in the table
    for (const problem of problems) {
        //console.log(problem)
        const row = tableBody.insertRow();  //add a new row
        const problemCell = row.insertCell();   // column 1 - Problem
        const solutionCell = row.insertCell();  // column 2 - Solution
        const durationCell = row.insertCell();  // column 3 - Duration
        const solutionList = document.createElement("ul"); // adding one empty list per row
    
        // Go through this problem's solutions and make one bullet point each
    for (const solution of problem.solutions) {
        const solutionItem = document.createElement("li");  //creates new bullet point list item
        solutionItem.textContent = solution.solution;   //add its words
        solutionList.appendChild(solutionItem); //put it in the list
        
    }
        // Put the finished list into the "solution" cell
        solutionCell.appendChild(solutionList);
        
        // Put the problem's name into the first cell
        problemCell.textContent = problem.problem;
        
        durationCell.textContent = problem.solutions
            .map(solution => solution.duration)     // get each duration
            .filter(duration => duration !== null)  // drop the empty ones
            .join(", ");                            // combine into one piece of text 
    }
}

loadRemedies();




