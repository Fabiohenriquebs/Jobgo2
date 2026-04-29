import { auth } from "./firebase.js";
import { signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

window.toggleMenu = function () {
  const menu = document.getElementById("menu");
  menu.style.right = menu.style.right === "0px" ? "-250px" : "0px";
};

window.logout = async function () {
  await signOut(auth);
  window.location.href = "index.html";
};