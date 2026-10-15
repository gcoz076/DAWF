type Ranking = [number, string, boolean];

var position: number;
var playerName: string;
var finishedGame: boolean;

var ranking: Ranking;

var hallOfRanking: Ranking[] = [];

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

function printRankings(rankings: Ranking[]): void {
    for (let i = 0; i < rankings.length; i++) {
        console.log(`Posición: ${rankings[i][0]}, Jugador: ${rankings[i][1]}, Finalizó el juego: ${rankings[i][2]}`);
    }
}

printRankings(hallOfRanking);