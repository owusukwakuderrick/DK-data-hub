import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import {
    getFirestore,
    doc,
    getDoc,
    writeBatch
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyD_6_6zfGwu3i0lJslprCJ1r4od1Ogj9b",
    authDomain: "dk-data-hub-ad19d.firebaseapp.com",
    projectId: "dk-data-hub-ad19d",
    storageBucket: "dk-data-hub-ad19d.firebasestorage.app",
    messagingSenderId: "543980118779",
    appId: "1:543980118779:web:87040d1931462f2e70065e",
    measurementId: "G-FZR4FMKQFJ"
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const db = getFirestore(app);

// Save private order and public tracking information together
window.saveOrderToFirestore = async function(order) {
    const batch = writeBatch(db);

    const privateOrderRef = doc(db, "orders", order.reference);
    const publicOrderRef = doc(db, "publicOrders", order.reference);

    batch.set(privateOrderRef, order);

    batch.set(publicOrderRef, {
        reference: order.reference,
        network: order.network,
        bundle: order.bundle,
        amount: order.amount,
        status: order.status,
        date: order.date
    });

    await batch.commit();
};

// Retrieve only public tracking information
window.findOrderInFirestore = async function(reference) {
    const orderRef = doc(db, "publicOrders", reference);
    const snapshot = await getDoc(orderRef);

    if (snapshot.exists()) {
        return snapshot.data();
    }

    return null;
};