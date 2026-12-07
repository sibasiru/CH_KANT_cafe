function parseOrder(text) {
  try {
    text = JSON.parse(text);
    return text;
  } catch (error) {
    console.log("주문 읽기 실패: ", error.name);
    return null;
  } finally {
    console.log("주문 데이터 확인 끝");
  }
}

const text1 = '{"menu":"카페라떼","qty":2,"customer":{"name":"김칸트"}}';
const text2 = "{menu: 카페라떼}";

let order1 = parseOrder(text1);
let order2 = parseOrder(text2);

console.log(order1?.customer?.name ?? "비회원");
console.log(order1?.customer?.phone ?? "연락처 없음");
console.log(order2?.menu ?? "주문 없음");

let result = 0;
function usePoint(point, price) {
  if (point < price) throw new Error("포인트가 부족합니다.");
  else return point - price;
}
try {
  result = usePoint(10000, 4500);
  console.log(`남은 포인트 : ${result}P`);
  result = usePoint(5500, 9000);
  console.log(`남은 포인트 : ${result}P`);
} catch (error) {
  console.log(`결제 실패: ${error.message}`);
}
