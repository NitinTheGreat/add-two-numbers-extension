import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext): void {
    const disposable = vscode.commands.registerCommand(
        'addTwoNumbers.add',
        async () => {
            // Prompt for the first number
            const firstInput = await vscode.window.showInputBox({
                prompt: 'Enter the first number',
                placeHolder: 'e.g. 42',
                validateInput: (value: string) => {
                    if (value === '') {
                        return 'Please enter a number';
                    }
                    if (isNaN(Number(value))) {
                        return 'Invalid input — please enter a valid number';
                    }
                    return null;
                },
            });

            // User pressed Escape
            if (firstInput === undefined) {
                return;
            }

            // Prompt for the second number
            const secondInput = await vscode.window.showInputBox({
                prompt: 'Enter the second number',
                placeHolder: 'e.g. 58',
                validateInput: (value: string) => {
                    if (value === '') {
                        return 'Please enter a number';
                    }
                    if (isNaN(Number(value))) {
                        return 'Invalid input — please enter a valid number';
                    }
                    return null;
                },
            });

            // User pressed Escape
            if (secondInput === undefined) {
                return;
            }

            const num1 = Number(firstInput);
            const num2 = Number(secondInput);
            const sum = num1 + num2;

            vscode.window.showInformationMessage(
                `The sum of ${num1} and ${num2} is ${sum}`
            );
        }
    );

    context.subscriptions.push(disposable);
}

export function deactivate(): void {
    // Nothing to clean up
}
