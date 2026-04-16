


document.addEventListener('DOMContentLoaded', () => {
    const registerForm = document.getElementById('registerForm');

    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const username = document.getElementById('regUsername').value.trim();
        const email = document.getElementById('regEmail').value.trim().toLowerCase();
        const password = document.getElementById('regPassword').value;
        const confirm = document.getElementById('confirmPassword').value;

        // 1. Check if passwords match
        if (password !== confirm) {
            alert("Passwords do not match!");
            return;
        }

        const data = Storage.getData();

        // 2. Check if Username already exists
        const userExists = data.users.find(u => u.username.toLowerCase() === username.toLowerCase());
        if (userExists) {
            alert("This username is already taken.");
            return;
        }

        // 3. CHECK IF EMAIL ALREADY EXISTS
        const emailExists = data.users.find(u => u.email === email);
        if (emailExists) {
            alert("A user with this email already exists.");
            return;
        }

        // 4. Create and Save the user
        const newUser = {
            username: username,
            email: email, // Saved in the background
            password: password,
            settings: {
                delay: 3000,
                darkMode: false
            }
        };

        data.users.push(newUser);
        Storage.saveData(data);

        alert("Registration successful! Redirecting to login...");
        window.location.href = "../../index.html"; 
    });
});