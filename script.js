const filterBtns = document.querySelectorAll(".filter-btn");
const videoCards = document.querySelectorAll(".video-card");

filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelector(".active").classList.remove("active");
        btn.classList.add("active");

        const category = btn.dataset.category;

        videoCards.forEach(card => {
                card.style.display = 
                category === "all" || card.dataset.category === category
                    ? "block"
                    : "none";
        });
    });
});

const closeBtn = document.getElementById("close-btn");

videoCards.forEach(card => {
    card.addEventListener("click", () => {
        const videoSrc = card.querySelector("video").src;
       
    });
});
closeBtn.addEventListener("click", () => {

});