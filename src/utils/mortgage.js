/**
 * Calculates the monthly mortgage payment.
 *
 * @param {number} principal - The total loan amount (Property Value - Down Payment).
 * @param {number} annualRate - The annual interest rate in percentage (e.g., 5 for 5%).
 * @param {number} years - The loan term in years.
 * @returns {number} The monthly mortgage payment.
 */
export const calculateMonthlyPayment = (principal, annualRate, years) => {
  if (principal <= 0 || years <= 0) return 0;
  if (annualRate === 0) return principal / (years * 12);

  const monthlyRate = annualRate / 100 / 12;
  const numberOfPayments = years * 12;

  const numerator =
    monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments);
  const denominator = Math.pow(1 + monthlyRate, numberOfPayments) - 1;

  return principal * (numerator / denominator);
};

/**
 * Formats a number with commas.
 * @param {number|string} value - The value to format.
 * @returns {string} The formatted string.
 */
export const formatNumber = (value) => {
  if (value === '' || value === undefined || value === null) return '';
  const strVal = value.toString();
  // If it ends with a dot, preserve it
  if (strVal.endsWith('.')) {
    const parts = strVal.split('.');
    return `${parseInt(parts[0].replace(/,/g, '')).toLocaleString('en-US')}.`;
  }
  // If it has a decimal part, format integer part and keep decimal part
  if (strVal.includes('.') && !strVal.endsWith('.')) {
    const parts = strVal.split('.');
    const integerPart = parseInt(parts[0].replace(/,/g, ''));
    return `${isNaN(integerPart) ? '' : integerPart.toLocaleString('en-US')}.${parts[1]}`;
  }

  const num = parseFloat(strVal.replace(/,/g, ''));
  if (isNaN(num)) return value;
  return num.toLocaleString('en-US');
};

/**
 * Removes non-numeric characters (except decimal point) from a string.
 * @param {string} value - The string to clean.
 * @returns {string} The cleaned string.
 */
export const cleanNumber = (value) => {
  if (value === '' || value === undefined || value === null) return '';
  return value.toString().replace(/[^0-9.]/g, '');
};
