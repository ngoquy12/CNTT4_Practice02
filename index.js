// Truy xuất (lấy ra) phần tử trong DOM

// getElementById(): lấy ra 1 phần tử
const titleElement = document.getElementById("title");

console.log("titleElement: ", titleElement);

const title2 = document.getElementById("title-2");

console.log("title2: ", title2);

// querySelector(): lấy ra 1 phần tử
const box1Element = document.querySelector(".box-1");

console.log("box1Element: ", box1Element);

const box2Element = document.querySelector("#box-2");

console.log("box2Element: ", box2Element);

const inputRadioElement = document.querySelector("input[type=radio]");
console.log("inputRadioElement: ", inputRadioElement);

// querySelectorAll(): Lấy ra nhiều phần tử dựa vào selector
const boxElements = document.querySelectorAll(".box");
console.log("boxElements: ", boxElements);

const inputTextElement = document.querySelectorAll("input[type=text]");

console.log("inputTextElement: ", inputTextElement);

// ----------2. Lấy ra và thay đổi nội dung phần tử trong HTML
// Các bước thực hiện
// 1. Truy xuất phần tử cần lấy
const fullNameElement = document.querySelector("#full-name");

// 2. Sử dụng các phương thức được cung cấp (innerHTML, innerText, textContent)
const fullNameContent = fullNameElement.innerHTML;

console.log("fullNameContent với innerHTML: ", fullNameContent);
console.log("fullNameContent với textContent: ", fullNameElement.textContent);
console.log("fullNameContent với innerText: ", fullNameElement.innerText);

// Thay đổi nội dung
// 1. Truy xuất phần tử cần lấy
const productListElement = document.querySelector("#product-list");

// 2. Cập nhật nội dung thông qua các phương thức (innerHTML, innerText, textContent)
// 2.1. Cập nhật nội dung dạng HTML (in dữ liệu ra ngoài giao diện dạng HTML)
productListElement.innerHTML = `
    <li>Sản phẩm 1</li>
    <li>Sản phẩm 2</li>
`;

// 2.2. Cập nhật nội dung dạng text truyền thống

// Tạo 1 mảng product (id, name, price). sử dụng kiến thúc về DOM
// để render danh sách sản phẩm ra ngoài giao diện (sử dụng map() hoặc forEach())
const products = [
  {
    id: 1,
    name: "Cam",
    price: 10000,
  },
  {
    id: 2,
    name: "Xoài",
    price: 20000,
  },
];

// 1. Lấy ra phần tử (tbody)
const tbodyElement = document.querySelector("#tbody");

// 2. Duyệt qua mảng products (map() hoặc forEach())
let html = "";
products.forEach((element, index) => {
  // element: Đại diện cho từng phần tử trong mảng
  // index: vị trí của phần tử trong mảng (bắt đầu từ 0)
  html += `
   <tr>
        <td>${element.id}</td>
        <td>${element.name}</td>
        <td>${element.price}</td>
        <td><button>Sửa</button></td>
        <td><button>Xóa</button></td>
    </tr>
  `;
});

// 2.1. Gán dữ liệu từ mảng vào trong HTML (thẻ tr)

// 3. Gán đoạn mã HTML đã có dữ liệu vào trong thẻ tbody
tbodyElement.innerHTML = html;

// Hiển thi danh sách sinh viên ra bảng (id, name, className, email)
