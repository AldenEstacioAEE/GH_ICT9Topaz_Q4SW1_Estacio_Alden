function login() {


    let user = document.getElementById("user").value;
    let pass = document.getElementById("pass").value;

    if (user === "admin123" && pass === "password123") {
        alert("Access granted");
    } else {
        alert("Access denied");
     }
    }