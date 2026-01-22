import { testObject } from "../data.js";
import { mapObject } from "../mapObject.js";

function transform(value){
    return value+ ' changed';
}

const newObj=mapObject(testObject, transform);

console.log(newObj);
