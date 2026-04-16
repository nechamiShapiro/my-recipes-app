


const DB_NAME = "recipe_app_db";

const initialData = {
    // Inside your storage.js initialData
    users: [
        {
            username: "admin",
            email: "admin@example.com", // Add this
            password: "123",
            settings: { delay: 3000, darkMode: false, textSize: "medium" }
        }
    ],
    recipes: [
        {
            id: 1,
            title: "Classic Omelette",
            time: "10 mins",
            difficulty: "Easy",
            ingredients: ["2 Eggs", "1 tsp Butter", "Pinch of Salt"],
            steps: ["Crack eggs into a bowl and whisk.", "Melt butter in a pan.", "Pour eggs and cook."]
        },
        {
            id: 2,
            title: "Quick Pasta",
            time: "15 mins",
            difficulty: "Medium",
            ingredients: ["Pasta", "Sauce"],
            steps: ["Boil water.", "Cook pasta.", "Add sauce."]
        },
        {
            id: 3,
            title: "Classic Tomato Sauce",
            time: "20 mins",
            difficulty: "Medium",
            ingredients: ["Tomatoes", "Garlic", "Olive oil", "Salt"],
            steps: ["Heat oil.", "Add garlic.", "Add tomatoes.", "Cook for 20 minutes."]
        },
        {
            id: 4,
            title: "Cream Mushroom Sauce",
            time: "15 mins",
            difficulty: "Medium",
            ingredients: ["Mushrooms", "Cream", "Garlic", "Butter"],
            steps: ["Cook mushrooms in butter.", "Add garlic.", "Pour cream.", "Simmer."]
        },
        {
            id: 5,
            title: "Pesto Sauce",
            time: "10 mins",
            difficulty: "Easy",
            ingredients: ["Basil", "Garlic", "Olive oil", "Nuts"],
            steps: ["Blend basil.", "Add garlic.", "Add oil.", "Mix well."]
        },
        {
            id: 6,
            title: "Sweet Chili Sauce",
            time: "10 mins",
            difficulty: "Easy",
            ingredients: ["Chili", "Sugar", "Garlic", "Vinegar"],
            steps: ["Cook chili and garlic.", "Add sugar.", "Add vinegar.", "Mix."]
        },
        {
            id: 7,
            title: "Tahini Sauce",
            time: "5 mins",
            difficulty: "Easy",
            ingredients: ["Tahini", "Water", "Lemon", "Garlic"],
            steps: ["Mix tahini and water.", "Add lemon.", "Add garlic.", "Stir."]
        }
    ]
};

const Storage = {
    init() {
        // If the database is missing OR empty, fill it with initialData
        const existing = localStorage.getItem(DB_NAME);
        if (!existing || JSON.parse(existing).recipes.length === 0) {
            localStorage.setItem(DB_NAME, JSON.stringify(initialData));
            console.log("Database initialized with sample recipes.");
        }
    },

    getData() {
        const data = localStorage.getItem(DB_NAME);
        return data ? JSON.parse(data) : initialData;
    },

    saveData(newData) {
        localStorage.setItem(DB_NAME, JSON.stringify(newData));
    },

    getCurrentUser() {
        const username = sessionStorage.getItem("currentUser");
        if (!username) return null;
        const data = this.getData();
        return data.users.find(u => u.username === username);
    }
};

Storage.init();