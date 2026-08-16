/* =========================================================
    🌙 HTML MASTER ACADEMY
    Dark / Light Mode - Final Clean Version
    ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    const STORAGE_KEY = "site_theme";
    const themeBtn = document.getElementById("themeToggle");
    const body = document.body;

    // 1. تطبيق الوضع المحفوظ فوراً عند تحميل الصفحة
    const savedTheme = localStorage.getItem(STORAGE_KEY);
    
    if (savedTheme === "light") {
        body.classList.add("light-mode");
        if (themeBtn) {
            themeBtn.textContent = "🌙";
            themeBtn.setAttribute("aria-label", "تفعيل الوضع الليلي");
            themeBtn.setAttribute("title", "الوضع الليلي");
        }
    } else {
        body.classList.remove("light-mode");
        if (themeBtn) {
            themeBtn.textContent = "☀️";
            themeBtn.setAttribute("aria-label", "تفعيل الوضع الصباحي");
            themeBtn.setAttribute("title", "الوضع الصباحي");
        }
    }

    // 2. تفعيل الحدث عند الضغط على الزر
    if (themeBtn) {
        themeBtn.addEventListener("click", (event) => {
            event.preventDefault();
            
            body.classList.toggle("light-mode");

            if (body.classList.contains("light-mode")) {
                localStorage.setItem(STORAGE_KEY, "light");
                themeBtn.textContent = "🌙";
                themeBtn.setAttribute("aria-label", "تفعيل الوضع الليلي");
                themeBtn.setAttribute("title", "الوضع الليلي");
            } else {
                localStorage.setItem(STORAGE_KEY, "dark");
                themeBtn.textContent = "☀️";
                themeBtn.setAttribute("aria-label", "تفعيل الوضع الصباحي");
                themeBtn.setAttribute("title", "الوضع الصباحي");
            }
        });
    }
});