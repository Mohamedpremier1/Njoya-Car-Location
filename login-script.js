
// CONFIGURATION DES IDENTIFIANTS ADMIN

const ADMIN_CREDENTIALS = {
    email: "mohamedpremier7@gmail.com",    
    password: "anan2006",          
    name: "Administrateur Njoya Car"
};


// FONCTIONS UTILITAIRES


/**
 * Basculer la visibilité du mot de passe
 */
function togglePassword() {
    const passwordInput = document.getElementById('password');
    const toggleIcon = document.querySelector('.toggle-password i');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleIcon.classList.remove('fa-eye');
        toggleIcon.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        toggleIcon.classList.remove('fa-eye-slash');
        toggleIcon.classList.add('fa-eye');
    }
}

/**
 * Afficher un message d'erreur
 */
function showError(message) {
    const errorDiv = document.getElementById('errorMessage');
    const errorText = document.getElementById('errorText');
    
    errorText.textContent = message;
    errorDiv.style.display = 'flex';
    
    // Masquer automatiquement après 5 secondes
    setTimeout(() => {
        errorDiv.style.display = 'none';
    }, 5000);
}

/**
 * Afficher un message de succès
 */
function showSuccess(message) {
    const errorDiv = document.getElementById('errorMessage');
    const errorText = document.getElementById('errorText');
    
    // Changer le style pour succès
    errorDiv.style.background = '#e8f6ef';
    errorDiv.style.color = '#27ae60';
    errorDiv.style.borderLeftColor = '#2ecc71';
    errorDiv.querySelector('i').className = 'fas fa-check-circle';
    
    errorText.textContent = message;
    errorDiv.style.display = 'flex';
    
    // Revenir au style erreur après 3 secondes
    setTimeout(() => {
        errorDiv.style.background = '#ffeaea';
        errorDiv.style.color = '#e74c3c';
        errorDiv.style.borderLeftColor = '#e74c3c';
        errorDiv.querySelector('i').className = 'fas fa-exclamation-triangle';
        errorDiv.style.display = 'none';
    }, 3000);
}

/**
 * Valider le format de l'email
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Créer une session de connexion
 */
function createSession(email) {
    localStorage.setItem('adminLoggedIn', 'true');
    localStorage.setItem('adminEmail', email);
    localStorage.setItem('lastLogin', new Date().toISOString());
}

/**
 * Vérifier si l'utilisateur est déjà connecté
 */
function checkIfAlreadyLoggedIn() {
    if (localStorage.getItem('adminLoggedIn') === 'true') {
        // Rediriger vers l'admin si déjà connecté
        window.location.href = 'admin.html';
        return true;
    }
    return false;
}

// ============================================
// GESTION DU FORMULAIRE DE CONNEXION
// ============================================

document.getElementById('loginForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    // Récupérer les valeurs
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const loginButton = document.getElementById('loginButton');
    
    // Validation
    if (!email || !password) {
        showError('Veuillez remplir tous les champs');
        return;
    }
    
    if (!isValidEmail(email)) {
        showError('Format d\'email invalide');
        return;
    }
    
    // Désactiver le bouton pendant la vérification
    loginButton.disabled = true;
    loginButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Vérification...';
    
    // Simuler un délai de vérification
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Vérifier les identifiants
    if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
        // Connexion réussie
        showSuccess('Connexion réussie ! Redirection...');
        loginButton.innerHTML = '<i class="fas fa-check"></i> Connecté';
        
        // Créer la session
        createSession(email);
        
        // Rediriger vers l'admin
        setTimeout(() => {
            window.location.href = 'admin.html';
        }, 1000);
        
    } else {
        // Identifiants incorrects
        showError('Email ou mot de passe incorrect');
        loginButton.innerHTML = '<i class="fas fa-sign-in-alt"></i> Se connecter';
        loginButton.disabled = false;
    }
});

// ============================================
// INITIALISATION AU CHARGEMENT
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Vérifier si déjà connecté
    checkIfAlreadyLoggedIn();
    
    // Pré-remplir l'email en développement
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        document.getElementById('email').value = ADMIN_CREDENTIALS.email;
        document.getElementById('password').focus();
    }
    
    // Focus sur le premier champ vide
    if (!document.getElementById('email').value) {
        document.getElementById('email').focus();
    }
});

// ============================================
// AMÉLIORATIONS UX
// ============================================

// Entrée pour soumettre le formulaire
document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && document.activeElement.id === 'password') {
        document.getElementById('loginForm').requestSubmit();
    }
});

// Effet visuel sur les champs
document.querySelectorAll('input').forEach(input => {
    input.addEventListener('blur', function() {
        if (this.value.trim()) {
            this.style.borderColor = '#2ecc71';
        }
    });
    
    input.addEventListener('focus', function() {
        this.style.borderColor = '#3498db';
    });
});