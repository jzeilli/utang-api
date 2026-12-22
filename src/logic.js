// Business rules (no web code here, so they are easy to test)
function isPositive(n) {
  return typeof n === 'number' && Number.isFinite(n) && n > 0;
}
function applyPayment(balance, amount) {
  if (!isPositive(amount)) throw new Error('amount must be a positive number');
  if (amount > balance) throw new Error('payment is larger than the balance');
  return Math.round((balance - amount) * 100) / 100;
}
module.exports = { isPositive, applyPayment };
