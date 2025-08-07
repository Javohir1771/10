let send = document.getElementById("send");
let search = document.getElementById("search");
let list = document.getElementById("list");
let body = document.getElementById("body");
let icon = document.getElementById("icon");
let darkmod = document.getElementById("darkmod");

let isDark = false;
let editingElement = null;

darkmod.addEventListener("click", () => {
  isDark = !isDark;

  if (isDark) {
    body.classList.remove("bg-white", "text-black");
    body.classList.add("bg-black", "text-white");
    icon.src = "./Vector (1).svg";
  } else {
    body.classList.remove("bg-black", "text-white");
    body.classList.add("bg-white", "text-black");
    icon.src = "./Vector.svg";
  }
});

send.addEventListener("click", () => {
  let text = search.value.trim();
  if (text === "") return;

  if (editingElement) {
    let p = editingElement.querySelector("p");
    p.innerText = text;
    send.innerText = "SEND";
    send.classList.remove("bg-green-600");
    editingElement = null;
    search.value = "";
    return;
  }

  let div = document.createElement("div");
  div.className = "flex justify-between items-center bg-gray-100 dark:bg-gray-800 p-3 rounded-md";

  div.innerHTML = `
    <div class="flex items-center gap-3">
      <input type="checkbox" class="w-5 h-5">
      <p class="font-semibold text-lg">${text}</p>
    </div>
    <div class="flex items-center gap-3">
      <button class="edit-btn"><img src="./Frame 6.svg" alt="edit" class="w-6"></button>
      <button class="delete-btn"><img src="./delete.svg" alt="delete" class="w-6"></button>
    </div>
  `;

  div.querySelector(".delete-btn").addEventListener("click", () => {
    div.remove();
    if (editingElement === div) {
      send.innerText = "SEND";
      send.classList.remove("bg-green-600");
      editingElement = null;
      search.value = "";
    }
  });

  div.querySelector(".edit-btn").addEventListener("click", () => {
    let p = div.querySelector("p");
    search.value = p.innerText;
    editingElement = div;
    send.innerText = "SAVE";
    send.classList.add("bg-green-600");
  });

  list.appendChild(div);
  search.value = "";
});
