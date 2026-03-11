const addBtn = document.getElementById("addBtn");
const textInput = document.getElementById("textInput");
const wordContainer = document.getElementById("wordContainer");

addBtn.addEventListener("click", function () {
    const word = textInput.value.trim();

    if (word === "") return;
 
    const wordItem = document.createElement("div");
    wordItem.classList.add("word-item");

    wordItem.innerHTML = `
        <span class="remove-btn">−</span>
    `;

    wordContainer.appendChild(wordItem);

    
    wordItem.querySelector(".remove-btn").addEventListener("click", function () {
        wordItem.remove();
    });

    textInput.value = "";
});
