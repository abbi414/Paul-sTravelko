export class SeededRandom {
    private seed: number;

    constructor(seed: number) {
        this.seed = seed;
    }

    // Returns a pseudo-random number between 0 and 1
    next(): number {
        this.seed = (this.seed * 9301 + 49297) % 233280;
        return this.seed / 233280.0;
    }

    // Returns an integer between min (inclusive) and max (inclusive)
    range(min: number, max: number): number {
        return min + Math.floor(this.next() * (max - min + 1));
    }

    // Returns a random element from an array
    pick<T>(arr: T[]): T {
        return arr[this.range(0, arr.length - 1)];
    }
}

export function hashString(str: string): number {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = (hash << 5) - hash + char;
        hash |= 0;
    }
    return Math.abs(hash);
}
