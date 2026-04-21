function openResume() {
    const modal = document.getElementById("resumeModal");
    modal.classList.add("active");
}
 
function closeResume() {
    const modal = document.getElementById("resumeModal");
    modal.classList.remove("active");
}
 
function openContact() {
    const modal = document.getElementById("contactModal");
    modal.classList.add("active");
}
 
function closeContact() {
    const modal = document.getElementById("contactModal");
    modal.classList.remove("active");
}
 
/* close popup if clicked outside */
 
window.onclick = function(event) {
 
    const resumeModal = document.getElementById("resumeModal");
    const contactModal = document.getElementById("contactModal");
 
    if (event.target === resumeModal) {
        resumeModal.classList.remove("active");
    }
 
    if (event.target === contactModal) {
        contactModal.classList.remove("active");
    }
 
    if (event.target === imagePopup) {
        imagePopup.style.display = "none";
    }
 
};
 
 
 
/* ================= IMAGE POPUP FOR EXPERIENCE ================= */
 
function openPopup(img) {
 
    const popup = document.getElementById("imagePopup");
    const popupImg = document.getElementById("popupImg");
    const popupText = document.getElementById("popupText");
 
    popup.style.display = "flex";
    popupImg.src = img.src;
    popupText.innerText = img.alt;
 
}
 
function closePopup() {
 
    const popup = document.getElementById("imagePopup");
    popup.style.display = "none";
 
}
 
 
 
/* ================= ESCAPE KEY CLOSES ALL MODALS ================= */
 
document.addEventListener("keydown", function(e) {
    if (e.key !== "Escape") return;
    closeResume();
    closeContact();
    closePopup();
});
 
 
 
/* ================= PAUSE IMAGE SCROLL ON HOVER ================= */
 
const track = document.querySelector(".image-track");
if (track) {
    track.addEventListener("mouseenter", () => track.style.animationPlayState = "paused");
    track.addEventListener("mouseleave", () => track.style.animationPlayState = "running");
}
 
 
 
/* ================= SCROLL FADE-IN ANIMATION ================= */
 
const fadeObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, { threshold: 0.1 });
 
document.querySelectorAll(".card, .skill, .tool").forEach(function(el) {
    el.classList.add("fade-in");
    fadeObserver.observe(el);
});
