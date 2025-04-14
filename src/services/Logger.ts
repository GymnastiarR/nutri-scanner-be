import winston from "winston";

winston.loggers.add("database", {
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.label({ label: "database" }),
    winston.format.json()
  ),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: "logs/database.log" }),
    new winston.transports.File({
      level: "error",
      filename: "logs/error.log",
    }),
  ],
});

winston.loggers.add("unknown", {
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.label({ label: "unknown" }),
    winston.format.json()
  ),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: "logs/unknown.log" }),
    new winston.transports.File({
      level: "error",
      filename: "logs/error.log",
    }),
  ],
});

winston.loggers.add("email", {
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.label({ label: "email" }),
    winston.format.json()
  ),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: "logs/email.log" }),
    new winston.transports.File({
      level: "error",
      filename: "logs/error.log",
    }),
  ],
});

const databaseLogger = winston.loggers.get("database");
const unknownLogger = winston.loggers.get("unknown");
const emailLogger = winston.loggers.get("email");

export class Logger {
  static logDatabaseError(message: string) {
    databaseLogger.error(message);
  }

  static logUnknownError(message: string) {
    unknownLogger.error(message);
  }

  static logEmailError(message: string) {
    emailLogger.error(message);
  }
}
