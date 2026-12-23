
const searchForm = document.querySelector(".search-form");

searchForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const city = document.querySelector("#city").value.trim();

    if (city === "") {
        alert("Please enter a city name!");
        return;
    }

    alert("You searched for: " + city);
});
