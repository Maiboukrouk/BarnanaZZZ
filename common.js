import {initializeApp} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {getFirestore,collection,doc,getDocs,setDoc,updateDoc,deleteDoc,onSnapshot,query,where} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import {getAuth,GoogleAuthProvider,signInWithPopup,signOut,onAuthStateChanged} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
// ถ้าเชื่อมต่อไม่ได้ ให้คัดลอก firebaseConfig จาก Firebase Console มาวางทับตรงนี้
const firebaseConfig={
  apiKey:"AIzaSyBIXxZEcC9VTbOSWHZQ59ul8c-wRgV8TiQ",
  authDomain:"barnanazzz-f1084.firebaseapp.com",
  projectId:"barnanazzz-f1084",
  storageBucket:"barnanazzz-f1084.firebasestorage.app",
  messagingSenderId:"545717101425",
  appId:"1:545717101425:web:47265d4c635329d0c3ccd0"
};
export const app=initializeApp(firebaseConfig),db=getFirestore(app),auth=getAuth(app);
export {collection,doc,getDocs,setDoc,updateDoc,deleteDoc,onSnapshot,query,where,GoogleAuthProvider,signInWithPopup,signOut,onAuthStateChanged};
export const SELLER="w.channet2547@gmail.com";
export const $=id=>document.getElementById(id);
export const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
export const fmt=n=>"฿"+Math.round(n).toLocaleString("th-TH");
export const today=()=>new Date().toLocaleDateString("sv-SE");
export const DEF=[{id:"croffle",n:"Croffle Barnana",e:"🥐",p:79,tag:1},{id:"rainbow",n:"Barnana สปริงเคิลสายรุ้ง",e:"🌈",p:49},{id:"coconut",n:"Barnana มะพร้าว",e:"🥥",p:49},{id:"lotus",n:"Barnana Lotus Biscoff",e:"🍪",p:59},{id:"oreo",n:"Barnana Oreo",e:"🖤",p:59}];
export const DEFC={croffle:30,rainbow:18,coconut:19,lotus:25,oreo:24};
