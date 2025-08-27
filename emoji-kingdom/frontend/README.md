# README for Emoji Kingdom DApp

Welcome to the Emoji Kingdom decentralized application (DApp) built on the Solana blockchain. This project showcases a minimalist approach to creating a fun and interactive emoji kingdom where users can create, add, and update emojis.

## Project Structure

- **anchor_project**: Contains the Anchor program which serves as the backend for the DApp.
  - **programs/emoji-kingdom**: The main program folder.
  - **tests**: TypeScript tests for the Anchor program.
  - **Anchor.toml**: Configuration for the Anchor framework.
  - **Cargo.toml**: Rust package configuration.

- **frontend**: The Next.js application that serves as the user interface.
  - **src/app**: Contains layout and main page components.
  - **src/components**: Reusable UI components and wallet provider.
  - **src/lib**: Logic for interacting with the Anchor program.

## Features

- Create a new emoji kingdom using Program Derived Addresses (PDAs).
- Add emojis to the kingdom.
- Update existing emojis.
- TypeScript tests for each instruction, covering both successful and error scenarios.
- Responsive and user-friendly frontend built with Next.js and Tailwind CSS.

## Getting Started

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd emoji-kingdom
   ```

2. **Set up the Anchor program**:
   - Navigate to the `anchor_project` directory.
   - Install dependencies and build the program:
     ```bash
     anchor build
     ```

3. **Run tests**:
   - Ensure the Solana test validator is running:
     ```bash
     solana-test-validator
     ```
   - Run the tests:
     ```bash
     anchor test
     ```

4. **Set up the frontend**:
   - Navigate to the `frontend` directory.
   - Install dependencies:
     ```bash
     npm install
     ```
   - Start the development server:
     ```bash
     npm run dev
     ```

5. **Access the application**:
   Open your browser and navigate to `http://localhost:3000` to view the Emoji Kingdom DApp.

## Contributing

Feel free to contribute to this project by submitting issues or pull requests. Original work that demonstrates understanding and creativity is encouraged.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.