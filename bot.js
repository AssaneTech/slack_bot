const { App } = require('@slack/bolt');

// Initialize the app
const app = new App({
  token: process.env.SLACK_BOT_TOKEN,      // xoxb-...
  signingSecret: process.env.SLACK_SIGNING_SECRET,
  socketMode: true,                        // easier for students
  appToken: process.env.SLACK_APP_TOKEN    // xapp-...
});

// Respond to normal messages
app.message(async ({ message, say }) => {
  console.log("Message received:", message.text);

  if (message.text && message.text.toLowerCase().includes("hello")) {
    await say(`👋 Hello <@${message.user}>!`);
  }
});

// Respond to /hello slash command
app.command('/hello', async ({ command, ack, say }) => {
  await ack();
  await say(`👋 Hello ${command.user_name}, welcome to Slack Bot!`);
});

// Start the app
(async () => {
  await app.start(3000);
  console.log('⚡ Slack bot is running on port 3000');
})();
