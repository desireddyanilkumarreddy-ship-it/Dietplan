// ==========================
// USER PAGE LOGIC
// ==========================
const userForm = document.getElementById("userForm");
localStorage.setItem("USER_DATA", JSON.stringify(userData));
if (userForm) {
    userForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const userData = {
            name: document.getElementById("name").value,
            age: document.getElementById("age").value,
            gender: document.getElementById("gender").value,
            height: document.getElementById("height").value,
            weight: document.getElementById("weight").value,
            goal: document.getElementById("goal").value
        };

        localStorage.setItem("USER_DATA", JSON.stringify(userData));

        alert("Data saved successfully. Admin can view it now.");
    });
}

// ==========================
// ADMIN PAGE LOGIC
// ==========================
const adminDataDiv = document.getElementById("adminData");

if (adminDataDiv) {
    const storedData = localStorage.getItem("USER_DATA");
console.log(localStorage.getItem("USER_DATA"));
    if (storedData) {
        const user = JSON.parse(storedData);

        adminDataDiv.innerHTML = `
            <h3>User Details</h3>
            <p><b>Name:</b> ${user.name}</p>
            <p><b>Age:</b> ${user.age}</p>
            <p><b>Gender:</b> ${user.gender}</p>
            <p><b>Height:</b> ${user.height}</p>
            <p><b>Weight:</b> ${user.weight}</p>
            <p><b>Goal:</b> ${user.goal}</p>
        `;
    } else {
        adminDataDiv.innerHTML = "<p>No user data found.</p>";
    }
}