import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import {
    getFirestore,
    collection,
    doc,
    setDoc,
    getDocs,
    query,
    where
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyD_6_6zfGwu3i0lJslprCJ1r4od1Ogjb9k",
    authDomain: "dk-data-hub-ad19d.firebaseapp.com",
    projectId: "dk-data-hub-ad19d",
    storageBucket: "dk-data-hub-ad19d.firebasestorage.app",
    messagingSenderId: "543980118779",
    appId: "1:543980118779:web:87040d1931462f2e70065e",
    measurementId: "G-FZR4FMKQFJ"
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const db = getFirestore(app);

window.saveOrderToFirestore = async function(order) {
    await setDoc(doc(db, "orders", order.reference), order);
};

window.findOrderInFirestore = async function(reference) {
    const q = query(collection(db, "orders"), where("reference", "==", reference));
    const snapshot = await getDocs(q);
    if (!snapshot.empty) {
        return snapshot.docs[0].data();
    }
    return null;
};