if (process.argv.length > 2) {
  console.error('This prototype does not accept arguments.');
  process.exitCode = 1;
} else {
  console.log('Bridge status: disabled. Notification observation and delivery are not implemented.');
}
