// Skills background icon functionality
function initSkillsBackgroundIcon() {
    const skillCards = document.querySelectorAll('.skill-card');
    const skillsSection = document.getElementById('skills');
    const bgIcon = document.getElementById('skills-bg-icon');

    if (skillCards.length && skillsSection && bgIcon) {
        const iconMap = {
            'HTML5': '<i class="fab fa-html5"></i>',
            'CSS3': '<i class="fab fa-css3-alt"></i>',
            'JavaScript': '<i class="fab fa-js"></i>',
            'React': '<i class="fab fa-react"></i>',
            'SASS/SCSS': '<i class="fab fa-sass"></i>',
            'Bootstrap': '<i class="fab fa-bootstrap"></i>',
        };

        skillCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                const tech = card.querySelector('h3').textContent.trim();
                if (iconMap[tech]) {
                    bgIcon.innerHTML = iconMap[tech];
                    skillsSection.classList.add('show-bg-icon');
                }
            });
            
            card.addEventListener('mouseleave', () => {
                skillsSection.classList.remove('show-bg-icon');
                bgIcon.innerHTML = '<i class="fas fa-code"></i>';
            });
        });
    }
}