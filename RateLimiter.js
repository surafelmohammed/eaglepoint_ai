class RateLimiter {
    constructor(maxRequests = 5, windowMs = 60000) {
        this.maxRequests = maxRequests;
        this.windowMs = windowMs;
        this.requests = new Map();
    }

    isAllowed(userId) {
        if (!userId) {
            throw new Error('User ID is required');
        }

        const now = Date.now();
        let userReqs = this.requests.get(userId);
        if (!userReqs) {
            userReqs = [];
        }

        const valid = userReqs.filter(ts => (now - ts) < this.windowMs);

        if (valid.length >= this.maxRequests) {
            return false;
        }

        valid.push(now);
        this.requests.set(userId, valid);
        return true;
    }

    getRemainingRequests(userId) {
        if (!userId) {
            throw new Error('User ID is required');
        }

        const now = Date.now();
        const userReqs = this.requests.get(userId) || [];
        const valid = userReqs.filter(ts => (now - ts) < this.windowMs);

        return Math.max(0, this.maxRequests - valid.length);
    }

    getResetTime(userId) {
        if (!userId) {
            throw new Error('User ID is required');
        }

        const userReqs = this.requests.get(userId);
        if (!userReqs || userReqs.length === 0) {
            return null;
        }

        const oldest = Math.min(...userReqs);
        return oldest + this.windowMs;
    }

    reset(userId) {
        if (userId) {
            this.requests.delete(userId);
        } else {
            this.requests.clear();
        }
    }
}

function createRateLimiter(maxRequests = 5, windowMs = 60000) {
    return new RateLimiter(maxRequests, windowMs);
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { RateLimiter, createRateLimiter };
}


