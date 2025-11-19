import * as vscode from 'vscode';
import * as fs from 'fs';
import * as path from 'path';
import { execSync } from 'child_process';

let swapTimer: NodeJS.Timeout | undefined;
let isSwapping = false;

export function activate(context: vscode.ExtensionContext) {
    console.log('CodeSwap extension is now active!');

    let startSwapCommand = vscode.commands.registerCommand('codeswap.startSwap', () => {
        startSwapSession();
    });

    let stopSwapCommand = vscode.commands.registerCommand('codeswap.stopSwap', () => {
        stopSwapSession();
    });

    context.subscriptions.push(startSwapCommand);
    context.subscriptions.push(stopSwapCommand);
}

export function deactivate() {
    stopSwapSession();
}

function startSwapSession() {
    if (isSwapping) {
        vscode.window.showInformationMessage('CodeSwap session is already running.');
        return;
    }

    const config = vscode.workspace.getConfiguration('codeswap');
    const swapInterval = config.get<number>('swapInterval', 30) * 60 * 1000; // minutes to ms
    const myBranch = config.get<string>('myBranch', 'my-branch');
    const partnerBranch = config.get<string>('partnerBranch', 'partner-branch');
    const remoteName = config.get<string>('remoteName', 'origin');

    const currentWorkspace = vscode.workspace.workspaceFolders?.[0]?.uri.fsPath;
    if (!currentWorkspace) {
        vscode.window.showErrorMessage('No workspace folder open.');
        return;
    }

    // Check if it's a git repo
    if (!fs.existsSync(path.join(currentWorkspace, '.git'))) {
        vscode.window.showErrorMessage('Current workspace is not a Git repository. Please initialize Git and set up remote.');
        return;
    }

    isSwapping = true;
    vscode.window.showInformationMessage(`CodeSwap session started. Swapping every ${config.get('swapInterval')} minutes.`);

    swapTimer = setInterval(() => {
        performSwap(currentWorkspace, myBranch, partnerBranch, remoteName);
    }, swapInterval);
}

function stopSwapSession() {
    if (swapTimer) {
        clearInterval(swapTimer);
        swapTimer = undefined;
    }
    isSwapping = false;
    vscode.window.showInformationMessage('CodeSwap session stopped.');
}

function performSwap(workspacePath: string, myBranch: string, partnerBranch: string, remoteName: string) {
    try {
        // Change to workspace directory
        process.chdir(workspacePath);

        // Add all changes
        execSync('git add .', { stdio: 'inherit' });

        // Commit if there are changes
        try {
            execSync('git commit -m "CodeSwap: Auto commit before swap"', { stdio: 'inherit' });
        } catch (e) {
            // No changes to commit, continue
        }

        // Push to my branch
        execSync(`git push ${remoteName} HEAD:${myBranch}`, { stdio: 'inherit' });

        // Fetch from remote
        execSync(`git fetch ${remoteName}`, { stdio: 'inherit' });

        // Checkout partner's branch (this will switch to partner's code)
        execSync(`git checkout ${partnerBranch}`, { stdio: 'inherit' });

        // Pull latest from partner's branch
        execSync(`git pull ${remoteName} ${partnerBranch}`, { stdio: 'inherit' });

        vscode.window.showInformationMessage('Files swapped successfully via Git!');
    } catch (error) {
        vscode.window.showErrorMessage(`Swap failed: ${error}`);
    }
}
