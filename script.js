document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================================================
    // 1. MENU MOBILE (BURGER MENU)
    // ==========================================================================
    const burgerBtn = document.getElementById("burgerBtn");
    const navMenu = document.querySelector(".nav");
    const navLinks = document.querySelectorAll(".nav-link");

    // Toggle menu
    burgerBtn.addEventListener("click", () => {
        burgerBtn.classList.toggle("active");
        navMenu.classList.toggle("active");
    });

    // Fermeture automatique du menu lors d'un clic sur un lien (très important pour l'UX mobile)
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            // Mettre à jour la classe active sur les liens
            navLinks.forEach(l => l.classList.remove("active"));
            link.classList.add("active");

            // Fermer le menu burger si ouvert
            burgerBtn.classList.remove("active");
            navMenu.classList.remove("active");
        });
    });

    // ==========================================================================
    // 2. RENDU DYNAMIQUE DU PORTFOLIO & INTERACTIVITÉ CURSEUR (Sur l'accueil)
    // ==========================================================================
    const portfolioGrid = document.getElementById("portfolioGrid");

    if (portfolioGrid && typeof projectsData !== "undefined") {
        // Vider la grille par sécurité
        portfolioGrid.innerHTML = "";

        // Générer les 6 cartes de projets dynamiquement depuis projects.js
        projectsData.forEach(project => {
            const card = document.createElement("a");
            card.href = `projet.html?id=${project.id}`;
            card.className = "project-card";
            card.setAttribute("data-category", project.category);

            card.innerHTML = `
                <div class="project-img-container">
                    <img src="${project.img}" alt="${project.name}" class="project-img" loading="lazy">
                    <div class="project-overlay">
                        <span class="project-view-btn"><i class="fa-solid fa-arrow-right-long"></i></span>
                    </div>
                    <!-- Bulle animée qui va suivre le curseur de la souris -->
                    <div class="project-tooltip">Découvrir</div>
                </div>
                <div class="project-info">
                    <span class="project-tag">${project.tag}</span>
                    <h3 class="project-name">${project.name}</h3>
                    <p class="project-desc">${project.desc}</p>
                </div>
            `;

            portfolioGrid.appendChild(card);
        });

        // ANIMATION DU CURSEUR (Bulle magnétique)
        const imgContainers = document.querySelectorAll(".project-img-container");

        imgContainers.forEach(container => {
            const tooltip = container.querySelector(".project-tooltip");

            // Écouter le mouvement de la souris à l'intérieur de l'image
            container.addEventListener("mousemove", (e) => {
                // Obtenir les coordonnées de la souris par rapport au conteneur de l'image
                const rect = container.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                // Assigner la position de la bulle avec un léger décalage pour le centrage
                tooltip.style.left = `${x}px`;
                tooltip.style.top = `${y}px`;
            });
        });

        // FILTRAGE DU PORTFOLIO (Intégration après le rendu dynamique)
        const filterButtons = document.querySelectorAll(".filter-btn");
        const projectCards = document.querySelectorAll(".project-card");

        filterButtons.forEach(button => {
            button.addEventListener("click", () => {
                filterButtons.forEach(btn => btn.classList.remove("active"));
                button.classList.add("active");

                const filterValue = button.getAttribute("data-filter");

                projectCards.forEach(card => {
                    const category = card.getAttribute("data-category");

                    if (filterValue === "all" || category === filterValue) {
                        card.classList.remove("hide");
                    } else {
                        card.classList.add("hide");
                    }
                });
            });
        });
    }

    // ==========================================================================
    // 3. PAGE DE DÉTAIL DÉDIÉE (Sur projet.html)
    // ==========================================================================
    const projectDetailGrid = document.getElementById("projectDetailGrid");

    if (projectDetailGrid && typeof projectsData !== "undefined") {
        // Récupérer l'ID du projet dans l'URL de la page (ex: projet.html?id=2)
        const urlParams = new URLSearchParams(window.location.search);
        const projectId = parseInt(urlParams.get("id"));

        // Trouver le projet correspondant dans notre base de données locale projects.js
        const project = projectsData.find(p => p.id === projectId);

        if (project) {
            // Mettre à jour dynamiquement le titre de la page de l'onglet
            document.title = `${project.name} | Maison Minimal`;

            // Rendre le contenu détaillé du projet sur la page
            projectDetailGrid.innerHTML = `
                <!-- Colonne de gauche : Image -->
                <div class="project-detail-img-wrapper">
                    <img src="${project.img}" alt="${project.name}" class="project-detail-img">
                </div>
                
                <!-- Colonne de droite : Textes et Métadonnées -->
                <div class="project-detail-info">
                    <span class="project-tag">${project.tag}</span>
                    <h1 class="project-detail-title">${project.name}</h1>
                    
                    <!-- Fiche technique du projet -->
                    <div class="project-detail-specs">
                        <div class="spec-item">
                            <span class="spec-label">Localisation</span>
                            <span class="spec-value">${project.location}</span>
                        </div>
                        <div class="spec-item">
                            <span class="spec-label">Année de livraison</span>
                            <span class="spec-value">${project.year}</span>
                        </div>
                        <div class="spec-item">
                            <span class="spec-label">Surface étudiée</span>
                            <span class="spec-value">${project.area}</span>
                        </div>
                        <div class="spec-item">
                            <span class="spec-label">Matériaux principaux</span>
                            <span class="spec-value">${project.materials}</span>
                        </div>
                    </div>
                    
                    <!-- Descriptif long -->
                    <div class="project-detail-body">
                        <p>${project.detailedDesc}</p>
                    </div>
                    
                    <a href="index.html#contact" class="btn btn-primary">Discuter d'un projet similaire</a>
                </div>
            `;
        } else {
            // Si le projet n'existe pas ou l'ID est invalide, afficher un message d'erreur propre
            projectDetailGrid.style.gridTemplateColumns = "1fr";
            projectDetailGrid.innerHTML = `
                <div style="text-align: center; padding: 5rem 0;">
                    <i class="fa-solid fa-triangle-exclamation" style="font-size: 3rem; color: var(--color-accent); margin-bottom: 1.5rem;"></i>
                    <h2 class="section-title">Projet introuvable</h2>
                    <p style="color: var(--color-text-muted); margin-bottom: 2rem;">Le projet que vous cherchez n'existe pas ou a été déplacé.</p>
                    <a href="index.html#projets" class="btn btn-primary">Retour aux réalisations</a>
                </div>
            `;
        }
    }

    // ==========================================================================
    // 4. WIDGET CALCULATEUR / ESTIMATEUR INTERACTIF (Uniquement sur l'accueil)
    // ==========================================================================
    const roomTypeSelect = document.getElementById("roomType");
    const surfaceSlider = document.getElementById("surfaceRange");
    const surfaceValLabel = document.getElementById("surfaceVal");
    const styleRadios = document.getElementsByName("styleChoice");
    
    if (roomTypeSelect && surfaceSlider) {
        const resBudget = document.getElementById("resBudget");
        const resDuree = document.getElementById("resDuree");
        const resPalette = document.getElementById("resPalette");

        const stylePalettes = {
            japandi: [
                { hex: "#f5ebe6", name: "Crème Lin" },
                { hex: "#d5bdaf", name: "Chêne Clair" },
                { hex: "#8b8c89", name: "Pierre Chaude" },
                { hex: "#2f3e46", name: "Vert Sauge Sombre" }
            ],
            chic: [
                { hex: "#ffffff", name: "Blanc Pur" },
                { hex: "#e5e5e0", name: "Marbre Veiné" },
                { hex: "#c89d7c", name: "Or / Laiton" },
                { hex: "#1a1a1a", name: "Noir Intense" }
            ],
            brut: [
                { hex: "#cfdbd5", name: "Béton Clair" },
                { hex: "#a3b19b", name: "Gris Acier" },
                { hex: "#4a5759", name: "Ardoise" },
                { hex: "#111110", name: "Métal Brut" }
            ]
        };

        function updateEstimation() {
            const surface = parseInt(surfaceSlider.value);
            surfaceValLabel.textContent = `${surface} m²`;

            const selectedOption = roomTypeSelect.options[roomTypeSelect.selectedIndex];
            const roomCoef = parseFloat(selectedOption.getAttribute("data-coef"));

            let styleCoef = 1.0;
            let selectedStyle = "japandi";
            
            styleRadios.forEach(radio => {
                if (radio.checked) {
                    styleCoef = parseFloat(radio.getAttribute("data-coef"));
                    selectedStyle = radio.value;
                }
            });

            // Calculs basés sur les tarifs CFA
            const basePricePerM2 = 30000; 
            const totalBudget = Math.round(basePricePerM2 * surface * roomCoef * styleCoef);
            
            const baseWeeks = 2;
            const addWeeks = Math.ceil(surface / 40);
            const totalWeeks = baseWeeks + addWeeks;

            resBudget.textContent = `${totalBudget.toLocaleString("fr-FR")} FCFA`;
            resDuree.textContent = `${totalWeeks} semaines`;

            resPalette.innerHTML = "";
            const palette = stylePalettes[selectedStyle];
            
            if (palette) {
                palette.forEach(color => {
                    const colorDot = document.createElement("div");
                    colorDot.className = "color-dot";
                    colorDot.style.backgroundColor = color.hex;
                    colorDot.title = color.name;
                    resPalette.appendChild(colorDot);
                });
            }
        }

        roomTypeSelect.addEventListener("change", updateEstimation);
        surfaceSlider.addEventListener("input", updateEstimation);
        styleRadios.forEach(radio => {
            radio.addEventListener("change", updateEstimation);
        });

        // Premier calcul
        updateEstimation();
    }

    // ==========================================================================
    // 5. VALIDATION DU FORMULAIRE DE CONTACT & MODAL SUCCÈS
    // ==========================================================================
    const contactForm = document.getElementById("contactForm");
    
    if (contactForm) {
        const clientNameInput = document.getElementById("clientName");
        const clientEmailInput = document.getElementById("clientEmail");
        const clientMessageInput = document.getElementById("clientMessage");
        
        const successModal = document.getElementById("successModal");
        const successCloseBtn = document.getElementById("successCloseBtn");

        function isValidEmail(email) {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return re.test(email);
        }

        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            let isFormValid = true;

            // Nom
            const nameGroup = clientNameInput.parentElement;
            if (clientNameInput.value.trim() === "") {
                nameGroup.classList.add("invalid");
                isFormValid = false;
            } else {
                nameGroup.classList.remove("invalid");
            }

            // Email
            const emailGroup = clientEmailInput.parentElement;
            if (clientEmailInput.value.trim() === "" || !isValidEmail(clientEmailInput.value)) {
                emailGroup.classList.add("invalid");
                isFormValid = false;
            } else {
                emailGroup.classList.remove("invalid");
            }

            // Message
            const messageGroup = clientMessageInput.parentElement;
            if (clientMessageInput.value.trim() === "") {
                messageGroup.classList.add("invalid");
                isFormValid = false;
            } else {
                messageGroup.classList.remove("invalid");
            }

            if (isFormValid) {
                successModal.classList.add("active");
                successModal.setAttribute("aria-hidden", "false");
                document.body.style.overflow = "hidden";
                contactForm.reset();
            }
        });

        if (successCloseBtn) {
            successCloseBtn.addEventListener("click", () => {
                successModal.classList.remove("active");
                successModal.setAttribute("aria-hidden", "true");
                document.body.style.overflow = "";
            });
        }
    }

    // ==========================================================================
    // 6. FORMULAIRE DE LA NEWSLETTER (FOOTER)
    // ==========================================================================
    const newsletterForm = document.getElementById("newsletterForm");
    
    if (newsletterForm) {
        const newsEmailInput = document.getElementById("newsEmail");
        const newsSuccessLabel = document.getElementById("newsSuccess");

        function isValidEmail(email) {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return re.test(email);
        }

        newsletterForm.addEventListener("submit", (e) => {
            e.preventDefault();
            if (isValidEmail(newsEmailInput.value)) {
                newsSuccessLabel.style.display = "block";
                newsEmailInput.value = "";

                setTimeout(() => {
                    newsSuccessLabel.style.display = "none";
                }, 4000);
            }
        });
    }
});
