const { add, isEven, divide, getUserName, logger, greet } = require("../src/function")

// Basic unit tests
test("adds two numbers", () => expect(add(2, 3)).toBe(5));
test("detects an even number", () => expect(isEven(4)).toBe(true));
test("detects an odd number", () => expect(isEven(7)).toBe(false));

// Test suite
describe("divide", () => {
  test("divides numbers", () => expect(divide(10, 2)).toBe(5));
  test("throws on zero", () => expect(() => divide(1, 0)).toThrow("Cannot divide by zero"));
});

// Mock and async test
test("gets the user name", async () => {
  const fetchUser = jest.fn().mockResolvedValue({ name: "Abel" });
  await expect(getUserName(1, fetchUser)).resolves.toBe("Abel");
  expect(fetchUser).toHaveBeenCalledWith(1);
});

// Spy test
test("greet logs a message", () => {
  const spy = jest.spyOn(logger, "log").mockImplementation(() => {});
  greet("Sara");
  expect(spy).toHaveBeenCalledWith("Hello, Sara");
  spy.mockRestore();
});

test("logger writes to the console", () => {
  const spy = jest.spyOn(console, "log").mockImplementation(() => {});
  logger.log("Hi");
  expect(spy).toHaveBeenCalledWith("Hi");
  spy.mockRestore();
});
test("handles async errors", async () => {
  const fetchUser = jest.fn().mockRejectedValue(new Error("User not found"));

  await expect(getUserName(1, fetchUser))
    .rejects.toThrow("User not found");
});