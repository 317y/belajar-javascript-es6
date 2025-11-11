import { rawPeserta } from "./data/peserta.js";
import {
  displayPeserta,
  createPesertaMap,
  getUniqueEmails,
  getPesertaByClass,
  getUniquePeserta
} from "./utils/pesertaProcessor.js";
import { Validator } from "./utils/validator.js";

// TASK 1: Display Peserta with default params
console.log(displayPeserta("Didi", 80));

// TASK 2: Display peserta dari Map
const pesertaMap = createPesertaMap(rawPeserta);
const aditya = pesertaMap.get("aditya@brainmatics.com");

console.log(`${aditya.name} - ${aditya.score}`);
console.log(displayPeserta(aditya.name, aditya.score));

// TASK 3: Display total raw vs total unique
console.log(`Total Raw Data: ${rawPeserta.length}`);
console.log(`Total Unique Peserta: ${getUniqueEmails(rawPeserta).length}`);

// TASK 4: 
console.log("TASK 4: Get Peserta berdasrkan nama kelasnya")
const jsFund = getPesertaByClass(getUniquePeserta(rawPeserta), "Javascript Fundamentals")
console.log({jsFund});

//TASk 5: test validator
const validator = new Validator(85, 100);
let testValidScoreAditya = pesertaMap.get ("aditya@brainmatics.com")
console.log(validator.getValidationDetail(testValidScoreAditya))