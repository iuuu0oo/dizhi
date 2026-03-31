const firstNames = ["James", "John", "Robert", "Michael", "William", "David", "Richard", "Joseph"];
const lastNames = ["Smith", "Johnson", "Brown", "Taylor", "Anderson", "Thomas"];
const streets = ["Main St", "Oak Ave", "Pine Rd", "Maple Dr"];
const cities = ["New York", "Los Angeles", "Chicago", "Houston"];
const states = ["NY", "CA", "IL", "TX"];

function random(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generate() {
  const gender = Math.random() > 0.5 ? "男" : "女";
  const name = random(firstNames) + " " + random(lastNames);
  const phone = "+1 " + Math.floor(200 + Math.random() * 700) + "-" + Math.floor(200 + Math.random() * 700) + "-" + Math.floor(1000 + Math.random() * 9000);
  const email = name.replace(" ", "").toLowerCase() + "@example.com";
  const address = Math.floor(Math.random() * 999) + " " + random(streets) + ", " + random(cities) + ", " + random(states);
  
  document.getElementById("name").innerText = name;
  document.getElementById("gender").innerText = gender;
  document.getElementById("phone").innerText = phone;
  document.getElementById("email").innerText = email;
  document.getElementById("address").innerText = address;

  loadMap(address); // 调用地图定位
}

function copyToClipboard() {
  const resultText = `
    姓名: ${document.getElementById("name").innerText}
    性别: ${document.getElementById("gender").innerText}
    电话: ${document.getElementById("phone").innerText}
    邮箱: ${document.getElementById("email").innerText}
    地址: ${document.getElementById("address").innerText}
  `;
  navigator.clipboard.writeText(resultText).then(() => {
    alert("信息已复制！");
  });
}

function loadMap(address) {
  const map = L.map('map').setView([37.7749, -122.4194], 13); // 默认展示旧金山位置

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);

  // 使用 Geocoding API 来获取地址的经纬度（这里用的是简单的 Geocoding 逻辑，可能需要更复杂的 API）
  L.marker([37.7749, -122.4194]).addTo(map) // 默认位置，改为动态获取地址经纬度
    .bindPopup(address)
    .openPopup();
}