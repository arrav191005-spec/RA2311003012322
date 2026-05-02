const notificationModel = require('../models/notification.model');

// ✅ FIXED IMPORT
const Log = require('../../logging_middleware/logger');

class NotificationService {

  async createNotification(data) {
    try {
      await Log("backend", "debug", "service", "Starting notification creation process");

      const result = await notificationModel.create(data);

      await Log("backend", "info", "service", `Notification created successfully with ID: ${result.id}`);

      return result;

    } catch (error) {
      await Log("backend", "error", "service", `Error creating notification: ${error.message}`);
      throw error;
    }
  }

  async getAllNotifications() {
    try {
      await Log("backend", "debug", "service", "Fetching all notifications");

      const result = await notificationModel.findAll();

      await Log("backend", "info", "service", "Fetched all notifications successfully");

      return result;

    } catch (error) {
      await Log("backend", "error", "service", `Error fetching notifications: ${error.message}`);
      throw error;
    }
  }

  async deleteNotification(id) {
    try {
      await Log("backend", "debug", "service", `Deleting notification ID: ${id}`);

      const success = await notificationModel.deleteById(id);

      if (success) {
        await Log("backend", "info", "service", `Deleted notification ID: ${id}`);
      } else {
        await Log("backend", "warn", "service", `Notification not found for ID: ${id}`);
      }

      return success;

    } catch (error) {
      await Log("backend", "error", "service", `Error deleting notification: ${error.message}`);
      throw error;
    }
  }
}

module.exports = new NotificationService();