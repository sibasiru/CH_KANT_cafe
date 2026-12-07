console.log("주문 접수");

setTimeout(() => {
  console.log("커피 완성");
}, 1000);

console.log("다음 손님 받기");

function makeCoffee(menu, ms) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (menu === "") {
        reject(new Error("메뉴를 선택해 주세요."));
      } else {
        resolve(`${menu} 완성`);
      }
    }, ms);
  });
}

async function main() {
  try {
    let result = await makeCoffee("아메리카노", 1000);
    console.log(result);

    result = await makeCoffee("카페라떼", 1500);
    console.log(result);

    result = await makeCoffee("", 500);
    console.log(result);
  } catch (error) {
    console.log(`주문 실패 : ${error.message}`);
  }
}

async function challenge() {
  const url = "https://jsonplaceholder.typicode.com/todos/1";
  const response = await fetch(url);
  const data = await response.json();
  console.log(data.title, data.completed);
}
main().then(() => challenge());
