import { auth } from "./firebase-config.js";
import {
    GoogleAuthProvider,
    signInWithPopup,
    signOut
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const provider = new GoogleAuthProvider();
const googleBtn = document.getElementById("googleLogin");

if (googleBtn) {
    googleBtn.addEventListener("click", (e) => {
        e.preventDefault();

        signInWithPopup(auth, provider)
            .then(() => {
                window.location.href = "dashboard.html";
            })
            .catch(err => {
                console.error("ERRO FIREBASE:", err);
                alert(err.message);
            });
    });
}

// LOGOUT
const logoutBtn = document.getElementById("logout");
if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
        signOut(auth).then(() => {
            window.location.href = "login.html";
        });
    });
}

