function analyzeText(text) {
    if (typeof text !== 'string') {
        throw new Error('Input must be a string');
    }
    
    if (!text.trim()) {
        throw new Error('Input text cannot be empty');
    }
    
    const words = text.trim().split(/\s+/).filter(w => w.length > 0);
    
    if (!words.length) {
        return {
            word_count: 0,
            average_word_length: 0.00,
            longest_words: [],
            word_frequency: {}
        };
    }
    
    const wordCount = words.length;
    let totalChars = 0;
    words.forEach(w => totalChars += w.length);
    const avgLength = parseFloat((totalChars / wordCount).toFixed(2));
    
    let maxLen = 0;
    words.forEach(w => {
        if (w.length > maxLen) maxLen = w.length;
    });
    
    const longest = words.filter(w => w.length === maxLen);
    const uniqueLongest = [...new Set(longest)];
    
    const freq = {};
    for (let i = 0; i < words.length; i++) {
        const lower = words[i].toLowerCase();
        freq[lower] = (freq[lower] || 0) + 1;
    }
    
    return {
        word_count: wordCount,
        average_word_length: avgLength,
        longest_words: uniqueLongest,
        word_frequency: freq
    };
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = analyzeText;
}


