# Course Manager Assignment

## Objective

You are going to implement a **course enrollment management** function in JavaScript.
The function will allow adding new participants, retrieving participants, and removing participants from a list.

Your code will be tested with **automated test cases** to check correctness.

---

## Files Provided

* **`index.js`** → Contains a function `courseManager()` where you need to implement your logic.
* **`dummy.spec.js`** → Contains test cases (do **not** modify this file).
* **`package.json`** → Handles dependencies and scripts for running tests.

---

## Function Specification

You must complete the function:

```javascript
function courseManager(action, participantList, info) {
    // implement logic here
}
```

### Parameters

* **`action`**: A string that tells which action to perform. Possible values:

  * `"REGISTER"` → Add a new participant.
  * `"FETCH"` → Retrieve participant(s).
  * `"REMOVE"` → Remove a participant.

* **`participantList`**: An array of existing participants. Each participant has the structure:

  ```javascript
  {
      id: number,
      fullName: string,
      email: string,
      program: string,
      active: boolean
  }
  ```

* **`info`**: An object containing input data needed for the operation (e.g., new participant details or an `id`).

---

## Business Rules

### 1. **REGISTER Action**

* **Required fields**: `fullName`, `email`, and `program` must all be present in `info`.
* **Validation**: If any required field is missing → return failure.
* **Success**:

  * Generate a new participant `id` (incremental starting from 1).
  * Set `active: true`.
  * Add the new participant to the list.
* **Data format validation**: All three required fields (`fullName`, `email`, `program`) must exist as properties in the `info` object.

---

### 2. **FETCH Action**

* **Get All**: If no `id` is provided in `info` → return all participants.
* **Get By ID**: If `id` is provided → return that specific participant **as a single-element array**.
* **Not Found**: If a participant with the given `id` doesn't exist → return failure.

---

### 3. **REMOVE Action**

* **Success**: Remove the participant with the matching `id` from the array and return the updated array.
* **Not Found**: If a participant with the given `id` doesn't exist → return failure and return the original list.

---

### 4. **Invalid Action**

* If `action` is not `"REGISTER"`, `"FETCH"`, or `"REMOVE"` → return failure and return the original list.

---

## Expected Return Format

Every operation must return an object with this **exact structure**:

```javascript
{
    success: true | false,
    message: "Exact message from test cases",
    data: [...] // Array: updated/retrieved participants
}
```

### **IMPORTANT: Exact Success/Failure Messages Required**

Your function must return these **exact messages** (case-sensitive):

| Action   | Scenario              | success | message                                 | data                        |
| -------- | --------------------- | ------- | --------------------------------------- | --------------------------- |
| REGISTER | Valid                 | true    | `"Participant registered successfully"` | `[...updated participants]` |
| REGISTER | Missing fields        | false   | `"Missing required fields"`             | `[]`                        |
| FETCH    | All participants      | true    | `"Participants retrieved successfully"` | `[all participants]`        |
| FETCH    | Participant found     | true    | `"Participant found"`                   | `[that participant]`        |
| FETCH    | Participant not found | false   | `"Participant not found"`               | `[]`                        |
| REMOVE   | Participant removed   | true    | `"Participant removed successfully"`    | `[updated participants]`    |
| REMOVE   | Participant not found | false   | `"Participant not found"`               | `[original participants]`   |
| ANY      | Invalid action        | false   | `"Invalid action"`                      | `[original participants]`   |

---

## Running the Tests

1. Install dependencies (if not already):

   ```bash
   npm install
   ```

2. Run test cases:

   ```bash
   npm test
   ```

3. Ensure **all 10 tests pass** before submission.

---

## Common Pitfalls to Avoid

1. **Incorrect message text**
   Use the **exact** messages from the table above (same spelling, spacing, and capitalization).

2. **Returning a single object instead of an array**
   For `FETCH` by ID, always return:

   ```js
   data: [foundParticipant]
   ```

   and **not** just `foundParticipant`.

3. **Missing field validation**
   Check for missing properties like:

   ```js
   if (!info.fullName || !info.email || !info.program) { ... }
   ```

   Don’t ignore `undefined` or missing keys.

4. **ID generation errors**

   * For an empty list, the first `id` should be `1`.
   * For a non-empty list, generate the next `id` based on the existing maximum.

5. **Mutating the original array**
   Do **not** modify `participantList` directly. Use non-mutating methods like:

   ```js
   const updatedList = [...participantList, newParticipant];
   const updatedList = participantList.filter(...);
   ```

6. **Wrong `data` for failed REMOVE / invalid action**
   When a participant is **not found** during `REMOVE`, or when the `action` is invalid, you must return the **original `participantList`** in `data`.

---

## Tips for Success

* Read the test file (`dummy.spec.js`) to clearly understand the expected inputs and outputs.
* Implement one action at a time: start with `"REGISTER"`, then `"FETCH"`, then `"REMOVE"`.
* Use `console.log()` while debugging, but remove or comment them out before final submission.
* Test edge cases:

  * Empty `participantList`
  * Missing fields in `info`
  * Invalid `id` values
* Always ensure:

  * `data` is **always an array**
  * Messages are **exactly** as specified
  * You never mutate the original input array

Good luck! Implement your `courseManager` step by step and use the tests to guide you toward a correct and robust solution.
