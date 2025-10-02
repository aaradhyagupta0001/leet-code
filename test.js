const assert = require('assert');
const { twoSum } = require('./index');

describe('twoSum', function() {
  it('should return indices of the two numbers such that they add up to target', function() {
    assert.deepStrictEqual(twoSum([2,7,11,15], 9), [0,1]);
    assert.deepStrictEqual(twoSum([3,2,4], 6), [1,2]);
    assert.deepStrictEqual(twoSum([3,3], 6), [0,1]);
  });

  it('should return undefined if no solution exists', function() {
    assert.strictEqual(twoSum([1,2,3], 7), undefined);
  });
});
