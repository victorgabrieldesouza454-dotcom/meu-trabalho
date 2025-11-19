let todasMensagens = []
window.addEventListener('DOMContentLoaded', () =>{
    console.log("Javascript carregou");
    let formulario = document.getElementById("formulario")
    let nomeInput = document.getElementById("nome")
    let emailInput = document.getElementById("email")
    let celularInput = document.getElementById("celular")
    let textoInput = document.getElementById("texto")
    let botaoMostrar = document.getElementById("mostrar")

    if (!formulario) {
    console.error('Formulário não encontrado (id="formulario")');
    return;
  }

  formulario.addEventListener('submit',function(event){
    event.preventDefault()
    let nome = nomeInput.value;
    let email = emailInput.value;
    let celular = celularInput.value;
    let texto = textoInput.value;
    let conteudo ={
        nome : nome,
        email : email,
        celular : celular,
        texto : texto
    }
    todasMensagens.push(conteudo)
    console.log(todasMensagens)
    formulario.reset();
  })
  botaoMostrar.addEventListener('click',mostrarDados);
  
  function mostrarDados(){
    const elementoTela = document.getElementById("telinha")
    elementoTela.innerHTML="<h2>Mostrando todas as mensagens</h2>"
    for(let i = 0;i<todasMensagens.length;i++){
        let dadodos = `Nome: ${todasMensagens[i].nome}, Email: ${todasMensagens[i].email}, 
        Celular: ${todasMensagens[i].celular}, Texto: ${todasMensagens[i].texto}`
        elementoTela.innerHTML += dadodos + "<br>"
        
    }
  }
  
})