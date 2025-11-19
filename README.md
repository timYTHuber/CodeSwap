# CodeSwap

A VSCode extension that allows you to swap project files with a partner at specified time intervals.

## Features

- Swap files between your project and your partner's project automatically
- Configurable swap interval
- Start and stop swap sessions via commands

## Installation

### For Development/Testing:
1. Clone or download this repository
2. Run `npm install` to install dependencies
3. Run `npm run compile` to build the extension
4. Open in VSCode and press F5 to test in Extension Development Host

### For Sharing with Friend:
1. The packaged extension file is `codeswap-0.0.1.vsix`
2. Send this .vsix file to your friend
3. Your friend should:
   - Open VSCode
   - Go to Extensions (Ctrl+Shift+X)
   - Click the "..." menu > "Install from VSIX..."
   - Select the codeswap-0.0.1.vsix file

## Setup

1. **Create a Shared Git Repository:**
   - Create a new repository on GitHub (or similar platform)
   - Both you and your friend should clone this repository locally

2. **Set Up Branches:**
   - Each of you should create a separate branch for your work
   - For example:
     - You: `git checkout -b my-branch`
     - Friend: `git checkout -b friend-branch`
   - Push your branches to the remote: `git push -u origin my-branch`

3. **Configure the Extension:**
   - Open VSCode Settings (Ctrl+,)
   - Search for "CodeSwap"
   - Set the following:
     - **My Branch**: Your branch name (e.g., "my-branch")
     - **Partner Branch**: Your friend's branch name (e.g., "friend-branch")
     - **Remote Name**: Usually "origin" (default)
     - **Swap Interval**: Time in minutes between swaps (default: 30)

## Usage

1. Start working on your project in your branch
2. Use the commands:
   - `CodeSwap: Start CodeSwap Session` to begin automatic swapping
   - `CodeSwap: Stop CodeSwap Session` to stop
3. The extension will periodically commit your changes, push to your branch, and switch to your friend's branch to get their updates

## How it works

When a swap occurs:
- Your current changes are committed and pushed to your branch
- The extension switches to your partner's branch and pulls their latest changes
- This effectively "swaps" the codebase: you now have their code, and they have yours (after they run the swap)

Note: Ensure both partners run the swap at similar times for synchronization.

## Requirements

- VSCode 1.74.0 or higher
- Node.js

## Disclaimer

Use at your own risk. Make sure to backup important files before using.