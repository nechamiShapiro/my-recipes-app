


// document.addEventListener('DOMContentLoaded', () => {
//     // 1. DATA & USER AUTHENTICATION
//     const user = Storage.getCurrentUser();
//     if (!user) { 
//         window.location.href = "../../index.html"; 
//         return; 
//     }
    
//     // Apply Dark Mode if set
//     if (user.settings.darkMode) document.body.classList.add('dark-mode');

//     // 2. GET RECIPE DATA
//     const urlParams = new URLSearchParams(window.location.search);
//     const recipeId = urlParams.get('id');
//     const data = Storage.getData();
//     const recipe = data.recipes.find(r => r.id == recipeId);

//     if (!recipe) {
//         document.querySelector('main').innerHTML = `<div style="text-align:center; padding: 50px;"><h2>Recipe Not Found</h2></div>`;
//         return;
//     }

//     // 3. DYNAMICALLY FILL CONTENT
//     document.getElementById('recipeTitle').textContent = recipe.title;
    
//     // Create Info Bar (Time & Difficulty)
//     const infoBar = document.createElement('div');
//     infoBar.className = 'recipe-info-bar';
//     infoBar.innerHTML = `<span>⏱ ${recipe.time || 'N/A'}</span> <span style="margin:0 10px; opacity:0.3;">|</span> <span>🔥 ${recipe.difficulty || 'Easy'}</span>`;
//     document.getElementById('recipeTitle').after(infoBar);

//     // Ingredients List
//     recipe.ingredients.forEach(ing => {
//         const li = document.createElement('li');
//         li.innerHTML = `<span style="color:var(--accent-color); margin-right:10px;">✔</span> ${ing}`;
//         document.getElementById('ingredientsList').appendChild(li);
//     });

//     // Steps List
//     recipe.steps.forEach((step, index) => {
//         const stepDiv = document.createElement('div');
//         stepDiv.className = 'step-item';
//         stepDiv.id = `step-${index}`;
//         stepDiv.innerHTML = `<div class="step-num">${index + 1}</div> <div class="step-text">${step}</div>`;
//         document.getElementById('stepsContainer').appendChild(stepDiv);
//     });

//     // 4. THE UI STABLE VOICE ENGINE
//     let isSpeaking = false;
//     let currentStepIndex = 0; 
//     const synth = window.speechSynthesis;
//     const startBtn = document.getElementById('startVoiceBtn'); // Left Button (Always "START")
//     const stopBtn = document.getElementById('stopVoiceBtn');   // Right Button (Toggles)

//     async function runNarrationLoop() {
//         while (isSpeaking && currentStepIndex < recipe.steps.length) {
            
//             // Visual Highlight
//             document.querySelectorAll('.step-item').forEach(el => el.classList.remove('active'));
//             const currentStepEl = document.getElementById(`step-${currentStepIndex}`);
//             currentStepEl.classList.add('active');
//             currentStepEl.scrollIntoView({ behavior: 'smooth', block: 'center' });

//             // Speech Synthesis
//             const utterance = new SpeechSynthesisUtterance(recipe.steps[currentStepIndex]);
//             synth.speak(utterance);

//             // Wait for end of speech
//             await new Promise(resolve => {
//                 utterance.onend = () => resolve();
//                 // Check if user clicked PAUSE while speaking
//                 const checkInterval = setInterval(() => {
//                     if (!isSpeaking) {
//                         clearInterval(checkInterval);
//                         resolve();
//                     }
//                 }, 100);
//             });

//             if (!isSpeaking) break; // Break the loop if paused

//             currentStepIndex++; 
            
//             // Delay between steps
//             if (currentStepIndex < recipe.steps.length) {
//                 await new Promise(resolve => {
//                     const timer = setTimeout(resolve, user.settings.delay || 3000);
//                     // Check if paused during the silence delay
//                     const checkPauseDelay = setInterval(() => {
//                         if (!isSpeaking) {
//                             clearTimeout(timer);
//                             clearInterval(checkPauseDelay);
//                             resolve();
//                         }
//                     }, 100);
//                 });
//             }
//         }

//         // Handle the end of the recipe
//         if (currentStepIndex >= recipe.steps.length && isSpeaking) {
//             finishRecipe();
//         }
//     }

//     function finishRecipe() {
//         isSpeaking = false;
//         currentStepIndex = 0;
//         stopBtn.textContent = "STOP";
//         document.querySelectorAll('.step-item').forEach(el => el.classList.remove('active'));
//     }

//     // --- BUTTON LOGIC ---

//     // LEFT BUTTON: Always RESET and START
//     startBtn.onclick = () => {
//         synth.cancel();         // Stop any current voice
//         isSpeaking = true;      // Set state to active
//         currentStepIndex = 0;   // FORCE BACK TO STEP 1
//         stopBtn.textContent = "PAUSE"; 
//         runNarrationLoop();
//     };

//     // RIGHT BUTTON: Toggles PAUSE / RESUME
//     stopBtn.onclick = () => {
//         if (isSpeaking) {
//             // ACTION: PAUSE
//             isSpeaking = false;
//             synth.cancel();
//             stopBtn.textContent = "RESUME";
//         } else {
//             // ACTION: RESUME
//             if (currentStepIndex < recipe.steps.length) {
//                 isSpeaking = true;
//                 stopBtn.textContent = "PAUSE";
//                 runNarrationLoop();
//             } else {
//                 stopBtn.textContent = "STOP";
//             }
//         }
//     };
// });


// // --- EDIT MODAL LOGIC ---
// const editModal = document.getElementById('editModal');
// const openEditBtn = document.getElementById('openEditModalBtn');
// const closeEditBtn = document.getElementById('closeEditModalBtn');
// const saveChangesBtn = document.getElementById('saveChangesBtn');

// // 1. OPEN & PRE-FILL
// openEditBtn.onclick = () => {
//     // Fill inputs with current recipe data
//     document.getElementById('editTitle').value = recipe.title;
//     document.getElementById('editTime').value = recipe.time || "";
//     document.getElementById('editDifficulty').value = recipe.difficulty || "Easy";
    
//     // Join arrays back into strings with new lines for the textareas
//     document.getElementById('editIngredients').value = recipe.ingredients.join('\n');
//     document.getElementById('editSteps').value = recipe.steps.join('\n');
    
//     editModal.style.display = 'flex';
// };

// // 2. CLOSE
// closeEditBtn.onclick = () => {
//     editModal.style.display = 'none';
// };

// // 3. SAVE CHANGES
// saveChangesBtn.onclick = () => {
//     const newTitle = document.getElementById('editTitle').value.trim();
//     const newTime = document.getElementById('editTime').value.trim();
//     const newDiff = document.getElementById('editDifficulty').value;
//     const newIngRaw = document.getElementById('editIngredients').value.trim();
//     const newStepsRaw = document.getElementById('editSteps').value.trim();

//     if (!newTitle || !newIngRaw || !newStepsRaw) {
//         alert("Please don't leave the fields empty!");
//         return;
//     }

//     // Convert strings back to arrays
//     const newIngArray = newIngRaw.split('\n').filter(line => line.trim() !== "");
//     const newStepsArray = newStepsRaw.split('\n').filter(line => line.trim() !== "");

//     // Find the recipe in the main data and update it
//     const allData = Storage.getData();
//     const recipeIndex = allData.recipes.findIndex(r => r.id == recipeId);

//     if (recipeIndex !== -1) {
//         // Update the specific object in the array
//         allData.recipes[recipeIndex] = {
//             ...allData.recipes[recipeIndex], // keep the original ID
//             title: newTitle,
//             time: newTime,
//             difficulty: newDiff,
//             ingredients: newIngArray,
//             steps: newStepsArray
//         };

//         Storage.saveData(allData);
//         alert("Recipe updated successfully!");
//         location.reload(); // Refresh to show new data and update the voice engine
//     }
// };


document.addEventListener('DOMContentLoaded', () => {
    // --- 1. INITIALIZATION & AUTHENTICATION ---
    const user = Storage.getCurrentUser();
    if (!user) { 
        window.location.href = "../../index.html"; 
        return; 
    }
    
    if (user.settings.darkMode) document.body.classList.add('dark-mode');

    // Get the Recipe ID from the URL
    const urlParams = new URLSearchParams(window.location.search);
    const recipeId = urlParams.get('id');
    
    // Get Data from LocalStorage via your Storage helper
    const data = Storage.getData();
    const recipe = data.recipes.find(r => r.id == recipeId);

    if (!recipe) {
        document.querySelector('main').innerHTML = `<div style="text-align:center; padding: 50px;"><h2>Recipe Not Found</h2></div>`;
        return;
    }

    // --- 2. RENDER CONTENT ---
    document.getElementById('recipeTitle').textContent = recipe.title;
    
    const infoBar = document.createElement('div');
    infoBar.className = 'recipe-info-bar';
    infoBar.innerHTML = `<span>⏱ ${recipe.time || 'N/A'}</span> <span style="margin:0 10px; opacity:0.3;">|</span> <span>🔥 ${recipe.difficulty || 'Easy'}</span>`;
    document.getElementById('recipeTitle').after(infoBar);

    const ingredientsList = document.getElementById('ingredientsList');
    recipe.ingredients.forEach(ing => {
        const li = document.createElement('li');
        li.innerHTML = `<span style="color:var(--accent-color); margin-right:10px;">✔</span> ${ing}`;
        ingredientsList.appendChild(li);
    });

    const stepsContainer = document.getElementById('stepsContainer');
    recipe.steps.forEach((step, index) => {
        const stepDiv = document.createElement('div');
        stepDiv.className = 'step-item';
        stepDiv.id = `step-${index}`;
        stepDiv.innerHTML = `<div class="step-num">${index + 1}</div> <div class="step-text">${step}</div>`;
        stepsContainer.appendChild(stepDiv);
    });

    // --- 3. VOICE ENGINE ---
    let isSpeaking = false;
    let currentStepIndex = 0; 
    const synth = window.speechSynthesis;
    const startBtn = document.getElementById('startVoiceBtn');
    const stopBtn = document.getElementById('stopVoiceBtn');

    async function runNarrationLoop() {
        while (isSpeaking && currentStepIndex < recipe.steps.length) {
            document.querySelectorAll('.step-item').forEach(el => el.classList.remove('active'));
            const currentStepEl = document.getElementById(`step-${currentStepIndex}`);
            if(currentStepEl) {
                currentStepEl.classList.add('active');
                currentStepEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }

            const utterance = new SpeechSynthesisUtterance(recipe.steps[currentStepIndex]);
            synth.speak(utterance);

            await new Promise(resolve => {
                utterance.onend = () => resolve();
                const checkInterval = setInterval(() => {
                    if (!isSpeaking) {
                        clearInterval(checkInterval);
                        resolve();
                    }
                }, 100);
            });

            if (!isSpeaking) break;
            currentStepIndex++; 
            
            if (currentStepIndex < recipe.steps.length) {
                await new Promise(resolve => {
                    const timer = setTimeout(resolve, user.settings.delay || 3000);
                    const checkPause = setInterval(() => {
                        if (!isSpeaking) {
                            clearTimeout(timer);
                            clearInterval(checkPause);
                            resolve();
                        }
                    }, 100);
                });
            }
        }
        if (currentStepIndex >= recipe.steps.length && isSpeaking) {
            isSpeaking = false;
            currentStepIndex = 0;
            stopBtn.textContent = "STOP";
            document.querySelectorAll('.step-item').forEach(el => el.classList.remove('active'));
        }
    }

    startBtn.onclick = () => {
        synth.cancel();
        isSpeaking = true;
        currentStepIndex = 0;
        stopBtn.textContent = "PAUSE"; 
        runNarrationLoop();
    };

    stopBtn.onclick = () => {
        if (isSpeaking) {
            isSpeaking = false;
            synth.cancel();
            stopBtn.textContent = "RESUME";
        } else if (currentStepIndex < recipe.steps.length) {
            isSpeaking = true;
            stopBtn.textContent = "PAUSE";
            runNarrationLoop();
        }
    };

    // --- 4. EDIT MODAL LOGIC ---
    const editModal = document.getElementById('editModal');
    const openEditBtn = document.getElementById('openEditModalBtn');
    const saveChangesBtn = document.getElementById('saveChangesBtn');
    const closeX = document.getElementById('closeEditModalBtn');
    const cancelBtn = document.getElementById('closeEditModalBtnText');

    // Open Modal and Pre-fill
    openEditBtn.onclick = () => {
        document.getElementById('editTitle').value = recipe.title;
        document.getElementById('editIngredients').value = recipe.ingredients.join('\n');
        document.getElementById('editSteps').value = recipe.steps.join('\n');
        editModal.style.display = 'flex';
    };

    // Close Functions
    const closeModal = () => { editModal.style.display = 'none'; };
    if (closeX) closeX.onclick = closeModal;
    if (cancelBtn) cancelBtn.onclick = closeModal;

    // Save Changes Functionality
    saveChangesBtn.onclick = () => {
        const newTitle = document.getElementById('editTitle').value.trim();
        const newIngRaw = document.getElementById('editIngredients').value.trim();
        const newStepsRaw = document.getElementById('editSteps').value.trim();

        if (!newTitle || !newIngRaw || !newStepsRaw) {
            alert("Please fill all fields!");
            return;
        }

        // Process inputs back into arrays
        const newIngArray = newIngRaw.split('\n').filter(line => line.trim() !== "");
        const newStepsArray = newStepsRaw.split('\n').filter(line => line.trim() !== "");

        // Access the most recent data from storage
        const currentData = Storage.getData();
        const recipeIndex = currentData.recipes.findIndex(r => r.id == recipeId);

        if (recipeIndex !== -1) {
            // Update the object inside the array
            currentData.recipes[recipeIndex] = {
                ...currentData.recipes[recipeIndex], // preserve original ID and other props
                title: newTitle,
                ingredients: newIngArray,
                steps: newStepsArray
            };

            // Save the updated main data object back to localStorage
            Storage.saveData(currentData);
            
            alert("Recipe updated successfully!");
            location.reload(); // Reload to refresh the UI and narrator with new text
        } else {
            console.error("Error: Recipe index not found.");
        }
    };

    // Close on background click
    window.onclick = (event) => {
        if (event.target == editModal) closeModal();
    };
});