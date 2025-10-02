let btn = document.querySelector(".btn");
let container = document.querySelector(".container");
let section = document.querySelector(".section");
let box = document.querySelector(".box");

// Cross icon to hide modal
let cross = document.querySelector(".cross");
cross.addEventListener("click", function () {
    section.style.display = "none"; // hide modal
});

// Button click to show modal
btn.addEventListener("click", function () {
    section.style.display = "block"; // show modal

    // Clear previous content
    box.innerHTML = "";

    // Create elements dynamically
    let h2 = document.createElement("h2");
    h2.textContent = "Create an account to start Writing";
    h2.classList.add("h2");
    box.appendChild(h2);

    let button1 = document.createElement("button");
    button1.textContent = "Sign up with Google";
    box.appendChild(button1);

    let button2 = document.createElement("button");
    button2.textContent = "Sign up with Facebook";
    box.appendChild(button2);

    let button3 = document.createElement("button");
    button3.textContent = "Sign up with Email";
    box.appendChild(button3);

    let p1 = document.createElement("p");
    p1.innerHTML = 'Already have an account?<a href=""> Sign in</a>';
    box.appendChild(p1);

    let p2 = document.createElement("p");
    p2.classList.add("dull");
    p2.innerHTML = `By clicking "Sign up", you accept Terms of Service and Privacy Policy.`;
    box.appendChild(p2);
    container.appendChild(box)
});
    