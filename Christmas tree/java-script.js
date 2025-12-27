// numbers printer ----------------------------------------------------

const numberDigit = (number, position) => {
    const mask = 10 ** position;

    const numberToComma = Math.round(number / mask - 0.5);

    return numberToComma % 10;
};

const digitMask = (digit) => {
    if (digit === 0) {
        return 75557;
    } else if (digit === 1) {
        return 22222;
    } else if (digit === 2) {
        return 74217;
    } else if (digit === 3) {
        return 71317;
    } else if (digit === 4) {
        return 11755;
    } else if (digit === 5) {
        return 71747;
    } else if (digit === 6) {
        return 75747;
    } else if (digit === 7) {
        return 22217;
    } else if (digit === 8) {
        return 75757;
    } else {
        return 71757;
    }
};

const digitLine = (px, mask, lineNumber) => {
    const maskDigit = numberDigit(mask, lineNumber);

    if (maskDigit === 0) {
        return "     ";
    } else if (maskDigit === 1) {
        return "    " + px;
    } else if (maskDigit === 2) {
        return "  " + px + "  ";
    } else if (maskDigit === 3) {
        return "  " + px + px + px;
    } else if (maskDigit === 4) {
        return px + "    ";
    } else if (maskDigit === 5) {
        return px + "   " + px;
    } else if (maskDigit === 6) {
        return px + px + px + "  ";
    } else {
        return px + px + px + px + px;
    }
};

const printNumber = (px, number) => {
    const numberCount = (number + "").length;

    let myDigit = 0;
    let myMask = 0;
    let digitLn = "";

    for (let i = 0; i < 5; i++) {
        digitLn = i + "  ";

        for (let j = numberCount - 1; j >= 0; j--) {
            myDigit = numberDigit(number, j);

            myMask = digitMask(myDigit);

            digitLn = digitLn + digitLine(px, myMask, i) + " ".repeat(7);
        }

        console.log(digitLn);
    }
};

// Christmas tree ----------------------------------------------

const myChristmasTree = (treeHeight) => {
    const h = treeHeight;

    let treeLine = "";
    let element;

    console.log(" ".repeat(h) + "+");

    for (let i = 1; i < h; i++) {
        treeLine = " ".repeat(h - i);

        for (let j = 0; j < i * 2 + 1; j++) {
            element = j % 2 !== 0 ? "O" : "*";
            treeLine = treeLine + element;
        }

        console.log(treeLine);
    }

    const treeWidth = treeLine.length;

    const treeStem = treeHeight > 15 ? "| |" : "||";
    console.log(" ".repeat(treeWidth / 2 - 1) + treeStem);

    console.log("/".repeat(treeWidth));
};

// Start -------------------------------
const getNumber = Number(prompt("How big is Christmas tree (max: 25)?", 10));

if (getNumber <= 25) {
    const doChristmasTree = myChristmasTree(getNumber);
    console.log(`Hapy new year:`);
    const writeTheYear = printNumber("#", 2026);
} else {
    console.log("Christmas tree is too big!");
}
