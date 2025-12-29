const firebaseConfig = {
    apiKey: "AIzaSyBxBFMJ6cAxJPaQh7s94qo9CQ270oH7Ydk",
    authDomain: "tournamentsystem-6aa62.firebaseapp.com",
    databaseURL: "https://tournamentsystem-6aa62-default-rtdb.firebaseio.com",
    projectId: "tournamentsystem-6aa62",
    storageBucket: "tournamentsystem-6aa62.firebasestorage.app",
    messagingSenderId: "369520501636",
    appId: "1:369520501636:web:1a8cb21a079d2434b9f3d1"
};
firebase.initializeApp(firebaseConfig);
const db = firebase.database();
function safeB64Encode(str) { return btoa(unescape(encodeURIComponent(str))); }
function safeB64Decode(str) { try { return decodeURIComponent(escape(atob(str))); } catch(e) { return str; } }