window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('.about, .projects, .contacts');
    
    sections.forEach(section => {
        if (window.scrollY + window.innerHeight > section.offsetTop) {
            section.classList.add('show');
        }
    });
});