// 1. Initialize Icons
lucide.createIcons();

// 2. Modal Logic
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('diary-modal');
    // We select the inner content div to animate it specifically
    const modalContent = modal.querySelector('div'); 
    
    const closeModalBtn = document.getElementById('close-modal');
    const viewButtons = document.querySelectorAll('.primary-button');

    // Elements inside the modal
    const modalImg = document.getElementById('modal-img');
    const modalTitle = document.getElementById('modal-title');
    const modalDate = document.getElementById('modal-date');
    const modalLocation = document.getElementById('modal-location');
    const modalText = document.getElementById('modal-text');

    // --- HELPER FUNCTIONS ---

    function openModal() {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        
        // Add the animation class to the content box
        modalContent.classList.add('fade-in-anim');
    }

    function closeModal() {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        
        // Remove animation class so it can play again next time
        modalContent.classList.remove('fade-in-anim');
    }

    // --- EVENT LISTENERS ---

    viewButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const card = e.target.closest('.card');

            if (card) {
                // Get data
                const imgSrc = card.querySelector('img').src;
                const title = card.querySelector('label').innerText;
                const date = card.querySelector('article p.font-semibold').innerText; 
                const location = card.querySelector('article:nth-of-type(2) p').innerText;
                const diaryText = card.getAttribute('data-diary-text');

                // Set data
                modalImg.src = imgSrc;
                modalTitle.innerText = title;
                modalDate.innerText = date;
                modalLocation.innerText = location;
                modalText.innerText = diaryText || "No diary entry available.";

                // Show Modal with Animation
                openModal();
            }
        });
    });

    closeModalBtn.addEventListener('click', () => {
        closeModal();
    });

    // Close on background click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
});
document.addEventListener('DOMContentLoaded', () => {
    // Select elements
    const searchTrigger = document.getElementById('search-trigger');
    const searchSidebar = document.getElementById('search-sidebar');
    const closeSearchBtn = document.getElementById('close-search-btn');

    // Function to Open Sidebar
    if(searchTrigger) {
        searchTrigger.addEventListener('click', () => {
            // Remove the translation to show the sidebar (slide in)
            searchSidebar.classList.remove('translate-x-full');
            searchSidebar.classList.add('translate-x-0');
        });
    }

    // Function to Close Sidebar
    if(closeSearchBtn) {
        closeSearchBtn.addEventListener('click', () => {
            // Add translation back to hide the sidebar (slide out)
            searchSidebar.classList.remove('translate-x-0');
            searchSidebar.classList.add('translate-x-full');
        });
    }

    // Optional: Close sidebar if clicking outside of it (on the main content)
    document.addEventListener('click', (e) => {
        // If sidebar is open AND click is NOT inside sidebar AND click is NOT on the trigger button
        if (searchSidebar.classList.contains('translate-x-0') && 
            !searchSidebar.contains(e.target) && 
            !searchTrigger.contains(e.target)) {
            
            searchSidebar.classList.remove('translate-x-0');
            searchSidebar.classList.add('translate-x-full');
        }
    });
});

const addTrigger = document.getElementById('add-diary-trigger');
    const addModal = document.getElementById('add-diary-modal');
    const addModalContent = addModal ? addModal.querySelector('div') : null;
    const closeAddBtn = document.getElementById('close-add-btn');
    const cancelAddBtn = document.getElementById('cancel-add-btn');

    function openAddModal() {
        if(addModal) {
            addModal.classList.remove('hidden');
            addModal.classList.add('flex');
            if(addModalContent) addModalContent.classList.add('fade-in-anim');
        }
    }

    function closeAddModal() {
        if(addModal) {
            addModal.classList.add('hidden');
            addModal.classList.remove('flex');
            if(addModalContent) addModalContent.classList.remove('fade-in-anim');
        }
    }

    if(addTrigger) addTrigger.addEventListener('click', openAddModal);
    if(closeAddBtn) closeAddBtn.addEventListener('click', closeAddModal);
    if(cancelAddBtn) cancelAddBtn.addEventListener('click', closeAddModal);

    // ==========================================
    // GLOBAL: CLOSE ON OUTSIDE CLICK
    // ==========================================
    window.addEventListener('click', (e) => {
        // Close View Modal
        if (viewModal && e.target === viewModal) {
            viewModal.classList.add('hidden');
            viewModal.classList.remove('flex');
        }
        // Close Add Modal
        if (addModal && e.target === addModal) {
            closeAddModal();
        }
        // Close Sidebar
        if (searchSidebar && 
            searchSidebar.classList.contains('translate-x-0') && 
            !searchSidebar.contains(e.target) && 
            !searchTrigger.contains(e.target)) {
            searchSidebar.classList.remove('translate-x-0');
            searchSidebar.classList.add('translate-x-full');
        }
    });
    const profileTrigger = document.getElementById('profile-trigger');
    const profileModal = document.getElementById('profile-modal');
    const profileModalContent = profileModal ? profileModal.querySelector('div') : null;
    const closeProfileBtn = document.getElementById('close-profile-btn');

    function openProfileModal() {
        if(profileModal) {
            profileModal.classList.remove('hidden');
            profileModal.classList.add('flex');
            if(profileModalContent) profileModalContent.classList.add('fade-in-anim');
        }
    }

    function closeProfileModal() {
        if(profileModal) {
            profileModal.classList.add('hidden');
            profileModal.classList.remove('flex');
            if(profileModalContent) profileModalContent.classList.remove('fade-in-anim');
        }
    }

    if(profileTrigger) profileTrigger.addEventListener('click', openProfileModal);
    if(closeProfileBtn) closeProfileBtn.addEventListener('click', closeProfileModal);


    // ==========================================
    // GLOBAL: CLOSE ON OUTSIDE CLICK
    // ==========================================
    window.addEventListener('click', (e) => {
        // Close View Modal
        if (viewModal && e.target === viewModal) {
            viewModal.classList.add('hidden');
            viewModal.classList.remove('flex');
        }
        // Close Add Modal
        if (addModal && e.target === addModal) {
            closeAddModal();
        }
        // Close Profile Modal
        if (profileModal && e.target === profileModal) {
            closeProfileModal();
        }
        // Close Sidebar
        if (searchSidebar && 
            searchSidebar.classList.contains('translate-x-0') && 
            !searchSidebar.contains(e.target) && 
            !searchTrigger.contains(e.target)) {
            searchSidebar.classList.remove('translate-x-0');
            searchSidebar.classList.add('translate-x-full');
        }
    });
