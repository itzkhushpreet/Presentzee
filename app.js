// import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
// import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } 
// from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";
// import { getFirestore, doc, setDoc } 
// from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

// const firebaseConfig = {
//     apiKey: "YOUR-API-KEY",
//     authDomain: "YOUR-DOMAIN.firebaseapp.com",
//     projectId: "YOUR-PROJECT-ID",
//     storageBucket: "YOUR-BUCKET.appspot.com",
//     messagingSenderId: "YOUR-SENDER-ID",
//     appId: "YOUR-APP-ID"
// };

// const app = initializeApp(firebaseConfig);
// const auth = getAuth(app);
// const db = getFirestore(app);

// async function signup() {
//     const name = document.getElementById("name").value;
//     const email = document.getElementById("email").value;
//     const password = document.getElementById("password").value;
    
//     try {
//         const userCredential = await createUserWithEmailAndPassword(auth, email, password);
//         const user = userCredential.user;

//         await setDoc(doc(db, "users", user.uid), {
//             name: name,
//             email: email
//         });

//         document.getElementById("message").innerText = "✅ Signup Successful!";
//     } 
//     catch (error) {
//         document.getElementById("message").innerText = error.message;
//     }
// }

// async function login() {
//     const email = document.getElementById("email").value;
//     const password = document.getElementById("password").value;

//     try {
//         await signInWithEmailAndPassword(auth, email, password);
//         document.getElementById("message").innerText = "✅ Login Successful!";
//     } 
//     catch (error) {
//         document.getElementById("message").innerText = error.message;
//     }
// }

// window.signup = signup;
// window.login = login;
// console.log("Hello world");
const express = require('express')
const app = express()
const port = 3000 

app.get('/', (req, res) => {
  res.send('Hello World!')
})
// app.get('/twitter',(req,res)=>){
//     res.send('hiteshdotcom')
// }

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})