// 문제2. 수량 버튼과 글자 수 세기
const PRICE = 4500;
let qty = 0;

document.querySelector("#plus").addEventListener("click", () => {
  qty += 1;
  console.log("plus", qty);
  render();
});
document.querySelector("#minus").addEventListener("click", () => {
  qty -= 1;
  if (qty < 0) {
    qty = 0;
    return;
  }
  console.log("minus", qty);
  render();
});

function render() {
  document.querySelector("#qty").textContent = qty;
  document.querySelector("#total").textContent = (qty * PRICE).toLocaleString("ko-KR") + "원";
}

document.querySelector("#request").addEventListener("input", (event) => {
  document.querySelector("#req-len").textContent = event.target.value.length + "/30";
  if (event.target.value.length >= 25) document.querySelector("#req-len").classList.toggle("warn", true);
  else document.querySelector("#req-len").classList.toggle("warn", false);
});
