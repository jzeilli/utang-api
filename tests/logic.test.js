const { applyPayment } = require('../src/logic');

test('subtracts a payment', () => expect(applyPayment(100, 40)).toBe(60));
test('rejects overpayment', () => expect(() => applyPayment(50, 60)).toThrow());
test('rejects zero or negative', () => {
  expect(() => applyPayment(50, 0)).toThrow();
  expect(() => applyPayment(50, -5)).toThrow();
});
