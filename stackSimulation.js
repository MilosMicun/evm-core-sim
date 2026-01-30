// Simple EVM Stack Simulator
// This is a small simulation of how the Ethereum Virtual Machine (EVM) stack works.
// We can perform basic operations like PUSH, POP, DUP, SWAP, and simulate stack overflow/underflow.

class Stack {
    constructor(maxSize = 1024) {
        // 'items' represents the stack
        this.items = [];
        // Maximum stack size in EVM is 1024 by default
        this.maxSize = maxSize;
    }

    // PUSH operation: adds a value on top of the stack
    push(value) {
        if (this.items.length >= this.maxSize) {
            console.log("Error: Stack overflow!");
            return;
        }
        this.items.push(value);
        console.log(`PUSH ${value} → [${this.items.join(", ")}]`);
    }

    // POP operation: removes the top value from the stack
    pop() {
        if (this.items.length === 0) {
            console.log("Error: Stack underflow!");
            return;
        }
        const value = this.items.pop();
        console.log(`POP → ${value} | Stack now: [${this.items.join(", ")}]`);
        return value;
    }

    // DUP operation: duplicates the N-th element from the top of the stack
    dup(n) {
        if (n < 1 || n > this.items.length) {
            console.log("Error: Invalid DUP index");
            return;
        }
        const value = this.items[this.items.length - n];
        this.push(value);
        console.log(`DUP${n} → [${this.items.join(", ")}]`);
    }

    // SWAP operation: swaps the top element with the N-th element from the top
    swap(n) {
        if (n < 1 || n >= this.items.length) {
            console.log("Error: Invalid SWAP index");
            return;
        }
        const topIndex = this.items.length - 1;
        const swapIndex = this.items.length - 1 - n;
        // Swap the elements
        [this.items[topIndex], this.items[swapIndex]] = [this.items[swapIndex], this.items[topIndex]];
        console.log(`SWAP${n} → [${this.items.join(", ")}]`);
    }
}

// =========================
// Test stack operations
// =========================

// Create a new stack with smaller max size to demonstrate overflow
const stack = new Stack(5);

// Normal stack operations
stack.push(10);        // Push 10 onto stack
stack.push(20);        // Push 20 onto stack
stack.dup(2);          // Duplicate 2nd element from top (10)
stack.swap(1);         // Swap top element with 1 element below (swap 10 and 20)

// Pop elements
stack.pop();           // Pop top (10)
stack.pop();           // Pop top (20)
stack.pop();           // Pop top (10)
stack.pop();           // Pop top (10) -> stack underflow occurs after this

// Test stack overflow
stack.push(5);
stack.push(6);
stack.push(7);
stack.push(8);
stack.push(9);
stack.push(10);        // This will trigger stack overflow because max size is 5

