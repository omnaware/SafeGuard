document.addEventListener("DOMContentLoaded", () => {

    const icon = document.getElementById("icon");

    icon.addEventListener("click", () => {
        document.body.classList.toggle("dark");
    });

});
// ============================================================================================================

const checkboxes = document.querySelectorAll(".checklist-item input");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");
const motivation = document.getElementById("motivation");

function updateChecklist() {

    let checked = 0;

    checkboxes.forEach((checkbox, index) => {

        localStorage.setItem(`task${index}`, checkbox.checked);

        if (checkbox.checked) checked++;

    });

    progressText.textContent = `${checked} / ${checkboxes.length} Completed`;

    const percent = (checked / checkboxes.length) * 100;

    progressFill.style.width = percent + "%";

    if (percent === 0)
        motivation.textContent = "Let's get prepared! 💪";
    else if (percent < 100)
        motivation.textContent = "You're making great progress! 🚀";
    else
        motivation.textContent = "Excellent! You're well prepared! ✅";
}

checkboxes.forEach((checkbox, index) => {

    checkbox.checked = localStorage.getItem(`task${index}`) === "true";

    checkbox.addEventListener("change", updateChecklist);

});

updateChecklist();
// ================= Download Checklist & Reset =================

// const downloadChecklist = document.getElementById("downloadChecklist");

// downloadChecklist.addEventListener("click", () => {

//     // Download your checklist PDF
//     const link = document.createElement("a");
//     link.href = "https://drive.google.com/uc?export=download&id=YOUR_CHECKLIST_FILE_ID";
//     link.click();

//     // Wait a moment before resetting
//     setTimeout(() => {

//         checkboxes.forEach((checkbox, index) => {

//             checkbox.checked = false;
//             localStorage.removeItem(`task${index}`);

//         });

//         updateChecklist();

//     }, 1000);

// });
// ================= Download Checklist PDF =================

// ================= Checklist PDF =================

const downloadChecklist = document.getElementById("downloadChecklist");

downloadChecklist.addEventListener("click", () => {

    const { jsPDF } = window.jspdf;

    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("Emergency Preparedness Checklist", 20, 20);

    let y = 40;

    checkboxes.forEach((checkbox, index) => {

        const task = checkbox.nextElementSibling.textContent;
        const mark = checkbox.checked ? "✓" : "☐";

        doc.text(`${mark} ${task}`, 20, y);

        y += 10;

    });

    doc.save("Emergency-Preparedness-Checklist.pdf");

    // Reset checklist
    checkboxes.forEach((checkbox, index) => {

        checkbox.checked = false;

        localStorage.removeItem(`task${index}`);

    });

    updateChecklist();

});
// =======================================================================================
// const downloadButtons = document.querySelectorAll(".download-btn");

// downloadButtons.forEach((button) => {

//     button.addEventListener("click", (event) => {

//         event.preventDefault();

//         alert("hello just wait");

//     });

// });
// =======================================================================================
// const downloadButtons = document.querySelectorAll(".download-btn");

// downloadButtons.forEach((button) => {

//     button.addEventListener("click", (event) => {

//         event.preventDefault();

//         // PDF path
//         const pdfPath = "./pdf/Emergency-Contact-Card.pdf";

//         // Create download link
//         const link = document.createElement("a");
//         link.href = pdfPath;
//         link.download = "Emergency-Contact-Card.pdf";

//         document.body.appendChild(link);
//         link.click();
//         document.body.removeChild(link);

//     });

// });
// const downloadButtons = document.querySelectorAll(".download-btn");

// downloadButtons.forEach((button) => {

//     button.addEventListener("click", (event) => {

//         event.preventDefault();

//         const link = document.createElement("a");
//         link.href = "https://drive.google.com/uc?export=download&id=1Uviej1VzQ2VpEf1jTfdfExYBQuFemDGM";
//         link.click();

//     });

// });
const downloadButtons = document.querySelectorAll(".download-btn");

downloadButtons.forEach((button) => {

    button.addEventListener("click", (event) => {

        event.preventDefault();

        // Get the PDF link from the clicked button
        const pdfLink = button.getAttribute("data-pdf");

        // Open/download that PDF
        window.open(pdfLink, "_self");

    });

});
// ========================================================================================

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {

        item.classList.toggle("active");

    });

});

//================ Animated Counters =================

// const counters = document.querySelectorAll(".counter");
// const counterObserver = new IntersectionObserver((entries) => {
// entries.forEach(entry => {
// if(entry.isIntersecting){
// const counter = entry.target;
// const target = +counter.dataset.target;
// let count = 0;
// const speed = target / 60;
// const updateCounter = () => {
//     count += speed;
//     if(count < target){
//         counter.innerText = Math.ceil(count);
//         requestAnimationFrame(updateCounter);
//     }
//     else{
//         counter.innerText = target;
//     }
// }
// updateCounter();
// counterObserver.unobserve(counter);
//         }
//     });
// });

// counters.forEach(counter=>{
// counterObserver.observe(counter);
// });

// const buttons = document.querySelectorAll(".view-btn");

// buttons.forEach((button) => {

//     button.addEventListener("click", () => {

//         const card = button.parentElement;

//         card.classList.toggle("active");

//         if(card.classList.contains("active")){

//             button.textContent = "Hide Steps";

//         }

//         else{

//             button.textContent = "View Steps";

//         }

//     });

// });

// const guideCards = document.querySelectorAll(".guide-card");

// guideCards.forEach((card) => {

//     const button = card.querySelector(".guide-btn");

//     button.addEventListener("click", () => {

//         // Close all other cards
//         guideCards.forEach((item) => {

//             if (item !== card) {
//                 item.classList.remove("active");
//             }

//         });

//         // Toggle current card
//         card.classList.toggle("active");

//     });

// });

// ========================================== SafeGuard - Main JavaScript

document.addEventListener("DOMContentLoaded", () => {

    // ========================================== Dark Mode

    const themeIcon = document.getElementById("icone");
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark");
    }
    if (themeIcon) {
        themeIcon.addEventListener("click", () => {

            document.body.classList.toggle("dark");

            if (document.body.classList.contains("dark")) {

                localStorage.setItem("theme", "dark");

            } else {

                localStorage.setItem("theme", "light");

            }

        });

    }


    // ==========================================
    // Smooth Scroll
    // ==========================================

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            e.preventDefault();

            const target = document.querySelector(this.getAttribute("href"));

            if (target) {

                target.scrollIntoView({

                    behavior: "smooth"

                });

            }

        });

    });


    // ==========================================
    // Back To Top Button
    // ==========================================

    const backTop = document.getElementById("backTop");

    if (backTop) {

        window.addEventListener("scroll", () => {

            if (window.scrollY > 300) {

                backTop.classList.add("show");

            } else {

                backTop.classList.remove("show");

            }

        });

        backTop.addEventListener("click", () => {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        });

    }


    // ==========================================
    // FAQ Accordion
    // ==========================================

    const faqCards = document.querySelectorAll(".faq-card");

    faqCards.forEach(card => {

        const btn = card.querySelector(".faq-btn");

        if (btn) {

            btn.addEventListener("click", () => {

                faqCards.forEach(item => {

                    if (item !== card) {

                        item.classList.remove("active");

                    }

                });

                card.classList.toggle("active");

            });

        }

    });


    // ==========================================
    // Emergency Guide Accordion
    // ==========================================

    const guideCards = document.querySelectorAll(".guide-card");

    guideCards.forEach(card => {

        const btn = card.querySelector(".guide-btn");

        if (btn) {

            btn.addEventListener("click", () => {

                guideCards.forEach(item => {

                    if (item !== card) {

                        item.classList.remove("active");

                    }

                });

                card.classList.toggle("active");

            });

        }

    });


    // ==========================================
    // First Aid Accordion
    // ==========================================

    const aidCards = document.querySelectorAll(".aid-card");

    aidCards.forEach(card => {

        const btn = card.querySelector(".aid-btn");

        if (btn) {

            btn.addEventListener("click", () => {

                aidCards.forEach(item => {

                    if (item !== card) {

                        item.classList.remove("active");

                        const b = item.querySelector(".aid-btn");

                        if (b) b.textContent = "Learn More";

                    }

                });

                card.classList.toggle("active");

                btn.textContent = card.classList.contains("active")
                    ? "Show Less"
                    : "Learn More";

            });

        }

    });


    // ==========================================
    // Scroll Reveal Animation
    // ==========================================

    const reveals = document.querySelectorAll(".reveal");

    function revealSection() {

        const windowHeight = window.innerHeight;

        reveals.forEach(item => {

            const top = item.getBoundingClientRect().top;

            if (top < windowHeight - 100) {

                item.classList.add("active");

            }

        });

    }

    window.addEventListener("scroll", revealSection);

    revealSection();


    // ==========================================
    // Animated Counter
    // ==========================================

    const counters = document.querySelectorAll(".counter");

    counters.forEach(counter => {

        const update = () => {

            const target = +counter.dataset.target;

            const current = +counter.innerText;

            const increment = target / 100;

            if (current < target) {

                counter.innerText = Math.ceil(current + increment);

                setTimeout(update, 20);

            } else {

                counter.innerText = target;

            }

        };

        update();

    });


});

//  //
// document.addEventListener("DOMContentLoaded", () => {

//     const sosBtn = document.getElementById("sosBtn");
//     const cancelBtn = document.getElementById("cancelBtn");
//     const locationBtn = document.getElementById("locationBtn");
//     const countdown = document.getElementById("countdown");
//     const status = document.getElementById("status");

//     let timer;
//     let seconds = 5;

//     sosBtn.addEventListener("click", () => {

//         clearInterval(timer);

//         const confirmSOS = confirm(
//             "🚨 Emergency SOS\n\nAre you sure this is an emergency?"
//         );

//         if (!confirmSOS) return;

//         seconds = 5;
//         countdown.textContent = `Calling in ${seconds}`;

//         timer = setInterval(() => {

//             seconds--;

//             if (seconds > 0) {
//                 countdown.textContent = `Calling in ${seconds}`;
//             } else {

//                 clearInterval(timer);
//                 countdown.textContent = "";

//                 // Test first with alert
//                 alert("Calling Emergency 112");

//                 // Uncomment this on a mobile device
//                 // window.location.href = "tel:112";
//             }

//         }, 1000);

//     });

//     cancelBtn.addEventListener("click", () => {

//         clearInterval(timer);
//         countdown.textContent = "Emergency cancelled.";

//     });

//     locationBtn.addEventListener("click", () => {

//         if (navigator.geolocation) {

//             navigator.geolocation.getCurrentPosition((position) => {

//                 const lat = position.coords.latitude;
//                 const lon = position.coords.longitude;

//                 status.innerHTML = `
//                     Latitude: ${lat}<br>
//                     Longitude: ${lon}<br>
//                     <a href="https://www.google.com/maps?q=${lat},${lon}" target="_blank">
//                         Open in Google Maps
//                     </a>
//                 `;

//             }, () => {

//                 status.textContent = "Unable to get your location.";

//             });

//         } else {

//             status.textContent = "Geolocation is not supported.";

//         }

//     });

// });

// Emergancy helipline page 
// const searchInput = document.getElementById("searchInput");
// const cards = document.querySelectorAll(".card");

// searchInput.addEventListener("keyup", () => {

//     const value = searchInput.value.toLowerCase();

//     cards.forEach(card => {

//         const text = card.innerText.toLowerCase();

//         if (text.includes(value)) {
//             card.style.display = "block";
//         } else {
//             card.style.display = "none";
//         }

//     });

// });


// ==============================
// Dark Mode Toggle
// ==============================

const icon = document.getElementById("icon");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-theme");
    icon.innerHTML = '<i class="fa-solid fa-moon"></i>';
} else {
    icon.innerHTML = '<i class="fa-solid fa-sun"></i>';
}

icon.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");

    if (document.body.classList.contains("dark-theme")) {
        localStorage.setItem("theme", "dark");
        icon.innerHTML = '<i class="fa-solid fa-moon"></i>';
    } else {
        localStorage.setItem("theme", "light");
        icon.innerHTML = '<i class="fa-solid fa-sun"></i>';
    }
});


// ==============================
// Newsletter Validation
// ==============================

const form = document.querySelector(".newsletter form");

if (form) {

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const email = form.querySelector("input");

        const emailValue = email.value.trim();

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (emailValue === "") {

            alert("Please enter your email address.");

            email.focus();

            return;

        }

        if (!emailPattern.test(emailValue)) {

            alert("Please enter a valid email address.");

            email.focus();

            return;

        }

        alert("🎉 Thank you for subscribing!");

        form.reset();

    });

}


// ==============================
// Smooth Scroll
// ==============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            e.preventDefault();

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});


// ==============================
// Random Safety Tip
// ==============================

const tips = [

    "Always share your travel plans with someone you trust.",

    "Keep emergency contact numbers saved on your phone.",

    "Never share your OTP or passwords with anyone.",

    "Carry a small first-aid kit while travelling.",

    "Wear a helmet every time you ride a two-wheeler.",

    "Check weather updates before starting a long journey.",

    "Lock your doors and windows before leaving home.",

    "Use strong and unique passwords for every account.",

    "Keep your mobile phone charged during emergencies.",

    "Learn basic CPR and first-aid techniques."

];

const tipParagraph = document.querySelector(".tip-box p");

if (tipParagraph) {

    const randomIndex = Math.floor(Math.random() * tips.length);

    tipParagraph.textContent = `"${tips[randomIndex]}"`;

}


// ==============================
// Active Navigation on Scroll
// ==============================

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll(".link a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        const sectionHeight = section.clientHeight;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (current && link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


// ==============================
// Reveal Animation on Scroll
// ==============================

const revealElements = document.querySelectorAll(
    ".category-card, .guide-card, .tip-box"
);

function revealOnScroll() {

    const windowHeight = window.innerHeight;

    revealElements.forEach(element => {

        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {

            element.classList.add("show");

        }

    });

}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();


// ==============================
// Console Message
// ==============================

console.log("SafeGuard Resources Page Loaded Successfully!");