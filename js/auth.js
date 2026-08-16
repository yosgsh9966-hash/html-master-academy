/* =========================================================
   🚀 HTML MASTER ACADEMY
   Firebase Authentication + Firestore
   FINAL VERSION
   ========================================================= */


/* =========================================================
   1️⃣ FIREBASE IMPORTS
========================================================= */

import { initializeApp } from
    "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";

import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signInWithPopup,
    GoogleAuthProvider,
    sendPasswordResetEmail,
    signOut,
    onAuthStateChanged,
    updateProfile
} from
    "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";

import {
    getFirestore,
    doc,
    setDoc,
    getDoc,
    serverTimestamp
} from
    "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";


/* =========================================================
   2️⃣ FIREBASE CONFIG
========================================================= */

const firebaseConfig = {

    apiKey:
        "AIzaSyC20M4Hy2vTBI_kzygUlZbQNezCliFz3I",

    authDomain:
        "html-master-academy.firebaseapp.com",

    projectId:
        "html-master-academy",

    storageBucket:
        "html-master-academy.firebasestorage.app",

    messagingSenderId:
        "785265810868",

    appId:
        "1:785265810868:web:c78627e96898b15aaca6e1",

    measurementId:
        "G-1283VTPB5W"
};


/* =========================================================
   3️⃣ INITIALIZE FIREBASE
========================================================= */

const app =
    initializeApp(firebaseConfig);

const auth =
    getAuth(app);

const db =
    getFirestore(app);

const googleProvider =
    new GoogleAuthProvider();


/* =========================================================
   4️⃣ LOCAL STORAGE KEYS
========================================================= */

const USER_NAME_KEY =
    "htmlMasterUserName";

const USER_EMAIL_KEY =
    "htmlMasterUserEmail";

const REMEMBER_KEY =
    "htmlMasterRemember";


/* =========================================================
   5️⃣ HELPER
   إظهار الرسائل
========================================================= */

function showMessage(
    elementId,
    message,
    type = "error"
) {

    const element =
        document.getElementById(
            elementId
        );


    if (!element) {

        console.warn(
            "Message element not found:",
            elementId
        );

        return;
    }


    element.textContent =
        message;

    element.style.display =
        "block";


    element.classList.remove(
        "success",
        "error",
        "warning"
    );


    element.classList.add(
        "auth-message",
        type
    );
}


/* =========================================================
   6️⃣ FIREBASE ERROR HANDLER - FINAL
========================================================= */

function getFirebaseErrorMessage(error) {

    console.error(
        "🔥 Firebase Error:",
        error
    );

    console.error(
        "🔥 Error Code:",
        error?.code
    );

    console.error(
        "🔥 Error Message:",
        error?.message
    );


    switch (error?.code) {


        /* =========================================
           📝 REGISTER
        ========================================= */

        case "auth/email-already-in-use":

            return "❌ هذا البريد الإلكتروني مستخدم بالفعل. حاول تسجيل الدخول بدلًا من إنشاء حساب جديد.";


        case "auth/invalid-email":

            return "❌ البريد الإلكتروني غير صحيح. تأكد من كتابة البريد بالشكل الصحيح.";


        case "auth/weak-password":

            return "❌ كلمة المرور ضعيفة. استخدم 6 أحرف على الأقل.";


        case "auth/password-does-not-meet-requirements":

            return "❌ كلمة المرور لا تحقق شروط الأمان المطلوبة.";


        case "auth/missing-password":

            return "❌ من فضلك اكتب كلمة المرور.";


        case "auth/admin-restricted-operation":

            return "❌ إنشاء الحساب بالبريد الإلكتروني غير مسموح حاليًا. تأكد من تفعيل Email/Password من Firebase Authentication.";


        case "auth/operation-not-allowed":

            return "❌ طريقة تسجيل الدخول بالبريد الإلكتروني غير مفعلة في Firebase. افتح Firebase > Authentication > Sign-in method وفعل Email/Password.";


        case "auth/invalid-api-key":

            return "❌ يوجد خطأ في إعدادات Firebase API Key.";


        case "auth/app-not-authorized":

            return "❌ هذا الموقع غير مصرح له باستخدام Firebase.";


        case "auth/unauthorized-domain":

            return "❌ هذا الدومين غير مضاف إلى Authorized Domains في Firebase.";


        case "auth/network-request-failed":

            return "❌ توجد مشكلة في الاتصال بالإنترنت.";


        case "auth/too-many-requests":

            return "⚠️ تم إجراء محاولات كثيرة. حاول مرة أخرى لاحقًا.";


        /* =========================================
           🔐 LOGIN
        ========================================= */

        case "auth/user-not-found":

            return "❌ لا يوجد حساب بهذا البريد الإلكتروني.";


        case "auth/wrong-password":

            return "❌ كلمة المرور غير صحيحة.";


        case "auth/invalid-credential":

            return "❌ البريد الإلكتروني أو كلمة المرور غير صحيحة.";


        case "auth/invalid-login-credentials":

            return "❌ البريد الإلكتروني أو كلمة المرور غير صحيحة.";


        case "auth/user-disabled":

            return "❌ هذا الحساب تم تعطيله.";


        case "auth/user-token-expired":

            return "⚠️ انتهت جلسة تسجيل الدخول. سجل الدخول مرة أخرى.";


        /* =========================================
           🔵 GOOGLE
        ========================================= */

        case "auth/popup-closed-by-user":

            return "⚠️ تم إغلاق نافذة Google قبل إكمال تسجيل الدخول.";


        case "auth/popup-blocked":

            return "⚠️ المتصفح منع نافذة Google. اسمح بالنوافذ المنبثقة.";


        case "auth/cancelled-popup-request":

            return "⚠️ تم إلغاء تسجيل الدخول باستخدام Google.";


        case "auth/account-exists-with-different-credential":

            return "⚠️ يوجد حساب بهذا البريد باستخدام طريقة تسجيل دخول مختلفة.";


        /* =========================================
           🔄 GENERAL
        ========================================= */

        case "auth/requires-recent-login":

            return "⚠️ يجب تسجيل الدخول مرة أخرى لإتمام هذه العملية.";


        case "auth/internal-error":

            return "❌ حدث خطأ داخلي في Firebase. حاول مرة أخرى.";


        default:

            /*
             * أهم تعديل:
             * لا نخفي الخطأ الحقيقي.
             */

            if (error?.message) {

                return (
                    "❌ حدث خطأ أثناء العملية: " +
                    error.message
                );
            }


            return (
                "❌ حدث خطأ غير معروف. افتح Console لمعرفة التفاصيل."
            );
    }
}


/* =========================================================
   7️⃣ CREATE / UPDATE STUDENT DOCUMENT
========================================================= */

async function saveStudentData(
    user,
    extraData = {}
) {

    if (!user) {

        return;
    }


    try {

        const userRef =
            doc(
                db,
                "users",
                user.uid
            );


        const existingSnapshot =
            await getDoc(
                userRef
            );


        const existingData =
            existingSnapshot.exists()
                ? existingSnapshot.data()
                : {};


        const studentData = {

            uid:
                user.uid,


            name:
                user.displayName ||
                existingData.name ||
                user.email?.split("@")[0] ||
                "الطالب",


            email:
                user.email ||
                existingData.email ||
                "",


            /*
             * لا نعيد تصفير التقدم
             */

            currentLesson:
                existingData.currentLesson ?? 1,


            completedLessons:
                existingData.completedLessons ?? 0,


            progress:
                existingData.progress ?? 0,


            ...extraData,


            updatedAt:
                serverTimestamp()
        };


        /*
         * لو أول مرة يتم إنشاء الحساب
         */

        if (!existingSnapshot.exists()) {

            studentData.createdAt =
                serverTimestamp();
        }


        await setDoc(
            userRef,
            studentData,
            {
                merge: true
            }
        );


        console.log(
            "✅ تم حفظ بيانات الطالب في Firestore"
        );


    } catch (error) {

        /*
         * لو Firestore فيه مشكلة،
         * تسجيل الدخول نفسه لا يتوقف.
         */

        console.error(
            "Firestore Save Error:",
            error
        );
    }
}


/* =========================================================
   8️⃣ REGISTER
========================================================= */

const registerForm =
    document.getElementById(
        "registerForm"
    );


if (registerForm) {

    registerForm.addEventListener(
        "submit",
        async function (event) {

            event.preventDefault();


            const nameInput =
                document.getElementById(
                    "name"
                );


            const emailInput =
                document.getElementById(
                    "email"
                );


            const passwordInput =
                document.getElementById(
                    "password"
                );


            const confirmPasswordInput =
                document.getElementById(
                    "confirmPassword"
                );


            const agreeTermsInput =
                document.getElementById(
                    "agreeTerms"
                );


            const name =
                nameInput
                    ? nameInput.value.trim()
                    : "";


            const email =
                emailInput
                    ? emailInput.value.trim()
                    : "";


            const password =
                passwordInput
                    ? passwordInput.value
                    : "";


            const confirmPassword =
                confirmPasswordInput
                    ? confirmPasswordInput.value
                    : "";


            const agreeTerms =
                agreeTermsInput
                    ? agreeTermsInput.checked
                    : false;


            /* =====================================
               التحقق
            ===================================== */

            if (!name) {

                showMessage(
                    "authMessage",
                    "⚠️ من فضلك اكتب اسمك.",
                    "error"
                );

                return;
            }


            if (!email) {

                showMessage(
                    "authMessage",
                    "⚠️ من فضلك اكتب البريد الإلكتروني.",
                    "error"
                );

                return;
            }


            if (password.length < 6) {

                showMessage(
                    "authMessage",
                    "⚠️ كلمة المرور يجب أن تكون 6 أحرف على الأقل.",
                    "error"
                );

                return;
            }


            if (
                password !==
                confirmPassword
            ) {

                showMessage(
                    "authMessage",
                    "❌ كلمتا المرور غير متطابقتين.",
                    "error"
                );

                return;
            }


            if (!agreeTerms) {

                showMessage(
                    "authMessage",
                    "⚠️ يجب الموافقة على شروط استخدام المنصة.",
                    "error"
                );

                return;
            }


            const button =
                document.getElementById(
                    "registerButton"
                );


            if (button) {

                button.disabled =
                    true;

                button.textContent =
                    "⏳ جاري إنشاء الحساب...";
            }


            try {

                /* =====================================
                   إنشاء الحساب في Firebase
                ===================================== */

                const userCredential =
                    await createUserWithEmailAndPassword(
                        auth,
                        email,
                        password
                    );


                const user =
                    userCredential.user;


                console.log(
                    "✅ تم إنشاء حساب Firebase:",
                    user.uid
                );


                /* =====================================
                   حفظ الاسم داخل Firebase Auth
                ===================================== */

                await updateProfile(
                    user,
                    {
                        displayName:
                            name
                    }
                );


                /* =====================================
                   حفظ البيانات محليًا
                ===================================== */

                localStorage.setItem(
                    USER_NAME_KEY,
                    name
                );


                localStorage.setItem(
                    USER_EMAIL_KEY,
                    email
                );


                /* =====================================
                   إنشاء ملف الطالب في Firestore
                ===================================== */

                await saveStudentData(
                    user,
                    {
                        name:
                            name,

                        email:
                            email,

                        currentLesson:
                            1,

                        completedLessons:
                            0,

                        progress:
                            0
                    }
                );


                showMessage(
                    "authMessage",
                    "✅ تم إنشاء الحساب بنجاح! جاري الانتقال...",
                    "success"
                );


                /* =====================================
                   الانتقال للصفحة الرئيسية
                ===================================== */

                setTimeout(
                    function () {

                        /*
                         * لو فيه صفحة محفوظة
                         * من auth-guard
                         * نرجع إليها.
                         */

                        const redirect =
                            sessionStorage.getItem(
                                "login_redirect"
                            );


                        if (redirect) {

                            sessionStorage.removeItem(
                                "login_redirect"
                            );


                            window.location.href =
                                redirect;

                        } else {

                            window.location.href =
                                "index.html";
                        }

                    },
                    1000
                );


            } catch (error) {

                /* =====================================
                   عرض الخطأ الحقيقي
                ===================================== */

                console.error(
                    "❌ Register Error:",
                    error
                );


                console.error(
                    "❌ Register Error Code:",
                    error?.code
                );


                console.error(
                    "❌ Register Error Message:",
                    error?.message
                );


                showMessage(
                    "authMessage",
                    getFirebaseErrorMessage(error),
                    "error"
                );


                if (button) {

                    button.disabled =
                        false;

                    button.textContent =
                        "🚀 إنشاء الحساب";
                }
            }

        }
    );
}


/* =========================================================
   9️⃣ LOGIN
========================================================= */

const loginForm =
    document.getElementById(
        "loginForm"
    );


if (loginForm) {

    loginForm.addEventListener(
        "submit",
        async function (event) {

            event.preventDefault();


            const identifierInput =
                document.getElementById(
                    "loginIdentifier"
                );


            const passwordInput =
                document.getElementById(
                    "password"
                );


            const rememberMeInput =
                document.getElementById(
                    "rememberMe"
                );


            const identifier =
                identifierInput
                    ? identifierInput.value.trim()
                    : "";


            const password =
                passwordInput
                    ? passwordInput.value
                    : "";


            const rememberMe =
                rememberMeInput
                    ? rememberMeInput.checked
                    : false;


            if (!identifier) {

                showMessage(
                    "loginMessage",
                    "⚠️ من فضلك اكتب البريد الإلكتروني.",
                    "error"
                );

                return;
            }


            if (!password) {

                showMessage(
                    "loginMessage",
                    "⚠️ من فضلك اكتب كلمة المرور.",
                    "error"
                );

                return;
            }


            const button =
                document.getElementById(
                    "loginButton"
                );


            if (button) {

                button.disabled =
                    true;

                button.textContent =
                    "⏳ جاري تسجيل الدخول...";
            }


            try {

                const userCredential =
                    await signInWithEmailAndPassword(
                        auth,
                        identifier,
                        password
                    );


                const user =
                    userCredential.user;


                console.log(
                    "✅ تم تسجيل الدخول:",
                    user.email
                );


                /* =====================================
                   Remember Me
                ===================================== */

                if (rememberMe) {

                    localStorage.setItem(
                        REMEMBER_KEY,
                        "true"
                    );

                } else {

                    localStorage.removeItem(
                        REMEMBER_KEY
                    );
                }


                const name =
                    user.displayName ||
                    user.email?.split("@")[0] ||
                    "الطالب";


                localStorage.setItem(
                    USER_NAME_KEY,
                    name
                );


                if (user.email) {

                    localStorage.setItem(
                        USER_EMAIL_KEY,
                        user.email
                    );
                }


                /* =====================================
                   تحديث ملف الطالب
                ===================================== */

                await saveStudentData(
                    user,
                    {
                        name:
                            name,

                        email:
                            user.email || ""
                    }
                );


                showMessage(
                    "loginMessage",
                    "✅ تم تسجيل الدخول بنجاح! جاري الانتقال...",
                    "success"
                );


                setTimeout(
                    function () {

                        const redirect =
                            sessionStorage.getItem(
                                "login_redirect"
                            );


                        if (redirect) {

                            sessionStorage.removeItem(
                                "login_redirect"
                            );


                            window.location.href =
                                redirect;

                        } else {

                            window.location.href =
                                "index.html";
                        }

                    },
                    1000
                );


            } catch (error) {

                console.error(
                    "❌ Login Error:",
                    error
                );


                console.error(
                    "❌ Login Error Code:",
                    error?.code
                );


                console.error(
                    "❌ Login Error Message:",
                    error?.message
                );


                showMessage(
                    "loginMessage",
                    getFirebaseErrorMessage(error),
                    "error"
                );


                if (button) {

                    button.disabled =
                        false;

                    button.textContent =
                        "🔐 تسجيل الدخول";
                }
            }

        }
    );
}


/* =========================================================
   🔟 GOOGLE LOGIN
========================================================= */

const googleLoginButton =
    document.getElementById(
        "googleLogin"
    );


if (googleLoginButton) {

    googleLoginButton.addEventListener(
        "click",
        async function () {

            googleLoginButton.disabled =
                true;


            googleLoginButton.textContent =
                "⏳ جاري تسجيل الدخول باستخدام Google...";


            try {

                const result =
                    await signInWithPopup(
                        auth,
                        googleProvider
                    );


                const user =
                    result.user;


                const name =
                    user.displayName ||
                    user.email?.split("@")[0] ||
                    "الطالب";


                localStorage.setItem(
                    USER_NAME_KEY,
                    name
                );


                if (user.email) {

                    localStorage.setItem(
                        USER_EMAIL_KEY,
                        user.email
                    );
                }


                await saveStudentData(
                    user,
                    {
                        name:
                            name,

                        email:
                            user.email || ""
                    }
                );


                const redirect =
                    sessionStorage.getItem(
                        "login_redirect"
                    );


                if (redirect) {

                    sessionStorage.removeItem(
                        "login_redirect"
                    );


                    window.location.href =
                        redirect;

                } else {

                    window.location.href =
                        "index.html";
                }


            } catch (error) {

                console.error(
                    "❌ Google Login Error:",
                    error
                );


                console.error(
                    "❌ Google Error Code:",
                    error?.code
                );


                console.error(
                    "❌ Google Error Message:",
                    error?.message
                );


                showMessage(
                    "loginMessage",
                    getFirebaseErrorMessage(error),
                    "error"
                );


                googleLoginButton.disabled =
                    false;


                googleLoginButton.innerHTML =
                    '<span class="google-icon">G</span> تسجيل الدخول باستخدام Google';
            }

        }
    );
}


/* =========================================================
   1️⃣1️⃣ FORGOT PASSWORD
========================================================= */

const forgotPasswordForm =
    document.getElementById(
        "forgotPasswordForm"
    );


if (forgotPasswordForm) {

    forgotPasswordForm.addEventListener(
        "submit",
        async function (event) {

            event.preventDefault();


            const emailInput =
                document.getElementById(
                    "resetIdentifier"
                );


            const email =
                emailInput
                    ? emailInput.value.trim()
                    : "";


            if (!email) {

                showMessage(
                    "resetMessage",
                    "⚠️ من فضلك اكتب بريدك الإلكتروني.",
                    "error"
                );

                return;
            }


            const button =
                document.getElementById(
                    "sendCodeButton"
                );


            if (button) {

                button.disabled =
                    true;

                button.textContent =
                    "⏳ جاري إرسال الرابط...";
            }


            try {

                await sendPasswordResetEmail(
                    auth,
                    email
                );


                showMessage(
                    "resetMessage",
                    "✅ تم إرسال رابط استعادة كلمة المرور إلى بريدك الإلكتروني. افحص Inbox وSpam.",
                    "success"
                );


            } catch (error) {

                console.error(
                    "❌ Password Reset Error:",
                    error
                );


                console.error(
                    "❌ Reset Error Code:",
                    error?.code
                );


                console.error(
                    "❌ Reset Error Message:",
                    error?.message
                );


                showMessage(
                    "resetMessage",
                    getFirebaseErrorMessage(error),
                    "error"
                );
            }


            if (button) {

                button.disabled =
                    false;

                button.textContent =
                    "📩 إرسال رابط الاستعادة";
            }

        }
    );
}


/* =========================================================
   1️⃣2️⃣ SHOW / HIDE PASSWORD
========================================================= */

function setupPasswordToggle(
    buttonId,
    inputId
) {

    const button =
        document.getElementById(
            buttonId
        );


    const input =
        document.getElementById(
            inputId
        );


    if (!button || !input) {

        return;
    }


    if (
        button.dataset.passwordReady ===
        "true"
    ) {

        return;
    }


    button.dataset.passwordReady =
        "true";


    button.addEventListener(
        "click",
        function () {

            if (
                input.type ===
                "password"
            ) {

                input.type =
                    "text";


                button.textContent =
                    "🙈";


                button.setAttribute(
                    "aria-label",
                    "إخفاء كلمة المرور"
                );

            } else {

                input.type =
                    "password";


                button.textContent =
                    "👁️";


                button.setAttribute(
                    "aria-label",
                    "إظهار كلمة المرور"
                );
            }

        }
    );
}


/* تسجيل الدخول */

setupPasswordToggle(
    "togglePassword",
    "password"
);


/* التسجيل */

setupPasswordToggle(
    "toggleRegisterPassword",
    "password"
);


/* تأكيد كلمة المرور */

setupPasswordToggle(
    "toggleConfirmPassword",
    "confirmPassword"
);


/* =========================================================
   1️⃣3️⃣ LOGOUT
========================================================= */

const logoutButtons =
    document.querySelectorAll(
        "#logoutButton, .logout-button, [data-logout], [data-logout-button]"
    );


logoutButtons.forEach(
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
            async function (event) {

                event.preventDefault();


                try {

                    await signOut(
                        auth
                    );


                    localStorage.removeItem(
                        USER_NAME_KEY
                    );


                    localStorage.removeItem(
                        USER_EMAIL_KEY
                    );


                    localStorage.removeItem(
                        REMEMBER_KEY
                    );


                    window.location.href =
                        "login.html";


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
        );
    }
);


/* =========================================================
   1️⃣4️⃣ AUTH STATE
========================================================= */

onAuthStateChanged(
    auth,
    async function (user) {

        const userNameElements =
            document.querySelectorAll(
                "[data-user-name]"
            );


        const loginButtons =
            document.querySelectorAll(
                "[data-login-button]"
            );


        const logoutButtons =
            document.querySelectorAll(
                "[data-logout-button], [data-logout]"
            );


        /* =====================================
           USER LOGGED IN
        ===================================== */

        if (user) {

            console.log(
                "✅ المستخدم مسجل الدخول:",
                user.email
            );


            const name =
                user.displayName ||
                user.email?.split("@")[0] ||
                "الطالب";


            /* =====================================
               Local Storage
            ===================================== */

            localStorage.setItem(
                USER_NAME_KEY,
                name
            );


            if (user.email) {

                localStorage.setItem(
                    USER_EMAIL_KEY,
                    user.email
                );
            }


            /* =====================================
               إظهار الاسم
            ===================================== */

            userNameElements.forEach(
                function (element) {

                    element.textContent =
                        "👋 " + name;


                    element.style.display =
                        "inline-block";
                }
            );


            /* =====================================
               إخفاء Login
            ===================================== */

            loginButtons.forEach(
                function (button) {

                    button.style.display =
                        "none";
                }
            );


            /* =====================================
               إظهار Logout
            ===================================== */

            logoutButtons.forEach(
                function (button) {

                    button.style.display =
                        "inline-block";
                }
            );


            /* =====================================
               حفظ بيانات الطالب
            ===================================== */

            await saveStudentData(
                user,
                {
                    name:
                        name,

                    email:
                        user.email || ""
                }
            );

        }


        /* =====================================
           USER NOT LOGGED IN
        ===================================== */

        else {

            console.log(
                "ℹ️ الطالب غير مسجل الدخول."
            );


            /* إخفاء الاسم */

            userNameElements.forEach(
                function (element) {

                    element.style.display =
                        "none";
                }
            );


            /* إظهار Login */

            loginButtons.forEach(
                function (button) {

                    button.style.display =
                        "inline-flex";
                }
            );


            /* إخفاء Logout */

            logoutButtons.forEach(
                function (button) {

                    button.style.display =
                        "none";
                }
            );
        }

    }
);


/* =========================================================
   1️⃣5️⃣ OPTIONAL LOGIN REMINDER
========================================================= */

document
    .querySelectorAll(
        "[data-login-reminder]"
    )
    .forEach(
        function (button) {

            button.addEventListener(
                "click",
                function (event) {

                    event.preventDefault();


                    if (!auth.currentUser) {

                        const goLogin =
                            confirm(
                                "💡 أنت تستخدم المنصة بدون تسجيل دخول.\n\nسجّل الدخول لحفظ تقدمك في الدروس والامتحانات.\n\nهل تريد تسجيل الدخول الآن؟"
                            );


                        if (goLogin) {

                            window.location.href =
                                "login.html";
                        }

                    } else {

                        alert(
                            "✅ أنت مسجل الدخول بالفعل، وسيتم حفظ تقدمك."
                        );
                    }

                }
            );
        }
    );


/* =========================================================
   1️⃣6️⃣ GLOBAL AUTH API
   باقي ملفات المشروع تقدر تستخدمه
========================================================= */

window.htmlMasterAuth = {

    auth:
        auth,


    db:
        db,


    getCurrentUser:
        function () {

            return auth.currentUser;
        },


    isLoggedIn:
        function () {

            return !!auth.currentUser;
        },


    login:
        function () {

            /*
             * لو كان هناك صفحة محفوظة،
             * auth-guard سيعيد المستخدم إليها.
             */

            window.location.href =
                "login.html";
        },


    logout:
        async function () {

            await signOut(
                auth
            );
        },


    saveStudentData:
        saveStudentData

};


/* =========================================================
   1️⃣7️⃣ SUCCESS
========================================================= */

console.log(
    "🔥 HTML Master Academy Auth.js Loaded Successfully"
);


console.log(
    "🔐 Firebase Authentication جاهز."
);


console.log(
    "☁️ Firebase Authentication + Firestore جاهزان."
);