/* ================================== */
/* VIDEO PLAYER CODE         */
/* ================================== */

// Get the video and the play button from the HTML
const video = document.getElementById('my-video');
const playBtn = document.getElementById('play-btn');

// This function will run when the play button or video is clicked
function toggleVideoPlayback() {
    // Check if the video is currently paused or has ended
    if (video.paused) {
        video.play(); // If paused, play it
    } else {
        video.pause(); // If playing, pause it
    }
}

// Show the play button when the video is paused
video.onpause = function() {
    playBtn.style.display = 'block';
};

// Hide the play button when the video starts playing
video.onplay = function() {
    playBtn.style.display = 'none';
};

// Add the click event listener to both the video and the button
playBtn.addEventListener('click', toggleVideoPlayback);
video.addEventListener('click', toggleVideoPlayback);

/* ================================== */
/* TESTIMONIALS SLIDER INITIALIZATION */
/* ================================== */
const swiper = new Swiper('.testimonials-slider', {
    // Make the slider loop infinitely
    loop: true,

    // Enable autoplay
    autoplay: {
      delay: 5000, // 5 seconds
      disableOnInteraction: false, // Continue autoplay even after user clicks
    },
  
    // Add pagination (the dots)
    pagination: {
      el: '.swiper-pagination',
      clickable: true, // Allows user to click on dots to change slides
    },
});

/* ================================== */
/* CONTACT FORM MODAL        */
/* ================================== */

// Get all the necessary elements from the HTML
const contactForm = document.getElementById('contact-form');
const modalOverlay = document.getElementById('modal-overlay');
const successModal = document.getElementById('success-modal');
const closeModalBtn = document.getElementById('close-modal-btn');

// Function to show the modal
function showModal() {
    modalOverlay.style.display = 'block';
    successModal.style.display = 'block';
    document.body.classList.add('modal-open'); // Prevent body scrolling
}

// Function to hide the modal
function hideModal() {
    modalOverlay.style.display = 'none';
    successModal.style.display = 'none';
    document.body.classList.remove('modal-open'); // Allow body scrolling again
}

// Listen for the form's 'submit' event
contactForm.addEventListener('submit', function(event) {
    event.preventDefault(); // VERY IMPORTANT: This stops the page from reloading
    showModal(); // Show our custom modal
});

// Add click listeners to hide the modal
closeModalBtn.addEventListener('click', hideModal);
modalOverlay.addEventListener('click', hideModal); // Also close when clicking the background