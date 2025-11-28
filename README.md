# JavaScript Coding Tasks

This repository contains three JavaScript implementations: a Smart Text Analyzer, an Async Data Fetcher with Retry Logic, and a Rate Limiter.

## Repository Structure

```
.
├── TextAnalyzer.js          # Smart Text Analyzer implementation
├── DataFetcher.js           # Async Data Fetcher with Retry Logic
├── RateLimiter.js          # Rate Limiter implementation
├── Development_Documentation.md  # Detailed development process documentation
└── README.md               # This file
```

## Task 1: Smart Text Analyzer

### Overview
A function that analyzes text and returns comprehensive statistics including word count, average word length, longest words, and word frequency.

### Features
- Total word count
- Average word length (rounded to 2 decimal places)
- Longest word(s) - returns all if there's a tie
- Word frequency (case-insensitive)

### Usage

```javascript
const analyzeText = require('./TextAnalyzer.js');

const text = "The quick brown fox jumps over the lazy dog the fox";
const result = analyzeText(text);

console.log(result);
// Output:
// {
//   word_count: 11,
//   average_word_length: 3.73,
//   longest_words: ["quick", "brown", "jumps"],
//   word_frequency: {
//     "the": 3,
//     "quick": 1,
//     "brown": 1,
//     "fox": 2,
//     "jumps": 1,
//     "over": 1,
//     "lazy": 1,
//     "dog": 1
//   }
// }
```

### Implementation Steps

1. **Input Validation**: Check if input is a string and not empty
2. **Word Extraction**: Split text by whitespace using regex `/\s+/` to handle multiple spaces, tabs, and newlines
3. **Word Count**: Simply use `words.length`
4. **Average Length**: Sum all word lengths, divide by count, round to 2 decimals using `toFixed(2)` and `parseFloat()`
5. **Longest Words**: Find maximum length, filter words matching that length, remove duplicates using Set
6. **Word Frequency**: Count occurrences of each word (case-insensitive) using an object

### Key Decisions
- Used regex `/\s+/` instead of `split(' ')` to handle multiple spaces
- Manual loop for finding max length instead of `Math.max(...spread)` for better performance with large arrays
- Mixed forEach and traditional for loops based on what felt most readable

---

## Task 2: Async Data Fetcher with Retry Logic

### Overview
An async function that fetches data from a URL with automatic retry logic on failure, with configurable retry attempts and delay between retries.

### Features
- Fetches data from a URL
- Retries on failure (configurable max retries, default: 3)
- Waits 1 second between retries
- Returns data or throws error after all retries fail
- Uses async/await
- Supports custom fetch function for testing (mock support)

### Usage

```javascript
const { fetchWithRetry, createMockFetch } = require('./DataFetcher.js');

// Using real fetch
try {
    const data = await fetchWithRetry('https://api.example.com/data', 3);
    console.log(data);
} catch (error) {
    console.error('Failed:', error.message);
}

// Using mock fetch for testing
const mockFetch = createMockFetch(0.7); // 70% success rate
try {
    const data = await fetchWithRetry('https://example.com/api', 3, mockFetch);
    console.log(data);
} catch (error) {
    console.error('Failed:', error.message);
}
```

### Implementation Steps

1. **Function Signature**: Accepts url, maxRetries (default 3), and optional customFetch parameter
2. **Input Validation**: Validate URL is non-empty string, maxRetries is positive integer
3. **Retry Loop**: Use for loop from 1 to maxRetries with try-catch inside
4. **Fetch and Response**: Call fetch function, check `response.ok` for HTTP errors, parse JSON
5. **Delay Between Retries**: Wait 1 second using Promise + setTimeout, only if not last attempt
6. **Error Handling**: Track last error and throw descriptive error message after all retries fail
7. **Mock Function**: Created `createMockFetch` helper for testing with configurable success rate

### Key Decisions
- Used for loop instead of recursion for clearer retry logic
- Check `response.ok` because fetch doesn't throw on HTTP errors (404, 500, etc.)
- Only delay between retries, not after the last attempt
- Made fetch function swappable via parameter for easy testing

---

## Task 3: Rate Limiter

### Overview
A rate limiter that limits requests per user within a time window. Default: 5 requests per 60 seconds per user.

### Features
- Configurable limit and time window (default: 5 requests per 60 seconds)
- Tracks requests by user ID
- Blocks requests when limit is exceeded
- Auto-resets after time window (sliding window algorithm)
- Helper methods: `getRemainingRequests()`, `getResetTime()`, `reset()`

### Usage

```javascript
const { RateLimiter, createRateLimiter } = require('./RateLimiter.js');

// Using class directly
const limiter = new RateLimiter(5, 60000); // 5 requests per 60 seconds

// Or using factory function
const limiter = createRateLimiter(5, 60000);

// Check if request is allowed
if (limiter.isAllowed('user123')) {
    console.log('Request allowed');
    console.log('Remaining:', limiter.getRemainingRequests('user123'));
} else {
    console.log('Rate limit exceeded');
    const resetTime = limiter.getResetTime('user123');
    console.log('Resets at:', new Date(resetTime));
}

// Reset specific user or all users
limiter.reset('user123'); // Reset specific user
limiter.reset(); // Reset all users
```

### Implementation Steps

1. **Class Structure**: Created RateLimiter class with constructor storing maxRequests, windowMs, and requests Map
2. **isAllowed Method**: Get user's request history, filter expired requests, check if under limit, add current request if allowed
3. **getRemainingRequests**: Similar logic but doesn't add request, returns count of remaining allowed requests
4. **getResetTime**: Find oldest request timestamp, add window time to get reset time
5. **reset Method**: Allow resetting specific user or all users
6. **Factory Function**: Created `createRateLimiter` for convenience

### Key Decisions
- **Sliding Window Algorithm**: More accurate than fixed window - prevents users from making 5 requests at 59 seconds then 5 more at 1 second
- **Map Data Structure**: Cleaner API than Object, better for dynamic keys (user IDs)
- **Lazy Cleanup**: Filter expired requests on each check instead of background timers - simpler and more efficient
- **Automatic Expiration**: Old requests naturally expire as time passes, no manual cleanup needed

---

## Development Process

For detailed documentation of the development process, including:
- Research and searches made
- Thought process and alternatives considered
- Step-by-step solution process
- Problems faced and how they were fixed
- Why each solution is optimal

See [Development_Documentation.md](./Development_Documentation.md)

## Testing

All implementations can be tested using Node.js:

```bash
# Test Text Analyzer
node -e "const analyzeText = require('./TextAnalyzer.js'); console.log(analyzeText('The quick brown fox jumps over the lazy dog'));"

# Test Data Fetcher (with mock)
node -e "const { fetchWithRetry, createMockFetch } = require('./DataFetcher.js'); (async () => { const mock = createMockFetch(0.8); try { const result = await fetchWithRetry('https://example.com', 3, mock); console.log(result); } catch(e) { console.log(e.message); } })();"

# Test Rate Limiter
node -e "const { createRateLimiter } = require('./RateLimiter.js'); const limiter = createRateLimiter(5, 60000); for(let i=0; i<7; i++) { console.log('Request', i+1, ':', limiter.isAllowed('user1')); }"
```

## Requirements

- Node.js (for running in Node.js environment)
- Modern browser with fetch API support (for browser environment)

## Notes

- All implementations use vanilla JavaScript with no external dependencies
- Code is designed to work in both Node.js and browser environments
- Error handling is included for edge cases
- All functions include input validation

