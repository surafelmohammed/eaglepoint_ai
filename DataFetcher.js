async function fetchWithRetry(url, maxRetries = 3, customFetch = null) {
    if (typeof url !== 'string' || !url.trim()) {
        throw new Error('URL must be a non-empty string');
    }
    
    if (!Number.isInteger(maxRetries) || maxRetries < 1) {
        throw new Error('maxRetries must be a positive number');
    }
    
    const fetchFn = customFetch || fetch;
    let lastErr = null;
    
    for (let i = 1; i <= maxRetries; i++) {
        try {
            const res = await fetchFn(url);
            
            if (!res.ok) {
                throw new Error(`HTTP error! status: ${res.status}`);
            }
            
            return await res.json();
        } catch (err) {
            lastErr = err;
            
            if (i < maxRetries) {
                await new Promise(resolve => setTimeout(resolve, 1000));
            }
        }
    }
    
    throw new Error(`Failed to fetch data after ${maxRetries} attempts: ${lastErr.message}`);
}

function createMockFetch(successRate = 0.5) {
    return async function(url) {
        await new Promise(resolve => setTimeout(resolve, 100));
        
        const shouldSucceed = Math.random() < successRate;
        if (shouldSucceed) {
            return {
                ok: true,
                json: async () => ({ data: 'Success!', url, timestamp: Date.now() })
            };
        }
        
        throw new Error('Mock fetch failed');
    };
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { fetchWithRetry, createMockFetch };
}

