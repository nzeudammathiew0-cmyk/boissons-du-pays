// État global de l'application
const appState = {
    currentPage: 'auth',
    currentUser: null,
    selectedPackage: null,
    selectedBus: null,
    currentBooking: null,
    registeredUsers: [
        // Utilisateur de test pour faciliter les tests
        { name: "Test User", email: "test@test.com", phone: "123456789" }
    ],
    isLogin: false
};

// Données des bus
const busData = {
    classic: [
        {
            id: 1,
            name: "Noblesse Classic 1",
            type: "Bus Standard",
            price: 7000,
            image: "https://images.unsplash.com/photo-1644322681422-ef9c29d6c461?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB0b3VyJTIwYnVzfGVufDF8fHx8MTc1Nzg1ODU1Mnww&ixlib=rb-4.1.0&q=80&w=1080",
            features: ["45 Places", "Climatisation", "WiFi Gratuit", "Collation"],
            schedules: [
                { time: "06:00", status: "available" },
                { time: "10:00", status: "few-seats" },
                { time: "14:00", status: "available" },
                { time: "18:00", status: "full" }
            ]
        },
        {
            id: 2,
            name: "Noblesse Classic 2",
            type: "Bus Standard",
            price: 7000,
            image: "https://images.unsplash.com/photo-1592849459739-88338d226baa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGFydGVyJTIwYnVzJTIwZXh0ZXJpb3J8ZW58MXx8fHwxNzU3ODU4NTU2fDA&ixlib=rb-4.1.0&q=80&w=1080",
            features: ["45 Places", "Climatisation", "WiFi Gratuit", "Collation"],
            schedules: [
                { time: "07:00", status: "available" },
                { time: "11:00", status: "available" },
                { time: "15:00", status: "few-seats" },
                { time: "19:00", status: "available" }
            ]
        },
        {
            id: 5,
            name: "Noblesse Classic 3",
            type: "Bus Standard",
            price: 7000,
            image: "https://images.unsplash.com/photo-1722791438165-be7cf02adad7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXMlMjB0cmFuc3BvcnQlMjB0cmF2ZWx8ZW58MXx8fHwxNzU3ODU4NTYwfDA&ixlib=rb-4.1.0&q=80&w=1080",
            features: ["45 Places", "Climatisation", "WiFi Gratuit", "Collation"],
            schedules: [
                { time: "08:00", status: "available" },
                { time: "12:00", status: "available" },
                { time: "16:00", status: "few-seats" },
                { time: "20:00", status: "available" }
            ]
        },
        {
            id: 6,
            name: "Noblesse Classic 4",
            type: "Bus Standard",
            price: 7000,
            image: "https://images.unsplash.com/photo-1675641372870-be34b6bfd0c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjb2FjaCUyMGJ1c3xlbnwxfHx8fDE3NTc4NTgwMTB8MA&ixlib=rb-4.1.0&q=80&w=1080",
            features: ["45 Places", "Climatisation", "WiFi Gratuit", "Collation"],
            schedules: [
                { time: "09:00", status: "available" },
                { time: "13:00", status: "available" },
                { time: "17:00", status: "available" },
                { time: "21:00", status: "few-seats" }
            ]
        }
    ],
    prestige: [
        {
            id: 3,
            name: "Noblesse VIP 1",
            type: "Bus VIP",
            price: 10000,
            image: "https://images.unsplash.com/photo-1705775287890-04a6b572aee2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBidXMlMjB0cmFuc3BvcnR8ZW58MXx8fHwxNzU3ODAyMjk5fDA&ixlib=rb-4.1.0&q=80&w=1080",
            features: ["30 Places VIP", "Sièges Inclinables", "Écran Individuel", "Repas Premium", "WiFi Haut Débit"],
            schedules: [
                { time: "06:30", status: "available" },
                { time: "10:30", status: "available" },
                { time: "14:30", status: "few-seats" },
                { time: "18:30", status: "available" }
            ]
        },
        {
            id: 4,
            name: "Noblesse VIP 2",
            type: "Bus VIP",
            price: 10000,
            image: "https://images.unsplash.com/photo-1664987494952-819d234a1f41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBidXMlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NTc4NTc4NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
            features: ["30 Places VIP", "Sièges Inclinables", "Écran Individuel", "Repas Premium", "WiFi Haut Débit"],
            schedules: [
                { time: "08:00", status: "available" },
                { time: "12:00", status: "available" },
                { time: "16:00", status: "available" },
                { time: "20:00", status: "few-seats" }
            ]
        }
    ]
};

// Utilitaires
function log(message, data = null) {
    console.log(`[NOBLESSE VOYAGE] ${message}`, data || '');
}

function showPage(pageId) {
    log(`Affichage de la page: ${pageId}`);
    
    // Masquer toutes les pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    // Afficher la page demandée
    const targetPage = document.getElementById(pageId + 'Page');
    if (targetPage) {
        targetPage.classList.add('active');
        appState.currentPage = pageId;
        log(`Page ${pageId} activée avec succès`);
    } else {
        log(`ERREUR: Page ${pageId} non trouvée`);
        return;
    }
    
    // Gérer l'affichage du header
    const appHeader = document.getElementById('appHeader');
    
    if (pageId === 'auth') {
        if (appHeader) appHeader.style.display = 'none';
    } else {
        if (appHeader && appState.currentUser) {
            appHeader.style.display = 'block';
        }
    }
}

function showMessage(message, type) {
    log(`Message ${type}: ${message}`);
    
    const errorDiv = document.getElementById('errorMessage');
    const successDiv = document.getElementById('successMessage');
    
    if (!errorDiv || !successDiv) {
        log('ERREUR: Éléments de message non trouvés');
        return;
    }
    
    // Masquer tous les messages
    errorDiv.style.display = 'none';
    successDiv.style.display = 'none';
    
    // Afficher le bon message
    if (type === 'error') {
        errorDiv.textContent = message;
        errorDiv.style.display = 'block';
    } else if (type === 'success') {
        successDiv.textContent = message;
        successDiv.style.display = 'block';
    }
    
    // Auto-hide après 5 secondes
    setTimeout(() => {
        if (errorDiv) errorDiv.style.display = 'none';
        if (successDiv) successDiv.style.display = 'none';
    }, 5000);
}

function clearMessages() {
    const errorDiv = document.getElementById('errorMessage');
    const successDiv = document.getElementById('successMessage');
    if (errorDiv) errorDiv.style.display = 'none';
    if (successDiv) successDiv.style.display = 'none';
}

function generateTicketCode() {
    return 'NV' + Date.now().toString().slice(-8) + Math.random().toString(36).substr(2, 3).toUpperCase();
}

function formatPrice(price) {
    return new Intl.NumberFormat('fr-FR').format(price) + ' FCFA';
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePhone(phone) {
    const phoneRegex = /^[+]?[\d\s\-()]{8,}$/;
    return phoneRegex.test(phone);
}

// Gestion de l'authentification
function initAuth() {
    log('Initialisation du système d\'authentification');
    
    const authForm = document.getElementById('authForm');
    const authToggleBtn = document.getElementById('authToggleBtn');
    
    if (!authForm || !authToggleBtn) {
        log('ERREUR: Éléments d\'authentification non trouvés');
        return;
    }
    
    // Toggle entre inscription et connexion
    authToggleBtn.addEventListener('click', function(e) {
        e.preventDefault();
        toggleAuthMode();
    });

    // Soumission du formulaire
    authForm.addEventListener('submit', function(e) {
        e.preventDefault();
        handleAuthSubmit(e);
    });
    
    log('Système d\'authentification initialisé avec succès');
}

function toggleAuthMode() {
    appState.isLogin = !appState.isLogin;
    clearMessages();
    
    log(`Basculement vers mode: ${appState.isLogin ? 'connexion' : 'inscription'}`);
    
    const authTitle = document.getElementById('authTitle');
    const authSubmitBtn = document.getElementById('authSubmitBtn');
    const authToggleText = document.getElementById('authToggleText');
    const authToggleBtn = document.getElementById('authToggleBtn');
    const nameField = document.getElementById('nameField');
    const phoneField = document.getElementById('phoneField');
    const passwordField = document.getElementById('passwordField');
    
    if (!authTitle || !authSubmitBtn || !authToggleText || !authToggleBtn || 
        !nameField || !phoneField || !passwordField) {
        log('ERREUR: Éléments de toggle non trouvés');
        return;
    }
    
    if (appState.isLogin) {
        // Mode connexion
        authTitle.textContent = 'Connexion';
        authSubmitBtn.innerHTML = '<span>Se connecter</span>';
        authToggleText.textContent = 'Pas encore de compte ?';
        authToggleBtn.textContent = 'S\'inscrire';
        nameField.style.display = 'none';
        phoneField.style.display = 'none';
        passwordField.style.display = 'block';
        
        // Retirer l'attribut required des champs cachés
        const nameInput = document.getElementById('name');
        const phoneInput = document.getElementById('phone');
        const passwordInput = document.getElementById('password');
        
        if (nameInput) nameInput.removeAttribute('required');
        if (phoneInput) phoneInput.removeAttribute('required');
        if (passwordInput) passwordInput.setAttribute('required', 'required');
        
    } else {
        // Mode inscription
        authTitle.textContent = 'Inscription';
        authSubmitBtn.innerHTML = '<span>S\'inscrire</span>';
        authToggleText.textContent = 'Déjà un compte ?';
        authToggleBtn.textContent = 'Se connecter';
        nameField.style.display = 'block';
        phoneField.style.display = 'block';
        passwordField.style.display = 'none';
        
        // Ajouter l'attribut required aux champs visibles
        const nameInput = document.getElementById('name');
        const phoneInput = document.getElementById('phone');
        const passwordInput = document.getElementById('password');
        
        if (nameInput) nameInput.setAttribute('required', 'required');
        if (phoneInput) phoneInput.setAttribute('required', 'required');
        if (passwordInput) passwordInput.removeAttribute('required');
    }
    
    // Réinitialiser le formulaire
    const authForm = document.getElementById('authForm');
    if (authForm) authForm.reset();
}

function handleAuthSubmit(e) {
    log('Soumission du formulaire d\'authentification');
    clearMessages();
    
    const formData = new FormData(e.target);
    const email = formData.get('email');
    const name = formData.get('name');
    const phone = formData.get('phone');
    const password = formData.get('password');
    
    log('Données du formulaire:', { email, name, phone, hasPassword: !!password });
    
    // Validation de base
    if (!email || !validateEmail(email)) {
        showMessage('Veuillez saisir une adresse email valide.', 'error');
        return;
    }
    
    if (appState.isLogin) {
        handleLogin(email, password);
    } else {
        handleRegistration(name, email, phone);
    }
}

function handleLogin(email, password) {
    log(`Tentative de connexion pour: ${email}`);
    
    if (!password) {
        showMessage('Veuillez saisir votre mot de passe.', 'error');
        return;
    }
    
    // Vérifier si l'utilisateur existe
    const existingUser = appState.registeredUsers.find(user => user.email === email);
    
    if (!existingUser) {
        log('Utilisateur non trouvé');
        showMessage('Aucun compte trouvé avec cette adresse email. Veuillez vous inscrire d\'abord.', 'error');
        return;
    }
    
    // Connexion réussie
    appState.currentUser = existingUser;
    log('Connexion réussie:', existingUser);
    
    // Mettre à jour le nom d'utilisateur dans la page de bienvenue
    const welcomeUserName = document.getElementById('welcomeUserName');
    if (welcomeUserName) {
        welcomeUserName.textContent = existingUser.name;
    }
    
    showMessage('Connexion réussie ! Redirection...', 'success');
    
    setTimeout(() => {
        showPage('welcome');
        startWelcomeAnimation();
    }, 1500);
}

function handleRegistration(name, email, phone) {
    log(`Tentative d'inscription pour: ${email}`);
    
    // Validation des champs
    if (!name || name.trim().length < 2) {
        showMessage('Veuillez saisir un nom valide (au moins 2 caractères).', 'error');
        return;
    }
    
    if (!phone || !validatePhone(phone)) {
        showMessage('Veuillez saisir un numéro de téléphone valide.', 'error');
        return;
    }
    
    // Vérifier si l'utilisateur existe déjà
    const existingUser = appState.registeredUsers.find(user => user.email === email);
    
    if (existingUser) {
        log('Utilisateur déjà existant');
        showMessage('Un compte existe déjà avec cette adresse email.', 'error');
        return;
    }
    
    // Créer le nouvel utilisateur
    const newUser = { 
        name: name.trim(), 
        email: email.toLowerCase().trim(), 
        phone: phone.trim() 
    };
    
    appState.registeredUsers.push(newUser);
    log('Nouvel utilisateur créé:', newUser);
    
    showMessage('Inscription réussie ! Vous pouvez maintenant vous connecter.', 'success');
    
    // Basculer automatiquement vers le mode connexion après 2 secondes
    setTimeout(() => {
        if (!appState.isLogin) {
            toggleAuthMode();
        }
        // Pré-remplir l'email
        const emailInput = document.getElementById('email');
        if (emailInput) {
            emailInput.value = email;
        }
    }, 2000);
}

// Gestion de la page de bienvenue
function initWelcome() {
    log('Initialisation de la page de bienvenue');
    
    const welcomeContinueBtn = document.getElementById('welcomeContinueBtn');
    
    if (!welcomeContinueBtn) {
        log('ERREUR: Bouton de continuation non trouvé');
        return;
    }
    
    welcomeContinueBtn.addEventListener('click', function() {
        log('Clic sur le bouton continuer');
        showPage('agency');
    });
    
    log('Page de bienvenue initialisée avec succès');
}

function startWelcomeAnimation() {
    log('Démarrage de l\'animation de bienvenue');
    
    const curtainLeft = document.querySelector('.curtain-left');
    const curtainRight = document.querySelector('.curtain-right');
    const welcomeContent = document.querySelector('.welcome-content');
    
    if (!curtainLeft || !curtainRight || !welcomeContent) {
        log('ERREUR: Éléments d\'animation non trouvés');
        return;
    }
    
    // Démarrer l'animation des rideaux après 1 seconde
    setTimeout(() => {
        curtainLeft.classList.add('open');
        curtainRight.classList.add('open');
        
        // Afficher le contenu après que les rideaux s'ouvrent
        setTimeout(() => {
            welcomeContent.classList.add('visible');
        }, 1500);
    }, 1000);
}

// Gestion de la page agence
function selectPackage(packageType) {
    log(`Sélection du package: ${packageType}`);
    appState.selectedPackage = packageType;
    showPage('busListing');
    loadBusListing();
}

// Gestion de la page listing des bus
function initBusListing() {
    log('Initialisation de la page listing des bus');
    
    const backBtn = document.getElementById('busListingBackBtn');
    
    if (!backBtn) {
        log('ERREUR: Bouton retour non trouvé');
        return;
    }
    
    backBtn.addEventListener('click', function() {
        log('Retour vers la page agence');
        showPage('agency');
    });
    
    log('Page listing des bus initialisée avec succès');
}

function loadBusListing() {
    log('Chargement de la liste des bus');
    
    const packageTitle = document.getElementById('packageTitle');
    const busGrid = document.getElementById('busGrid');
    
    if (!packageTitle || !busGrid) {
        log('ERREUR: Éléments de listing non trouvés');
        return;
    }
    
    const titleText = appState.selectedPackage === 'classic' ? 'Bus Classiques Disponibles' : 'Bus VIP Disponibles';
    packageTitle.textContent = titleText;
    
    const buses = busData[appState.selectedPackage] || [];
    log(`Chargement de ${buses.length} bus`);
    
    busGrid.innerHTML = '';
    
    buses.forEach(bus => {
        const busCard = createBusCard(bus);
        busGrid.appendChild(busCard);
    });
}

function createBusCard(bus) {
    const card = document.createElement('div');
    card.className = 'bus-card';
    
    // Ajouter un gestionnaire d'événement de clic direct sur la carte
    card.addEventListener('click', function() {
        selectBusForBooking(bus);
    });
    
    card.innerHTML = `
        <img src="${bus.image}" alt="${bus.name}" class="bus-image" onerror="this.src='https://via.placeholder.com/600x220/2563eb/ffffff?text=Bus+Image'">
        <div class="bus-info">
            <div class="bus-header">
                <div>
                    <div class="bus-name">${bus.name}</div>
                    <div class="bus-type">${bus.type}</div>
                </div>
                <div class="bus-price">${formatPrice(bus.price)}</div>
            </div>
            
            <div class="bus-features">
                ${bus.features.map(feature => `<span class="feature-tag">${feature}</span>`).join('')}
            </div>
            
            <div class="bus-schedules">
                <h4>Horaires disponibles</h4>
                <div class="schedule-grid">
                    ${bus.schedules.map(schedule => `
                        <div class="schedule-item ${schedule.status}" onclick="event.stopPropagation(); selectSchedule('${bus.id}', '${schedule.time}', '${schedule.status}')">
                            ${schedule.time}
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
    
    return card;
}

function selectBusForBooking(bus) {
    log(`Sélection du bus: ${bus.name}`);
    
    // Sélectionner automatiquement le premier horaire disponible
    const availableSchedule = bus.schedules.find(schedule => schedule.status === 'available' || schedule.status === 'few-seats');
    
    if (!availableSchedule) {
        showMessage('Aucun horaire disponible pour ce bus. Veuillez choisir un autre bus.', 'error');
        return;
    }
    
    appState.selectedBus = { ...bus, selectedTime: availableSchedule.time };
    showPage('payment');
    loadPaymentPage();
}

function selectSchedule(busId, time, status) {
    if (status === 'full') {
        showMessage('Cet horaire est complet. Veuillez choisir un autre horaire.', 'error');
        return;
    }
    
    log(`Sélection horaire: ${time} pour bus ${busId}`);
    
    const bus = [...busData.classic, ...busData.prestige].find(b => b.id == busId);
    if (bus) {
        appState.selectedBus = { ...bus, selectedTime: time };
        showPage('payment');
        loadPaymentPage();
    }
}

// Gestion de la page de paiement
function initPayment() {
    log('Initialisation de la page de paiement');
    
    const backBtn = document.getElementById('paymentBackBtn');
    const paymentForm = document.getElementById('paymentForm');
    
    if (!backBtn || !paymentForm) {
        log('ERREUR: Éléments de paiement non trouvés');
        return;
    }
    
    backBtn.addEventListener('click', function() {
        log('Retour vers la liste des bus');
        showPage('busListing');
    });
    
    paymentForm.addEventListener('submit', function(e) {
        e.preventDefault();
        processPayment();
    });
    
    log('Page de paiement initialisée avec succès');
}

function loadPaymentPage() {
    log('Chargement de la page de paiement');
    
    const summaryDiv = document.getElementById('bookingSummary');
    const bus = appState.selectedBus;
    
    if (!summaryDiv || !bus) {
        log('ERREUR: Éléments de paiement non trouvés');
        return;
    }
    
    const selectedTime = bus.selectedTime || bus.schedules[0].time;
    const currentDate = new Date().toLocaleDateString('fr-FR');
    
    summaryDiv.innerHTML = `
        <div class="summary-item">
            <span>Bus sélectionné:</span>
            <span>${bus.name}</span>
        </div>
        <div class="summary-item">
            <span>Type:</span>
            <span>${bus.type}</span>
        </div>
        <div class="summary-item">
            <span>Trajet:</span>
            <span>Douala → Bangangté</span>
        </div>
        <div class="summary-item">
            <span>Date:</span>
            <span>${currentDate}</span>
        </div>
        <div class="summary-item">
            <span>Heure:</span>
            <span>${selectedTime}</span>
        </div>
        <div class="summary-item">
            <span>Passager:</span>
            <span>${appState.currentUser.name}</span>
        </div>
        <div class="summary-item total">
            <span>Total:</span>
            <span>${formatPrice(bus.price)}</span>
        </div>
    `;
}

function processPayment() {
    log('Traitement du paiement');
    
    const paymentBtn = document.querySelector('.payment-btn');
    if (!paymentBtn) {
        log('ERREUR: Bouton de paiement non trouvé');
        return;
    }
    
    const originalText = paymentBtn.innerHTML;
    
    // Simulation du traitement du paiement
    paymentBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>Traitement en cours...</span>';
    paymentBtn.disabled = true;
    
    const bus = appState.selectedBus;
    const selectedTime = bus.selectedTime || bus.schedules[0].time;
    const currentDate = new Date().toLocaleDateString('fr-FR');
    
    const booking = {
        id: Date.now().toString(),
        user: appState.currentUser,
        bus: bus,
        route: 'Douala → Bangangté',
        date: currentDate,
        time: selectedTime,
        price: bus.price,
        ticketCode: generateTicketCode()
    };
    
    appState.currentBooking = booking;
    log('Réservation créée:', booking);
    
    // Simulation d'un délai de traitement
    setTimeout(() => {
        paymentBtn.innerHTML = originalText;
        paymentBtn.disabled = false;
        showPage('ticket');
        loadTicketPage();
    }, 2500);
}

// Gestion de la page ticket
function initTicket() {
    log('Initialisation de la page ticket');
    
    const downloadBtn = document.getElementById('downloadTicketBtn');
    const newBookingBtn = document.getElementById('newBookingBtn');
    
    if (!downloadBtn || !newBookingBtn) {
        log('ERREUR: Boutons de ticket non trouvés');
        return;
    }
    
    downloadBtn.addEventListener('click', function() {
        downloadTicket();
    });
    
    newBookingBtn.addEventListener('click', function() {
        log('Nouvelle réservation');
        appState.selectedPackage = null;
        appState.selectedBus = null;
        appState.currentBooking = null;
        showPage('agency');
    });
    
    log('Page ticket initialisée avec succès');
}

function loadTicketPage() {
    log('Chargement de la page ticket');
    
    const ticketContent = document.getElementById('ticketContent');
    const booking = appState.currentBooking;
    
    if (!ticketContent || !booking) {
        log('ERREUR: Éléments de ticket non trouvés');
        return;
    }
    
    ticketContent.innerHTML = `
        <div class="ticket-header-info">
            <div class="ticket-code">${booking.ticketCode}</div>
            <p>NOBLESSE VOYAGE</p>
        </div>
        
        <div class="ticket-details">
            <div class="ticket-item">
                <div class="ticket-label">Passager</div>
                <div class="ticket-value">${booking.user.name}</div>
            </div>
            <div class="ticket-item">
                <div class="ticket-label">Email</div>
                <div class="ticket-value">${booking.user.email}</div>
            </div>
            <div class="ticket-item">
                <div class="ticket-label">Bus</div>
                <div class="ticket-value">${booking.bus.name}</div>
            </div>
            <div class="ticket-item">
                <div class="ticket-label">Type</div>
                <div class="ticket-value">${booking.bus.type}</div>
            </div>
            <div class="ticket-item">
                <div class="ticket-label">Trajet</div>
                <div class="ticket-value">${booking.route}</div>
            </div>
            <div class="ticket-item">
                <div class="ticket-label">Date</div>
                <div class="ticket-value">${booking.date}</div>
            </div>
            <div class="ticket-item">
                <div class="ticket-label">Heure</div>
                <div class="ticket-value">${booking.time}</div>
            </div>
            <div class="ticket-item">
                <div class="ticket-label">Prix</div>
                <div class="ticket-value">${formatPrice(booking.price)}</div>
            </div>
        </div>
    `;
}

function downloadTicket() {
    const booking = appState.currentBooking;
    if (!booking) return;
    
    log('Téléchargement du ticket');
    
    // Créer le contenu du ticket
    const ticketContent = `
NOBLESSE VOYAGE
Ticket de Réservation

Code: ${booking.ticketCode}
Passager: ${booking.user.name}
Email: ${booking.user.email}
Bus: ${booking.bus.name}
Type: ${booking.bus.type}
Trajet: ${booking.route}
Date: ${booking.date}
Heure: ${booking.time}
Prix: ${formatPrice(booking.price)}

Merci de voyager avec Noblesse Voyage !
Contact: WhatsApp +237123456789
    `;
    
    // Créer un blob et télécharger
    const blob = new Blob([ticketContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ticket-${booking.ticketCode}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
    showMessage('Ticket téléchargé avec succès !', 'success');
}

// Gestion des boutons de contact
function openContact(type) {
    log(`Ouverture contact: ${type}`);
    
    switch(type) {
        case 'whatsapp':
            window.open('https://wa.me/237123456789?text=Bonjour,%20je%20souhaiterais%20des%20informations%20sur%20vos%20services%20de%20transport.', '_blank');
            break;
        case 'phone':
            window.open('tel:+237123456789', '_blank');
            break;
        case 'email':
            window.open('mailto:contact@noblessevoyage.com?subject=Demande%20d\'information&body=Bonjour,%20je%20souhaiterais%20des%20informations%20sur%20vos%20services%20de%20transport.', '_blank');
            break;
    }
}

// Gestion du bouton de déconnexion
function handleLogout() {
    log('Tentative de déconnexion');
    
    if (confirm('Êtes-vous sûr de vouloir vous déconnecter ?')) {
        log('Déconnexion confirmée');
        
        appState.currentUser = null;
        appState.selectedPackage = null;
        appState.selectedBus = null;
        appState.currentBooking = null;
        appState.isLogin = false;
        
        // Reset du formulaire d'authentification
        const authForm = document.getElementById('authForm');
        if (authForm) authForm.reset();
        clearMessages();
        
        // S'assurer qu'on est en mode inscription
        if (appState.isLogin) {
            toggleAuthMode();
        }
        
        showPage('auth');
    }
}

// Gestion des erreurs globales
function handleError(error, context = '') {
    log(`ERREUR ${context}:`, error);
    console.error(`Erreur dans ${context}:`, error);
}

// Initialisation de l'application
function initApp() {
    log('=== DÉMARRAGE APPLICATION NOBLESSE VOYAGE ===');
    
    try {
        // Vérifier que les éléments principaux existent
        const requiredElements = [
            'authForm', 'authToggleBtn', 'welcomeContinueBtn', 
            'busListingBackBtn', 'paymentBackBtn', 'downloadTicketBtn', 'newBookingBtn'
        ];
        
        const missingElements = requiredElements.filter(id => !document.getElementById(id));
        if (missingElements.length > 0) {
            log('ATTENTION: Éléments manquants:', missingElements);
        }
        
        // Initialiser tous les modules
        initAuth();
        initWelcome();
        initBusListing();
        initPayment();
        initTicket();
        
        // Afficher la page d'authentification par défaut
        showPage('auth');
        
        log('=== APPLICATION INITIALISÉE AVEC SUCCÈS ===');
        
        // Message de debug pour faciliter les tests
        if (appState.registeredUsers.length > 0) {
            log('Utilisateur de test disponible:', appState.registeredUsers[0]);
        }
        
    } catch (error) {
        handleError(error, 'INITIALISATION');
        alert('Erreur lors de l\'initialisation de l\'application. Veuillez recharger la page.');
    }
}

// Gestion des erreurs globales
window.addEventListener('error', function(e) {
    handleError(e.error, 'GLOBAL');
});

// Gestion des erreurs non capturées
window.addEventListener('unhandledrejection', function(e) {
    handleError(e.reason, 'PROMISE');
});

// Lancement de l'application
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}

// Export des fonctions pour les appels depuis le HTML (onclick, etc.)
window.selectPackage = selectPackage;
window.selectSchedule = selectSchedule;
window.openContact = openContact;
window.handleLogout = handleLogout;