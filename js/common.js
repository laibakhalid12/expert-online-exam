// ========================================
// GLOBAL WHATSAPP SYSTEM
// ========================================

document.addEventListener("DOMContentLoaded", function () {

    const whatsappURL =
        `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(CONFIG.message)}`;

    document.querySelectorAll(".whatsapp-link").forEach(link => {

        link.href = whatsappURL;

        link.target = "_blank";

    });

});