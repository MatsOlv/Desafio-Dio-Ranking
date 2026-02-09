Ranking ("matheus" , 100 , 50)

function Ranking (nome , vitorias , derrotas){

    let saldoVitorias = vitorias - derrotas
    let nivel = vitorias - derrotas
    let ranking = ""

    if (nivel <= 10){ranking = "ferro"
}else if (nivel >= 11 && nivel <= 20){ranking = "Bronze"
}else if (nivel >= 21 && nivel <= 50){ranking = "Prata"
}else if (nivel >= 51 && nivel <= 80){ranking = "Ouro"
}else if (nivel >= 81 && nivel <= 90){ranking = "Diamante"
}else if (nivel >= 91 && nivel <= 100){ranking = "Lendário"
}else if (nivel >= 101){ranking = "imortal"}

    console.log("O Herói " + nome + " tem de saldo de " + saldoVitorias + " está no nível de " + ranking)

}