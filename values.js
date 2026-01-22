export function values(obj) {
    // Return all of the values of the object's own properties.
    // Ignore functions
    // http://underscorejs.org/#values
    let arr=[];
    for(let i in obj){
        if(typeof obj[i] !== 'function') arr.push(obj[i]);
    }
    return arr;
}