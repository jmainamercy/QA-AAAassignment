// question 1
function greet(name) {
return name || "Guest";
}
test('returns Guest when name is empty', () => {
// Arrange
const name =  "Mercy";
// Act
const result = greet(name);
// Assert
expect(result).toBe("Mercy");
});

//question 2
function toggle(value) {
return !value;
}
test('toggles boolean value', () => {
// Arrange
const input = "name";
// Act
const result = toggle(input);
// Assert
expect(result).toBe(false);
});

//question 3
function addItem(arr, item) {
arr.push(item);
return arr;
}
test('adds item to array', () => {
// Arrange
const arr = [1,2,3];
// Act
const result = addItem(arr, 4);
// Assert
expect(result).toEqual([1,2,3,4]);
});

//question 4
function removeItem(arr, item) {
return arr.filter(i => i !== item);
}
test('removes item from array', () => {
// Arrange
const arr = [1,2,3];
// Act
const result = removeItem(arr, 3);
// Assert
expect(result).toEqual([1,2]);
});

//question 5
function isValidPassword(password) {
return password.length >= 6;
}
test('returns true for valid password length', () => {
// Arrange
const password = "mjero";
// Act
const result = isValidPassword(password);
// Assert
expect(result).toBe(false);
});

//part 3
//question 1
function isValidPassword(password) {
return password.length >= 6;
}
//test 1 
test("returns true for valid password length", () => {
const password = "mjerom";
const result = isValidPassword(password);
expect(result).toBe(true);
})
//test 2 
test("returns true for valid password length",()=> {
const password2 = "mjeroma";
const result = isValidPassword(password2);
expect(result).toBe(true);
})
//test 3 
test("returns true for valid password length", () => {
const password3 = "mjero";
const result = isValidPassword(password3);
expect(result).toBe(false);
})
//test 4 
test("returns true for valid password length", () => {
const password4 = "mjeropotato@123456789";
const result = isValidPassword(password4);
expect(result).toBe(true);
})
//test 5 
test("returns true for valid password length", () => {
const password = "";
const result = isValidPassword(password);
expect(result).toBe(false);
})

//question 2
function containsWord(sentence, word) {
return sentence.includes(word);
}
//test 1
test("returns true if the sentence has that word",()=>{
const sentence = "My name is Mercy";
const result = containsWord(sentence, "potato");
expect(result).toBe(false);
})
//test 2
test("returns true if the sentence has that word",()=>{
const sentence1 = "My name is Jane";
const result = containsWord(sentence1, "name");
expect(result).toBe(true);
})
//test 3
test("returns true if the sentence has that word",()=>{
const sentence2 = "My name is Mary";
const result = containsWord(sentence2, " ");
expect(result).toBe(false);
})
//test 4
test("returns true if the sentence has that word",()=>{
const sentence = "My name is Michael";
const result = containsWord(sentence, "MICHAEL");
expect(result).toBe(false);
})
//test 5
test("returns true if the sentence has that word",()=>{
const sentence = "MY FAVOURITE FOOD IS UGALI";
const result = containsWord(sentence, "ugali");
expect(result).toBe(false);
})

//question 3
function addItem(arr, item) {
arr.push(item);
return arr;
}
//test 1
test("returns array with the new item added into it",()=>{
const arr1 =["milk","cookies","tea"];
const result = addItem(arr1, "potato");
expect(result).toEqual(["milk","cookies","tea","potato"]);
})
//test 2
test("returns array with the new item added into it",()=>{
const arr1 =["milk","cookies","tea"];
const result = addItem(arr1, 1);
expect(result).toEqual(["milk","cookies","tea",1]);
})
//test 3
test("returns array with the new item added into it",()=>{
const arr1 =["milk","cookies","tea"];
const result = addItem(arr1, " ");
expect(result).toEqual(["milk","cookies","tea"," "]);
})
//test 4
test("returns array with the new item added into it",()=>{
const arr1 =["milk","cookies","tea"];
const result = addItem(arr1,["potato","cake"]);
expect(result).toEqual(["milk","cookies","tea",["potato","cake"]]);
})
//test 5
test("returns array with the new item added into it",()=>{
const arr1 =["milk","cookies","tea"];
const result = addItem(arr1, 3.673);
expect(result).toEqual(["milk","cookies","tea",3.673]);
})