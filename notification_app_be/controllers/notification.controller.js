const notificationService = require('../services/notification.service');

// ✅ FIXED IMPORT
const Log = require('../../logging_middleware/logger');

class NotificationController {

  async createNotification(req, res, next) {
    try {
      await Log("backend", "debug", "controller", "Received POST request to create notification");

      const { title, message } = req.body;

      if (!title || !message) {
        await Log("backend", "warn", "controller", "Missing title or message in request body");
        return res.status(400).json({
          success: false,
          error: "title and message are required"
        });
      }

      const notification = await notificationService.createNotification({ title, message });

      await Log("backend", "info", "controller", `Notification created with ID: ${notification.id}`);

      return res.status(201).json({
        success: true,
        data: notification
      });

    } catch (error) {
      await Log("backend", "error", "controller", `Error in createNotification: ${error.message}`);
      next(error);
    }
  }

  async getNotifications(req, res, next) {
    try {
      await Log("backend", "debug", "controller", "Fetching all notifications");

      const notifications = await notificationService.getAllNotifications();

      await Log("backend", "info", "controller", "Notifications fetched successfully");

      return res.status(200).json({
        success: true,
        data: notifications
      });

    } catch (error) {
      await Log("backend", "error", "controller", `Error in getNotifications: ${error.message}`);
      next(error);
    }
  }

  async deleteNotification(req, res, next) {
    try {
      const id = parseInt(req.params.id, 10);

      await Log("backend", "debug", "controller", `Delete request for ID: ${id}`);

      if (isNaN(id)) {
        await Log("backend", "warn", "controller", "Invalid ID provided");
        return res.status(400).json({
          success: false,
          error: "Valid numeric ID is required"
        });
      }

      const success = await notificationService.deleteNotification(id);

      if (success) {
        await Log("backend", "info", "controller", `Deleted notification ID: ${id}`);
        return res.status(200).json({
          success: true,
          message: `Notification ${id} deleted successfully`
        });
      } else {
        await Log("backend", "warn", "controller", `Notification not found for ID: ${id}`);
        return res.status(404).json({
          success: false,
          error: "Notification not found"
        });
      }

    } catch (error) {
      await Log("backend", "error", "controller", `Error in deleteNotification: ${error.message}`);
      next(error);
    }
  }
}

module.exports = new NotificationController();