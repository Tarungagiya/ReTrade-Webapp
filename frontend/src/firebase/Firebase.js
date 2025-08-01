// firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyANa4bPsZYHF58W22daAH1Qb58jELJhrSQ",
    authDomain: "retrade-8f131.firebaseapp.com",
    projectId: "retrade-8f131",
    appId: "1:1037638146849:web:c185e1c0dd813721213c60"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider };
