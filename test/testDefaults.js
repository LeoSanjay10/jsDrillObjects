import { testObject } from "../data.js";
import { defaults } from "../defaults.js";

const defaultProps={
    country: 'India',
    hobbies: ['football','cricket']
};

defaults(testObject, defaultProps);
console.log(testObject);
