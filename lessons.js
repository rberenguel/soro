
  const generateRepresentationProblem = () => {
    const num = Math.floor(Math.random() * 999) + 10; // 2 or 3 digit numbers
    return { text: `Set: ${num}`, answer: String(num) };
  };

  const generateSimpleAdditionProblem = () => {
    let num1, num2;
    do {
      num1 = Math.floor(Math.random() * 444) + 111; // 3-digit numbers
      num2 = Math.floor(Math.random() * 444) + 111;
    } while (
      [...String(num1)].some(
        (digit, i) => parseInt(digit) + parseInt(String(num2)[i]) >= 10,
      )
    );
    return { text: `${num1} + ${num2}`, answer: String(num1 + num2) };
  };

  const generateSimpleSubtractionProblem = () => {
    let num1, num2;
    do {
      num1 = Math.floor(Math.random() * 444) + 555;
      num2 = Math.floor(Math.random() * 444) + 111;
    } while (
      num1 < num2 ||
      [...String(num1)].some(
        (digit, i) => parseInt(digit) < parseInt(String(num2)[i]),
      )
    );
    return { text: `${num1} - ${num2}`, answer: String(num1 - num2) };
  };

  const generateAdditionWithCarryingProblem = () => {
    const num1 = Math.floor(Math.random() * 888) + 111;
    const num2 = Math.floor(Math.random() * 888) + 111;
    return { text: `${num1} + ${num2}`, answer: String(num1 + num2) };
  };

  const generateSubtractionWithBorrowingProblem = () => {
    let num1 = Math.floor(Math.random() * 444) + 111;
    let num2 = Math.floor(Math.random() * 444) + 555;
    if (num1 < num2) [num1, num2] = [num2, num1];
    return { text: `${num1} - ${num2}`, answer: String(num1 - num2) };
  };

  const generateSingleDigitMultiplicationProblem = () => {
    const num1 = Math.floor(Math.random() * 88) + 11;
    const num2 = Math.floor(Math.random() * 8) + 2;
    return { text: `${num1} * ${num2}`, answer: String(num1 * num2) };
  };

  const generateMultiDigitMultiplicationProblem = () => {
    const num1 = Math.floor(Math.random() * 88) + 11;
    const num2 = Math.floor(Math.random() * 88) + 11;
    return { text: `${num1} * ${num2}`, answer: String(num1 * num2) };
  };

  const generateSingleDigitDivisionProblem = () => {
    const divisor = Math.floor(Math.random() * 8) + 2;
    const quotient = Math.floor(Math.random() * 88) + 11;
    const dividend = divisor * quotient;
    return { text: `${dividend} / ${divisor}`, answer: String(quotient) };
  };

  const generateMultiDigitDivisionProblem = () => {
    const divisor = Math.floor(Math.random() * 88) + 11;
    const quotient = Math.floor(Math.random() * 88) + 11;
    const dividend = divisor * quotient;
    return { text: `${dividend} / ${divisor}`, answer: String(quotient) };
  };

  const generateCombinedOperationsProblem = () => {
    const num1 = Math.floor(Math.random() * 500) + 100;
    const num2 = Math.floor(Math.random() * 500) + 100;
    const num3 = Math.floor(Math.random() * 500) + 100;
    return {
      text: `${num1} + ${num2} - ${num3}`,
      answer: String(num1 + num2 - num3),
    };
  };

  const generateDecimalsProblem = () => {
    const num1 = (Math.random() * 9 + 1).toFixed(2);
    const num2 = (Math.random() * 9 + 1).toFixed(2);
    return {
      text: `${num1} + ${num2}`,
      answer: String(parseFloat(num1) + parseFloat(num2)),
    };
  };

  const generateAllOperationsProblem = () => {
    // For simplicity, we'll stick to a multi-step addition/subtraction problem
    const num1 = Math.floor(Math.random() * 88) + 11;
    const num2 = Math.floor(Math.random() * 8) + 2;
    const num3 = Math.floor(Math.random() * 88) + 11;
    return {
      text: `${num1} * ${num2} + ${num3}`,
      answer: String(num1 * num2 + num3),
    };
  };


export const LESSONS = [
    {
      title: "1. Number Representation",
      description: `
        <p>Beads are moved towards the center reckoning bar to represent numbers.</p>
        <ul>
          <li>Each bead in the top 'heaven' deck is worth <strong>5</strong>.</li>
          <li>Each bead in the bottom 'earth' deck is worth <strong>1</strong>.</li>
        </ul>
        <p><strong>Example: To represent 7 on a single rod:</strong></p>
        <ol>
          <li>Move down the single heaven bead (value 5).</li>
          <li>Move up two earth beads from the bottom (value 2).</li>
        </ol>
        <p>The total value on the rod is now 5 + 2 = 7.</p>
        `,
      generateProblem: generateRepresentationProblem,
    },
    {
      title: "2. Simple Addition",
      description: `
        <p>Set the first number, then add the second by moving more beads to the bar.</p>
        <p><strong>Example: 12 + 5</strong></p>
        <ol>
          <li>Set 12 on the soroban. On the tens rod, move one earth bead up. On the units rod, move two earth beads up.</li>
          <li>To add 5, look at the units rod, which currently shows 2.</li>
          <li>Move the heaven bead (value 5) down to the bar.</li>
          <li>The units rod now shows 7 (one heaven bead + two earth beads). The tens rod is unchanged.</li>
        </ol>
        <p>The result is 17.</p>
        `,
      generateProblem: generateSimpleAdditionProblem,
    },
    {
      title: "3. Simple Subtraction",
      description: `
        <p>Set the first number, then subtract by moving beads away from the bar.</p>
        <p><strong>Example: 8 - 3</strong></p>
        <ol>
          <li>Set 8 on a rod (move down one heaven bead and up three earth beads).</li>
          <li>To subtract 3, you need to remove a value of 3 from that rod.</li>
          <li>Move three earth beads down, away from the bar.</li>
          <li>The rod is now left with only the heaven bead active.</li>
        </ol>
        <p>The result is 5.</p>
        `,
      generateProblem: generateSimpleSubtractionProblem,
    },
    {
      title: "4. Addition with Carrying (Complements)",
      description: `
        <p>When a rod's value would exceed 9, use a "complement" to carry over. The 10's complement is key: to add a number X, you can instead <strong>add 10 and subtract its complement (10 - X)</strong>.</p>
        <p><strong>Example: 6 + 8</strong></p>
        <ol>
          <li>Set 6 on the units rod.</li>
          <li>You need to add 8, but not enough beads are available.</li>
          <li>Use the 10's complement of 8, which is 2 (since 8 = 10 - 2).</li>
          <li><strong>Add 10</strong>: Move one earth bead up on the tens rod (the rod to the left).</li>
          <li><strong>Subtract 2</strong>: Move two earth beads down on the units rod.</li>
        </ol>
        <p>The soroban now shows 1 on the tens rod and 4 on the units rod. The result is 14.</p>
        `,
      generateProblem: generateAdditionWithCarryingProblem,
    },
    {
      title: "5. Subtraction with Borrowing",
      description: `
        <p>Borrowing is the reverse of carrying. To subtract a number X, you can instead <strong>subtract 10 and add its complement (10 - X)</strong>.</p>
        <p><strong>Example: 14 - 9</strong></p>
        <ol>
          <li>Set 14 on the soroban.</li>
          <li>On the units rod, you need to subtract 9 from 4, which isn't possible directly.</li>
          <li>Use the 10's complement of 9, which is 1 (since 9 = 10 - 1).</li>
          <li><strong>Subtract 10</strong>: Move one earth bead down on the tens rod.</li>
          <li><strong>Add 1</strong>: Move one earth bead up on the units rod.</li>
        </ol>
        <p>The tens rod is now 0 and the units rod is 5. The result is 5.</p>
        `,
      generateProblem: generateSubtractionWithBorrowingProblem,
    },
    {
      title: "6. Introduction to Multiplication",
      description: `
        <p>Set the multiplicand on the right and the multiplier on the left, leaving space between for the answer.</p>
        <p><strong>Example: 12 * 4</strong></p>
        <ol>
          <li>Set the multiplier <strong>4</strong> on a rod on the far left and the multiplicand <strong>12</strong> on the far right.</li>
          <li>Multiply the first digit of the multiplicand (1) by the multiplier (4) to get 4. Place this result (04) in the answer rods next to the multiplicand.</li>
          <li>Multiply the next digit of the multiplicand (2) by the multiplier (4) to get 8. Add this result (08) to the answer rods, shifted one place to the right.</li>
          <li>The answer rods now read 48. Clear the multiplicand.</li>
        </ol>
        <p>The result is 48.</p>
        `,
      generateProblem: generateSingleDigitMultiplicationProblem,
    },
    {
      title: "7. Multi-Digit Multiplication",
      description: `
        <p>This extends the same principle. Multiply the multiplicand by each digit of the multiplier, adding the partial products.</p>
        <p><strong>Example: 23 * 14</strong></p>
        <ol>
          <li>Set <strong>14</strong> on the left, <strong>23</strong> on the right.</li>
          <li>Multiply 23 by the last digit of the multiplier (4) to get 92. Set 92 in the answer area.</li>
          <li>Now, multiply 23 by the first digit of the multiplier (1) to get 23.</li>
          <li>Add this partial product (23) to the answer area, but shifted one column to the left (representing 230).</li>
          <li>You are adding 230 + 92 on the soroban.</li>
        </ol>
        <p>The result is 322.</p>
        `,
      generateProblem: generateMultiDigitMultiplicationProblem,
    },
    {
      title: "8. Basic Division",
      description: `
        <p>Set the dividend on the right and the divisor on the left. The quotient (answer) will appear to the left of the dividend.</p>
        <p><strong>Example: 84 / 4</strong></p>
        <ol>
          <li>Set divisor <strong>4</strong> on the far left, dividend <strong>84</strong> on the right.</li>
          <li>Ask: How many times does 4 go into the first digit of the dividend (8)? Answer: <strong>2</strong>. Place 2 in the quotient area, to the left of 84.</li>
          <li>Subtract 4 * 2 = 8 from the dividend. The dividend area now shows 04.</li>
          <li>Ask: How many times does 4 go into the remaining 4? Answer: <strong>1</strong>. Place 1 next to the 2 in the quotient area.</li>
          <li>Subtract 4 * 1 = 4. The dividend is now 0.</li>
        </ol>
        <p>The quotient is 21.</p>
        `,
      generateProblem: generateSingleDigitDivisionProblem,
    },
    {
      title: "9. Long Division",
      description: `
        <p>This follows the same process of estimation, multiplication, and subtraction for multi-digit divisors.</p>
        <p><strong>Example: 276 / 12</strong></p>
        <ol>
          <li>Set divisor <strong>12</strong> on the left and dividend <strong>276</strong> on the right.</li>
          <li>Ask: How many times does 12 go into 27? Answer: <strong>2</strong>. Place 2 in the quotient area.</li>
          <li>Subtract 12 * 2 = 24 from 27. The dividend now shows 36.</li>
          <li>Ask: How many times does 12 go into 36? Answer: <strong>3</strong>. Place 3 next to the 2 in the quotient.</li>
          <li>Subtract 12 * 3 = 36. The dividend is now 0.</li>
        </ol>
        <p>The result is 23.</p>
        `,
      generateProblem: generateMultiDigitDivisionProblem,
    },
    {
      title: "10. Combined Operations",
      description: `
        <p>Perform operations sequentially, keeping the intermediate result on the soroban.</p>
        <p><strong>Example: 15 + 21 - 8</strong></p>
        <ol>
          <li>Set 15 on the soroban.</li>
          <li>Add 21. Add 2 to the tens rod and 1 to the units rod. The soroban now shows 36.</li>
          <li>From this result, subtract 8. This requires borrowing.</li>
          <li>Subtract 10 (clear the tens rod to 2) and add the 10's complement of 8 (which is 2) to the units rod. The units rod becomes 6 + 2 = 8.</li>
        </ol>
        <p>The result is 28.</p>
        `,
      generateProblem: generateCombinedOperationsProblem,
    },
    {
      title: "11. Introduction to Decimals",
      description: `
        <p>Designate a specific rod as the units rod (where the decimal point lives). Rods to the right represent tenths, hundredths, etc.</p>
        <p><strong>Example: 1.5 + 2.3</strong></p>
        <ol>
          <li>Choose a rod to be your units rod (e.g., the fourth from right).</li>
          <li>Set 1.5. Place 1 on the units rod and 5 on the rod to its immediate right (the tenths rod).</li>
          <li>Add 2.3. Add 2 to the units rod (it becomes 3). Add 3 to the tenths rod (it becomes 8).</li>
        </ol>
        <p>The soroban now shows 3 on the units rod and 8 on the tenths rod. The result is 3.8.</p>
        `,
      generateProblem: generateDecimalsProblem,
    },
    {
      title: "12. All Operations Challenge",
      description: `
        <p>Apply all the techniques you've learned. Remember the standard order of operations (Multiplication/Division first, then Addition/Subtraction).</p>
        <p><strong>Example: 12 * 3 + 15</strong></p>
        <ol>
          <li>First, perform the multiplication: <strong>12 * 3</strong>. Calculate the result, which is 36.</li>
          <li>Clear the soroban and set the result of that first operation: 36.</li>
          <li>Now perform the addition: <strong>+ 15</strong>.</li>
          <li>Add 10 to the tens rod. Add 5 to the units rod (this requires a carry).</li>
        </ol>
        <p>The final answer is 51.</p>
        `,
      generateProblem: generateAllOperationsProblem,
    },
  ];