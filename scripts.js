//Evitar comportamento padrão do formulário
document.querySelector("form").addEventListener("submit", (evento) => {
  evento.preventDefault();
});

//Carregar o CEP salvo
document.addEventListener("DOMContentLoaded", () => {
    const cepSalvo = localStorage.getItem("cepDigitado");
    if (cepSalvo) {
        const cepInput = document.getElementById("cep");
        cepInput.value = cepSalvo
        cepInput.dispatchEvent(new Event("blur"));
    }
})

//Ouvir o evento blur do campo "CEP"
document.getElementById("cep").addEventListener("blur", (evento) => {
    const elemento = evento.target;
    const cepDigitado = elemento.value;

    //Validar o CEP (8 números)
   if (!(cepDigitado.length === 8)) {
        return alert("O CEP deve conter 8 dígitos.");
    }

    //Salvar o CEP
    localStorage.setItem("cepDigitado", cepDigitado);

    //Buscar CEP usando o ViaCEP
    fetch(`https://viacep.com.br/ws/${cepDigitado}/json/`)
        .then(response => response.json())
        .then(data => {
            if (!data.erro) {
                document.getElementById("rua").value = data.logradouro;
                document.getElementById("bairro").value = data.bairro;
                document.getElementById("cidade").value = data.localidade;
                document.getElementById("estado").value = data.estado;

            } else {
                alert ("CEP não encontrado. Por favor, verique se o CEP foi digitado corretamente.")
            }
        })
        .catch(error => console.error("Erro ao buscar o CEP informado.", error))
})