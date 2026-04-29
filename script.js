function searchNote() {
    let query = document.getElementById("search").value;
    if(query === "") {
        alert("Please enter a subject to search.");
    } else {
        alert("Searching database for: " + query + "... (Note: This is a prototype version)");
    }
}

// Function to handle joining the drive
document.querySelectorAll('.download-btn').forEach(button => {
    button.addEventListener('click', () => {
        console.log("Navigating to resources...");
    });
});