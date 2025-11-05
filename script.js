
  function verificarCodigo() {
    const entradaInput = document.getElementById("codigo");
    const entrada = entradaInput.value.trim().toUpperCase();
    const resultado = document.getElementById("resultado");

    if (entrada === "TNAG") {
      resultado.innerHTML = "Parabéns, vocês venceram!<br>O portal para o Aranhaverso está aberto 🕷🌆";

      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 }
      });

      document.body.classList.remove("tela-piscar");
    } else {
      resultado.innerHTML = "Código incorreto. Tente novamente!";
      document.body.classList.add("tela-piscar");

      setTimeout(() => {
        document.body.classList.remove("tela-piscar");
      }, 2000);

      // Apaga a mensagem de erro após 4 segundos
      setTimeout(() => {
        resultado.innerHTML = "";
      }, 2000);
    }

    // 🧼 Limpa o campo de entrada após 1 segundo
    setTimeout(() => {
      entradaInput.value = "";
    }, 2000);
  }
