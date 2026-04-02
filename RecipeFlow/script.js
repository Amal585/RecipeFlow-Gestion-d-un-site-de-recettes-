// ===== CONFIGURATION =====
const CONFIG = {
    appName: "RecipeFlow",
    defaultImage: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800"
};

// ===== DONNÉES DE DÉMO =====
const DEMO_USERS = [
    { id: 1, email: "admin@recipeflow.com", password: "admin123", role: "admin", name: "Administrateur" },
    { id: 2, email: "user@recipeflow.com", password: "user123", role: "user", name: "Utilisateur" }
];

let currentUser = null;
let editingId = null;

// Données initiales
let recipes = [
    {
        id: 1,
        name: "Soupe à l'oignon gratinée",
        description: "Une soupe traditionnelle française avec des oignons caramélisés et du fromage gratiné",
        category: "Entrées",
        prepTime: 30,
        cookTime: 45,
        servings: 4,
        difficulty: "Moyen",
        ingredients: ["4 gros oignons", "50g de beurre", "1L de bouillon de bœuf", "4 tranches de pain de campagne", "100g de gruyère râpé", "Sel et poivre", "1 cuillère à soupe de farine"],
        instructions: ["Éplucher et émincer finement les oignons.", "Faire fondre le beurre dans une grande cocotte.", "Ajouter les oignons et faire revenir à feu doux pendant 20 minutes jusqu'à ce qu'ils soient bien caramélisés.", "Saupoudrer de farine et mélanger.", "Verser le bouillon progressivement en remuant.", "Laisser mijoter 30 minutes à feu doux.", "Préchauffer le four à 200°C.", "Verser la soupe dans des bols à gratin.", "Déposer une tranche de pain sur chaque bol.", "Parsemer généreusement de fromage râpé.", "Enfourner jusqu'à ce que le fromage soit bien gratiné."],
        notes: "Pour une version plus riche, vous pouvez ajouter un peu de vin blanc au moment de déglacer les oignons.",
        chef: "Chef Jean",
        status: "Publiée",
        image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800",
        views: 1245,
        likes: 89
    },
    {
        id: 2,
        name: "Tiramisu classique",
        description: "Le dessert italien incontournable au café et mascarpone",
        category: "Desserts",
        prepTime: 30,
        cookTime: 0,
        servings: 6,
        difficulty: "Facile",
        ingredients: ["500g de mascarpone", "4 œufs", "100g de sucre", "24 biscuits à la cuillère", "300ml de café fort", "Cacao en poudre", "2 cuillères à soupe de Marsala (optionnel)"],
        instructions: ["Séparer les blancs des jaunes d'œufs.", "Fouetter les jaunes avec le sucre jusqu'à ce que le mélange blanchisse.", "Incorporer le mascarpone au mélange jaunes-sucre.", "Battre les blancs en neige ferme.", "Incorporer délicatement les blancs au mélange mascarpone.", "Préparer le café et le laisser refroidir.", "Tremper rapidement les biscuits dans le café.", "Dans un plat, alterner une couche de biscuits et une couche de crème.", "Terminer par une couche de crème.", "Saupoudrer généreusement de cacao.", "Réfrigérer au moins 4 heures avant de servir."],
        notes: "Pour une version sans alcool, vous pouvez remplacer le Marsala par un peu de café supplémentaire.",
        chef: "Chef Maria",
        status: "Publiée",
        image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800",
        views: 2341,
        likes: 156
    },
    {
        id: 3,
        name: "Ratatouille provençale",
        description: "Un mélange de légumes d'été mijotés à la provençale",
        category: "Plats principaux",
        prepTime: 40,
        cookTime: 60,
        servings: 6,
        difficulty: "Moyen",
        ingredients: ["2 aubergines", "2 courgettes", "2 poivrons (rouge et vert)", "4 tomates", "2 oignons", "4 gousses d'ail", "Herbes de Provence", "Huile d'olive", "Sel et poivre"],
        instructions: ["Laver et couper tous les légumes en dés.", "Faire revenir les oignons et l'ail dans l'huile d'olive.", "Ajouter les aubergines et courgettes, cuire 10 minutes.", "Ajouter les poivrons et tomates.", "Saler, poivrer, ajouter les herbes de Provence.", "Couvrir et laisser mijoter à feu doux pendant 45 minutes.", "Servir chaud ou froid."],
        notes: "Meilleur fait la veille pour laisser les saveurs se développer.",
        chef: "Chef Jean",
        status: "Publiée",
        image: "https://images.unsplash.com/photo-1572453800999-e8d2d1589b7c?auto=format&fit=crop&w=800",
        views: 1876,
        likes: 134
    },
    {
        id: 4,
        name: "Crêpes sucrées",
        description: "Des crêpes fines et légères pour le petit-déjeuner ou le goûter",
        category: "Desserts",
        prepTime: 10,
        cookTime: 20,
        servings: 4,
        difficulty: "Facile",
        ingredients: ["250g de farine", "4 œufs", "500ml de lait", "2 cuillères à soupe de sucre", "1 pincée de sel", "50g de beurre fondu", "Huile pour la cuisson"],
        instructions: ["Mélanger la farine, le sucre et le sel.", "Ajouter les œufs un à un.", "Incorporer le lait progressivement pour éviter les grumeaux.", "Ajouter le beurre fondu, mélanger.", "Laisser reposer la pâte 30 minutes.", "Faire chauffer une poêle huilée.", "Verser une louche de pâte et répartir uniformément.", "Cuire 1-2 minutes par côté jusqu'à doré."],
        notes: "Servir avec sucre, confiture, nutella ou fruits frais.",
        chef: "Chef Maria",
        status: "Publiée",
        image: "https://images.unsplash.com/photo-1630362137311-ca837e790e47?auto=format&fit=crop&w=800",
        views: 3120,
        likes: 245
    },
    {
        id: 5,
        name: "Salade César",
        description: "Salade fraîche avec poulet grillé et sauce crémeuse",
        category: "Entrées",
        prepTime: 25,
        cookTime: 15,
        servings: 4,
        difficulty: "Facile",
        ingredients: ["2 poitrines de poulet", "1 cœur de laitue romaine", "100g de parmesan", "200g de croûtons", "2 œufs", "1 gousse d'ail", "2 anchois", "Huile d'olive", "Jus de citron"],
        instructions: ["Griller les poitrines de poulet coupées en lanières.", "Préparer la sauce : mixer œufs, ail, anchois, huile et citron.", "Laver et essorer la laitue.", "Dans un grand saladier, mélanger laitue, poulet, croûtons.", "Ajouter la sauce et mélanger délicatement.", "Râper le parmesan sur le dessus.", "Servir immédiatement."],
        notes: "Pour une version plus légère, remplacer la sauce par du yaourt grec.",
        chef: "Chef Jean",
        status: "Publiée",
        image: "https://images.unsplash.com/photo-1669283714145-f97867f6c238?auto=format&fit=crop&w=800",
        views: 2987,
        likes: 198
    },
    {
        id: 6,
        name: "Bœuf bourguignon",
        description: "Plat traditionnel français mijoté au vin rouge",
        category: "Plats principaux",
        prepTime: 30,
        cookTime: 180,
        servings: 6,
        difficulty: "Difficile",
        ingredients: ["1.5kg de bœuf à bourguignon", "200g de lardons", "24 petits oignons", "500g de champignons", "1 bouteille de vin rouge", "2 carottes", "1 bouquet garni", "Farine", "Huile d'olive"],
        instructions: ["Découper le bœuf en morceaux, fariner.", "Faire revenir dans l'huile jusqu'à coloration.", "Ajouter les lardons, oignons, carottes.", "Verser le vin rouge, ajouter le bouquet garni.", "Porter à ébullition, puis réduire le feu.", "Couvrir et laisser mijoter 3 heures.", "30 minutes avant la fin, ajouter les champignons.", "Servir avec des pommes de terre ou des pâtes."],
        notes: "Encore meilleur réchauffé le lendemain.",
        chef: "Chef Jean",
        status: "Publiée",
        image: "https://plus.unsplash.com/premium_photo-1726761709221-06117b8d905a?auto=format&fit=crop&w=800",
        views: 4210,
        likes: 312
    }
];

// Ajout de la propriété createdAt manquante
recipes.forEach(recipe => {
    if (!recipe.createdAt) {
        recipe.createdAt = "2024-03-" + (10 + recipe.id);
    }
});

let categories = [
    { id: 1, name: "Entrées", color: "#4CAF50", recipeCount: 2 },
    { id: 2, name: "Plats principaux", color: "#2196F3", recipeCount: 3 },
    { id: 3, name: "Desserts", color: "#FF9800", recipeCount: 2 },
];

let ingredients = [
    { id: 1, name: "Tomate", category: "Légumes", unit: "unité", calories: 18 },
    { id: 2, name: "Poulet", category: "Viandes", unit: "g", calories: 239 },
    { id: 3, name: "Farine", category: "Féculents", unit: "g", calories: 364 },
    { id: 4, name: "Huile d'olive", category: "Matières grasses", unit: "mL", calories: 884 },
    { id: 5, name: "Oignon", category: "Légumes", unit: "unité", calories: 40 }
];

let chefs = [
    { id: 1, name: "Chef Jean", specialty: "Cuisine française", experience: 15, email: "jean@recipeflow.com", recipeCount: 24 },
    { id: 2, name: "Chef Maria", specialty: "Pâtisserie italienne", experience: 10, email: "maria@recipeflow.com", recipeCount: 18 }
];

let messages = [
    { id: 1, sender: "Pierre Martin", email: "pierre@exemple.com", subject: "Question sur la recette de soupe", content: "Bonjour, je voulais savoir si je peux remplacer le bouillon de bœuf par du bouillon de légumes dans votre recette de soupe à l'oignon ?", type: "Question", date: "2024-03-20 10:30", read: false },
    { id: 2, sender: "Sophie Dubois", email: "sophie@exemple.com", subject: "Super application !", content: "Je voulais vous féliciter pour cette application géniale. Les recettes sont bien expliquées et faciles à suivre.", type: "Commentaire", date: "2024-03-19 14:15", read: true },
    { id: 3, sender: "Thomas Leroy", email: "thomas@exemple.com", subject: "Problème technique", content: "Bonjour, je n'arrive pas à imprimer les recettes. Le bouton d'impression ne semble pas fonctionner.", type: "Problème", date: "2024-03-18 09:45", read: false }
];

// Variables pour les filtres de statistiques
let currentPeriod = 'week';
let currentDataType = 'views';

// ===== AUTHENTIFICATION =====
function login() {
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const errorDiv = document.getElementById('error');
    
    if (!email || !password) {
        showError("Veuillez remplir tous les champs");
        return;
    }
    
    const user = DEMO_USERS.find(u => u.email === email && u.password === password);
    
    if (!user) {
        showError("Email ou mot de passe incorrect");
        return;
    }
    
    currentUser = user;
    errorDiv.classList.add('hidden');
    
    document.getElementById('loginPage').classList.add('hidden');
    
    if (user.role === 'admin') {
        document.getElementById('appAdmin').classList.remove('hidden');
        document.getElementById('currentUserName').textContent = user.name;
        renderAdminDashboard();
        initCharts();
    } else {
        document.getElementById('appUser').classList.remove('hidden');
        document.getElementById('userName').textContent = user.name;
        renderUserRecipes();
    }
    
    updateNotifications();
}

function logout() {
    currentUser = null;
    editingId = null;
    
    resetForms();
    
    document.getElementById('appAdmin').classList.add('hidden');
    document.getElementById('appUser').classList.add('hidden');
    
    document.getElementById('loginPage').classList.remove('hidden');
    
    document.getElementById('email').value = '';
    document.getElementById('password').value = '';
    document.getElementById('error').classList.add('hidden');
}

function showError(message) {
    const errorDiv = document.getElementById('error');
    errorDiv.textContent = message;
    errorDiv.classList.remove('hidden');
}

function togglePassword() {
    const passwordInput = document.getElementById('password');
    const toggleBtn = document.querySelector('.toggle-password i');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleBtn.classList.remove('fa-eye');
        toggleBtn.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        toggleBtn.classList.remove('fa-eye-slash');
        toggleBtn.classList.add('fa-eye');
    }
}

// ===== NAVIGATION =====
function showPage(pageId) {
    document.querySelectorAll('.page-content').forEach(page => page.classList.add('hidden'));
    document.getElementById(pageId).classList.remove('hidden');
    
    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
    event.currentTarget.classList.add('active');
    
    updatePageTitle(pageId);
    loadPageData(pageId);
}

function showUserPage(pageId) {
    document.querySelectorAll('.page-content').forEach(page => page.classList.add('hidden'));
    document.getElementById(pageId).classList.remove('hidden');
    
    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
    event.currentTarget.classList.add('active');
    
    updateUserPageTitle(pageId);
    loadUserPageData(pageId);
}

function updatePageTitle(pageId) {
    const titles = {
        'dashboard': 'Tableau de bord',
        'statistics': 'Statistiques',
        'recipes': 'Recettes',
        'categories': 'Catégories',
        'ingredients': 'Ingrédients',
        'chefs': 'Chefs',
        'messages': 'Messages',
        'settings': 'Paramètres'
    };
    
    if (titles[pageId]) {
        document.getElementById('currentPageTitle').textContent = titles[pageId];
    }
}

function updateUserPageTitle(pageId) {
    const titles = {
        'userRecipes': 'Recettes',
        'userCategories': 'Catégories',
        'userIngredients': 'Ingrédients',
        'userChefs': 'Chefs',
        'userContact': 'Contact'
    };
    
    if (titles[pageId]) {
        document.getElementById('userPageTitle').textContent = titles[pageId];
    }
}

// ===== SIDEBAR =====
function toggleSidebar() {
    document.querySelector('.sidebar').classList.toggle('show');
}

function toggleUserSidebar() {
    document.querySelector('#appUser .sidebar').classList.toggle('show');
}

function toggleUserMenu() {
    document.querySelector('.user-dropdown').classList.toggle('show');
}

document.addEventListener('click', function(event) {
    const dropdown = document.querySelector('.user-dropdown');
    const userBtn = document.querySelector('.user-btn');
    
    if (dropdown && userBtn && !userBtn.contains(event.target) && !dropdown.contains(event.target)) {
        dropdown.classList.remove('show');
    }
});

// ===== DASHBOARD =====
function renderAdminDashboard() {
    updateStats();
    renderRecentRecipes();
    renderRecentMessages();
}

function updateStats() {
    document.getElementById('k1').textContent = recipes.length;
    document.getElementById('k2').textContent = categories.length;
    document.getElementById('k3').textContent = ingredients.length;
    document.getElementById('k4').textContent = messages.length;
}

function renderRecentRecipes() {
    const container = document.getElementById('recentRecipes');
    const recent = recipes.slice(0, 5);
    
    container.innerHTML = recent.map(recipe => `
        <div class="message-item">
            <div class="message-header">
                <span class="message-sender">${recipe.name}</span>
                <span class="message-time">${recipe.category}</span>
            </div>
            <div class="message-subject">${recipe.difficulty} • ${recipe.prepTime} min</div>
            <div class="message-preview">${recipe.description.substring(0, 60)}...</div>
        </div>
    `).join('');
}

function renderRecentMessages() {
    const container = document.getElementById('recentMessages');
    const recent = messages.slice(0, 5);
    
    container.innerHTML = recent.map(msg => `
        <div class="message-item ${msg.read ? '' : 'unread'}">
            <div class="message-header">
                <span class="message-sender">${msg.sender}</span>
                <span class="message-time">${formatTime(msg.date)}</span>
            </div>
            <div class="message-subject">${msg.subject}</div>
            <div class="message-preview">${msg.content.substring(0, 60)}...</div>
        </div>
    `).join('');
}

// ===== GESTION DES RECETTES =====
function showRecipeForm() {
    const form = document.getElementById('recipeForm');
    form.classList.remove('hidden');
    
    populateCategorySelect();
    populateChefSelect();
    
    form.scrollIntoView({ behavior: 'smooth' });
}

function hideRecipeForm() {
    document.getElementById('recipeForm').classList.add('hidden');
    resetRecipeForm();
    editingId = null;
}

function resetRecipeForm() {
    document.getElementById('recipeName').value = '';
    document.getElementById('recipeCategory').value = '';
    document.getElementById('recipePrepTime').value = '';
    document.getElementById('recipeCookTime').value = '';
    document.getElementById('recipeServings').value = '';
    document.getElementById('recipeDifficulty').value = 'Facile';
    document.getElementById('recipeChef').value = '';
    document.getElementById('recipeDescription').value = '';
    document.getElementById('recipeIngredients').value = '';
    document.getElementById('recipeInstructions').value = '';
    document.getElementById('recipeNotes').value = '';
    document.getElementById('recipeImage').value = '';
    document.querySelector('input[name="recipeStatus"][value="Publiée"]').checked = true;
}

function populateCategorySelect() {
    const select = document.getElementById('recipeCategory');
    select.innerHTML = '<option value="">Sélectionner une catégorie</option>' +
        categories.map(cat => `<option value="${cat.name}">${cat.name}</option>`).join('');
}

function populateChefSelect() {
    const select = document.getElementById('recipeChef');
    select.innerHTML = '<option value="">Sélectionner un chef</option>' +
        chefs.map(chef => `<option value="${chef.name}">${chef.name}</option>`).join('');
}

function saveRecipe() {
    const recipe = {
        name: document.getElementById('recipeName').value.trim(),
        category: document.getElementById('recipeCategory').value,
        prepTime: parseInt(document.getElementById('recipePrepTime').value) || 0,
        cookTime: parseInt(document.getElementById('recipeCookTime').value) || 0,
        servings: parseInt(document.getElementById('recipeServings').value) || 1,
        difficulty: document.getElementById('recipeDifficulty').value,
        chef: document.getElementById('recipeChef').value,
        description: document.getElementById('recipeDescription').value.trim(),
        ingredients: document.getElementById('recipeIngredients').value.split('\n').filter(line => line.trim()),
        instructions: document.getElementById('recipeInstructions').value.split('\n').filter(line => line.trim()),
        notes: document.getElementById('recipeNotes').value.trim(),
        image: document.getElementById('recipeImage').value.trim() || CONFIG.defaultImage,
        status: document.querySelector('input[name="recipeStatus"]:checked').value
    };
    
    if (!recipe.name || !recipe.category || !recipe.description || recipe.ingredients.length === 0 || recipe.instructions.length === 0) {
        alert('Veuillez remplir tous les champs obligatoires (*)');
        return;
    }
    
    if (editingId) {
        const index = recipes.findIndex(r => r.id === editingId);
        if (index !== -1) {
            recipes[index] = { ...recipes[index], ...recipe };
        }
        editingId = null;
    } else {
        recipe.id = Date.now();
        recipe.createdAt = new Date().toISOString().split('T')[0];
        recipe.views = 0;
        recipe.likes = 0;
        recipes.unshift(recipe);
    }
    
    hideRecipeForm();
    loadPageData('recipes');
    updateStats();
    updateCharts();
    showNotification('Recette enregistrée avec succès !', 'success');
}

function editRecipe(id) {
    const recipe = recipes.find(r => r.id === id);
    if (!recipe) return;
    
    editingId = id;
    
    document.getElementById('recipeName').value = recipe.name;
    document.getElementById('recipeCategory').value = recipe.category;
    document.getElementById('recipePrepTime').value = recipe.prepTime;
    document.getElementById('recipeCookTime').value = recipe.cookTime;
    document.getElementById('recipeServings').value = recipe.servings;
    document.getElementById('recipeDifficulty').value = recipe.difficulty;
    document.getElementById('recipeChef').value = recipe.chef || '';
    document.getElementById('recipeDescription').value = recipe.description;
    document.getElementById('recipeIngredients').value = recipe.ingredients.join('\n');
    document.getElementById('recipeInstructions').value = recipe.instructions.join('\n');
    document.getElementById('recipeNotes').value = recipe.notes || '';
    document.getElementById('recipeImage').value = recipe.image || '';
    
    const statusRadio = document.querySelector(`input[name="recipeStatus"][value="${recipe.status}"]`);
    if (statusRadio) statusRadio.checked = true;
    
    showRecipeForm();
}

function deleteRecipe(id) {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette recette ?')) return;
    
    const index = recipes.findIndex(r => r.id === id);
    if (index !== -1) {
        recipes.splice(index, 1);
        loadPageData('recipes');
        updateStats();
        updateCharts();
        showNotification('Recette supprimée avec succès', 'success');
    }
}

function loadPageData(pageId) {
    switch (pageId) {
        case 'recipes':
            renderRecipesList();
            break;
        case 'categories':
            renderCategoriesList();
            break;
        case 'ingredients':
            renderIngredientsList();
            break;
        case 'chefs':
            renderChefsList();
            break;
        case 'messages':
            renderMessagesList();
            break;
        case 'statistics':
            renderStatistics();
            break;
    }
}

function renderRecipesList() {
    const container = document.getElementById('recipesList');
    const searchTerm = document.getElementById('recipeSearch')?.value.toLowerCase() || '';
    
    const filteredRecipes = recipes.filter(recipe =>
        recipe.name.toLowerCase().includes(searchTerm) ||
        recipe.description.toLowerCase().includes(searchTerm) ||
        recipe.category.toLowerCase().includes(searchTerm)
    );
    
    if (filteredRecipes.length === 0) {
        container.innerHTML = '';
        document.getElementById('emptyRecipes').classList.remove('hidden');
        return;
    }
    
    document.getElementById('emptyRecipes').classList.add('hidden');
    
    container.innerHTML = filteredRecipes.map(recipe => `
        <div class="recipe-card">
            <div class="recipe-image" style="background: linear-gradient(45deg, ${getCategoryColor(recipe.category)}, var(--secondary-color))">
                <img src="${recipe.image}" alt="${recipe.name}" onerror="this.src='${CONFIG.defaultImage}'">
                <span class="recipe-badge">${recipe.status}</span>
            </div>
            <div class="recipe-content">
                <h3 class="recipe-title">${recipe.name}</h3>
                <p class="recipe-description">${recipe.description}</p>
                <div class="recipe-meta">
                    <span class="meta-item"><i class="fas fa-clock"></i> ${recipe.prepTime} min</span>
                    <span class="meta-item"><i class="fas fa-users"></i> ${recipe.servings} pers</span>
                    <span class="meta-item"><i class="fas fa-signal"></i> ${recipe.difficulty}</span>
                    <span class="meta-item"><i class="fas fa-tag"></i> ${recipe.category}</span>
                </div>
                <div class="recipe-actions">
                    <button class="btn-primary" onclick="editRecipe(${recipe.id})"><i class="fas fa-edit"></i> Modifier</button>
                    <button class="btn-secondary" onclick="deleteRecipe(${recipe.id})"><i class="fas fa-trash"></i> Supprimer</button>
                </div>
            </div>
        </div>
    `).join('');
}

// ===== GESTION DES CATÉGORIES =====
function showCategoryForm() {
    document.getElementById('categoryForm').classList.remove('hidden');
}

function hideCategoryForm() {
    document.getElementById('categoryForm').classList.add('hidden');
    resetCategoryForm();
}

function resetCategoryForm() {
    document.getElementById('categoryName').value = '';
    document.getElementById('categoryDescription').value = '';
    document.getElementById('categoryColor').value = '#4CAF50';
}

function selectColor(color) {
    document.getElementById('categoryColor').value = color;
    document.querySelectorAll('.color-option').forEach(opt => opt.classList.remove('selected'));
    event.target.classList.add('selected');
}

function saveCategory() {
    const name = document.getElementById('categoryName').value.trim();
    const description = document.getElementById('categoryDescription').value.trim();
    const color = document.getElementById('categoryColor').value;
    
    if (!name) {
        alert('Veuillez entrer un nom de catégorie');
        return;
    }
    
    const category = {
        id: Date.now(),
        name,
        description,
        color,
        recipeCount: 0
    };
    
    categories.push(category);
    hideCategoryForm();
    renderCategoriesList();
    updateStats();
    showNotification('Catégorie ajoutée avec succès', 'success');
}

function renderCategoriesList() {
    const container = document.getElementById('categoriesList');
    container.innerHTML = categories.map(cat => `
        <div class="category-card" style="border-color: ${cat.color}">
            <div class="category-color" style="background: ${cat.color}"></div>
            <div class="category-icon" style="background: ${cat.color}"><i class="fas fa-tag"></i></div>
            <h3 class="category-title">${cat.name}</h3>
            <p>${cat.description || ''}</p>
            <div class="category-count">${cat.recipeCount} recettes</div>
        </div>
    `).join('');
}

// ===== GESTION DES INGRÉDIENTS =====
function showIngredientForm() {
    document.getElementById('ingredientForm').classList.remove('hidden');
}

function hideIngredientForm() {
    document.getElementById('ingredientForm').classList.add('hidden');
    resetIngredientForm();
}

function resetIngredientForm() {
    document.getElementById('ingredientName').value = '';
    document.getElementById('ingredientCategory').value = '';
    document.getElementById('ingredientDescription').value = '';
    document.getElementById('ingredientUnit').value = '';
    document.getElementById('ingredientCalories').value = '';
}

function saveIngredient() {
    const name = document.getElementById('ingredientName').value.trim();
    const category = document.getElementById('ingredientCategory').value;
    const description = document.getElementById('ingredientDescription').value.trim();
    const unit = document.getElementById('ingredientUnit').value;
    const calories = parseInt(document.getElementById('ingredientCalories').value) || 0;
    
    if (!name) {
        alert('Veuillez entrer un nom d\'ingrédient');
        return;
    }
    
    const ingredient = {
        id: Date.now(),
        name,
        category,
        description,
        unit,
        calories
    };
    
    ingredients.push(ingredient);
    hideIngredientForm();
    renderIngredientsList();
    updateStats();
    showNotification('Ingrédient ajouté avec succès', 'success');
}

function renderIngredientsList() {
    const container = document.getElementById('ingredientsList');
    const searchTerm = document.getElementById('ingredientSearch')?.value.toLowerCase() || '';
    
    const filteredIngredients = ingredients.filter(ing =>
        ing.name.toLowerCase().includes(searchTerm) ||
        ing.category.toLowerCase().includes(searchTerm)
    );
    
    container.innerHTML = filteredIngredients.map(ing => `
        <div class="ingredient-item">
            <div class="ingredient-icon"><i class="fas fa-carrot"></i></div>
            <div class="ingredient-info">
                <div class="ingredient-name">${ing.name}</div>
                <div class="ingredient-category">${ing.category}</div>
            </div>
            <div class="ingredient-calories">${ing.calories} cal/100g</div>
        </div>
    `).join('');
}

// ===== GESTION DES CHEFS =====
function showChefForm() {
    document.getElementById('chefForm').classList.remove('hidden');
}

function hideChefForm() {
    document.getElementById('chefForm').classList.add('hidden');
    resetChefForm();
}

function resetChefForm() {
    document.getElementById('chefName').value = '';
    document.getElementById('chefSpecialty').value = '';
    document.getElementById('chefBio').value = '';
    document.getElementById('chefExperience').value = '';
    document.getElementById('chefEmail').value = '';
    document.getElementById('chefImage').value = '';
}

function saveChef() {
    const name = document.getElementById('chefName').value.trim();
    const specialty = document.getElementById('chefSpecialty').value.trim();
    const bio = document.getElementById('chefBio').value.trim();
    const experience = parseInt(document.getElementById('chefExperience').value) || 0;
    const email = document.getElementById('chefEmail').value.trim();
    const image = document.getElementById('chefImage').value.trim();
    
    if (!name) {
        alert('Veuillez entrer un nom de chef');
        return;
    }
    
    const chef = {
        id: Date.now(),
        name,
        specialty,
        bio,
        experience,
        email,
        image: image || '',
        recipeCount: 0
    };
    
    chefs.push(chef);
    hideChefForm();
    renderChefsList();
    updateStats();
    showNotification('Chef ajouté avec succès', 'success');
}

function renderChefsList() {
    const container = document.getElementById('chefsList');
    container.innerHTML = chefs.map(chef => `
        <div class="chef-card">
            <div class="chef-avatar">${chef.image ? `<img src="${chef.image}" alt="${chef.name}">` : `<i class="fas fa-user-tie"></i>`}</div>
            <div class="chef-info">
                <h3 class="chef-name">${chef.name}</h3>
                <div class="chef-specialty">${chef.specialty}</div>
                <div class="chef-experience">${chef.experience} ans d'expérience</div>
                <div class="chef-recipes">${chef.recipeCount} recettes</div>
            </div>
        </div>
    `).join('');
}

// ===== GESTION DES MESSAGES =====
function renderMessagesList() {
    const container = document.getElementById('messagesList');
    const unreadCount = messages.filter(msg => !msg.read).length;
    
    document.getElementById('unreadCount').textContent = unreadCount;
    document.getElementById('unreadMessagesBadge').textContent = unreadCount;
    document.getElementById('unreadMessagesBadge').classList.toggle('hidden', unreadCount === 0);
    
    container.innerHTML = messages.map(msg => `
        <div class="message-item ${msg.read ? '' : 'unread'}" onclick="showMessageDetail(${msg.id})">
            <div class="message-header">
                <span class="message-sender">${msg.sender}</span>
                <span class="message-time">${formatTime(msg.date)}</span>
            </div>
            <div class="message-subject">${msg.subject}</div>
            <div class="message-preview">${msg.content.substring(0, 80)}...</div>
        </div>
    `).join('');
}

function showMessageDetail(id) {
    const msg = messages.find(m => m.id === id);
    if (!msg) return;
    
    if (!msg.read) {
        msg.read = true;
        updateNotifications();
        renderMessagesList();
    }
    
    const container = document.getElementById('messageDetail');
    container.innerHTML = `
        <div class="message-detail-header">
            <h3>${msg.subject}</h3>
            <div class="message-meta">
                <span><i class="fas fa-user"></i> ${msg.sender}</span>
                <span><i class="fas fa-envelope"></i> ${msg.email}</span>
                <span><i class="fas fa-clock"></i> ${formatTime(msg.date)}</span>
                <span><i class="fas fa-tag"></i> ${msg.type}</span>
            </div>
        </div>
        <div class="message-content">${msg.content.replace(/\n/g, '<br>')}</div>
        <div class="message-actions" style="margin-top: 20px;">
            <button class="btn-primary" onclick="replyToMessage(${msg.id})"><i class="fas fa-reply"></i> Répondre</button>
            <button class="btn-secondary" onclick="deleteMessage(${msg.id})"><i class="fas fa-trash"></i> Supprimer</button>
        </div>
    `;
}

function filterMessages(type) {
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    event.currentTarget.classList.add('active');
}

function deleteMessage(id) {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce message ?')) return;
    
    const index = messages.findIndex(m => m.id === id);
    if (index !== -1) {
        messages.splice(index, 1);
        renderMessagesList();
        document.getElementById('messageDetail').innerHTML = `
            <div class="message-empty">
                <i class="fas fa-comments"></i>
                <h3>Sélectionnez un message</h3>
                <p>Cliquez sur un message pour lire son contenu</p>
            </div>
        `;
        updateStats();
        showNotification('Message supprimé avec succès', 'success');
    }
}

function replyToMessage(id) {
    const msg = messages.find(m => m.id === id);
    if (!msg) return;
    
    alert(`Réponse à ${msg.sender} (${msg.email})`);
}

// ===== INTERFACE UTILISATEUR =====
function renderUserRecipes() {
    const container = document.getElementById('userRecipesList');
    const categoryFilter = document.getElementById('userCategoryFilter')?.value || '';
    const difficultyFilter = document.getElementById('userDifficultyFilter')?.value || '';
    const timeFilter = document.getElementById('userTimeFilter')?.value || '';
    const searchTerm = document.getElementById('userSearch')?.value.toLowerCase() || '';
    
    if (document.getElementById('userCategoryFilter')) {
        const select = document.getElementById('userCategoryFilter');
        const uniqueCategories = [...new Set(recipes.map(r => r.category))];
        select.innerHTML = '<option value="">Toutes les catégories</option>' +
            uniqueCategories.map(cat => `<option value="${cat}">${cat}</option>`).join('');
    }
    
    let filteredRecipes = recipes.filter(recipe => {
        const matchesCategory = !categoryFilter || recipe.category === categoryFilter;
        const matchesDifficulty = !difficultyFilter || recipe.difficulty === difficultyFilter;
        const matchesTime = !timeFilter || (recipe.prepTime + recipe.cookTime) <= parseInt(timeFilter);
        const matchesSearch = !searchTerm || 
            recipe.name.toLowerCase().includes(searchTerm) ||
            recipe.description.toLowerCase().includes(searchTerm);
        
        return matchesCategory && matchesDifficulty && matchesTime && matchesSearch;
    });
    
    if (filteredRecipes.length === 0) {
        container.innerHTML = '';
        document.getElementById('emptyUserRecipes').classList.remove('hidden');
        return;
    }
    
    document.getElementById('emptyUserRecipes').classList.add('hidden');
    
    container.innerHTML = filteredRecipes.map(recipe => `
        <div class="recipe-card">
            <div class="recipe-image" style="background: linear-gradient(45deg, ${getCategoryColor(recipe.category)}, var(--secondary-color))">
                <img src="${recipe.image}" alt="${recipe.name}" onerror="this.src='${CONFIG.defaultImage}'">
            </div>
            <div class="recipe-content">
                <h3 class="recipe-title">${recipe.name}</h3>
                <p class="recipe-description">${recipe.description}</p>
                <div class="recipe-meta">
                    <span class="meta-item"><i class="fas fa-clock"></i> ${recipe.prepTime + recipe.cookTime} min</span>
                    <span class="meta-item"><i class="fas fa-users"></i> ${recipe.servings} pers</span>
                    <span class="meta-item"><i class="fas fa-signal"></i> ${recipe.difficulty}</span>
                    <span class="meta-item"><i class="fas fa-tag"></i> ${recipe.category}</span>
                </div>
                <div class="recipe-actions">
                    <button class="btn-primary" onclick="viewRecipeDetail(${recipe.id})"><i class="fas fa-eye"></i> Voir la recette</button>
                    <button class="btn-secondary" onclick="showUserPage('userContact')"><i class="fas fa-question"></i> Poser une question</button>
                </div>
            </div>
        </div>
    `).join('');
}

function viewRecipeDetail(id) {
    const recipe = recipes.find(r => r.id === id);
    if (!recipe) return;
    
    recipe.views = (recipe.views || 0) + 1;
    
    const modalHTML = `
        <div class="modal-overlay" onclick="closeModal()">
            <div class="modal-content" onclick="event.stopPropagation()">
                <div class="modal-header">
                    <h2>${recipe.name}</h2>
                    <button class="btn-close" onclick="closeModal()"><i class="fas fa-times"></i></button>
                </div>
                <div class="modal-body">
                    <div class="recipe-detail">
                        <div class="recipe-hero">
                            <img src="${recipe.image}" alt="${recipe.name}" onerror="this.src='${CONFIG.defaultImage}'">
                            <div class="recipe-info">
                                <span><i class="fas fa-clock"></i> ${recipe.prepTime} min préparation</span>
                                ${recipe.cookTime ? `<span><i class="fas fa-fire"></i> ${recipe.cookTime} min cuisson</span>` : ''}
                                <span><i class="fas fa-users"></i> ${recipe.servings} personnes</span>
                                <span><i class="fas fa-signal"></i> ${recipe.difficulty}</span>
                                <span><i class="fas fa-eye"></i> ${recipe.views} vues</span>
                            </div>
                        </div>
                        
                        <div class="recipe-section">
                            <h3><i class="fas fa-info-circle"></i> Description</h3>
                            <p>${recipe.description}</p>
                        </div>
                        
                        <div class="recipe-section">
                            <h3><i class="fas fa-carrot"></i> Ingrédients</h3>
                            <ul>${recipe.ingredients.map(ing => `<li>${ing}</li>`).join('')}</ul>
                        </div>
                        
                        <div class="recipe-section">
                            <h3><i class="fas fa-list-ol"></i> Instructions</h3>
                            <ol>${recipe.instructions.map((inst, i) => `<li>${inst}</li>`).join('')}</ol>
                        </div>
                        
                        ${recipe.notes ? `<div class="recipe-section"><h3><i class="fas fa-lightbulb"></i> Notes et conseils</h3><p>${recipe.notes}</p></div>` : ''}
                        
                        ${recipe.chef ? `<div class="recipe-section"><h3><i class="fas fa-user-tie"></i> Chef</h3><p>${recipe.chef}</p></div>` : ''}
                    </div>
                </div>
            </div>
        </div>
    `;
    
    const modal = document.createElement('div');
    modal.innerHTML = modalHTML;
    document.body.appendChild(modal.firstChild);
    
    if (!document.querySelector('#modal-styles')) {
        const styles = document.createElement('style');
        styles.id = 'modal-styles';
        styles.textContent = `
            .modal-overlay {position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.8);display:flex;align-items:center;justify-content:center;z-index:2000;padding:20px;}
            .modal-content {background:var(--bg-card);border-radius:var(--border-radius);max-width:800px;width:100%;max-height:90vh;overflow-y:auto;}
            .modal-header {padding:var(--spacing-lg);border-bottom:1px solid var(--border-color);display:flex;justify-content:space-between;align-items:center;position:sticky;top:0;background:var(--bg-card);z-index:1;}
            .modal-header h2 {margin:0;font-size:var(--font-size-xl);}
            .modal-body {padding:var(--spacing-lg);}
            .recipe-hero {margin-bottom:var(--spacing-xl);}
            .recipe-hero img {width:100%;height:300px;object-fit:cover;border-radius:var(--border-radius);margin-bottom:var(--spacing-md);}
            .recipe-info {display:flex;flex-wrap:wrap;gap:var(--spacing-lg);font-size:var(--font-size-sm);color:var(--text-secondary);}
            .recipe-section {margin-bottom:var(--spacing-xl);}
            .recipe-section h3 {display:flex;align-items:center;gap:var(--spacing-sm);font-size:var(--font-size-lg);margin-bottom:var(--spacing-md);color:var(--text-primary);}
            .recipe-section ul, .recipe-section ol {padding-left:var(--spacing-lg);}
            .recipe-section li {margin-bottom:var(--spacing-sm);color:var(--text-secondary);}
        `;
        document.head.appendChild(styles);
    }
}

function closeModal() {
    const modal = document.querySelector('.modal-overlay');
    if (modal) modal.remove();
}

function loadUserPageData(pageId) {
    switch (pageId) {
        case 'userRecipes':
            renderUserRecipes();
            break;
        case 'userCategories':
            renderUserCategories();
            break;
        case 'userIngredients':
            renderUserIngredients();
            break;
        case 'userChefs':
            renderUserChefs();
            break;
    }
}

function renderUserCategories() {
    const container = document.getElementById('userCategoriesList');
    container.innerHTML = categories.map(cat => `
        <div class="category-card" style="border-color: ${cat.color}">
            <div class="category-color" style="background: ${cat.color}"></div>
            <div class="category-icon" style="background: ${cat.color}"><i class="fas fa-tag"></i></div>
            <h3 class="category-title">${cat.name}</h3>
            <p>${cat.description || ''}</p>
            <div class="category-count">${cat.recipeCount} recettes</div>
        </div>
    `).join('');
}

function renderUserIngredients() {
    const container = document.getElementById('userIngredientsList');
    container.innerHTML = ingredients.map(ing => `
        <div class="ingredient-item">
            <div class="ingredient-icon"><i class="fas fa-carrot"></i></div>
            <div class="ingredient-info">
                <div class="ingredient-name">${ing.name}</div>
                <div class="ingredient-category">${ing.category}</div>
            </div>
            <div class="ingredient-calories">${ing.calories} cal/100g</div>
        </div>
    `).join('');
}

function renderUserChefs() {
    const container = document.getElementById('userChefsList');
    container.innerHTML = chefs.map(chef => `
        <div class="chef-card">
            <div class="chef-avatar">${chef.image ? `<img src="${chef.image}" alt="${chef.name}">` : `<i class="fas fa-user-tie"></i>`}</div>
            <div class="chef-info">
                <h3 class="chef-name">${chef.name}</h3>
                <div class="chef-specialty">${chef.specialty}</div>
                <div class="chef-experience">${chef.experience} ans d'expérience</div>
                <div class="chef-recipes">${chef.recipeCount} recettes</div>
            </div>
        </div>
    `).join('');
}

function sendUserMessage() {
    const subject = document.getElementById('userMessageSubject').value.trim();
    const name = document.getElementById('userMessageName').value.trim();
    const email = document.getElementById('userMessageEmail').value.trim();
    const type = document.getElementById('userMessageType').value;
    const content = document.getElementById('userMessageContent').value.trim();
    
    if (!subject || !name || !email || !content) {
        alert('Veuillez remplir tous les champs obligatoires (*)');
        return;
    }
    
    if (!validateEmail(email)) {
        alert('Veuillez entrer une adresse email valide');
        return;
    }
    
    const message = {
        id: Date.now(),
        sender: name,
        email,
        subject,
        content,
        type,
        date: new Date().toISOString(),
        read: false,
        fromUser: true
    };
    
    messages.unshift(message);
    
    const successDiv = document.getElementById('userMessageSuccess');
    successDiv.classList.remove('hidden');
    
    document.getElementById('userMessageSubject').value = '';
    document.getElementById('userMessageName').value = '';
    document.getElementById('userMessageEmail').value = '';
    document.getElementById('userMessageContent').value = '';
    
    setTimeout(() => {
        successDiv.classList.add('hidden');
    }, 5000);
    
    updateNotifications();
    showNotification('Message envoyé avec succès !', 'success');
}

// ===== STATISTIQUES ET GRAPHIQUES =====
let activityChart, categoryChart, trendChart, popularityChart, difficultyChart;

function initCharts() {
    const activityCtx = document.getElementById('activityChart').getContext('2d');
    activityChart = new Chart(activityCtx, {
        type: 'line',
        data: getActivityData(currentPeriod),
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: { color: 'rgba(255, 255, 255, 0.7)' }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: { color: 'rgba(255, 255, 255, 0.1)' },
                    ticks: { color: 'rgba(255, 255, 255, 0.7)' }
                },
                x: {
                    grid: { color: 'rgba(255, 255, 255, 0.1)' },
                    ticks: { color: 'rgba(255, 255, 255, 0.7)' }
                }
            }
        }
    });
    
    const categoryCtx = document.getElementById('categoryChart').getContext('2d');
    categoryChart = new Chart(categoryCtx, {
        type: 'doughnut',
        data: getCategoryData(),
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { color: 'rgba(255, 255, 255, 0.7)', padding: 20 }
                }
            }
        }
    });
}

function renderStatistics() {
    if (!trendChart) initStatsCharts();
    updateStatsTable();
}

function initStatsCharts() {
    const trendCtx = document.getElementById('trendChart').getContext('2d');
    trendChart = new Chart(trendCtx, {
        type: 'bar',
        data: getTrendData(currentPeriod),
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false, labels: { color: 'rgba(255, 255, 255, 0.7)' } }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: { color: 'rgba(255, 255, 255, 0.1)' },
                    ticks: { color: 'rgba(255, 255, 255, 0.7)' }
                },
                x: {
                    grid: { color: 'rgba(255, 255, 255, 0.1)' },
                    ticks: { color: 'rgba(255, 255, 255, 0.7)' }
                }
            }
        }
    });
    
    const popularityCtx = document.getElementById('popularityChart').getContext('2d');
    popularityChart = new Chart(popularityCtx, {
        type: 'polarArea',
        data: getPopularityData(currentDataType),
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { color: 'rgba(255, 255, 255, 0.7)', padding: 20, font: { size: 12 } }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const label = context.label;
                            const value = context.raw;
                            const dataType = currentDataType === 'views' ? 'vues' : 
                                            currentDataType === 'likes' ? 'likes' : 'recettes';
                            return `${label}: ${value} ${dataType}`;
                        }
                    }
                }
            },
            scales: {
                r: {
                    grid: { color: 'rgba(255, 255, 255, 0.1)' },
                    ticks: { color: 'rgba(255, 255, 255, 0.5)', backdropColor: 'transparent' },
                    pointLabels: { color: 'rgba(255, 255, 255, 0.7)' }
                }
            }
        }
    });
    
    const difficultyCtx = document.getElementById('difficultyChart').getContext('2d');
    difficultyChart = new Chart(difficultyCtx, {
        type: 'pie',
        data: getDifficultyData(),
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { color: 'rgba(255, 255, 255, 0.7)', padding: 20 }
                }
            }
        }
    });
}

function getActivityData(period = 'week') {
    let labels = [], recipesData = [], messagesData = [];
    
    switch(period) {
        case 'week':
            labels = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
            recipesData = [3, 5, 2, 8, 4, 6, 3];
            messagesData = [2, 3, 1, 4, 2, 5, 3];
            break;
        case 'month':
            labels = ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4'];
            recipesData = [12, 18, 9, 15];
            messagesData = [8, 12, 6, 10];
            break;
        case 'year':
            labels = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Dec'];
            recipesData = [45, 52, 48, 55, 60, 65, 58, 62, 70, 68, 72, 75];
            messagesData = [32, 38, 35, 40, 42, 45, 38, 44, 50, 48, 52, 55];
            break;
    }
    
    return {
        labels: labels,
        datasets: [{
            label: 'Recettes ajoutées',
            data: recipesData,
            borderColor: 'rgb(255, 107, 107)',
            backgroundColor: 'rgba(255, 107, 107, 0.1)',
            tension: 0.4,
            fill: true
        }, {
            label: 'Messages reçus',
            data: messagesData,
            borderColor: 'rgb(78, 205, 196)',
            backgroundColor: 'rgba(78, 205, 196, 0.1)',
            tension: 0.4,
            fill: true
        }]
    };
}

function getCategoryData() {
    const categoryCounts = {};
    recipes.forEach(recipe => {
        if (!recipe.category.toLowerCase().includes('apéritif') && !recipe.category.toLowerCase().includes('aperitif')) {
            categoryCounts[recipe.category] = (categoryCounts[recipe.category] || 0) + 1;
        }
    });
    
    const categoryColors = Object.keys(categoryCounts).map(label => {
        const category = categories.find(c => c.name === label);
        return category ? category.color : '#4CAF50';
    });
    
    return {
        labels: Object.keys(categoryCounts),
        datasets: [{
            data: Object.values(categoryCounts),
            backgroundColor: categoryColors,
            borderWidth: 2,
            borderColor: 'var(--bg-card)'
        }]
    };
}

function getTrendData(period = 'week') {
    let labels = [], data = [];
    
    switch(period) {
        case 'week':
            labels = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
            data = [3, 5, 2, 8, 4, 6, 3];
            break;
        case 'month':
            labels = ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4'];
            data = [12, 18, 9, 15];
            break;
        case 'year':
            labels = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Dec'];
            data = [45, 52, 48, 55, 60, 65, 58, 62, 70, 68, 72, 75];
            break;
    }
    
    return {
        labels: labels,
        datasets: [{
            label: 'Nouvelles recettes',
            data: data,
            backgroundColor: 'rgba(255, 107, 107, 0.7)',
            borderRadius: 6
        }]
    };
}

function getPopularityData(dataType = 'views') {
    const categoryData = {};
    recipes.forEach(recipe => {
        if (recipe.category.toLowerCase().includes('apéritif') || recipe.category.toLowerCase().includes('aperitif')) {
            return;
        }
        
        if (dataType === 'views') {
            categoryData[recipe.category] = (categoryData[recipe.category] || 0) + (recipe.views || 0);
        } else if (dataType === 'likes') {
            categoryData[recipe.category] = (categoryData[recipe.category] || 0) + (recipe.likes || 0);
        } else if (dataType === 'recipes') {
            categoryData[recipe.category] = (categoryData[recipe.category] || 0) + 1;
        }
    });
    
    const popularityLabels = Object.keys(categoryData);
    const popularityValues = Object.values(categoryData);
    
    const popularityColors = popularityLabels.map(label => {
        const category = categories.find(c => c.name === label);
        return category ? category.color + 'CC' : '#888888CC';
    });
    
    return {
        labels: popularityLabels,
        datasets: [{
            data: popularityValues,
            backgroundColor: popularityColors,
            borderWidth: 2,
            borderColor: 'var(--bg-card)'
        }]
    };
}

function getDifficultyData() {
    const difficultyCounts = {
        'Facile': recipes.filter(r => r.difficulty === 'Facile').length,
        'Moyen': recipes.filter(r => r.difficulty === 'Moyen').length,
        'Difficile': recipes.filter(r => r.difficulty === 'Difficile').length
    };
    
    return {
        labels: Object.keys(difficultyCounts),
        datasets: [{
            data: Object.values(difficultyCounts),
            backgroundColor: [
                'rgba(6, 214, 160, 0.7)',
                'rgba(255, 209, 102, 0.7)',
                'rgba(239, 71, 111, 0.7)'
            ],
            borderWidth: 2,
            borderColor: 'var(--bg-card)'
        }]
    };
}

function filterPeriod(period) {
    currentPeriod = period;
    
    document.querySelectorAll('.period-filter .filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.currentTarget.classList.add('active');
    
    if (activityChart) {
        activityChart.data = getActivityData(period);
        activityChart.update();
    }
    
    if (trendChart) {
        trendChart.data = getTrendData(period);
        trendChart.update();
    }
    
    updateStatsTable();
}

function filterDataType(dataType) {
    currentDataType = dataType;
    
    document.querySelectorAll('.data-filter .filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.currentTarget.classList.add('active');
    
    if (popularityChart) {
        popularityChart.data = getPopularityData(dataType);
        popularityChart.options.plugins.tooltip.callbacks.label = function(context) {
            const label = context.label;
            const value = context.raw;
            const dataTypeText = dataType === 'views' ? 'vues' : 
                               dataType === 'likes' ? 'likes' : 'recettes';
            return `${label}: ${value} ${dataTypeText}`;
        };
        popularityChart.update();
    }
    
    updateStatsTable();
}

function updateStatsTable() {
    const statsTable = document.getElementById('statsTable');
    
    let totalRecipes = recipes.length;
    let averageViews = Math.round(recipes.reduce((acc, r) => acc + (r.views || 0), 0) / recipes.length);
    let publicationRate = Math.round((recipes.filter(r => r.status === 'Publiée').length / recipes.length) * 100);
    let unreadMessages = messages.filter(m => !m.read).length;
    
    let viewsChange, recipesChange, publicationChange, messagesChange;
    
    switch(currentPeriod) {
        case 'week':
            viewsChange = '+8%';
            recipesChange = '+12%';
            publicationChange = '+3%';
            messagesChange = '-5%';
            break;
        case 'month':
            viewsChange = '+15%';
            recipesChange = '+20%';
            publicationChange = '+5%';
            messagesChange = '-8%';
            break;
        case 'year':
            viewsChange = '+25%';
            recipesChange = '+30%';
            publicationChange = '+8%';
            messagesChange = '-12%';
            break;
    }
    
    if (currentDataType === 'likes') {
        const totalLikes = recipes.reduce((acc, r) => acc + (r.likes || 0), 0);
        averageViews = Math.round(totalLikes / recipes.length);
        viewsChange = currentPeriod === 'week' ? '+15%' : 
                     currentPeriod === 'month' ? '+25%' : '+35%';
    } else if (currentDataType === 'recipes') {
        averageViews = totalRecipes;
        viewsChange = recipesChange;
    }
    
    const statsData = [
        { metric: 'Recettes totales', value: totalRecipes, change: recipesChange, trend: 'up' },
        { metric: currentDataType === 'views' ? 'Vues moyennes' : 
                 currentDataType === 'likes' ? 'Likes moyens' : 'Recettes moyennes', 
          value: averageViews, change: viewsChange, trend: 'up' },
        { metric: 'Taux de publication', value: publicationRate + '%', change: publicationChange, trend: 'up' },
        { metric: 'Messages non lus', value: unreadMessages, change: messagesChange, trend: 'down' }
    ];
    
    statsTable.innerHTML = statsData.map(stat => `
        <tr>
            <td>${stat.metric}</td>
            <td>${stat.value}</td>
            <td>${stat.change}</td>
            <td><span class="stat-trend ${stat.trend}"><i class="fas fa-arrow-${stat.trend}"></i> ${stat.change}</span></td>
        </tr>
    `).join('');
}

function updateCharts() {
    if (categoryChart) {
        categoryChart.data = getCategoryData();
        categoryChart.update();
    }
    
    if (difficultyChart) {
        difficultyChart.data = getDifficultyData();
        difficultyChart.update();
    }
    
    if (popularityChart) {
        popularityChart.data = getPopularityData(currentDataType);
        popularityChart.update();
    }
    
    updateStatsTable();
}

// ===== FONCTIONS UTILITAIRES =====
function formatTime(dateTime) {
    const date = new Date(dateTime);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);
    
    if (diffMins < 60) {
        return `Il y a ${diffMins} min`;
    } else if (diffHours < 24) {
        return `Il y a ${diffHours} h`;
    } else if (diffDays < 7) {
        return `Il y a ${diffDays} j`;
    } else {
        return date.toLocaleDateString('fr-FR', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
    }
}

function getCategoryColor(categoryName) {
    const category = categories.find(c => c.name === categoryName);
    return category ? category.color : '#4CAF50';
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function updateNotifications() {
    const unreadCount = messages.filter(msg => !msg.read).length;
    document.getElementById('notificationCount').textContent = unreadCount;
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    if (!document.querySelector('#notification-styles')) {
        const styles = document.createElement('style');
        styles.id = 'notification-styles';
        styles.textContent = `
            .notification {position:fixed;top:20px;right:20px;padding:var(--spacing-md) var(--spacing-lg);border-radius:var(--border-radius-sm);background:var(--bg-card);border:1px solid var(--border-color);box-shadow:var(--shadow-lg);display:flex;align-items:center;gap:var(--spacing-md);z-index:3000;animation:slideIn 0.3s ease;max-width:300px;}
            .notification.success {border-color:var(--success-color);background:rgba(6,214,160,0.1);}
            .notification i {font-size:20px;}
            .notification.success i {color:var(--success-color);}
            .notification.info i {color:var(--info-color);}
            @keyframes slideIn {from{transform:translateX(100%);opacity:0;}to{transform:translateX(0);opacity:1;}}
        `;
        document.head.appendChild(styles);
    }
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function resetForms() {
    resetRecipeForm();
    resetCategoryForm();
    resetIngredientForm();
    resetChefForm();
}

function showTab(tabId) {
    document.querySelectorAll('.tab-pane').forEach(tab => tab.classList.add('hidden'));
    document.getElementById(tabId + 'Tab').classList.remove('hidden');
    
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    event.currentTarget.classList.add('active');
}

document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('email').value = "admin@recipeflow.com";
    document.getElementById('password').value = "admin123";
    
    const recipeSearch = document.getElementById('recipeSearch');
    if (recipeSearch) {
        recipeSearch.addEventListener('input', () => renderRecipesList());
    }
    
    const ingredientSearch = document.getElementById('ingredientSearch');
    if (ingredientSearch) {
        ingredientSearch.addEventListener('input', () => renderIngredientsList());
    }
    
    const userSearch = document.getElementById('userSearch');
    if (userSearch) {
        userSearch.addEventListener('input', () => renderUserRecipes());
    }
    
    const userFilters = ['userCategoryFilter', 'userDifficultyFilter', 'userTimeFilter'];
    userFilters.forEach(filterId => {
        const filter = document.getElementById(filterId);
        if (filter) {
            filter.addEventListener('change', () => renderUserRecipes());
        }
    });
    
    initStatsFilters();
    initTooltips();
});

function initStatsFilters() {
    const defaultPeriodBtn = document.querySelector('.period-filter .filter-btn[data-period="week"]');
    const defaultDataTypeBtn = document.querySelector('.data-filter .filter-btn[data-type="views"]');
    
    if (defaultPeriodBtn) defaultPeriodBtn.classList.add('active');
    if (defaultDataTypeBtn) defaultDataTypeBtn.classList.add('active');
    
    document.querySelectorAll('.period-filter .filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const period = this.getAttribute('data-period');
            filterPeriod(period);
        });
    });
    
    document.querySelectorAll('.data-filter .filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const dataType = this.getAttribute('data-type');
            filterDataType(dataType);
        });
    });
}

function initTooltips() {
    const tooltips = document.querySelectorAll('[title]');
    tooltips.forEach(el => {
        el.addEventListener('mouseenter', function(e) {
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = this.title;
            document.body.appendChild(tooltip);
            
            const rect = this.getBoundingClientRect();
            tooltip.style.left = rect.left + rect.width / 2 - tooltip.offsetWidth / 2 + 'px';
            tooltip.style.top = rect.top - tooltip.offsetHeight - 5 + 'px';
            
            this._tooltip = tooltip;
        });
        
        el.addEventListener('mouseleave', function() {
            if (this._tooltip) {
                this._tooltip.remove();
                this._tooltip = null;
            }
        });
    });
}

window.login = login;
window.logout = logout;
window.togglePassword = togglePassword;
window.showPage = showPage;
window.showUserPage = showUserPage;
window.toggleSidebar = toggleSidebar;
window.toggleUserSidebar = toggleUserSidebar;
window.toggleUserMenu = toggleUserMenu;
window.showRecipeForm = showRecipeForm;
window.hideRecipeForm = hideRecipeForm;
window.saveRecipe = saveRecipe;
window.editRecipe = editRecipe;
window.deleteRecipe = deleteRecipe;
window.showCategoryForm = showCategoryForm;
window.hideCategoryForm = hideCategoryForm;
window.selectColor = selectColor;
window.saveCategory = saveCategory;
window.showIngredientForm = showIngredientForm;
window.hideIngredientForm = hideIngredientForm;
window.saveIngredient = saveIngredient;
window.showChefForm = showChefForm;
window.hideChefForm = hideChefForm;
window.saveChef = saveChef;
window.showMessageDetail = showMessageDetail;
window.filterMessages = filterMessages;
window.deleteMessage = deleteMessage;
window.replyToMessage = replyToMessage;
window.viewRecipeDetail = viewRecipeDetail;
window.closeModal = closeModal;
window.sendUserMessage = sendUserMessage;
window.showTab = showTab;
window.filterPeriod = filterPeriod;
window.filterDataType = filterDataType;