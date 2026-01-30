# EVM Core Stack Simulator

Mini JavaScript simulation of Ethereum Virtual Machine (EVM) stack operations for learning purposes.  
This project helps visualize and understand how the EVM executes stack-based instructions like `PUSH`, `POP`, `DUP`, and `SWAP`, including handling of stack overflow and underflow scenarios.

## Features

- Simulates EVM stack operations (LIFO)
- Demonstrates PUSH, POP, DUP, SWAP
- Handles stack overflow and underflow
- Pure JavaScript, no blockchain network required
- Educational purpose for understanding EVM fundamentals

## Usage

1. Clone the repository:

```bash
git clone https://github.com/MilosMicun/evm-core-sim.git
cd evm-core-sim
Run the simulation:

bash
Copy code
node stackSimulation.js
You will see the stack state printed in the terminal after each operation.

Notes
This is not production code — it is for educational purposes only.

Nested calls or memory/storage are not included; this focuses purely on stack basics.