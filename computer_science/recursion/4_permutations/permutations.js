const permutations = function(arr) {
  if (arr.length === 0) {
    return [[]];
  }

  const results = [];

  for (let i = 0; i < arr.length; i++) {
    const item = arr[i];
    const rest = [...arr.slice(0, i), ...arr.slice(i + 1)];
    const subPermutations = permutations(rest);

    for (const perm of subPermutations) {
      results.push([item, ...perm]);
    }
  }

  return results;
};
  
// Do not edit below this line
module.exports = permutations;
