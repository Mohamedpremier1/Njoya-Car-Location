// GESTION DES ÉTAPES DU FORMULAIRE
function changerEtape(numeroEtape) {
    // Masquer toutes les étapes
    document.querySelectorAll('.etape-content').forEach(etape => {
        etape.classList.remove('active');
    });
    
    // Afficher l'étape demandée
    document.getElementById(`etape${numeroEtape}`).classList.add('active');
    
    // Mettre à jour l'indicateur
    document.querySelectorAll('.etape').forEach(etape => {
        etape.classList.remove('active');
    });
    document.querySelector(`.etape[data-etape="${numeroEtape}"]`).classList.add('active');
    
    // Mettre à jour le récapitulatif si on est à l'étape 3
    if (numeroEtape === 3) {
        mettreAJourRecap();
    }
}

// MISE À JOUR DU RÉCAPITULATIF
function mettreAJourRecap() {
    // Récupérer les valeurs du formulaire
    const prenom = document.getElementById('prenom').value || 'Non renseigné';
    const nom = document.getElementById('nom').value || 'Non renseigné';
    const email = document.getElementById('email').value || 'Non renseigné';
    const telephone = document.getElementById('telephone').value || 'Non renseigné';
    
    const typeCompte = document.querySelector('input[name="typeCompte"]:checked').value;
    const permis = document.getElementById('permis').value || 'Non renseigné';
    
    // Mettre à jour l'affichage
    document.getElementById('recapNom').textContent = `${prenom} ${nom}`;
    document.getElementById('recapEmail').textContent = email;
    document.getElementById('recapTel').textContent = telephone;
    document.getElementById('recapType').textContent = 
        typeCompte === 'particulier' ? 'Particulier' : 'Professionnel';
    document.getElementById('recapPermis').textContent = 
        permis === 'B' ? 'Permis B (Voiture)' :
        permis === 'A' ? 'Permis A (Moto)' :
        permis === 'B+E' ? 'Permis B+E (Remorque)' :
        permis === 'C' ? 'Permis C (Poids lourd)' :
        permis === 'A+B' ? 'Permis A et B' : permis;
}

// VÉRIFICATION DE LA FORCE DU MOT DE PASSE
document.getElementById('password').addEventListener('input', function() {
    const password = this.value;
    const strengthBar = document.querySelector('.strength-bar');
    const strengthText = document.querySelector('.strength-text');
    
    let strength = 0;
    let color = '#e74c3c';
    let text = 'Faible';
    
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    
    switch(strength) {
        case 1:
            color = '#e74c3c';
            text = 'Faible';
            break;
        case 2:
            color = '#f39c12';
            text = 'Moyen';
            break;
        case 3:
            color = '#3498db';
            text = 'Bon';
            break;
        case 4:
            color = '#2ecc71';
            text = 'Fort';
            break;
    }
    
    strengthBar.style.setProperty('--strength-color', color);
    strengthBar.querySelector('::after').style.width = `${strength * 25}%`;
    strengthBar.querySelector('::after').style.backgroundColor = color;
    strengthText.textContent = text;
    strengthText.style.color = color;
});

// VÉRIFICATION DE LA CONFIRMATION DU MOT DE PASSE
document.getElementById('confirmPassword').addEventListener('input', function() {
    const password = document.getElementById('password').value;
    const confirm = this.value;
    
    if (confirm && password !== confirm) {
        this.style.borderColor = '#e74c3c';
        this.style.boxShadow = '0 0 0 3px rgba(231, 76, 60, 0.1)';
    } else {
        this.style.borderColor = '#2ecc71';
        this.style.boxShadow = '0 0 0 3px rgba(46, 204, 113, 0.1)';
    }
});

// GESTION DE LA SOUMISSION DU FORMULAIRE
document.getElementById('inscriptionForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Vérifier les champs obligatoires
    const requiredFields = ['prenom', 'nom', 'email', 'telephone', 'password', 'confirmPassword', 'permis'];
    let isValid = true;
    
    requiredFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (!field.value.trim()) {
            field.style.borderColor = '#e74c3c';
            isValid = false;
        }
    });
    
    // Vérifier les mots de passe
    const password = document.getElementById('password').value;
    const confirm = document.getElementById('confirmPassword').value;
    
    if (password !== confirm) {
        alert('❌ Les mots de passe ne correspondent pas.');
        return;
    }
    
    // Vérifier les conditions
    if (!document.getElementById('conditions').checked) {
        alert('⚠️ Vous devez accepter les conditions générales.');
        return;
    }
    
    if (!isValid) {
        alert('⚠️ Veuillez remplir tous les champs obligatoires (*).');
        return;
    }
    
    // Simuler l'envoi des données
    const formData = {
        prenom: document.getElementById('prenom').value,
        nom: document.getElementById('nom').value,
        email: document.getElementById('email').value,
        telephone: document.getElementById('telephone').value,
        typeCompte: document.querySelector('input[name="typeCompte"]:checked').value,
        permis: document.getElementById('permis').value,
        preferences: Array.from(document.querySelectorAll('input[name="preferences"]:checked'))
            .map(cb => cb.value)
    };
    
    console.log('Données à envoyer:', formData);
    
    // Animation de succès
    const submitBtn = document.querySelector('.btn-submit');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Création en cours...';
    submitBtn.disabled = true;
    
    // Simuler un appel API
    setTimeout(() => {
        submitBtn.innerHTML = '<i class="fas fa-check"></i> Compte créé !';
        submitBtn.style.background = '#2ecc71';
        
        // Redirection après 2 secondes
        setTimeout(() => {
            alert(`🎉 Félicitations ${formData.prenom} !\n\nVotre compte a été créé avec succès.\nUn email de confirmation vous a été envoyé à ${formData.email}.`);
            window.location.href = 'index.html';
        }, 2000);
    }, 1500);
});

// DATE DE NAISSANCE : Limiter aux adultes (18+)
document.getElementById('naissance').max = new Date(new Date().setFullYear(new Date().getFullYear() - 18))
    .toISOString().split('T')[0];

// LIEN DANS LE HEADER
document.querySelector('.logo a').addEventListener('click', function(e) {
    e.preventDefault();
    window.location.href = 'mhd.html';
});

// INITIALISATION
document.addEventListener('DOMContentLoaded', function() {
    console.log('Page d\'inscription chargée');
    
    // Pré-remplir la date de naissance maximale (18 ans)
    const naissanceInput = document.getElementById('naissance');
    const maxDate = new Date();
    maxDate.setFullYear(maxDate.getFullYear() - 18);
    naissanceInput.max = maxDate.toISOString().split('T')[0];
});