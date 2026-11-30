const contains = function(obj, target) {
  if (typeof obj !== 'object' || obj === null) {
    return false;
  }

  for (const value of Object.values(obj)) {
    if (value === target) {
      return true;
    }

    if (typeof value === 'object' && value !== null && contains(value, target)) {
      return true;
    }
  }

  return false;
};
  
// Do not edit below this line
module.exports = contains;
