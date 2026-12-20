
// =======================================
// BridalGlow - Bridal Services Platform
// =======================================

// Load saved information from LocalStorage
let bookings = JSON.parse(localStorage.getItem("bridalBookings")) || [];
let favorites = JSON.parse(localStorage.getItem("bridalFavorites")) || [];
let reviews = JSON.parse(localStorage.getItem("bridalReviews")) || [];
let users = JSON.parse(localStorage.getItem("bridalUsers")) || [];

// =======================================
// ARTIST SEARCH AND FILTER
// =======================================

function filterArtists() {
    const search = document.getElementById("artistSearch").value.toLowerCase();
    const category = document.getElementById("categoryFilter").value;
    const price = document.getElementById("priceFilter").value;

    const cards = document.querySelectorAll("#artists .artist-card");
    let visibleCount = 0;

    cards.forEach(card => {
        const name = card.querySelector("h3").textContent.toLowerCase();
        const cardCategory = card.dataset.category;
        const cardPrice = Number(card.dataset.price);

        let matchesSearch = name.includes(search);
        let matchesCategory = category === "all" || cardCategory === category;

        let matchesPrice = true;

        if (price === "under5000") {
            matchesPrice = cardPrice < 5000;
        } else if (price === "5000to8000") {
            matchesPrice = cardPrice >= 5000 && cardPrice <= 8000;
        } else if (price === "above8000") {
            matchesPrice = cardPrice > 8000;
        }

        const showCard = matchesSearch && matchesCategory && matchesPrice;
        card.style.display = showCard ? "" : "none";

        if (showCard) visibleCount++;
    });

    document.getElementById("noArtists").hidden = visibleCount !== 0;
}

// =======================================
// FAVORITES / WISHLIST
// =======================================

function toggleFavorite(artistName) {
    if (favorites.includes(artistName)) {
        favorites = favorites.filter(name => name !== artistName);
        alert(artistName + " removed from Favorites.");
    } else {
        favorites.push(artistName);
        alert(artistName + " added to Favorites!");
    }

    localStorage.setItem("bridalFavorites", JSON.stringify(favorites));
    displayFavorites();
    updateFavoriteButtons();
}

function updateFavoriteButtons() {
    const cards = document.querySelectorAll("#artists .artist-card");

    cards.forEach(card => {
        const name = card.querySelector("h3").textContent;
        const button = card.querySelector(".favorite-btn");

        if (button) {
            button.textContent = favorites.includes(name)
                ? "❤️ Remove Favorite"
                : "🤍 Add to Favorites";
        }
    });
}

function displayFavorites() {
    const container = document.getElementById("wishlistContainer");
    container.innerHTML = "";

    if (favorites.length === 0) {
        container.innerHTML = "<p>No favorite artists added yet.</p>";
        return;
    }

    favorites.forEach(name => {
        const originalCard = [...document.querySelectorAll("#artists .artist-card")]
            .find(card => card.querySelector("h3").textContent === name);

        if (originalCard) {
            const clone = originalCard.cloneNode(true);

            // Remove Book Now button from the favorite card
            const bookButton = clone.querySelector("button");
            if (bookButton) bookButton.remove();

            const favoriteButton = clone.querySelector(".favorite-btn");

            if (favoriteButton) {
                favoriteButton.textContent = "❤️ Remove Favorite";
                favoriteButton.onclick = function () {
                    toggleFavorite(name);
                };
            }

            container.appendChild(clone);
        }
    });
}

// =======================================
// BOOKING SYSTEM
// =======================================

function bookArtist(artistName) {
    document.getElementById("bookingArtist").value = artistName;
    document.getElementById("dashboard").scrollIntoView({
        behavior: "smooth"
    });
}


function saveBooking(event) {
    event.preventDefault();

    const booking = {
        id: Date.now(),
        name: document.getElementById("customerName").value.trim(),
        phone: document.getElementById("customerPhone").value.trim(),
        artist: document.getElementById("bookingArtist").value,
        service: document.getElementById("bookingService").value,
        date: document.getElementById("bookingDate").value,
        time: document.getElementById("bookingTime").value,
        package: document.getElementById("bookingPackage").value
    };

    if (
        !booking.name ||
        !booking.phone ||
        !booking.artist ||
        !booking.service ||
        !booking.date ||
        !booking.time ||
        !booking.package
    ) {
        alert("Please fill in all booking details.");
        return;
    }

    bookings.push(booking);

    localStorage.setItem(
        "bridalBookings",
        JSON.stringify(bookings)
    );

    alert("Booking submitted successfully!");

    document.getElementById("bookingForm").reset();

    displayBookings();
}


function displayBookings() {
    const container = document.getElementById("bookingList");
    container.innerHTML = "";

    if (bookings.length === 0) {
        container.innerHTML = "<p>No bookings yet.</p>";
        return;
    }

    bookings.forEach(booking => {
        const item = document.createElement("div");
        item.className = "booking-item";

        const heading = document.createElement("h3");
        heading.textContent = booking.artist;

        const details = document.createElement("p");
        details.textContent =
            "Customer: " + booking.name +
            " | Phone: " + booking.phone +
            " | Service: " + booking.service +
            " | Date: " + booking.date +
            " | Time: " + booking.time +
            " | Package: " + booking.package;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Cancel Booking";

        deleteButton.addEventListener("click", function () {
            cancelBooking(booking.id);
        });

        item.appendChild(heading);
        item.appendChild(details);
        item.appendChild(deleteButton);

        container.appendChild(item);
    });
}

function cancelBooking(id) {
    if (confirm("Are you sure you want to cancel this booking?")) {
        bookings = bookings.filter(booking => booking.id !== id);

        localStorage.setItem("bridalBookings", JSON.stringify(bookings));
        displayBookings();
    }
}

// =======================================
// REVIEWS AND RATINGS
// =======================================

function submitReview(event) {
    event.preventDefault();

    const review = {
        name: document.getElementById("reviewName").value.trim(),
        artist: document.getElementById("reviewArtist").value,
        rating: document.getElementById("reviewRating").value,
        message: document.getElementById("reviewMessage").value.trim()
    };

    reviews.push(review);

    localStorage.setItem("bridalReviews", JSON.stringify(reviews));

    alert("Thank you for sharing your review!");

    document.getElementById("reviewForm").reset();
    displayReviews();
}

function displayReviews() {
    const container = document.getElementById("reviewList");
    container.innerHTML = "";

    if (reviews.length === 0) {
        container.innerHTML = "<p>No reviews yet.</p>";
        return;
    }

    reviews.forEach(review => {
        const item = document.createElement("div");
        item.className = "review-item";

        const heading = document.createElement("h3");
        heading.textContent = review.name + " - " + review.artist;

        const rating = document.createElement("p");
        rating.textContent = "Rating: " + "⭐".repeat(Number(review.rating));

        const message = document.createElement("p");
        message.textContent = review.message;

        item.appendChild(heading);
        item.appendChild(rating);
        item.appendChild(message);

        container.appendChild(item);
    });
}

// =======================================
// REGISTER SYSTEM
// =======================================

function registerUser(event) {
    event.preventDefault();

    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim().toLowerCase();
    const password = document.getElementById("registerPassword").value;

    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
        alert("This email is already registered.");
        return;
    }

    users.push({
        name: name,
        email: email,
        password: password
    });

    localStorage.setItem("bridalUsers", JSON.stringify(users));

    alert("Registration successful! You can now log in.");

    document.getElementById("registerForm").reset();
}

// =======================================
// LOGIN SYSTEM
// =======================================

function loginUser(event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;

    const user = users.find(
        user => user.email === email && user.password === password
    );

    const message = document.getElementById("loginMessage");

    if (user) {
        localStorage.setItem("bridalLoggedInUser", user.name);
        message.textContent = "Welcome, " + user.name + "! Login successful.";
        message.style.color = "green";
        alert("Login successful!");
        document.getElementById("loginForm").reset();
    } else {
        message.textContent = "Invalid email or password.";
        message.style.color = "red";
    }
}

// =======================================
// LOGOUT SYSTEM
// =======================================

function logoutUser() {
    localStorage.removeItem("bridalLoggedInUser");

    const message = document.getElementById("loginMessage");
    message.textContent = "You have logged out.";
    message.style.color = "green";

    alert("Logged out successfully.");
}

// =======================================
// PAGE LOAD
// =======================================

document.addEventListener("DOMContentLoaded", function () {

    // Search and filter
    document.getElementById("artistSearch")
        .addEventListener("input", filterArtists);

    document.getElementById("categoryFilter")
        .addEventListener("change", filterArtists);

    document.getElementById("priceFilter")
        .addEventListener("change", filterArtists);

    // Booking form
    document.getElementById("bookingForm")
        .addEventListener("submit", saveBooking);

    // Review form
    document.getElementById("reviewForm")
        .addEventListener("submit", submitReview);

    // Registration and login
    document.getElementById("registerForm")
        .addEventListener("submit", registerUser);

    document.getElementById("loginForm")
        .addEventListener("submit", loginUser);

    document.getElementById("logoutButton")
        .addEventListener("click", logoutUser);

    // Set minimum booking date to today
    const dateInput = document.getElementById("bookingDate");
    const today = new Date();
    const localDate = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    dateInput.min = localDate;

    // Display saved information
    displayFavorites();
    updateFavoriteButtons();
    displayBookings();
    displayReviews();
});

// Make functions available to HTML onclick attributes
window.toggleFavorite = toggleFavorite;
window.bookArtist = bookArtist;

// =======================================
// ARTIST DETAIL FUNCTIONALITY
// =======================================

function viewArtistDetails(artistName) {

    const artistDetails = {
        "Priya Makeup Studio": {
            category: "Bridal Makeup Artist",
            location: "Mumbai",
            rating: "4.9/5",
            experience: "8 Years",
            price: "₹5,000",
            description: "Professional bridal makeup artist specializing in HD makeup, airbrush makeup and traditional bridal looks."
        }
    };

    const artist = artistDetails[artistName];

    if (!artist) {
        alert("Artist details are not available.");
        return;
    }

    document.getElementById("artistDetails").scrollIntoView({
        behavior: "smooth"
    });
}

// Make function available to HTML
window.viewArtistDetails = viewArtistDetails;
