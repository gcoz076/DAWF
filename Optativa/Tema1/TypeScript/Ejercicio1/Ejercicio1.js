"use strict";
var position;
var playerName;
var finishedGame;
var ranking;
var hallOfRanking = [];
position = 1;
playerName = "Carlos";
finishedGame = true;
ranking = [position, playerName, finishedGame];
hallOfRanking.push(ranking);
position = 2;
playerName = "María";
finishedGame = false;
ranking = [position, playerName, finishedGame];
hallOfRanking.push(ranking);
function printRankings(rankings) {
    for (let i = 0; i < rankings.length; i++) {
        console.log(`Posición: ${rankings[i][0]}, Jugador: ${rankings[i][1]}, Finalizó el juego: ${rankings[i][2]}`);
    }
}
printRankings(hallOfRanking);
//# sourceMappingURL=Ejercicio1.js.map