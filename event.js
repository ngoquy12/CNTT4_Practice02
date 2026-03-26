// Một số sự kiện hay dùng
// click (button, nút), submit(form) , change (input, select)
//  keydown, input,..
const button2 = document.querySelector("#button-2");
const button3 = document.querySelector("#button-3");
const inputElement = document.querySelector("#input");

button2.onclick = () => {
  console.log("Clicked 2");
};

button3.addEventListener("click", (event) => {
  console.log("Clicked 3: ", event);
});

inputElement.addEventListener("input", (event) => {
  console.log("event: ", event.target.value);
});

const formElement = document.querySelector("#form");
const userNameElement = document.querySelector("#user-name");

formElement.addEventListener("submit", (event) => {
  // Bắt buộc: Ngăn chặn sự kiện mặc định của Form
  event.preventDefault();

  const user = {
    id: Math.random(),
    name: userNameElement.value,
    status: true,
  };

  console.log("Submited: ", user);
});

const categoryElement = document.querySelector("#category");

categoryElement.addEventListener("change", (event) => {
  console.log("Value: ", event.target.value);
});
