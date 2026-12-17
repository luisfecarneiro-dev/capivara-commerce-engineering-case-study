// Independent single-session example. This does not simulate database races.
import test from 'node:test'
import assert from 'node:assert/strict'

function checkout() {
  const saved = new Map()
  const price = new Map([['A', 1250], ['B', 800]])
  return ({key, item, quantity}) => {
    if (!key || !price.has(item) || !Number.isSafeInteger(quantity) || quantity < 1 || quantity > 99)
      throw new Error('Invalid order')
    const previous = saved.get(key)
    if (previous) {
      if (previous.item !== item || previous.quantity !== quantity) throw new Error('Conflict')
      return previous
    }
    const order = Object.freeze({id: 42 + saved.size, item, quantity, cents: price.get(item) * quantity})
    saved.set(key, order)
    return order
  }
}
test('a replay returns one order with a server-side total', () => {
  const place = checkout()
  const input = {key: 'K', item: 'A', quantity: 2, cents: 1}
  const order = place(input)
  assert.equal(order.cents, 2500)
  assert.equal(place({...input}), order)
  assert.equal(place({...input, key: 'L'}).id, 43)
})
test('reusing a key for another item is a conflict in this example', () => {
  const place = checkout()
  place({key: 'K', item: 'B', quantity: 1})
  assert.throws(() => place({key: 'K', item: 'A', quantity: 1}), /Conflict/)
})
