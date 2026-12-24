function checkNumber(number) {

    if (number === 0) {
        console.log(number + " is zero");
    }
    else if (number > 0) {
        console.log(number + " is a positive value");
    }
    else {
        console.log(number + " is a negative value");
    }
}

checkNumber(250);
checkNumber(-450);
checkNumber(0);