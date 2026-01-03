
let count = localStorage.getItem("cartCount") || 0;
document.getElementById("cartCount").innerText = count;

function addToCart() {
    count++;
    document.getElementById("cartCount").innerText = count;
    localStorage.setItem("cartCount", count);
    alert("Book added to cart");
}


let links = document.querySelectorAll("nav ul li a");
links.forEach(link => {
    if (link.href === window.location.href) {
        link.style.textDecoration = "underline";
    }
});
let topBtn = document.getElementById("topBtn");

window.onscroll = function () {
    if (document.documentElement.scrollTop > 200) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
};

function goTop() {
    document.documentElement.scrollTop = 0;
}

function searchBooks() {
    let input = document.getElementById("searchBox").value.toLowerCase();
    let books = document.getElementsByClassName("book-card");

    for (let i = 0; i < books.length; i++) {
        let title = books[i].getElementsByTagName("h3")[0].innerText.toLowerCase();
        if (title.includes(input)) {
            books[i].style.display = "block";
        } else {
            books[i].style.display = "none";
        }
    }
}

function showMessage() {
    alert("Welcome! Browse books and add them to cart.");
}

function saveUser(event) {
    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    users.push({ name: name, email: email });

    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration Successful");
    event.target.reset();

  
}
function loadUsers() {
    let users = JSON.parse(localStorage.getItem("users")) || [];
    let table = document.getElementById("userTable");

    users.forEach(user => {
        let row = table.insertRow();
        row.insertCell(0).innerText = user.name;
        row.insertCell(1).innerText = user.email;
        

    });
}
