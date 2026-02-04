// Tab switching (basic demo)
const tabs = document.querySelectorAll(".tab");

tabs.forEach(tab => {
    tab.addEventListener("click", () => {
        tabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        alert(tab.innerText + " section coming soon 😄");
    });
});
