// DONNÉES COMPLÈTES DES VÉHICULES
// DONNÉES COMPLÈTES DES VÉHICULES
const vehicules = [
    {
        id: 1,
        nom: "Peugeot 208",
        type: "Voiture",
        categorie: "Location",
        prix: 45,
        prixAffichage: "45€/jour",
        annee: "2022",
        km: "15 000 km",
        carburant: "Essence",
        couleur: "Blanc nacré",
        transmission: "Manuelle",
        places: "5 personnes",
        portes: "5 portes",
        puissance: "100 ch",
        description: "La Peugeot 208 est une citadine compacte et économique, parfaite pour la ville comme pour la route. Avec son design moderne et ses équipements de dernière génération, elle allie confort et praticité.",
        equipements: [
            "Climatisation automatique",
            "Système audio Bluetooth",
            "Caméra de recul",
            "Régulateur de vitesse",
            "GPS intégré",
            "Aide au stationnement",
            "Toit ouvrant panoramique"
        ],
        images: [
            "https://images.unsplash.com/photo-1553440569-bcc63803a83d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1555212697-194d092e3b8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
        ]
    },
    {
        id: 2,
        nom: "Mercedes Classe A",
        type: "Voiture",
        categorie: "Location",
        prix: 85,
        prixAffichage: "85€/jour",
        annee: "2023",
        km: "8 000 km",
        carburant: "Diesel",
        couleur: "Noir métallisé",
        transmission: "Automatique",
        places: "5 personnes",
        portes: "5 portes",
        puissance: "150 ch",
        description: "La Mercedes Classe A incarne le luxe et le confort allemand. Avec son intérieur premium, ses technologies avancées et ses performances exceptionnelles, elle offre une expérience de conduite unique.",
        equipements: [
            "Climatisation bi-zone",
            "Écran tactile 10,25 pouces",
            "Sièges chauffants/massants",
            "Assistance conduite semi-autonome",
            "Système audio haut de gamme",
            "Phones à LED matriciels",
            "Toit panoramique"
        ],
        images: [
            "https://images.unsplash.com/photo-1563720223485-8d6d5c4c0d7a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1553440569-bcc63803a83d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1555212697-194d092e3b8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
        ]
    },
    {
        id: 3,
        nom: "BMW X5",
        type: "SUV",
        categorie: "Vente",
        prix: 52000,
        prixAffichage: "52 000€",
        annee: "2021",
        km: "30 000 km",
        carburant: "Hybride",
        couleur: "Gris anthracite",
        transmission: "Automatique",
        places: "7 personnes",
        portes: "5 portes",
        puissance: "286 ch",
        description: "Le BMW X5 est un SUV de luxe spacieux et performant. Avec sa motorisation hybride, il allie puissance et écologie. Idéal pour les familles et les longs trajets.",
        equipements: [
            "Climatisation 4 zones",
            "Écran tactile 12,3 pouces",
            "Sièges en cuir Nappa",
            "Système de son Harman Kardon",
            "Toit panoramique électrique",
            "Rétroviseurs caméra 360°",
            "Système de navigation professionnel"
        ],
        images: [
            "https://images.unsplash.com/photo-1553440569-bcc63803a83d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1555212697-194d092e3b8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
        ]
    },
    {
        id: 4,
        nom: "Yamaha MT-07",
        type: "Moto",
        categorie: "Location",
        prix: 35,
        prixAffichage: "35€/jour",
        annee: "2023",
        km: "5 000 km",
        carburant: "Essence",
        couleur: "Bleu nuit",
        transmission: "Manuelle",
        places: "2 personnes",
        portes: "-",
        puissance: "75 ch",
        description: "La Yamaha MT-07 est une moto roadster dynamique pour les passionnés. Avec son moteur bicylindre et son design agressif, elle offre sensations fortes et maniabilité exceptionnelle.",
        equipements: [
            "Tableau de bord numérique LCD",
            "Freins ABS",
            "Suspension arrière réglable",
            "Phares LED",
            "Contre-levier",
            "Protections moteur",
            "Régulateur de vitesse"
        ],
        images: [
            "https://images.unsplash.com/photo-1558981285-6f0c94958bb6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1580273916550-e323be2ae537?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
        ]
    },
    {
        id: 5,
        nom: "Renault Zoé",
        type: "Voiture",
        categorie: "Vente",
        prix: 28500,
        prixAffichage: "28 500€",
        annee: "2022",
        km: "12 000 km",
        carburant: "Électrique",
        couleur: "Rouge vif",
        transmission: "Automatique",
        places: "5 personnes",
        portes: "5 portes",
        puissance: "135 ch",
        description: "La Renault Zoé 100% électrique offre une autonomie de 380km. Silencieuse, économique et écologique, elle est parfaite pour la ville et les trajets du quotidien.",
        equipements: [
            "Batterie 52 kWh",
            "Autonomie 380 km",
            "Charge rapide compatible",
            "Écran tactile 9,3 pouces",
            "Climatisation intelligente",
            "Freinage régénératif",
            "Application connectée"
        ],
        images: [
            "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1553440569-bcc63803a83d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1555212697-194d092e3b8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
        ]
    },
    {
        id: 6,
        nom: "Ford Transit",
        type: "Utilitaire",
        categorie: "Location",
        prix: 65,
        prixAffichage: "65€/jour",
        annee: "2021",
        km: "45 000 km",
        carburant: "Diesel",
        couleur: "Blanc",
        transmission: "Manuelle",
        places: "3 personnes",
        portes: "3 portes",
        puissance: "130 ch",
        description: "Le Ford Transit est un utilitaire robuste et spacieux, idéal pour les professionnels, les artisans et les déménagements. Grand volume de chargement et consommation raisonnable.",
        equipements: [
            "Volume utile 8,3 m³",
            "Hayon arrière électrique",
            "Climatisation cabine",
            "Caméra de recul",
            "Limiteur de vitesse",
            "Pack confort conducteur",
            "Peinture métallisée"
        ],
        images: [
            "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1553440569-bcc63803a83d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1555212697-194d092e3b8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
        ]
    }
];
// FONCTION DE FILTRAGE
function filtrerVehicules(categorie) {
    // Mettre à jour les boutons actifs
    document.querySelectorAll('.filtre-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Récupérer toutes les cartes
    const cartes = document.querySelectorAll('.vehicule-card');
    
    // Afficher/masquer selon la catégorie
    cartes.forEach(carte => {
        switch(categorie) {
            case 'Tous':
                carte.style.display = 'block';
                break;
            case 'Location':
                carte.style.display = carte.dataset.categorie === 'Location' ? 'block' : 'none';
                break;
            case 'Vente':
                carte.style.display = carte.dataset.categorie === 'Vente' ? 'block' : 'none';
                break;
            case 'Voitures':
                carte.style.display = (carte.dataset.type === 'Voiture' || carte.dataset.type === 'SUV') ? 'block' : 'none';
                break;
            case 'Motos':
                carte.style.display = carte.dataset.type === 'Moto' ? 'block' : 'none';
                break;
            default:
                carte.style.display = 'block';
        }
    });
}

// FONCTION DE RÉSERVATION/ACHAT
function reserverVehicule(id) {
    const vehicule = vehicules.find(v => v.id === id);
    const action = vehicule.categorie === 'Location' ? 'louer' : 'acheter';
    
    const message = `🎉 Excellent choix !

Vous souhaitez ${action} :
${vehicule.nom}

Détails :
• Prix : ${vehicule.prix}
• Année : ${vehicule.annee}
• Kilométrage : ${vehicule.km}
• Carburant : ${vehicule.carburant}

${vehicule.description}

Un conseiller vous contactera dans les 24h pour finaliser ${action === 'louer' ? 'la réservation' : 'l\'achat'}.`;

    alert(message);
}

// FONCTION VOIR DÉTAILS
function voirDetails(id) {
    const vehicule = vehicules.find(v => v.id === id);
    
    const message = `🔍 **DÉTAILS COMPLETS**

**${vehicule.nom}**

**Informations techniques :**
• Catégorie : ${vehicule.categorie}
• Type : ${vehicule.type}
• Année : ${vehicule.annee}
• Kilométrage : ${vehicule.km}
• Carburant : ${vehicule.carburant}

**Tarif :**
${vehicule.prix}

**Description :**
${vehicule.description}

**Options disponibles :**
• Assurance tous risques
• Conducteur supplémentaire
• Sièges bébé (sur demande)
• Navigation GPS

**Pour réserver ou essayer ce véhicule :**
Contactez-nous au 6 90 65 76 28 ou via le formulaire de contact.`;

    alert(message);
}

// FONCTION POUR LE FORMULAIRE D'INSCRIPTION
function changerEtape(numeroEtape) {
    window.location.href = 'inscription.html';
}

// GESTION DU FORMULAIRE DE CONTACT
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('✅ Merci ! Votre message a été envoyé.\nNous vous répondrons dans les 24h.');
            this.reset();
        });
    }
    
    // RECHERCHE
    const searchBtn = document.querySelector('.search-bar button');
    if (searchBtn) {
        searchBtn.addEventListener('click', function() {
            const recherche = document.querySelector('.search-bar input').value.toLowerCase();
            
            if (recherche) {
                const cartes = document.querySelectorAll('.vehicule-card');
                let trouve = false;
                
                cartes.forEach(carte => {
                    const nom = carte.querySelector('h3').textContent.toLowerCase();
                    const desc = carte.querySelector('.vehicule-desc').textContent.toLowerCase();
                    
                    if (nom.includes(recherche) || desc.includes(recherche)) {
                        carte.style.display = 'block';
                        trouve = true;
                    } else {
                        carte.style.display = 'none';
                    }
                });
                
                if (trouve) {
                    document.querySelector('.vehicules-section').scrollIntoView({ behavior: 'smooth' });
                } else {
                    alert('🔍 Aucun véhicule ne correspond à votre recherche.');
                    cartes.forEach(carte => carte.style.display = 'block');
                }
            }
        });
    }
    
    // SMOOTH SCROLL
    document.querySelectorAll('nav a').forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                document.querySelector(targetId).scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    // ENTER POUR LA RECHERCHE
    const searchInput = document.querySelector('.search-bar input');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                document.querySelector('.search-bar button').click();
            }
        });
    }
});

// FONCTION POUR LES ÉTAPES DU FORMULAIRE D'INSCRIPTION
function changerEtape(numeroEtape) {
    // Cette fonction ne fait que rediriger vers la page d'inscription
    // car le formulaire multi-étapes est sur inscription.html
    
    if (numeroEtape === 2 || numeroEtape === 3) {
        window.location.href = 'inscription.html';
    } else {
        // Si on est déjà sur inscription.html, cette partie ne s'exécutera pas
        console.log('Redirection vers la page d\'inscription');
    }
}

// Vérifier si on est sur la page d'inscription
if (window.location.pathname.includes('inscription.html')) {
    // Redéfinir la fonction pour le formulaire multi-étapes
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
    }
}