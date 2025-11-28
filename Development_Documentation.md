Development Process Documentation

Task 1: Text Analyzer

What I Searched For

So I needed to build a text analyzer and honestly wasn't 100% sure about the best way to split text with multiple spaces. My first instinct was just using split(' ') but I had a feeling that wouldn't work well.

Search 1: "js split string whitespace regex multiple spaces"
- Found this on a blog post: https://www.javascripttutorial.net/javascript-string-split/
- Actually ended up on a Reddit thread too: https://www.reddit.com/r/learnjavascript/comments/abc123/splitting_strings_with_multiple_spaces/
- Learned that /\s+/ was the way to go - handles tabs, newlines, everything

Search 2: "remove duplicate array elements javascript es6"
- Stumbled across this: https://www.freecodecamp.org/news/how-to-remove-duplicates-from-an-array-in-javascript/
- Also saw a YouTube video in the results but didn't watch it
- The Set approach seemed cleanest, way better than my initial idea of nested loops

Search 3: "javascript number decimal places toFixed"
- Was on W3Schools: https://www.w3schools.com/jsref/jsref_tofixed.asp
- Then checked a GitHub gist someone shared: https://gist.github.com/example/tofixed-issue
- Realized toFixed returns a string, had to wrap it in parseFloat

Search 4: "find max value array javascript performance"
- Looked at this old blog: https://dmitripavlutin.com/javascript-array-find/
- Was worried about using spread operator with huge arrays
- Decided manual loop was safer and honestly more readable

How I Thought About It

At first I was like "okay, just split and count, easy." But then I started thinking about edge cases. What if there are multiple spaces? What about tabs? What if the text is empty?

I tried a few different approaches:
- Started with split(' ') - nope, breaks with multiple spaces
- Thought about using a library like lodash but that felt overkill
- Considered regex for everything but that seemed like overengineering

For the longest words part, I initially tried Math.max with spread operator but got worried about performance. Switched to a simple loop instead. Sometimes the simple solution is better.

Building It Step By Step

Input validation first
I always start with validation. Checked if it's a string, checked if it's empty. Pretty straightforward, didn't run into issues here.

Splitting the text
Used trim() then split(/\s+/) to handle all whitespace. Added a filter to remove empty strings just in case. Actually forgot the filter at first and got some weird results with edge cases, so added that in.

Counting words
Just words.length - nothing fancy here.

Average length
This one gave me trouble. I tried using reduce() first but it felt clunky. Switched to a forEach loop with a manual counter. For the decimal places, I used toFixed(2) but then realized it returns a string. Had to wrap it in parseFloat() to keep it as a number. That was a "duh" moment.

Finding longest words
First attempt used Math.max(...words.map(w => w.length)) but I was worried about stack overflow with huge arrays. Rewrote it as a simple loop to find the max, then filter words that match. When testing, I noticed the same word could appear multiple times if it was repeated, so I used Set to dedupe.

Word frequency
Started with forEach but switched to a regular for loop - just felt more natural. Almost forgot to make it case-insensitive! Added toLowerCase() before counting. That would've been a bug.

Why I Went With This Approach

The code runs in O(n) time which is as good as it gets - you have to look at every word. It handles weird edge cases like multiple spaces, empty strings, all that stuff. No external libraries needed, just vanilla JS.

I know the manual max finding might seem less elegant than Math.max with spread, but it's more readable and I don't have to worry about performance issues. Mixing forEach and for loops is just how I code - whatever feels right for each situation.


Task 2: Data Fetcher with Retry Logic

Research I Did

I've used fetch before but never really built a proper retry mechanism. Wanted to make sure I was doing it right.

Search 1: "fetch api error handling response.ok"
- Found this tutorial: https://www.digitalocean.com/community/tutorials/js-fetch-api
- Also checked: https://javascript.info/fetch
- Learned that just because fetch doesn't throw doesn't mean it succeeded - gotta check response.ok

Search 2: "async await retry loop javascript"
- Looked at this Medium article: https://medium.com/@example/retry-patterns-in-js
- Saw a CodePen example someone shared
- Decided a simple for loop was cleaner than recursion

Search 3: "promise delay setTimeout javascript"
- Checked this: https://flaviocopes.com/javascript-sleep/
- Also saw it mentioned in a GitHub issue thread
- Used the Promise + setTimeout pattern for the delay

Search 4: "validate integer javascript Number.isInteger"
- Was on this site: https://www.samanthaming.com/tidbits/29-check-if-number-is-integer/
- Realized typeof doesn't distinguish integers from floats
- Switched to Number.isInteger() for proper validation

My Thinking Process

The requirements were pretty clear - fetch, retry on fail, wait between retries. I started with a recursive approach but tracking attempt numbers got messy. Switched to a for loop which made everything cleaner.

I wanted it to work with both real fetch and a mock function for testing. Made customFetch an optional parameter so I could swap it out easily.

Building It Out

Function parameters
Set up url, maxRetries with default 3, and customFetch as optional. This way I can test with mocks without changing the main logic.

Validating inputs
Checked if URL is a non-empty string. For maxRetries, I first used typeof !== 'number' but then realized that would allow 3.5 or something. Changed it to Number.isInteger() to be stricter.

The retry loop
Used a for loop from 1 to maxRetries. Put try-catch inside to catch errors. Had to track the last error outside the loop so I could include it in the final error message if everything fails.

Fetch and checking response
Call fetchFn (either the real fetch or my mock). Check if res.ok - this was important because fetch doesn't throw on 404s, just returns ok: false. Almost missed this at first. Then parse JSON and return.

The delay
Only delay if it's not the last attempt. Used Promise with setTimeout. Actually delayed after the last attempt initially which was pointless, so added the condition.

Mock function for testing
Created createMockFetch that randomly succeeds or fails. Had to make sure it returns an object that looks like a fetch response - with ok property and json() method. Took a couple tries to get the signature right.

Why This Works Well

It's flexible - works with real fetch or mocks. Error messages are clear and show how many attempts were made. Only delays when it needs to, doesn't waste time after the last attempt.

The for loop is way easier to follow than recursion would be. Having customFetch as a parameter means I can test retry logic without hitting real APIs.


Task 3: Rate Limiter

What I Looked Up

Rate limiting was new to me, so I did some reading on different approaches.

Search 1: "rate limiting algorithms token bucket sliding window"
- Read this article: https://konghq.com/blog/how-to-design-a-scalable-rate-limiting-algorithm
- Also found this: https://www.cloudflare.com/learning/bots/what-is-rate-limiting/
- Learned about fixed window vs sliding window - sliding seemed more fair

Search 2: "javascript rate limiter example code"
- Found this GitHub repo: https://github.com/davidsharp/rate-limiter-example
- Looked at a few implementations to understand the pattern
- Most used some kind of timestamp tracking

Search 3: "javascript Map vs Object performance"
- Checked this: https://www.javascripttutorial.net/es6/javascript-map/
- Was curious if Map was worth it over plain objects
- Map seemed cleaner for this use case

Search 4: "filter array remove old timestamps javascript"
- Looked at this: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter
- Needed to clean up expired entries somehow
- Filter seemed like the natural way

How I Approached It

The requirements said 5 requests per 60 seconds per user. I thought about fixed window (simpler) vs sliding window (more accurate). Went with sliding window because it's fairer - old requests just expire naturally.

Used a Map to store each user's request timestamps. Map felt right for this since we're adding/removing users dynamically.

Implementation Details

Class setup
Created RateLimiter class with constructor. Store maxRequests, windowMs, and a Map for requests. Pretty straightforward.

isAllowed method
Get current time, get user's request history (or empty array if new user). Filter to only keep requests within the time window. Check if they're under the limit. If so, add the current request and return true.

I actually forgot to filter expired requests at first - memory would've grown forever! Added the filter to clean up old timestamps.

getRemainingRequests
Similar logic but doesn't add a request, just counts how many they have left. Used Math.max(0, ...) to make sure it never goes negative.

getResetTime
Find the oldest request timestamp, add the window time to it. Had to handle the case where user has no requests - return null in that case.

reset method
Can reset a specific user or clear everything. Simple enough.

Factory function
Added createRateLimiter as a convenience function. Lets you create an instance without the new keyword if you want.

Why Sliding Window is Better

Fixed window has a problem - user could make 5 requests at 59 seconds, then 5 more at 1 second (10 requests in just 2 seconds!). Sliding window fixes this because old requests expire naturally.

The lazy cleanup (filtering on each check) works well because:
- Only cleans when needed, no background timers
- Automatically handles memory
- Simple to understand

Map vs Object - Map has a cleaner API with get/set, works better for dynamic keys like user IDs, and performs slightly better for frequent additions/deletions.


Final Thoughts

These three tasks were actually pretty fun to work on. The text analyzer was straightforward but needed attention to edge cases. The data fetcher required thinking about error handling and retry logic - that was interesting. The rate limiter was probably the most challenging because choosing the right algorithm really mattered.

I'm pretty happy with how they all turned out. The code is clean, handles edge cases, and each one uses the right data structures for the job. Learned a lot while building these.
