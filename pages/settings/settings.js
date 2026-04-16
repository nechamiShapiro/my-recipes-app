// document.addEventListener('DOMContentLoaded', () => {
//     const user = Storage.getCurrentUser();
//     if (!user) window.location.href = "../../index.html";

//     const delayRange = document.getElementById('delayRange');
//     const delayValue = document.getElementById('delayValue');
//     const themeToggle = document.getElementById('themeToggle');
//     const saveBtn = document.getElementById('saveSettingsBtn');

//     // 1. Load Current Settings into UI
//     delayRange.value = user.settings.delay / 1000; // Convert ms back to seconds
//     delayValue.textContent = delayRange.value;
//     themeToggle.checked = user.settings.darkMode;
    
//     if (user.settings.darkMode) document.body.classList.add('dark-mode');

//     // 2. UI Interactivity
//     delayRange.addEventListener('input', (e) => {
//         delayValue.textContent = e.target.value;
//     });

//     // 3. Save Logic
//     saveBtn.onclick = () => {
//         const data = Storage.getData();
//         const userIndex = data.users.findIndex(u => u.username === user.username);

//         // Update settings object
//         data.users[userIndex].settings = {
//             delay: delayRange.value * 1000, // Store in milliseconds
//             darkMode: themeToggle.checked
//         };

//         Storage.saveData(data);
        
//         // Immediate feedback: Apply theme
//         if (themeToggle.checked) {
//             document.body.classList.add('dark-mode');
//         } else {
//             document.body.classList.remove('dark-mode');
//         }

//         alert("Settings Saved!");
//     };
// });




document.addEventListener('DOMContentLoaded', () => {
    const user = Storage.getCurrentUser();
    if (!user) {
        window.location.href = "../../index.html";
        return;
    }

    const delayRange = document.getElementById('delayRange');
    const delayValue = document.getElementById('delayValue');
    const themeToggle = document.getElementById('themeToggle');
    const saveBtn = document.getElementById('saveSettingsBtn');
    const textSizeInputs = document.querySelectorAll('input[name="textSize"]');

    // --- 1. LOAD CURRENT SETTINGS INTO UI ---
    
    // Load Voice Delay
    delayRange.value = user.settings.delay / 1000; 
    delayValue.textContent = delayRange.value;
    
    // Load Theme
    themeToggle.checked = user.settings.darkMode;
    if (user.settings.darkMode) document.body.classList.add('dark-mode');

    // Load Text Size
    if (user.settings.textSize) {
        const activeSizeInput = document.querySelector(`input[value="${user.settings.textSize}"]`);
        if (activeSizeInput) activeSizeInput.checked = true;
        applyTextSize(user.settings.textSize);
    }

    // --- 2. UI INTERACTIVITY ---
    
    delayRange.addEventListener('input', (e) => {
        delayValue.textContent = e.target.value;
    });

    // --- 3. SAVE LOGIC ---
    
    saveBtn.onclick = () => {
        const data = Storage.getData();
        const userIndex = data.users.findIndex(u => u.username === user.username);

        // Get the selected text size
        const selectedSize = document.querySelector('input[name="textSize"]:checked').value;

        // CRITICAL FIX: Use ...spread to keep other settings (like textSize) 
        // while updating specific ones.
        data.users[userIndex].settings = {
            ...data.users[userIndex].settings, // Keep everything else
            delay: delayRange.value * 1000,
            darkMode: themeToggle.checked,
            textSize: selectedSize // Add the text size to the save object
        };

        Storage.saveData(data);
        
        // Immediate visual feedback
        if (themeToggle.checked) {
            document.body.classList.add('dark-mode');
        } else {
            document.body.classList.remove('dark-mode');
        }
        
        applyTextSize(selectedSize);

        alert("Settings Saved Successfully!");
    };

    // Helper function to update the body class
    function applyTextSize(size) {
        document.body.classList.remove('text-small', 'text-medium', 'text-large');
        document.body.classList.add(`text-${size}`);
    }


    saveBtn.onclick = () => {
    const data = Storage.getData();
    const userIndex = data.users.findIndex(u => u.username === user.username);
    const selectedSize = document.querySelector('input[name="textSize"]:checked').value;

    // Update the data
    data.users[userIndex].settings = {
        ...data.users[userIndex].settings,
        delay: delayRange.value * 1000,
        darkMode: themeToggle.checked,
        textSize: selectedSize
    };

    Storage.saveData(data);

    // Immediate Visual Update
    if (themeToggle.checked) {
        document.body.classList.add('dark-mode');
    } else {
        document.body.classList.remove('dark-mode');
    }
    
    // Apply text size immediately
    document.body.classList.remove('text-small', 'text-medium', 'text-large');
    document.body.classList.add(`text-${selectedSize}`);

    // --- NEW CUTE NOTIFICATION LOGIC ---
    const toast = document.getElementById("toast");
    toast.classList.add("show");

    // After 2 seconds, hide the toast and redirect to Home (Dashboard)
    setTimeout(() => {
        toast.classList.remove("show");
        window.location.href = "../dashboard/dashboard.html"; // Adjust path if needed
    }, 2000);
};



});

  


