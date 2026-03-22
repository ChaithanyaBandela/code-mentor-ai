const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/chat", async (req, res) => {
  const { message } = req.body;

  let reply = "";

  if (message.toLowerCase().includes("two sum")) {
    reply = `Let's think step by step 👇

💡 Hint:
Use a hashmap to store values you've seen.

🧠 Approach:
- Loop through array
- For each number, check (target - number)
- If exists → answer found

👉 Ask "show code" if you want solution 🚀`;
  } 
  else if (message.toLowerCase().includes("binary search")) {
    reply = `💡 Hint:
Binary Search works on sorted arrays.

🧠 Steps:
- Find mid index
- Compare with target
- Move left or right

👉 Time Complexity: O(log n)`;
  } 
  else if (message.toLowerCase().includes("palindrome")) {
    reply = `💡 Hint:
Compare string with its reverse 😉

🧠 Approach:
- Reverse string
- Check equality

👉 Try coding it now!`;
  } 
  else if (message.toLowerCase().includes("code")) {
    reply = `Here is a sample solution (Two Sum):

\`\`\`python
def twoSum(nums, target):
    d = {}
    for i, n in enumerate(nums):
        if target - n in d:
            return [d[target - n], i]
        d[n] = i
\`\`\`
`;
  } 
  else {
    reply = `🤔 Interesting question!

💡 Try breaking the problem into smaller steps.

👉 Ask for "hint" or mention a problem name like:
- Two Sum
- Binary Search`;
  }

  res.json({ reply });
});

app.listen(5000, () => console.log("Server running on port 5000"));