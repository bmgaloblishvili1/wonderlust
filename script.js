
/* =====================================
   WANDERLUST — INTERACTIVE FEATURES
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    // 1. PRELOADER

    const preloader = document.getElementById("preloader");

    window.addEventListener("load", () => {
        setTimeout(() => {
            preloader.classList.add("hide");
        }, 500);
    });

    // Fallback in case the page load event has already fired
    setTimeout(() => {
        preloader.classList.add("hide");
    }, 2500);


    // 2. NAVIGATION

    const header = document.getElementById("header");
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const navItems = document.querySelectorAll(".nav-link");

    // Header background on scroll

    function updateHeader() {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    }

    window.addEventListener("scroll", updateHeader);
    updateHeader();

    // Mobile menu

    menuToggle.addEventListener("click", () => {
        menuToggle.classList.toggle("active");
        navLinks.classList.toggle("open");

        const isOpen = navLinks.classList.contains("open");
        menuToggle.setAttribute("aria-expanded", isOpen);
    });

    // Close menu after clicking a link

    navItems.forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
            menuToggle.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });

    // Active navigation link

    const sections = document.querySelectorAll("main section[id]");

    const navObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navItems.forEach(link => {
                    link.classList.remove("active");

                    if (link.getAttribute("href") === "#" + entry.target.id) {
                        link.classList.add("active");
                    }
                });
            }
        });
    }, {
        rootMargin: "-30% 0px -60% 0px"
    });

    sections.forEach(section => navObserver.observe(section));


    // 3. SCROLL REVEAL ANIMATIONS

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver((entries, observer) => {

            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });

        }, {
            threshold: 0.12
        });

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    } else {
        revealElements.forEach(element => {
            element.classList.add("visible");
        });
    }


    // 4. TOAST NOTIFICATIONS

    const toast = document.getElementById("toast");
    let toastTimer;

    function showToast(message) {
        toast.textContent = message;
        toast.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(() => {
            toast.classList.remove("show");
        }, 2800);
    }


    // 5. FAVORITES SYSTEM

    const favoriteButtons = document.querySelectorAll(".favorite-btn");

    const cityNames = {
        paris: "პარიზი",
        rome: "რომი",
        bali: "ბალი"
    };

    let favorites = [];

    try {
        favorites = JSON.parse(
            localStorage.getItem("wanderlustFavorites")
        ) || [];
    } catch (error) {
        favorites = [];
    }

    function updateFavoriteButtons() {
        favoriteButtons.forEach(button => {

            const city = button.dataset.favorite;
            const isSaved = favorites.includes(city);

            button.classList.toggle("saved", isSaved);
            button.textContent = isSaved ? "♥" : "♡";
            button.setAttribute(
                "aria-pressed",
                isSaved ? "true" : "false"
            );

        });
    }

    function saveFavorites() {
        try {
            localStorage.setItem(
                "wanderlustFavorites",
                JSON.stringify(favorites)
            );
        } catch (error) {
            showToast("რჩეულების შენახვა ამ ბრაუზერში ვერ მოხერხდა.");
        }
    }

    favoriteButtons.forEach(button => {

        button.addEventListener("click", () => {

            const city = button.dataset.favorite;

            if (favorites.includes(city)) {

                favorites = favorites.filter(item => item !== city);

                showToast(cityNames[city] + " წაიშალა რჩეულებიდან.");

            } else {

                favorites.push(city);

                showToast(cityNames[city] + " დაემატა რჩეულებში ♥");

            }

            saveFavorites();
            updateFavoriteButtons();

        });

    });

    updateFavoriteButtons();


    // 6. SHOW FAVORITES

    const showFavoritesButton = document.getElementById("showFavorites");

    showFavoritesButton.addEventListener("click", () => {

        if (favorites.length === 0) {

            showToast("ჯერ არცერთი მიმართულება არ შეგინახავს.");

        } else {

            const savedCities = favorites
                .map(city => cityNames[city])
                .join(", ");

            showToast("შენი რჩეულები: " + savedCities);

        }

    });


    // 7. DESTINATION DETAILS MODAL

    const modal = document.getElementById("destinationModal");
    const modalClose = document.getElementById("modalClose");
    const modalTitle = document.getElementById("modalTitle");
    const modalDescription = document.getElementById("modalDescription");
    const modalContact = document.getElementById("modalContact");

    const destinationInfo = {

        paris: {
            title: "პარიზი",
            description:
                "საფრანგეთის დედაქალაქი, რომელიც ცნობილია რომანტიკული ატმოსფეროთი, ეიფელის კოშკით, ხელოვნებითა და ულამაზესი არქიტექტურით. გაისეირნე სენას სანაპიროზე, აღმოაჩინე პატარა კაფეები და შეიგრძენი პარიზული ცხოვრების სტილი."
        },

        rome: {
            title: "რომი",
            description:
                "იტალიის ისტორიული გული, სადაც უძველესი არქიტექტურა თანამედროვე ცხოვრებას ერწყმის. აღმოაჩინე კოლიზეუმი, ტრევის შადრევანი, ვატიკანი და იტალიური სამზარეულოს საოცარი გემოები."
        },

        bali: {
            title: "ბალი",
            description:
                "ინდონეზიის ტროპიკული სამოთხე, რომელიც ცნობილია მწვანე ბრინჯის ტერასებით, ტაძრებით, ულამაზესი პლაჟებითა და მშვიდი ატმოსფეროთი. იდეალური ადგილია ბუნების, მზისა და დასვენების მოყვარულებისთვის."
        }

    };

    function openModal(city) {

        const destination = destinationInfo[city];

        if (!destination) return;

        modalTitle.textContent = destination.title;
        modalDescription.textContent = destination.description;

        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");

        document.body.classList.add("modal-open");
        modalClose.focus();

    }

    function closeModal() {

        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");

        document.body.classList.remove("modal-open");

    }

    document.querySelectorAll(".card-arrow").forEach(button => {

        button.addEventListener("click", () => {
            openModal(button.dataset.city);
        });

    });

    modalClose.addEventListener("click", closeModal);

    modal.addEventListener("click", event => {

        if (event.target === modal) {
            closeModal();
        }

    });

    document.addEventListener("keydown", event => {

        if (event.key === "Escape" && modal.classList.contains("open")) {
            closeModal();
        }

    });

    modalContact.addEventListener("click", () => {
        closeModal();
    });


    // 8. TRAVEL MOOD SELECTOR

    const moodButtons = document.querySelectorAll(".mood-btn");
    const quizResult = document.getElementById("quizResult");

    const moodRecommendations = {

        adventure: {
            city: "ბალი",
            description:
                "შენ თავგადასავლების მოყვარული ხარ! აღმოაჩინე ბალის ბუნება, ტროპიკული ტყეები და ულამაზესი ხედები."
        },

        romantic: {
            city: "პარიზი",
            description:
                "შენ რომანტიკული მოგზაურობა გიხდება! პარიზის ქუჩები, პატარა კაფეები და საღამოს განათებული ქალაქი შენ გელოდება."
        },

        relax: {
            city: "ბალი",
            description:
                "შენ დასვენება და სიმშვიდე გჭირდება! ბალის მზიანი სანაპიროები და ტროპიკული გარემო იდეალური არჩევანია."
        }

    };

    moodButtons.forEach(button => {

        button.addEventListener("click", () => {

            moodButtons.forEach(item => {
                item.classList.remove("selected");
            });

            button.classList.add("selected");

            const mood = button.dataset.mood;
            const recommendation = moodRecommendations[mood];

            quizResult.textContent =
                recommendation.description +
                " შენი მიმართულებაა: " +
                recommendation.city +
                " ✈";

            showToast("შენი შემდეგი მიმართულება აღმოვაჩინეთ!");

        });

    });


    // 9. CONTACT FORM

    const contactForm = document.getElementById("contactForm");
    const formStatus = document.getElementById("formStatus");

    contactForm.addEventListener("submit", event => {

        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value;
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !subject || !message) {
            formStatus.textContent = "გთხოვ, შეავსე ყველა ველი.";
            return;
        }

        const emailAddress = "hello@wanderlust.ge";

        const mailSubject = encodeURIComponent(
            "WANDERLUST — " + subject
        );

        const mailBody = encodeURIComponent(
            "სახელი: " + name + "\n" +
            "ელფოსტა: " + email + "\n\n" +
            "შეტყობინება:\n" + message
        );

        const mailtoLink =
            "mailto:" + emailAddress +
            "?subject=" + mailSubject +
            "&body=" + mailBody;

        formStatus.textContent =
            "თქვენი ელფოსტის პროგრამა გაიხსნება შეტყობინების გასაგზავნად.";

        window.location.href = mailtoLink;

    });


    // 10. BACK TO TOP

    const backTop = document.querySelector(".back-top");

    backTop.addEventListener("click", event => {

        event.preventDefault();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    // 11. IMAGE LOADING EFFECT

    document.querySelectorAll(".card-image img, .experience-image img").forEach(img => {

        img.addEventListener("error", () => {
            img.style.opacity = "0";
            img.alt = "ფოტოს ჩატვირთვა ვერ მოხერხდა";
        });

    });

});
