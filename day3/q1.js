// 문제 1. 메뉴판 DOM 다루기
let title = document.querySelector("#cafe-title");
let menu = document.querySelectorAll(".menu");

let textContent = menu.length;
console.log(`${title.textContent}: ${menu.length}`);

menu.forEach((menu, index) => {
  console.log(`${index + 1}. ${menu.textContent}`);
});

title.textContent = "KANT 카페 메뉴판";
menu[1].classList.add("best");
menu[3].classList.toggle("soldout");
console.log(`녹차라떼 품절 여부 : ${menu[3].classList.contains("soldout")}`);

let menu_add = document.createElement("li");
menu_add.textContent = "아이스티";
menu_add.classList.add("menu");
document.querySelector(".menu-list").appendChild(menu_add);

menu[2].remove();

document.querySelector("#notice").innerHTML = "<b>NEW</b> 아이스티 출시!";

menu = document.querySelectorAll(".menu");
console.log(`최종 메뉴 수 : ${menu.length}`);
