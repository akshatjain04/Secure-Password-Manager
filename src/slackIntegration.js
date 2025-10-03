import axios from "axios";

async function sendToSlack(password) {
  const webhookUrl = process.env.SLACK_WEBHOOK_URL;

  if (!webhookUrl) {
    return {
      success: false,
      error: "SLACK_WEBHOOK_URL not configured in environment variables",
    };
  }

  try {
    // Send the password securely to Slack
    // Note: The actual password is not logged anywhere
    const message = {
      text: "New Secure Password Generated",
      blocks: [
        {
          type: "section",
          text: {
            type: "mrkdwn",
            text: "*New secure password has been generated*",
          },
        },
        {
          type: "section",
          text: {
            type: "mrkdwn",
            text: `\`\`\`${password}\`\`\``,
          },
        },
        {
          type: "context",
          elements: [
            {
              type: "mrkdwn",
              text: "Please save this password securely and delete this message after copying it._",
            },
          ],
        },
      ],
    };

    await axios.post(webhookUrl, message);

    // Important: Don't log the password
    return {
      success: true,
    };
  } catch (error) {
    // Don't expose the password in error logs
    return {
      success: false,
      error: error.response ? error.response.data : error.message,
    };
  }
}

export { sendToSlack };
