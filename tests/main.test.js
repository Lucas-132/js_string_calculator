import { expect, test } from 'vitest'
import { add } from '../src/main.js'

test('adds 1 + 2 to equal 3', () => {
  expect(add('')).toBe(0)
  expect(add("1,2")).toBe(3)
})