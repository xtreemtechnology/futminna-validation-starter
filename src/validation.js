function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function isValidEmail(value) {
  return typeof value === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isStrongPassword(value) {
  return (
    typeof value === "string" &&
    value.length >= 8 &&
    /[A-Za-z]/.test(value) &&
    /[0-9]/.test(value)
  );
}

module.exports = { isNonEmptyString, isValidEmail, isStrongPassword };
