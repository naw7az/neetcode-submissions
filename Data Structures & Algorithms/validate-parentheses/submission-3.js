class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        const stack = [];

        const obj = {
            ')': '(',
            '}': '{',
            ']': '['
        }

        for (let char of s) {
            // push all the opening braces to stack
            if (Object.values(obj).includes(char)) {
                stack.push(char);
            } else if (stack.length && stack[stack.length - 1] === obj[char]) {
                stack.pop();
            } else {
                return false;
            }
        }

        return stack.length === 0;
    }
}
