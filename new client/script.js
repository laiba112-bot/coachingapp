 
        
window.addEventListener('load', () => {
    const loader = document.getElementById('preloader');
    if (loader) {
        setTimeout(() => {
            loader.classList.add('fade-out');
            
            startCounters();
        }, 800);
    }
});


const menuToggle = document.getElementById('mobile-menu');
const navList = document.getElementById('nav-list');

if (menuToggle && navList) {
    
    menuToggle.addEventListener('click', () => {
        navList.classList.toggle('active');
    });

    
    document.querySelectorAll('nav ul li a').forEach(link => {
        link.addEventListener('click', () => {
            navList.classList.remove('active');
        });
    });
}


function filterSelection(c) {
    let x = document.getElementsByClassName("filter-item");
    let category = c.toLowerCase();
    
    if (category == "all") category = "";
    
    
    for (let i = 0; i < x.length; i++) {
        x[i].style.display = "none";
        
        if (x[i].className.toLowerCase().indexOf(category) > -1) {
            x[i].style.display = "block";
        }
    }
    
    
    let btns = document.getElementsByClassName("filter-btn");
    for (let btn of btns) {
        btn.classList.remove("active");
        let btnText = btn.innerText.toLowerCase();
        if (btnText === category || (category === "" && btnText === "show all")) {
            btn.classList.add("active");
        }
    }
}


function startCounters() {
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const speed = 200; 

        const updateCount = () => {
            const current = +counter.innerText.replace('+', '');
            const inc = target / speed;

            if (current < target) {
                counter.innerText = Math.ceil(current + inc);
                setTimeout(updateCount, 15);
            } else {
                counter.innerText = target + "+";
            }
        };
        updateCount();
    });
}


window.addEventListener('scroll', () => {
    let reveals = document.querySelectorAll('.course-card, .faculty-card');
    
    for (let i = 0; i < reveals.length; i++) {
        let windowHeight = window.innerHeight;
        let revealTop = reveals[i].getBoundingClientRect().top;
        let revealPoint = 150;

        if (revealTop < windowHeight - revealPoint) {
            reveals[i].style.opacity = "1";
            reveals[i].style.transform = "translateY(0)";
            reveals[i].style.transition = "0.8s all ease";
        }
    }
});