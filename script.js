



// Initialize Intersection Observer for scroll animations
document.addEventListener('DOMContentLoaded', () => {
    // Select all elements with the class 'animate-up'
    const animatedElements = document.querySelectorAll('.animate-up');

    // Create an observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // If the element is in view
            if (entry.isIntersecting) {
                // Add the 'visible' class to trigger the CSS transition
                entry.target.classList.add('visible');
                // Stop observing the element so the animation only happens once
                observer.unobserve(entry.target);
            }
        });
    }, {
        // Trigger when 10% of the element is visible
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    // Attach the observer to each element
    animatedElements.forEach(element => {
        observer.observe(element);
    });
});

