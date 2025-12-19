// Acronym Builder
// Given a string containing one or more words, return an acronym of the words using the following constraints:

// The acronym should consist of the first letter of each word capitalized, unless otherwise noted.
// The acronym should ignore the first letter of these words unless they are the first word of the given string: a, for, an, and, by, and of.
// The acronym letters should be returned in the order they are given.
// The acronym should not contain any spaces.

function buildAcronym(str) {
  console.log(str);
  const resultArr = [];
  // split
  const arr = str.split(' ');
  console.log(arr);

  // check for
  const ignoreList = ['a', 'for', 'an', 'and', 'by', 'of'];

  for (let i = 0; i < arr.length; i++) {
    if (ignoreList.includes(arr[i]) && i !== 0) {
      // skip
    } else {
      let acr = arr[i][0].toUpperCase();
      console.log(acr);
      resultArr.push(acr);
    }

    //for (let x = 0; x < arr.length; x++) {
    //  if (arr[i] === ignoreList(x)) {

    // }
    // }
  }

  return resultArr.join('');
}
