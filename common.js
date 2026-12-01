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
export const TZ="Australia/Melbourne";
export const dstr=d=>d.toLocaleDateString("sv-SE",{timeZone:TZ});
export const today=()=>dstr(new Date());
export const fmt=n=>"A$"+(+n||0).toFixed(2);
export const DEF=[{id:"croffle",n:"Croffle Barnana",e:"🥐",p:12,tag:1},{id:"rainbow",n:"Barnana สปริงเคิลสายรุ้ง",e:"🌈",p:8},{id:"coconut",n:"Barnana มะพร้าว",e:"🥥",p:8},{id:"lotus",n:"Barnana Lotus Biscoff",e:"🍪",p:9},{id:"oreo",n:"Barnana Oreo",e:"🖤",p:9}];
export const DEFC={croffle:4.5,rainbow:3,coconut:3,lotus:3.5,oreo:3.5};
export const DEFN={croffle:"Croffle Barnana",rainbow:"Barnana Rainbow Sprinkles",coconut:"Barnana Coconut",lotus:"Barnana Lotus Biscoff",oreo:"Barnana Oreo"};
// บัญชีรับโอนของร้าน (ใส่ชื่อบัญชีใน name ถ้าต้องการให้ลูกค้าเห็น)
export const PAY={bsb:"067-873",acc:"26749822",name:""};
// ---- ภาษา (ค่าเริ่มต้น: อังกฤษ) ----
export let LANG=localStorage.getItem("bz_lang")||"en";
export const setLang=l=>{LANG=l;localStorage.setItem("bz_lang",l)};
export const nm=x=>LANG==="en"?(DEFN[x.id]||x.n):x.n;
const DS=[
["1. เลือกเมนู","1. Choose your items"],["ถัดไป","Next"],["กลับ","Back"],["2. กรอกข้อมูล","2. Your details"],["ชื่อบัญชี","Account name"],["ชื่อ","Name"],["เบอร์โทร","Phone"],["หมายเหตุ (ไม่บังคับ)","Notes (optional)"],["หมายเหตุ","Notes"],["3. ชำระเงิน","3. Payment"],["การชำระเงิน","Payment"],["รวม","Total"],
["🏦 โอนผ่านธนาคาร","🏦 Bank transfer"],["เลขที่บัญชี","Account number"],["โอนเงิน","Bank transfer"],["💵 จ่ายเงินสดที่หน้าร้าน","💵 Pay cash at the shop"],["ร้านยังไม่ได้ตั้งค่า PayID","The shop has not set up PayID yet"],["ยอดโอน","Amount"],
["โอนแล้วกดปุ่ม ฉันชำระแล้ว และใส่ชื่อของคุณเป็นข้อความอ้างอิง","After transferring, tap “I’ve paid” and use your name as the reference"],["ฉันชำระแล้ว","I’ve paid"],["ยืนยันการสั่ง","Confirm order"],
["ไม่พบออเดอร์ของคุณในคิววันนี้","Your order was not found in today’s queue"],["ออเดอร์อาจถูกลบหรือเป็นของวันก่อน","It may have been deleted or be from a previous day"],["กำลังโหลดคิว…","Loading queue…"],["หมายเลขคิว","Queue number"],["4. สถานะคิวของคุณ","4. Your queue status"],
["❌ ออเดอร์ถูกยกเลิก","❌ Order cancelled"],["✅ อาหารพร้อมรับแล้ว","✅ Ready for pickup"],["👨‍🍳 กำลังทำ","👨‍🍳 Preparing"],["⏳ รอคิว","⏳ Waiting"],["คิวก่อนหน้า","Orders ahead"],["เวลารอโดยประมาณ","Estimated wait"],["ถึงคิวแล้ว","Your turn"],[" นาที"," min"],[" คิว"," orders"],
["🔔 อาหารพร้อมแล้ว รับที่หน้าร้านได้เลย!","🔔 Your order is ready. Please collect it at the counter!"],["รายการที่สั่ง","Your items"],["ชำระเงินสดที่หน้าร้าน","Pay cash at the shop"],["ชำระเงินแล้ว","Paid"],["อัปเดตอัตโนมัติ","Updates automatically"],["สั่งรายการใหม่","New order"],
["กรุณากรอกชื่อ","Please enter your name"],["กรุณากรอกเบอร์โทรให้ถูกต้อง","Please enter a valid phone number"],["สั่งไม่สำเร็จ ลองใหม่อีกครั้ง","Order failed, please try again"],
["ผู้ขาย","Seller"],["เข้าสู่ระบบผู้ขาย","Seller login"],["ล็อกอินด้วย Google","Sign in with Google"],["ไม่มีสิทธิ์","has no access"],["บัญชี","Account"],["ออกจากระบบ","Sign out"],["📊 แดชบอร์ด","📊 Dashboard"],["วันนี้","Today"],["7 วัน","7 days"],["ทั้งหมด","All"],
["รายได้ 7 วันล่าสุด","Revenue, last 7 days"],["รายได้","Revenue"],["ต้นทุนสินค้า","Cost of goods"],["กำไรขั้นต้น","Gross profit"],["ค่าใช้จ่ายอื่น (ค่าเช่า ค่าแก๊ส ฯลฯ)","Other expenses (rent, gas, etc.)"],["ค่าใช้จ่ายอื่น","Other expenses"],["กำไรสุทธิรายวัน:","Daily net profit:"],["กำไรสุทธิ","Net profit"],["ออเดอร์ / มาร์จิ้น","Orders / margin"],
["ยอดขายรายเมนู","Sales by item"],["เมนู","Item"],["ชิ้น","Qty"],["ยอดขาย","Sales"],["กำไร","Profit"],["ยังไม่มีข้อมูล","No data yet"],["ออเดอร์วันนี้","Today’s orders"],["โทร","Tel"],["เงินสด","Cash"],["✅ จ่ายแล้ว","✅ Paid"],["❌ ยังไม่จ่าย","❌ Unpaid"],
["รับเงินแล้ว","Mark paid"],["รอคิว","Waiting"],["กำลังทำ","Preparing"],["เสร็จ","Done"],["ยกเลิก","Cancel"],["✏️ แก้ไข","✏️ Edit"],["แก้ไข","Edit"],["ยังไม่มีออเดอร์","No orders yet"],["ตั้งราคา / ต้นทุนต่อชิ้น","Prices / cost per item"],["ช่องซ้าย = ราคาขาย ช่องขวา = ต้นทุน","Left = price, right = cost"],
["นาทีต่อคิว","Minutes per order"],["บันทึกราคา/ต้นทุน","Save prices / costs"],["จำนวนเงิน","Amount"],["เพิ่มค่าใช้จ่าย","Add expense"],["จ่ายแล้ว","Paid"],["ยังไม่จ่าย","Unpaid"],["บันทึกไม่สำเร็จ","Could not save"],["บันทึกแล้ว","Saved"],["บันทึก","Save"],["ปิด","Close"],
["🗑 ลบออเดอร์","🗑 Delete order"],["⚠️ กดอีกครั้งเพื่อยืนยันลบ","⚠️ Tap again to confirm delete"],["ล็อกอินไม่สำเร็จ: ","Sign-in failed: "],["ลบไม่สำเร็จ","Could not delete"],["กรอกรายการและจำนวนเงิน","Enter a label and an amount"],
["ต้องมีอย่างน้อย 1 รายการ ถ้าไม่ต้องการออเดอร์นี้ ให้กดยกเลิกหรือลบ","At least 1 item is required. To remove the order, cancel or delete it."],["รายการ","Item"]
].sort((a,b)=>b[0].length-a[0].length);
export const T=s=>LANG==="en"?DS.reduce((a,[k,v])=>a.split(k).join(v),String(s)):s;
const _al=window.alert.bind(window);window.alert=m=>_al(T(m));
