const fs = require('fs');
const path = require('path');

const LOG_LEVEL = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3,
};

const logDir = path.join(__dirname, '../../logs');
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir, { recursive: true });
}

class Logger {
  constructor() {
    this.currentLevel = LOG_LEVEL[process.env.LOG_LEVEL || 'info'];
    this.logFile = path.join(logDir, `app-${new Date().toISOString().split('T')[0]}.log`);
  }

  log(level, message, data = '') {
    if (LOG_LEVEL[level] < this.currentLevel) {
      return;
    }

    const timestamp = new Date().toISOString();
    const logMessage = `[${timestamp}] [${level.toUpperCase()}] ${message} ${data}`;

    console.log(logMessage);

    // Write to file
    fs.appendFileSync(this.logFile, logMessage + '\n');
  }

  debug(message, data) {
    this.log('debug', message, data);
  }

  info(message, data) {
    this.log('info', message, data);
  }

  warn(message, data) {
    this.log('warn', message, data);
  }

  error(message, data) {
    this.log('error', message, data);
  }
}

module.exports = new Logger();
