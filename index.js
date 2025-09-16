const fs = require('fs');

function toDecimal(strNum, baseVal) {
    return parseInt(strNum, baseVal);
}

function lagrangeInterpolationCalc(pairs) {
    const size = pairs.length;
    let result = 0;

    for (let a = 0; a < size; a++) {
        let [xa, ya] = pairs[a];
        let term = ya;

        for (let b = 0; b < size; b++) {
            if (a !== b) {
                let [xb, _] = pairs[b];
                term *= xb / (xb - xa);
            }
        }
        result += term;
    }

    return Math.round(result);
}

function recoverSecret(dataObj) {
    const { n: shareCount, k: minShares } = dataObj.keys;
    let pairList = [];

    for (let id = 1; id <= shareCount; id++) {
        const xVal = id;
        const baseVal = parseInt(dataObj[id.toString()].base);
        const valStr = dataObj[id.toString()].value;
        const yVal = toDecimal(valStr, baseVal);
        pairList.push([xVal, yVal]);

        if (pairList.length === minShares) break;
    }

    return lagrangeInterpolationCalc(pairList);
}

function solveFile(path) {
    const fileContent = fs.readFileSync(path);
    const jsonObj = JSON.parse(fileContent);
    const secretNum = recoverSecret(jsonObj);
    console.log(`The secret (constant term c) is: ${secretNum}`);
}

solveFile('/Users/sairamreddyaileni/hashira/testCase1.json');
solveFile('/Users/sairamreddyaileni/hashira/testCase2.json');
