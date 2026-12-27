const removeFromArray = function(arr, ...remove) {
    let match = false;
    let clean = [];
    for (let i = 0; i < arr.length; i++) {
        match = false;
                for (let j = 0; j < remove.length; j++) {
                    if (arr[i] === remove[j]) {
                        match = true;
                    }
                }
        if (!match) {
            clean.push(arr[i]);
            
        }
    }
    return clean;
    
};

// Do not edit below this line
module.exports = removeFromArray;
