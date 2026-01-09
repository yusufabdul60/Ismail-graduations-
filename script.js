for (let i = 0; i < 25; i++) {
    let star = document.createElement("div");
    star.className = "star";
    star.innerHTML = "🌟";

    star.style.left = Math.random() * 100 + "vw";
    star.style.top = Math.random() * 100 + "vh";
    star.style.animationDuration = (Math.random() * 5 + 5) + "s";

    document.body.appendChild(star);
}
