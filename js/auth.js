// / --- THIS GOES AT THE VERY TOP ---
(function() {
    const user = Storage.getCurrentUser();
    if (user && user.settings && user.settings.textSize) {
        document.body.classList.remove('text-small', 'text-medium', 'text-large');
        document.body.classList.add(`text-${user.settings.textSize}`);
    }
})();

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const errorMsg = document.getElementById('errorMessage');

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const usernameInput = document.getElementById('username').value;
        const passwordInput = document.getElementById('password').value;

        // Get data from our Storage helper
        const data = Storage.getData();

        // Find if user exists
        const user = data.users.find(u => 
            u.username === usernameInput && u.password === passwordInput
        );

        if (user) {
            // Save current session
            sessionStorage.setItem("currentUser", user.username);
            // Redirect to Dashboard
            window.location.href = "pages/dashboard/dashboard.html";
        } else {
            // Standard feature: If login fails, suggest registration
            alert("Account not found. We are redirecting you to the registration page so you can create one!");
            window.location.href = "pages/auth/register.html";
        }
        
    });
});
