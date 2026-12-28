const orderCheck = function(a, b) {
    if (a > b){
        let c = b;
    }
}
const sumAll = function(start, end) {
    let sum = 0;
    if (start > end) {
        let c = start;
        start = end;
        end = c;
    }

    if (!(Number.isInteger(start)) 
    || !(Number.isInteger(end)) 
    || (start < 0)
    || (end < 0)){
        return "ERROR";
    } else {
        for (let i = start; i <= end; i++) {
            sum += i;
        }
        return sum;
    }
};

// Do not edit below this line
module.exports = sumAll;
