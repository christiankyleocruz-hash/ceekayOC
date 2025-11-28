
document.addEventListener('DOMContentLoaded', function () {
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            alert('Thank you! Your message has been sent.');
            contactForm.reset();
        });
    }
    
});



document.addEventListener('DOMContentLoaded', function () {
  const toggleButton = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (toggleButton && navLinks) {
    toggleButton.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }
});



// === Music Play Button ===
document.querySelectorAll('.play-btn-music').forEach(btn => {
    btn.addEventListener('click', () => {
        const audio = btn.parentElement.querySelector('.audio-element');

        // Stop all others
        document.querySelectorAll('.audio-element').forEach(a => {
            if (a !== audio) a.pause();
        });

        // Play or pause
        if (audio.paused) {
            audio.currentTime = 0;
            audio.play();
            btn.textContent = "Stop";
        } else {
            audio.pause();
            btn.textContent = "Play";
        }

        // Reset after audio ends
        audio.onended = () => {
            btn.textContent = "Play";
        };
    });
});


