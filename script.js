// // =============================================
// // BACKGROUND IMAGE SLIDER
// // =============================================
// const foodImages = [
//     'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=1920&q=80',
//     'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=1920&q=80',
//     'https://images.unsplash.com/photo-1626074353765-517a681e40be?w=1920&q=80',
//     'https://images.unsplash.com/photo-1528736235302-52922df5c122?w=1920&q=80',
//     'https://images.unsplash.com/photo-1624517452488-04869289c4ca?w=1920&q=80',
//     'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=1920&q=80',
//     'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=1920&q=80',
//     'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=1920&q=80',
//     'https://images.unsplash.com/photo-1593252719532-6295e4c4e93c?w=1920&q=80',
//     'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1920&q=80',
//     'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=1920&q=80',
//     'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=1920&q=80',
//     'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=1920&q=80',
//     'https://images.unsplash.com/photo-1597843786411-9b96a6a50e2f?w=1920&q=80',
//     'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=1920&q=80',
// ];

// const slides = document.querySelectorAll('.slide');
// slides.forEach((slide, index) => {
//     slide.style.backgroundImage = `url('${foodImages[index]}')`;
// });

// let currentSlide = 0;
// function changeSlide() {
//     slides[currentSlide].classList.remove('active');
//     currentSlide = (currentSlide + 1) % slides.length;
//     slides[currentSlide].classList.add('active');
// }
// setInterval(changeSlide, 3000);

// // =============================================
// // TOGGLE PASSWORD
// // =============================================
// document.getElementById('toggleBtn').addEventListener('click', function () {
//     const passwordInput = document.getElementById('password');
//     if (passwordInput.type === 'password') {
//         passwordInput.type = 'text';
//         this.textContent = 'Hide';
//     } else {
//         passwordInput.type = 'password';
//         this.textContent = 'Show';
//     }
// });

// // =============================================
// // LOGIN CREDENTIALS
// // =============================================
// const users = [
//     { phone: "9876543210", password: "student1" },
//     { phone: "9123456789", password: "student2" },
//     { phone: "9988776655", password: "student3" },
//     { phone: "9871234567", password: "student4" },
//     { phone: "9012345678", password: "student5" }
// ];

// const admin = {
//     phone: "admin",
//     password: "admin123"
// };

// // =============================================
// // LOGIN FORM - SINGLE HANDLER (BUG FIX)
// // =============================================
// document.getElementById("loginForm").addEventListener("submit", function (e) {
//     e.preventDefault();

//     const input = document.getElementById("email").value.trim();
//     const password = document.getElementById("password").value;
//     const errorMsg = document.getElementById("emailError");

//     // --- Admin Login ---
//     if (input === admin.phone && password === admin.password) {
//         localStorage.setItem("userRole", "admin");
//         window.location.href = "admin.html";
//         return;
//     }

//     // --- Input Validation ---
//     const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     const phonePattern = /^[0-9]{10}$/;

//     if (!emailPattern.test(input) && !phonePattern.test(input) && input !== "admin") {
//         errorMsg.style.display = "block";
//         return;
//     }
//     errorMsg.style.display = "none";

//     if (password === "") {
//         alert("Password cannot be empty");
//         return;
//     }

//     // --- Student Login ---
//     const user = users.find(u => u.phone === input && u.password === password);

//     if (user) {
//         localStorage.setItem("userRole", "student");
//         localStorage.setItem("studentName", input);
//         window.location.href = "menu.html";
//         return;
//     }

//     alert("Invalid Login Credentials. Please check your phone number and password.");
// });

// // =============================================
// // OTHER BUTTONS
// // =============================================
// document.getElementById('forgotLink').addEventListener('click', function (e) {
//     e.preventDefault();
//     alert('Password reset link sent to your registered email!');
// });

// document.getElementById('googleBtn').addEventListener('click', function () {
//     alert('Google login coming soon!');
// });

// document.getElementById('facebookBtn').addEventListener('click', function () {
//     alert('Facebook login coming soon!');
// });

// document.getElementById('signupLink').addEventListener('click', function (e) {
//     e.preventDefault();
//     alert('Sign up page coming soon!');
// });











// const foodImages = [
//     'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=1920&q=80',
//     'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=1920&q=80',
//     'https://images.unsplash.com/photo-1626074353765-517a681e40be?w=1920&q=80',
//     'https://images.unsplash.com/photo-1528736235302-52922df5c122?w=1920&q=80',
//     'https://images.unsplash.com/photo-1624517452488-04869289c4ca?w=1920&q=80',
//     'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=1920&q=80',
//     'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=1920&q=80',
//     'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=1920&q=80',
//     'https://images.unsplash.com/photo-1593252719532-6295e4c4e93c?w=1920&q=80',
//     'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1920&q=80',
//     'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=1920&q=80',
//     'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=1920&q=80',
//     'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=1920&q=80',
//     'https://images.unsplash.com/photo-1597843786411-9b96a6a50e2f?w=1920&q=80',
//     'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=1920&q=80',
// ];

// const slides = document.querySelectorAll('.slide');
// slides.forEach((slide, index) => {
//     slide.style.backgroundImage = `url('${foodImages[index]}')`;
// });

// let currentSlide = 0;
// function changeSlide() {
//     slides[currentSlide].classList.remove('active');
//     currentSlide = (currentSlide + 1) % slides.length;
//     slides[currentSlide].classList.add('active');
// }
// setInterval(changeSlide, 3000);

// document.getElementById('toggleBtn').addEventListener('click', function () {
//     const passwordInput = document.getElementById('password');
//     if (passwordInput.type === 'password') {
//         passwordInput.type = 'text';
//         this.textContent = 'Hide';
//     } else {
//         passwordInput.type = 'password';
//         this.textContent = 'Show';
//     }
// });

// const users = [
//     { phone: "9876543210", password: "student1" },
//     { phone: "9123456789", password: "student2" },
//     { phone: "9988776655", password: "student3" }
// ];

// const admin = { phone: "admin", password: "admin123" };

// document.getElementById("loginForm").addEventListener("submit", function (e) {
//     e.preventDefault();
//     const input = document.getElementById("email").value.trim();
//     const password = document.getElementById("password").value;
//     const errorMsg = document.getElementById("emailError");

//     if (input === admin.phone && password === admin.password) {
//         localStorage.setItem("userRole", "admin");
//         window.location.href = "admin.html";
//         return;
//     }

//     const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     const phonePattern = /^[0-9]{10}$/;

//     if (!emailPattern.test(input) && !phonePattern.test(input) && input !== "admin") {
//         errorMsg.style.display = "block";
//         return;
//     }
//     errorMsg.style.display = "none";

//     const user = users.find(u => u.phone === input && u.password === password);
//     if (user) {
//         localStorage.setItem("userRole", "student");
//         localStorage.setItem("studentName", input);
//         window.location.href = "menu.html";
//         return;
//     }

//     alert("Invalid Login Credentials!");
// });

// document.getElementById('forgotLink').addEventListener('click', function (e) {
//     e.preventDefault();
//     alert('Password reset link sent!');
// });
// document.getElementById('googleBtn').addEventListener('click', function () {
//     alert('Google login coming soon!');
// });
// document.getElementById('facebookBtn').addEventListener('click', function () {
//     alert('Facebook login coming soon!');
// });
// document.getElementById('signupLink').addEventListener('click', function (e) {
//     e.preventDefault();
//     alert('Sign up coming soon!');
// });


// ---------------------------------------------------------------------------------------------------------

// document.getElementById("loginForm").addEventListener("submit", async function (e) {

//     e.preventDefault();

//     const login = document.getElementById("email").value.trim();
//     const password = document.getElementById("password").value;
//     const errorMsg = document.getElementById("emailError");

//     const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     const phonePattern = /^[0-9]{10}$/;

//     if (!emailPattern.test(login) && !phonePattern.test(login)) {
//         errorMsg.style.display = "block";
//         return;
//     }

//     errorMsg.style.display = "none";

//     try {

//         const response = await fetch(
//             "https://localhost:5001/api/auth/login",
//             {
//                 method: "POST",
//                 headers: {
//                     "Content-Type": "application/json"
//                 },
//                 body: JSON.stringify({
//                     login: login,
//                     password: password
//                 })
//             }
//         );

//         const result = await response.json();

//         if (!result.success) {
//             alert(result.message);
//             return;
//         }

//         localStorage.setItem("token", result.token);
//         localStorage.setItem("userRole", result.role);
//         localStorage.setItem("userId", result.userId);
//         localStorage.setItem("userName", result.name);

//         if (result.role === "admin") {
//             window.location.href = "admin.html";
//         } else {
//             window.location.href = "menu.html";
//         }

//     }
//     catch (error) {
//         console.error(error);
//         alert("Unable to connect to server.");
//     }
// });


document.getElementById("loginForm").addEventListener("submit", async function (e) {

    e.preventDefault();

    const login = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const errorMsg = document.getElementById("emailError");

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^[0-9]{10}$/;

    if (!emailPattern.test(login) && !phonePattern.test(login)) {
        errorMsg.style.display = "block";
        return;
    }

    errorMsg.style.display = "none";

    try {

        const response = await fetch(
            "http://localhost:5233/api/Auth/login",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    login: login,
                    password: password
                })
            }
        );

        if (!response.ok) {
            const error = await response.json();
            alert(error.message || "Login failed");
            return;
        }

        const result = await response.json();
        localStorage.setItem("token", result.token);
        localStorage.setItem("userRole", result.role);
        localStorage.setItem("userId", result.userId);
        localStorage.setItem("userName", result.name);

        if (result.role === "admin") {
            window.location.href = "admin.html";
        } else {
            window.location.href = "menu.html";
        }

    } catch (error) {

        console.error(error);
        alert("Unable to connect to server");

    }
});