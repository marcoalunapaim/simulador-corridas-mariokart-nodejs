const player1 = {
    NOME : "Mario",
    VELOCIDADE : 4,
    MANOBRABILIDADE : 3,
    PODER : 3,
    PONTOS : 0
};
const player2 = {
    NOME : "Peach",
    VELOCIDADE : 3,
    MANOBRABILIDADE : 4,
    PODER : 2,
    PONTOS : 0
};
const player3 = {
    NOME : "Yoshi",
    VELOCIDADE : 2,
    MANOBRABILIDADE : 4,
    PODER : 3,
    PONTOS : 0
};
const player4 = {
    NOME : "Browser",
    VELOCIDADE : 5,
    MANOBRABILIDADE : 2,
    PODER : 5,
    PONTOS : 0
};
const player5 = {
    NOME : "Luigi",
    VELOCIDADE : 3,
    MANOBRABILIDADE : 4,
    PODER : 4,
    PONTOS : 0
};
const player6 = {
    NOME : "Donkey Kong",
    VELOCIDADE : 2,
    MANOBRABILIDADE : 2,
    PODER : 5,
    PONTOS : 0
};

main();

async function main() {

    const players = [player1,player2, player3,player4, player5, player6];
    const [p1,p2] = await sortear2Players(players);
    const rodadas = 5;

    console.log(`Corrida entre ${p1.NOME} e ${p2.NOME} começando...\n`);

    await playRaceEngine(p1,p2);
    await declareWinner(p1,p2);

};

async function rollDice() {
    return Math.floor(Math.random() *6) +1;
};

async function sortear2Players(lista) {
    const copia = [...lista];

    const idx1 = Math.floor(Math.random() * copia.length);
    const jogador1 = copia.splice(idx1, 1)[0];

    const idx2 = Math.floor(Math.random() * copia.length);
    const jogador2 = copia.splice(idx2, 1)[0];

    return [jogador1, jogador2];
}

async function playRaceEngine(character1,character2){
    let block = null;
    let diceResult1 = await rollDice();
    let diceResult2 = await rollDice();
    let totalTestSkill1 = 0;
    let totalTestSkill2 = 0;
    
    for(let round = 1; round <= 5; round++) {
        console.log(`🏁Rodada ${round}`)
        
        block = await getRandomBlock();
        console.log(`Bloco: ${block}`)

        diceResult1 = await rollDice();
        diceResult2 = await rollDice();

        totalTestSkill1 = 0;
        totalTestSkill2 = 0;
        
        if(block === 'RETA'){
            totalTestSkill1 =  diceResult1 + character1.VELOCIDADE;    
            totalTestSkill2 =  diceResult2 + character2.VELOCIDADE;
            
            await logRollResult(character1.NOME, "Velocidade", diceResult1, character1.VELOCIDADE)
            await logRollResult(character2.NOME, "Velocidade", diceResult2, character2.VELOCIDADE)
        }
        
        if(block === 'CURVA'){
            totalTestSkill1 =  diceResult1 + character1.MANOBRABILIDADE;    
            totalTestSkill2 =  diceResult2 + character2.MANOBRABILIDADE;
    
            await logRollResult(character1.NOME, "Manobrabilidade", diceResult1, character1.MANOBRABILIDADE);
            await logRollResult(character2.NOME, "Velocidade", diceResult2, character2.MANOBRABILIDADE);
            
        }
        // Verificando o vencedor
        if(totalTestSkill1 > totalTestSkill2) {
            console.log(`${character1.NOME} marcou 1 ponto!`)
            character1.PONTOS++
        }
        else if(totalTestSkill2 > totalTestSkill1) {
            console.log(`${character2.NOME} marcou 1 ponto!`)
            character2.PONTOS++
        }
        
        if(block === 'CONFRONTO'){
            let powerResult1 =  diceResult1 + character1.PODER;    
            let powerResult2 =  diceResult2 + character2.PODER;    
            console.log(`${character1.NOME} confrontou com ${character2.NOME}🥊`)
            await logRollResult(character1.NOME, "Poder", diceResult1, character1.PODER);
            await logRollResult(character2.NOME, "Poder", diceResult2, character2.PODER);

            if(powerResult1 > powerResult2 && character2.PONTOS > 0){
                character2.PONTOS--;
                console.log(`${character1.NOME} venceu o confronto! ${character2.NOME} perdeu 1 ponto!🐢`)
            } 
            if(powerResult2 > powerResult1 && character1.PONTOS > 0){
                character1.PONTOS--;
                console.log(`${character2.NOME} venceu o confronto! ${character1.NOME} perdeu 1 ponto!🐢`)
            } 
            console.log(powerResult2 === powerResult1
                 ? console.log("Confronto empatado! Nenhum ponto foi perdido") : "");

        }
        console.log("---------------------------------------")
    }
}

async function getRandomBlock(){
    let random = Math.random();
    let result;
    
    switch(true){
        case random < 0.33:
            result = "RETA"
            break;
        case random < 0.66:
            result = "CURVA"
            break;
        default:
            result = "CONFRONTO"
    }
    return result;
}
            
async function logRollResult(characterName, block, diceResult, attribute) {
    console.log(`🎲 ${characterName} Rolou um dado de ${block} ${diceResult} + ${attribute} = ${diceResult + attribute}`);
}

async function declareWinner(character1, character2) {
    console.log("Resultado final:");
    console.log(`${character1.NOME} : ${character1.PONTOS} ponto(s)`)
    console.log(`${character2.NOME} : ${character2.PONTOS} ponto(s)`)

    if(character1.PONTOS > character2.PONTOS) {
        console.log(`\n${character1.NOME} venceu a corrida!🏆`)
    }
    if(character2.PONTOS > character1.PONTOS) {
        console.log(`\n${character2.NOME} venceu a corrida!🏆`)
    }
    if(character2.PONTOS === character1.PONTOS) {
        console.log(`\n${character1.NOME} e ${character2.NOME} empataram a corrida!😒`)
    }
}