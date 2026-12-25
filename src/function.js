const add = (a, b) => a + b;
const isEven = n => n % 2 === 0;
const divide = (a, b) => {
  if (b === 0) throw new Error("Cannot divide by zero");
  return a / b;
};
const getUserName = async (id, fetchUser) => (await fetchUser(id)).name;
const logger = { log: msg => console.log(msg) };
const greet = name => logger.log(`Hello, ${name}`);

module.exports = { add, isEven, divide, getUserName, logger, greet };