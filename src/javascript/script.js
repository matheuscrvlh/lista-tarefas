var tarefas = [];
const btnAdd = document.querySelector(".addBtn");

btnAdd.addEventListener("click", function() {
    const inputElement = document.querySelector(".inputTarefa");
    const inputValor = inputElement.value;

    if (inputValor === "") {
        alert("Prencha um valor válido.");
        return; 
    } else {
        const display = document.querySelector(".containerDisplay");
        var boxTarefas = document.createElement("div");
        display.appendChild(boxTarefas);
        tarefas.push(inputValor);

        boxTarefas.innerHTML = `
            <ul>
                <li>
                    <input type="checkbox" name"concluido"> 
                    ${inputValor}
                </li>
            </ul>    
        `;
    };

    //Criando botão excluir
    const item = boxTarefas.querySelector("li");

    const btnExcluir = document.createElement("button");
    item.appendChild(btnExcluir);
    btnExcluir.textContent = "❌";
    btnExcluir.addEventListener("click", function() {
        item.remove()
    });

    //Criando opcao de deixar Concluida
    const checkbox = boxTarefas.querySelector("input[type='checkbox']");
    checkbox.addEventListener("change", function() {
        if (this.checked) {
            item.classList.add("concluido");
            item.classList.remove("pendente");
        } else {
            item.classList.remove("concluido");
            item.classList.add("pendente");
        }
    });
});