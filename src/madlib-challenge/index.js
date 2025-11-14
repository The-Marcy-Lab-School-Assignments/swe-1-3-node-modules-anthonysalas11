// TODO: Import prompt-sync and madlib.js
const madlib = require('./madlib.js')

const prompt = require('prompt-sync')()

// TODO: Move the madlib function to its own file: madlib.js


// TODO: Replace the hardcoded values with prompt calls
const main = () => {
  const profession = prompt('choose a profession: ');
  const name = prompt('choose a profession: ');
  const verb = prompt('choose a verb:c');
  const pet = prompt('choose your pet: ');
  const storyContinuesResponse = prompt('choose whether the story continues.  Y or N:');

  const storyContinues =
    storyContinuesResponse.toUpperCase() === "Y";



  madlib(profession, name, verb, pet, storyContinues);
};

main();

