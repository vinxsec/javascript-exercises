const totalIntegers = function(input) {
  if (Number.isInteger(input)) {
    return 1;
  }

  if (typeof input !== 'object' || input === null) {
    return 0;
  }

  const values = Array.isArray(input) ? input : Object.values(input);
  let count = 0;

  for (const value of values) {
    count += totalIntegers(value);
  }

  return count;
};
// Do not edit below this line
module.exports = totalIntegers;
