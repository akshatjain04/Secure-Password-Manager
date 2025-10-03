# Secure Password Manager

A command-line tool for checking password strength, generating secure passwords, and integrating with Slack for secure password distribution.

## Features

- **Password Strength Checker**: Validates passwords against multiple criteria
- **Breach Database Check**: Uses HaveIBeenPwned API with k-anonymity for privacy
- **Password Generator**: Creates cryptographically secure random passwords
- **Slack Integration**: Sends generated passwords to Slack channels securely
- **No Plaintext Logging**: Ensures passwords are never logged in plaintext

## Installation

```bash
npm install
```

## Configuration

Copy `.env.example` to `.env` and add your Slack webhook URL:

```bash
cp .env.example .env
```

Edit `.env` and add your webhook:

```
SLACK_WEBHOOK_URL=https://hooks.slack.com/services/YOUR/WEBHOOK/URL
```

To get a Slack webhook URL:

1. Go to https://api.slack.com/messaging/webhooks
2. Create a new webhook for your workspace
3. Copy the webhook URL to your `.env` file

## Usage

### Check Password Strength

```bash
node index.js check "YourPassword123!"
```

This will:

- Check if password meets minimum requirements (12 chars, uppercase, lowercase, numbers, special chars)
- Check against common password patterns
- Query HaveIBeenPwned API to see if password was in any data breaches

### Generate Secure Password

```bash
# Generate a 16-character password
node index.js generate

# Generate with custom length (16-24 chars)
node index.js generate --length 20

# Generate without special characters
node index.js generate --no-symbols

# Generate and send to Slack
node index.js generate --slack
```

## Docker Usage

Build the Docker image:

```bash
docker build -t password-manager .
```

Run commands:

```bash
# Check password
docker run --rm password-manager check "YourPassword123!"

# Generate password
docker run --rm password-manager generate

# With environment variables for Slack
docker run --rm -e SLACK_WEBHOOK_URL=your_url password-manager generate --slack
```

## Running Tests

```bash
npm test
```

## Security Features

- **K-Anonymity**: When checking against HIBP, only the first 5 characters of the password hash are sent
- **SHA-1 Hashing**: Passwords are hashed before checking against breach database
- **No Logging**: Passwords are never printed to logs or console in unsafe contexts
- **Cryptographically Secure**: Uses Node's crypto module for random generation
- **Environment Variables**: Sensitive tokens stored securely in environment

## Password Requirements

Generated and checked passwords must meet:

- Minimum 12 characters
- At least 1 uppercase letter
- At least 1 lowercase letter
- At least 1 number
- At least 1 special character
- Not found in common password lists
- Not found in breach databases

## Project Structure

```
.
├── index.js                    # Main CLI entry point
├── src/
│   ├── strengthChecker.js     # Password validation logic
│   ├── passwordGenerator.js   # Secure password generation
│   ├── hibpChecker.js         # HaveIBeenPwned integration
│   └── slackIntegration.js    # Slack webhook sender
├── tests/
│   └── password.test.js       # Unit tests
├── package.json
├── Dockerfile
├── .env.example
└── README.md
```

## Example Output

```
🔍 Analyzing password...

✓ Password meets strength requirements

🔐 Checking against breach database...
✗ WARNING: This password has been found in 2,390 data breaches!
  Please use a different password.
```

## Notes

- The tool uses the HaveIBeenPwned Passwords API which is free and doesn't require an API key
- All password checks are done locally except for the breach database check
- When sending to Slack, the message includes a warning to delete it after copying
