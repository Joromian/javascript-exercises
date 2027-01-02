const fibonacci = function(member) {
if ((member > 0) && (Number.isInteger(member))) {
    let sequence = {1 : 1, 2 : 1}
    if (member > 2) {
    for (let i = 3; i <= member; i++){
        let key = i;
        let a = i-2;
        let b = i-1;
        sequence[key] = sequence[a] + sequence[b];
    }
}
    return sequence[member];
} else {
    return "OOPS";
}

};

// Do not edit below this line
module.exports = fibonacci;
