document.addEventListener('DOMContentLoaded', function () {
    const track = document.querySelector('.carousel-track');
    const cards = Array.from(track.children);
    const nextBtn = document.querySelector('#nextBtn');
    const prevBtn = document.querySelector('#prevBtn');
    const pagination = document.querySelector('.carousel-pagination');

    // Get the width of one card
    // We use offsetWidth which includes border/padding
    const cardWidth = cards[0].offsetWidth;

    let currentIndex = 0;

    // --- 1. Create Pagination Dots ---
    cards.forEach((card, index) => {
        const dot = document.createElement('button');
        dot.classList.add('pagination-dot');
        if (index === 0) dot.classList.add('active');

        dot.addEventListener('click', () => {
            goToSlide(index);
        });
        pagination.appendChild(dot);
    });

    const dots = Array.from(pagination.children);

    // --- 2. Function to move to a slide ---
    function goToSlide(index) {
        // Calculate the distance to move the track
        const moveAmount = -index * cardWidth;
        track.style.transform = `translateX(${moveAmount}px)`;

        // Update the 'active' class on dots
        dots.forEach(dot => dot.classList.remove('active'));
        dots[index].classList.add('active');
        
        // Update the buttons
        updateNavButtons(index);

        currentIndex = index;
    }

    // --- 3. Function to update Nav Buttons ---
    function updateNavButtons(index) {
        // Disable 'prev' button if at the first slide
        if (index === 0) {
            prevBtn.disabled = true;
        } else {
            prevBtn.disabled = false;
        }
        
        // Disable 'next' button if at the last slide
        if (index === cards.length - 1) {
            nextBtn.disabled = true;
        } else {
            nextBtn.disabled = false;
        }
    }

    // --- 4. Add Click Listeners ---
    nextBtn.addEventListener('click', () => {
        if (currentIndex < cards.length - 1) {
            goToSlide(currentIndex + 1);
        }
    });

    prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) {
            goToSlide(currentIndex - 1);
        }
    });

    // --- 5. Initial Setup ---
    // Set the initial state of the buttons
    updateNavButtons(0);

});