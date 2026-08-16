/* =====================================================
   ELEMENTS
===================================================== */

const root = document.documentElement;

const themeToggle =
    document.getElementById("theme-toggle");

const themeIcon =
    themeToggle.querySelector("i");

const menuButton =
    document.getElementById("menu-button");

const menuIcon =
    document.getElementById("menu-icon");

const navbar =
    document.querySelector(".navbar");

const navLinks =
    document.querySelectorAll(".navbar a");

const sections =
    document.querySelectorAll("section[id]");


/* =====================================================
   DARK / LIGHT THEME
===================================================== */

function setTheme(theme) {

    root.setAttribute(
        "data-theme",
        theme
    );


    if (theme === "dark") {

        /*
        We are currently DARK.
        Show sun because clicking it will switch to LIGHT.
        */

        themeIcon.className =
            "fa-solid fa-sun";

        themeToggle.title =
            "Switch to light mode";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to light mode"
        );

    }

    else {

        /*
        We are currently LIGHT.
        Show moon because clicking it will switch to DARK.
        */

        themeIcon.className =
            "fa-solid fa-moon";

        themeToggle.title =
            "Switch to dark mode";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark mode"
        );

    }


    localStorage.setItem(
        "portfolio-theme",
        theme
    );

}


/* =====================================================
   LOAD SAVED THEME
===================================================== */

const savedTheme =
    localStorage.getItem("portfolio-theme");


if (
    savedTheme === "light" ||
    savedTheme === "dark"
) {

    setTheme(savedTheme);

}

else {

    setTheme("dark");

}


/* =====================================================
   THEME BUTTON
===================================================== */

themeToggle.addEventListener(
    "click",
    () => {

        const currentTheme =
            root.getAttribute("data-theme");


        const newTheme =
            currentTheme === "dark"
                ? "light"
                : "dark";


        setTheme(newTheme);

    }
);


/* =====================================================
   MOBILE MENU
===================================================== */

menuButton.addEventListener(
    "click",
    () => {

        navbar.classList.toggle("active");


        if (
            navbar.classList.contains("active")
        ) {

            menuIcon.className =
                "fa-solid fa-xmark";

        }

        else {

            menuIcon.className =
                "fa-solid fa-bars";

        }

    }
);


/* =====================================================
   NAVIGATION CLICK
===================================================== */

navLinks.forEach(link => {

    link.addEventListener(
        "click",
        () => {


            navLinks.forEach(item => {

                item.classList.remove(
                    "active"
                );

            });


            link.classList.add(
                "active"
            );


            navbar.classList.remove(
                "active"
            );


            menuIcon.className =
                "fa-solid fa-bars";

        }
    );

});


/* =====================================================
   ACTIVE NAVIGATION WHILE SCROLLING
===================================================== */

function updateActiveNavigation() {

    const scrollPosition =
        window.scrollY + 180;


    let currentSection = "home";


    sections.forEach(section => {

        const sectionTop =
            section.offsetTop;

        const sectionHeight =
            section.offsetHeight;


        if (
            scrollPosition >= sectionTop &&
            scrollPosition <
            sectionTop + sectionHeight
        ) {

            currentSection =
                section.id;

        }

    });


    /*
    When user reaches near the bottom,
    make Contact active.
    */

    if (
        window.innerHeight +
        window.scrollY >=
        document.documentElement.scrollHeight - 50
    ) {

        currentSection =
            "contact";

    }


    navLinks.forEach(link => {

        link.classList.remove(
            "active"
        );


        if (
            link.getAttribute("href") ===
            "#" + currentSection
        ) {

            link.classList.add(
                "active"
            );

        }

    });

}


window.addEventListener(
    "scroll",
    updateActiveNavigation
);


window.addEventListener(
    "load",
    updateActiveNavigation
);


/* =====================================================
   CLOSE MOBILE MENU WHEN CLICKING OUTSIDE
===================================================== */

document.addEventListener(
    "click",
    event => {

        const clickedInsideNavbar =
            navbar.contains(event.target);

        const clickedMenuButton =
            menuButton.contains(event.target);


        if (
            !clickedInsideNavbar &&
            !clickedMenuButton
        ) {

            navbar.classList.remove(
                "active"
            );


            menuIcon.className =
                "fa-solid fa-bars";

        }

    }
);


/* =====================================================
   TYPEWRITER
===================================================== */

const typingElement =
    document.getElementById(
        "typing-role"
    );


const roles = [

    "Researcher",

    "Computer Vision Enthusiast",

    "AI Enthusiast",

    "Deep Learning Researcher",

    "Problem Solver"

];


let roleIndex = 0;

let characterIndex = 0;

let deleting = false;


/* =====================================================
   TYPE FUNCTION
===================================================== */

function typeRole() {

    const currentRole =
        roles[roleIndex];


    if (!deleting) {


        characterIndex++;


        typingElement.textContent =
            currentRole.substring(
                0,
                characterIndex
            );


        if (
            characterIndex ===
            currentRole.length
        ) {

            deleting = true;


            setTimeout(
                typeRole,
                1500
            );


            return;

        }


        setTimeout(
            typeRole,
            70
        );

    }

    else {


        characterIndex--;


        typingElement.textContent =
            currentRole.substring(
                0,
                characterIndex
            );


        if (
            characterIndex === 0
        ) {

            deleting = false;


            roleIndex =
                (roleIndex + 1)
                %
                roles.length;


            setTimeout(
                typeRole,
                350
            );


            return;

        }


        setTimeout(
            typeRole,
            35
        );

    }

}


setTimeout(
    typeRole,
    800
);


/* =====================================================
   AUTOMATIC FOOTER YEAR
===================================================== */

const yearElement =
    document.getElementById("year");


if (yearElement) {

    yearElement.textContent =
        new Date().getFullYear();

}