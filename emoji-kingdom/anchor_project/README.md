# README.md for Anchor Project

# Emoji Kingdom DApp

Welcome to the Emoji Kingdom decentralized application (DApp) built on the Solana blockchain using the Anchor framework. This project showcases a minimalist approach to creating a fun and interactive emoji kingdom where users can create kingdoms and manage emojis.

## Project Structure

The project is divided into two main parts:

1. **Anchor Program**: The backend logic of the DApp, which handles the creation and management of emoji kingdoms.
2. **Frontend**: A Next.js application that provides a user interface for interacting with the Anchor program.

## Features

- Create a new emoji kingdom using Program Derived Addresses (PDAs).
- Add emojis to the kingdom.
- Update existing emojis.
- TypeScript tests for each instruction, covering both successful and error scenarios.

## Getting Started

### Prerequisites

- Ensure you have the following installed:
  - Solana CLI
  - Anchor
  - Node.js (for the frontend)

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd emoji-kingdom
   ```

2. Navigate to the `anchor_project` directory and install dependencies:
   ```bash
   cd anchor_project
   anchor build
   ```

3. Navigate to the `frontend` directory and install dependencies:
   ```bash
   cd frontend
   npm install
   ```

### Running the DApp

1. Start the Solana local validator:
   ```bash
   solana-test-validator
   ```

2. Deploy the Anchor program:
   ```bash
   anchor deploy
   ```

3. Start the frontend application:
   ```bash
   npm run dev
   ```

Visit `http://localhost:3000` in your browser to interact with the Emoji Kingdom DApp.

## Contributing

We welcome contributions! Please ensure that your work is original and demonstrates your understanding of the concepts. If you build upon existing examples, make sure to significantly expand them with additional features.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.

## Acknowledgments

- Special thanks to the Solana and Anchor communities for their resources and support.