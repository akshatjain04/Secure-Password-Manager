import { checkPasswordStrength } from "../src/strengthChecker.js";
import { generatePassword } from "../src/passwordGenerator.js";

describe("Password Strength Checker", () => {
  test("should reject short passwords", () => {
    const result = checkPasswordStrength("Short1!");
    expect(result.isStrong).toBe(false);
    expect(result.errors).toContain("Too short (minimum 12 characters)");
  });

  test("should reject passwords without uppercase", () => {
    const result = checkPasswordStrength("lowercase123!");
    expect(result.isStrong).toBe(false);
    expect(result.errors).toContain("Missing uppercase letter");
  });

  test("should reject passwords without lowercase", () => {
    const result = checkPasswordStrength("UPPERCASE123!");
    expect(result.isStrong).toBe(false);
    expect(result.errors).toContain("Missing lowercase letter");
  });

  test("should reject passwords without numbers", () => {
    const result = checkPasswordStrength("NoNumbersHere!");
    expect(result.isStrong).toBe(false);
    expect(result.errors).toContain("Missing number");
  });

  test("should reject passwords without special characters", () => {
    const result = checkPasswordStrength("NoSpecial123");
    expect(result.isStrong).toBe(false);
    expect(result.errors).toContain("Missing special character");
  });

  test("should reject common passwords", () => {
    const result = checkPasswordStrength("Password123!");
    expect(result.isStrong).toBe(false);
    expect(result.errors).toContain("Contains common password pattern");
  });

  test("should accept strong passwords", () => {
    const result = checkPasswordStrength("MyStr0ng!P@ssw0rd");
    expect(result.isStrong).toBe(true);
    expect(result.errors).toHaveLength(0);
  });
});

describe("Password Generator", () => {
  test("should generate password of correct length", () => {
    const password = generatePassword(16, true);
    expect(password.length).toBe(16);
  });

  test("should generate password with uppercase", () => {
    const password = generatePassword(16, true);
    expect(/[A-Z]/.test(password)).toBe(true);
  });

  test("should generate password with lowercase", () => {
    const password = generatePassword(16, true);
    expect(/[a-z]/.test(password)).toBe(true);
  });

  test("should generate password with numbers", () => {
    const password = generatePassword(16, true);
    expect(/[0-9]/.test(password)).toBe(true);
  });

  test("should generate password with symbols when requested", () => {
    const password = generatePassword(16, true);
    expect(/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)).toBe(true);
  });

  test("should generate password without symbols when not requested", () => {
    const password = generatePassword(16, false);
    expect(/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)).toBe(false);
  });

  test("should throw error for invalid length", () => {
    expect(() => generatePassword(10, true)).toThrow();
    expect(() => generatePassword(30, true)).toThrow();
  });

  test("generated password should pass strength check", () => {
    const password = generatePassword(16, true);
    const result = checkPasswordStrength(password);
    expect(result.isStrong).toBe(true);
  });
});
