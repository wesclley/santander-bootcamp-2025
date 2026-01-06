let Name = "Mago"
let Xp = 7500
let rank = ""

if (Xp <= 1000) {
    rank = "Ferro";    
} else if (Xp <=2000) {
    rank = "Bronze";
} else if (Xp <= 5000) {
    rank = "Prata";
} else if (Xp <= 7000) {
    rank = "Ouro";
} else if (Xp <= 8000) {
    rank = "Platina";
} else if (Xp <= 9000) {
    rank = "Ascendente";
} else if (Xp <= 10000) {
    rank = "Imortal";
} else {
    rank = "Radiante";
}

console.log("O Herói " + Name + " está no nível de " + rank); 
