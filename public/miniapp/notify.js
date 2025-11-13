
export function showNotification(text, type="info") {
    const box = document.createElement("div");
    box.className = "notif-box " + type;
    box.innerText = text;

    document.body.appendChild(box);

    setTimeout(() => {
        box.style.opacity = 0;
        setTimeout(()=> box.remove(), 300);
    }, 2500);
}
