alert("Wide Among us Sex");
let numeroMaximo = 2000;
let NumeroSecreto = parseInt(Math.random() * numeroMaximo + 1); // Random number between 1 and 100
console.log(NumeroSecreto);
let chute
let tries = 1;

while (chute != NumeroSecreto) {
    chute = prompt(`Pick a number between 1 and ${numeroMaximo}`);

    if (chute == NumeroSecreto) break;

    alert(
        NumeroSecreto > chute
        ? `Sadly for you, you are not wide enough to be one of us, the number thyself has chosen ${chute} is smaller`
        : `The number thyself has chosen ${chute} is larger`
    );
    tries++;
}

alert(
    tries > 1
    ? `You are indeed wide your answer was ${NumeroSecreto} and your tries were ${tries}.`
    : `You are indeed wide your answer was ${NumeroSecreto} and you got it on the first try, you are truly wide among us.`  
);
