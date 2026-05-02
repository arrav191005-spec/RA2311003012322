// ✅ FIXED IMPORT
const Log = require('../../logging_middleware/logger');

// In-memory data store for evaluation purposes
class NotificationModel {
  constructor() {
    this.notifications = [];
    this.nextId = 1;
  }

  async create(data) {
    try {
      const notification = {
        id: this.nextId++,
        title: data.title,
        message: data.message,
        createdAt: new Date().toISOString()
      };

      this.notifications.push(notification);

      await Log("backend", "debug", "db", `Notification inserted with ID: ${notification.id}`);

      return notification;

    } catch (error) {
      await Log("backend", "error", "db", `Error creating notification: ${error.message}`);
      throw error;
    }
  }

  async findAll() {
    try {
      await Log(
        "backend",
        "debug",
        "db",
        `Fetching all notifications. Count: ${this.notifications.length}`
      );

      return this.notifications;

    } catch (error) {
      await Log("backend", "error", "db", `Error fetching notifications: ${error.message}`);
      throw error;
    }
  }

  async deleteById(id) {
    try {
      const initialLength = this.notifications.length;

      this.notifications = this.notifications.filter(n => n.id !== id);

      const wasDeleted = this.notifications.length !== initialLength;

      if (wasDeleted) {
        await Log("backend", "debug", "db", `Deleted notification ID: ${id}`);
      } else {
        await Log("backend", "warn", "db", `Notification not found for ID: ${id}`);
      }

      return wasDeleted;

    } catch (error) {
      await Log("backend", "error", "db", `Error deleting notification: ${error.message}`);
      throw error;
    }
  }
}

module.exports = new NotificationModel();