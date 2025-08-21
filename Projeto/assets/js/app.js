var listaTarefas = []

var formCadastro = document.getElementById("formCadastroTarefa")

formCadastro.addEventListener("submit", function(event){
    event.preventDefault();
    var form = new FormData(this);
    var tarefa = form.get("tarefa")
    listaTarefas.push(tarefa)
    console.log(tarefa)




})