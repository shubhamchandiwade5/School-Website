document.addEventListener('DOMContentLoaded', function() {
    const programCards = document.querySelectorAll('.program-card');
    const programDescriptionDisplayDesktop = document.getElementById('program-description-display-desktop');
    const programDescriptionTextDesktop = document.getElementById('program-description-text-desktop');

    const programDescriptions = {
        playgroup: "Our Play Group program focuses on building a strong foundation for early childhood development. Through engaging activities, we enhance motor skills, sensory exploration, and cognitive abilities. Interactive storytelling introduces new words and phrases, aiding language development, while fun-filled playtime fosters social skills and emotional intelligence. Our child-friendly environment encourages curiosity, creativity, and confidence, setting the stage for a lifelong love of learning.",
        nursery: "Our Nursery program nurtures curious toddlers through hands-on activities, art, and music. We focus on developing fine and gross motor skills, fostering social confidence through group play, and introducing early literacy and numeracy concepts in a playful manner. Children engage in imaginative play, creative expression, and discovery-based learning, building a strong foundation for their academic journey.",
        'junior-kg': "Our Junior KG program builds on early learning by introducing structured play, literacy, and problem-solving. Children engage in activities that enhance pre-reading, pre-writing, and basic math skills. We encourage critical thinking, independent exploration, and collaborative projects, preparing them for kindergarten with a strong sense of curiosity and a love for learning.",
        'senior-kg': "The Senior KG program offers an advanced curriculum focused on preparing children for elementary school. We emphasize reading, writing, and early math skills through interactive lessons and engaging projects, ensuring a smooth and confident transition to their next educational stage."
    };

    let hideTimeoutDesktop; // For desktop hover
    let activeProgramCardMobile = null; // To track active card on mobile

    // Function to check if it's a mobile/tablet screen (adjust breakpoint as needed)
    function isMobileOrTablet() {
        return window.matchMedia('(max-width: 992px)').matches;
    }

    programCards.forEach(card => {
        if (isMobileOrTablet()) {
            // For mobile/tablet: Use click event
            card.addEventListener('click', function() {
                // If the clicked card is already active, deactivate it
                if (this.classList.contains('active')) {
                    this.classList.remove('active');
                    activeProgramCardMobile = null;
                } else {
                    // Deactivate any currently active card
                    if (activeProgramCardMobile) {
                        activeProgramCardMobile.classList.remove('active');
                    }
                    // Activate the clicked card
                    this.classList.add('active');
                    activeProgramCardMobile = this;
                }
            });
        } else {
            // For desktop: Use hover events
            card.addEventListener('mouseenter', function() {
                clearTimeout(hideTimeoutDesktop);
                const programId = this.dataset.programId;
                programDescriptionTextDesktop.textContent = programDescriptions[programId];
                programDescriptionDisplayDesktop.classList.add('show');
                // Change background of the hovered card
                this.style.backgroundColor = '#e63946'; // Red
                this.querySelector('h3').style.color = 'white';
                this.querySelector('p.age-text').style.color = 'white';
            });

            card.addEventListener('mouseleave', function() {
                // Reset background of the hovered card
                const programId = this.dataset.programId;
                // Get original background color from CSS if possible, or use hardcoded values
                if (programId === 'playgroup') this.style.backgroundColor = '#a8dadc';
                else if (programId === 'nursery') this.style.backgroundColor = '#457b9d';
                else if (programId === 'junior-kg') this.style.backgroundColor = '#fca311';
                else if (programId === 'senior-kg') this.style.backgroundColor = '#52a654';

                this.querySelector('h3').style.color = '#1d3557';
                this.querySelector('p.age-text').style.color = '#e63946';

                hideTimeoutDesktop = setTimeout(() => {
                    programDescriptionDisplayDesktop.classList.remove('show');
                    setTimeout(() => programDescriptionTextDesktop.textContent = '', 500);
                }, 200);
            });
        }
    });

    // For desktop, ensure description doesn't hide if mouse moves onto it
    if (!isMobileOrTablet()) {
        programDescriptionDisplayDesktop.addEventListener('mouseenter', function() {
            clearTimeout(hideTimeoutDesktop);
        });

        programDescriptionDisplayDesktop.addEventListener('mouseleave', function() {
            hideTimeoutDesktop = setTimeout(() => {
                programDescriptionDisplayDesktop.classList.remove('show');
                setTimeout(() => programDescriptionTextDesktop.textContent = '', 500);
            }, 200);
        });
    }

    // Handle window resize to re-apply event listeners if breakpoint changes
    window.addEventListener('resize', () => {
        // Simple reload to ensure correct event listeners are applied on resize
        location.reload(); 
    });
});