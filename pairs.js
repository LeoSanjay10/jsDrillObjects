export function pairs(obj) {
    // Convert an object into a list of [key, value] pairs.
    // http://underscorejs.org/#pairs
    let keysAndValues=[];
    for(let key in obj){
        keysAndValues.push([key,obj[key]]);
    }
    return keysAndValues;
}
