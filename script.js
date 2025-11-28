document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Navbar Toggle Functionality ---
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');

    if (hamburger && navMenu) {
        // Toggle menu visibility when hamburger is clicked
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
        
        // Close menu when a navigation link is clicked
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
    }

    // --- 2. Modal Functionality ---
    const openModalBtns = document.querySelectorAll('.modal-open-btn');
    const closeModalBtns = document.querySelectorAll('.close-btn');

    // Function to open the modal
    openModalBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const modalId = btn.getAttribute('data-modal-target');
            document.querySelector(modalId).style.display = "block";
        });
    });

    // Function to close the modal using the (X) button
    closeModalBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            btn.closest('.modal').style.display = "none";
        });
    });

    // Function to close the modal when clicking outside of it (window click)
    window.addEventListener('click', (event) => {
        const allModals = document.querySelectorAll('.modal');
        allModals.forEach(modal => {
            if (event.target === modal) { // Use '===' for strict comparison
                modal.style.display = "none";
            }
        });
    });
});
const openModalBtns = document.querySelectorAll('.modal-open-btn, .modal-view-btn'); 
    const closeModalBtns = document.querySelectorAll('.close-btn');

    // Function to open the modal
    openModalBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const modalId = btn.getAttribute('data-modal-target');
            document.querySelector(modalId).style.display = "block";
        });
    });