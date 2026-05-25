// Désactiver clic droit
document.addEventListener("contextmenu", e => e.preventDefault());

// Bloquer touches devtools
document.addEventListener("keydown", e => {
    if (
        e.ctrlKey && e.shiftKey && (e.key === "I" || e.key === "C" || e.key === "J") ||
        e.key === "F12" ||
        (e.ctrlKey && e.key === "U")
    ) {
        e.preventDefault();
        alert("Action non autorisée.");
    }
});

// Désactiver sélection + copier/coller
document.addEventListener("copy", e => e.preventDefault());
document.addEventListener("cut", e => e.preventDefault());
document.addEventListener("paste", e => e.preventDefault());
document.addEventListener("selectstart", e => e.preventDefault());

// Détection devtools (boucle)
setInterval(() => {
    const before = performance.now();
    debugger;
    const after = performance.now();
    if (after - before > 10) {
        window.location.href = "about:blank";
    }
}, 300);
