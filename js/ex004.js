function averiguar() {
        var usuario, senha
            usuario = document.getElementById("usuario").value;
            senha = document.getElementById("senha").value;

            if (usuario === "madu" && senha === "1405") {
                alert("Acesso liberado");
            } else {
                alert("Acesso negado");
            }
        }