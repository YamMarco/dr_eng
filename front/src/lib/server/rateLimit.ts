// A sliding-window limit kept in memory, so per instance: it stops loops and casual flooding.

/** Returns a check that counts a call for `key`; false once `max` were made within the window. */
export function rateLimiter(windowMs: number, max: number) {
	const calls = new Map<string, number[]>();
	return (key: string): boolean => {
		const now = Date.now();
		const recent = (calls.get(key) ?? []).filter((t) => now - t < windowMs);
		const allowed = recent.length < max;
		if (allowed) recent.push(now);
		calls.set(key, recent);
		return allowed;
	};
}
