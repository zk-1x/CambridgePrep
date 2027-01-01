# CambridgePrep

[Open the revision studio](https://zk-1x.github.io/CambridgePrep/) · Independent study project for IGCSE 0478 and A Level 9618 learners.

## Try it in two minutes

1. Open **Number systems** and enter 42. Toggle the 128 bit. The result should be 170, or AA in hexadecimal.
2. In **Logic gates**, choose XOR and turn both inputs on. Find the highlighted truth-table row and explain why Y is 0.
3. In **Pseudocode**, predict the output before running the example. Change the upper bound to 6 and trace the new total.
4. Choose a topic in **Practice**. The dashboard records correct answers and attempts on this device.

## Running locally

Download index.html and open it in a modern browser. No packages, accounts or build step are required. Scores use browser local storage. File previews, private windows and different origins may have separate storage. The first dashboard visit reads legacy cpStats when cpV1 is absent.

## Scope

- Unsigned 8-bit binary, denary and hexadecimal conversions.
- AND, OR, XOR, NAND, NOR and NOT with live truth tables.
- Integer pseudocode interpreter with assignments, DECLARE, OUTPUT of a single expression, nested ascending FOR loops, +, -, *, parentheses and // comments. Assignment can introduce a variable. Use a separate variable for loop control and avoid changing it in the loop. The trace records assignments and iteration values. Limits are 8,000 characters, 120 tokens per expression and 2,000 execution steps.
- Original generated multiple-choice questions with immediate feedback. These cover selected topics only. The interpreter is a teaching subset, not a full syntax checker. No official exam material or affiliation with Cambridge International.

## Contributing

Open an issue with steps to reproduce, expected output and actual output. For a pull request, include an example and test it in a browser. Suggestions for accessible controls, new original questions and additional interpreter statements are welcome.

## License

MIT. See LICENSE in the repository.
Run `node smoke.cjs` from the project directory to check logic with a simulated DOM. Check layout separately in a browser.
