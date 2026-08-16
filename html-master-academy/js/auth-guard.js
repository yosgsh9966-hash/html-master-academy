/* =========================================================
   🛡️ HTML MASTER ACADEMY
   Firebase Auth Guard - FINAL VERSION
   ========================================================= */

import {
    initializeApp
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";

import {
    getAuth,
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";


/* =========================================================
   🔥 FIREBASE CONFIG
========================================================= */

const firebaseConfig = {
    apiKey: "AIzaSyC20M4Hy2vTBI_kzygUlZbQNezCliFz3I",
    authDomain: "html-master-academy.firebaseapp.com",
    projectId: "html-master-academy",
    storageBucket: "html-master-academy.firebasestorage.app",
    messagingSenderId: "785265810868",
    appId: "1:785265810868:web:c78627e96898b15aaca6e1",
    measurementId: "G-1283VTPB5W"
};


/* =========================================================
   🚀 INITIALIZE FIREBASE
========================================================= */

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);


/* =========================================================
   📍 LOGIN REDIRECT
========================================================= */

function getLoginPath() {

    const path =
        window.location.pathname.toLowerCase();

    /*
     * لو الصفحة داخل lessons
     */

    if (path.includes("/lessons/")) {
        return "../login.html";
    }

    /*
     * لو الصفحة في المجلد الرئيسي
     */

    return "login.html";
}


/* =========================================================
   📍 SAVE CURRENT PAGE
========================================================= */

function saveCurrentPage() {

    try {

        sessionStorage.setItem(
            "login_redirect",
            window.location.href
        );

    } catch (error) {

        console.warn(
            "تعذر حفظ الصفحة الحالية:",
            error
        );
    }
}


/* =========================================================
   👤 UPDATE USER NAME
========================================================= */

function updateUserElements(user) {

    if (!user) {
        return;
    }


    const name =
        user.displayName ||
        user.email?.split("@")[0] ||
        "الطالب";


    const nameElements =
        document.querySelectorAll(
            "[data-user-name]"
        );


    nameElements.forEach(
        function (element) {

            element.textContent =
                "👋 " + name;

            element.style.display =
                "inline-block";
        }
    );


    const emailElements =
        document.querySelectorAll(
            "[data-user-email]"
        );


    emailElements.forEach(
        function (element) {

            element.textContent =
                user.email || "";

        }
    );
}


/* =========================================================
   🚪 LOGOUT
========================================================= */

async function logout() {

    try {

        await signOut(auth);

        localStorage.removeItem(
            "htmlMasterUserName"
        );

        localStorage.removeItem(
            "htmlMasterUserEmail"
        );

        localStorage.removeItem(
            "htmlMasterRemember"
        );

        sessionStorage.removeItem(
            "login_redirect"
        );


        window.location.href =
            getLoginPath();


    } catch (error) {

        console.error(
            "Logout Error:",
            error
        );

        alert(
            "❌ حدث خطأ أثناء تسجيل الخروج."
        );
    }
}


/* =========================================================
   🔘 SETUP LOGOUT BUTTONS
========================================================= */

function setupLogoutButtons() {

    const buttons =
        document.querySelectorAll(
            "#logoutButton, .logout-button, [data-logout], [data-logout-button]"
        );


    buttons.forEach(
        function (button) {

            if (
                button.dataset.logoutReady ===
                "true"
            ) {
                return;
            }


            button.dataset.logoutReady =
                "true";


            button.addEventListener(
                "click",
                function (event) {

                    event.preventDefault();

                    logout();

                }
            );
        }
    );
}


/* =========================================================
   🔐 PROTECT PAGE
========================================================= */

function protectPage() {

    /*
     * ننتظر Firebase
     * بدل LocalStorage
     */

    onAuthStateChanged(
        auth,
        function (user) {

            /* =========================================
               👤 USER LOGGED IN
            ========================================= */

            if (user) {

                console.log(
                    "✅ Firebase: المستخدم مسجل الدخول:",
                    user.email
                );


                /*
                 * إظهار الصفحة
                 */

                if (document.body) {

                    document.body.style.display =
                        "";
                }


                /*
                 * إظهار بيانات المستخدم
                 */

                updateUserElements(user);


                /*
                 * تجهيز Logout
                 */

                setupLogoutButtons();


                /*
                 * حفظ بيانات المستخدم محليًا
                 */

                const name =
                    user.displayName ||
                    user.email?.split("@")[0] ||
                    "الطالب";


                localStorage.setItem(
                    "htmlMasterUserName",
                    name
                );


                if (user.email) {

                    localStorage.setItem(
                        "htmlMasterUserEmail",
                        user.email
                    );
                }


                console.log(
                    "✅ تم السماح بدخول الصفحة."
                );

                return;
            }


            /* =========================================
               ❌ USER NOT LOGGED IN
            ========================================= */

            console.log(
                "❌ Firebase: المستخدم غير مسجل الدخول."
            );


            /*
             * حفظ الصفحة
             */

            saveCurrentPage();


            /*
             * إخفاء الصفحة
             */

            if (document.body) {

                document.body.style.display =
                    "none";
            }


            /*
             * الذهاب لتسجيل الدخول
             */

            window.location.replace(
                getLoginPath()
            );

        }
    );
}


/* =========================================================
   🌍 GLOBAL AUTH GUARD API
========================================================= */

window.HTMLMasterAuthGuard = {

    isLoggedIn: function () {

        return !!auth.currentUser;
    },


    getUser: function () {

        return auth.currentUser;
    },


    logout: logout,


    protectPage: protectPage

};


/* =========================================================
   🚀 START
========================================================= */

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        protectPage
    );

} else {

    protectPage();

}


console.log(
    "🛡️ HTML Master Academy Auth Guard Loaded Successfully"
);