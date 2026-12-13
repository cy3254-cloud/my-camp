document.getElementById("btn").onclick = function() {
  var list = ["⚡ 宙斯", "🔱 波塞冬", "🦉 雅典娜", "☀️ 阿波罗"];
  var random = list[Math.floor(Math.random() * list.length)];
  document.getElementById("answer").innerText = "你是 " + random + " 的孩子！";
};