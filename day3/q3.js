// 문제 3. 주문 폼 제출하기
let orders = [];

let form = document.querySelector("#order-form");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  let data = Object.fromEntries(new FormData(form));

  let order = {
    ...data,
    no: orders.length + 1,
  };

  orders = [...orders, order];

  document.querySelector("#order-msg").textContent =
    `${order.customer}님, ${order.menu} ${order.qty}잔 주문 완료! (주문번호 ${order.no})`;
  let li = document.createElement("li");
  li.textContent = `# ${order.no} ${order.customer} - ${order.menu} x ${order.qty}`;

  document.querySelector("#order-list").appendChild(li);
  console.log(orders.length, typeof order.qty);

  form.reset();
});
