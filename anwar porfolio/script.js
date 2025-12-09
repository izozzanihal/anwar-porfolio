document.addEventListener('DOMContentLoaded', () => {
    
    // Select all posts
    const posts = document.querySelectorAll('.post');

    posts.forEach(post => {
        const slider = post.querySelector('.image-slider');
        const dots = post.querySelectorAll('.pagination-dots .dot');
        const slides = post.querySelectorAll('.slide');

        // We need to map scroll position or intersection to the correct dot index
        
        // Option 1: Scroll Event (Simple, fires often)
        // Option 2: Intersection Observer (Efficient, good for 'snap' logic)
        
        const observerOptions = {
            root: slider,
            threshold: 0.5 // Trigger when 50% of the item is visible
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Find the index of this slide
                    const index = Array.from(slides).indexOf(entry.target);
                    
                    // Update dots
                    dots.forEach(d => d.classList.remove('active'));
                    if (dots[index]) {
                        dots[index].classList.add('active');
                    }
                }
            });
        }, observerOptions);

        slides.forEach(slide => {
            observer.observe(slide);
        });
    });

});
