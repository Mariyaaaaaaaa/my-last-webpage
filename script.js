// Smooth scroll to menu sections
document.querySelectorAll('.cat-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const target = document.querySelector(btn.dataset.target);
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 100,
        behavior: 'smooth'
      });
    }
  });
});

// Simple auto-rotate reviews
const reviews = document.querySelectorAll('.review');
let current = 0;

function rotateReviews() {
  if (!reviews.length) return;
  reviews.forEach(r => r.classList.remove('active'));
  reviews[current].classList.add('active');
  current = (current + 1) % reviews.length;
}

setInterval(rotateReviews, 4000);
rotateReviews();
