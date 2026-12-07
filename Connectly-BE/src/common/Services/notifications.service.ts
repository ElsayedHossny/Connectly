import { firebaseMessaging } from "../../Config/firebase/firebase.config";

interface IMessageNotification {
  token: string;
  notification: {
    title?: string;
    body?: string;
    imageUrl?: string;
  };
}

interface IMultiDeviceNotifications extends Omit<
  IMessageNotification,
  "token"
> {
  tokens: string[];
}

interface IMultiMessagesTOOneDevive extends Omit<
  IMessageNotification,
  "notification"
> {
  notifications: {
    title?: string;
    body?: string;
    imageUrl?: string;
  }[];
}

class NotificationServices {
  async sendNotification({ token, notification }: IMessageNotification) {
    return await firebaseMessaging.send({
      token,
      notification,
    });
  }

  async sendNotificationToMultiDevice({
    tokens,
    notification,
  }: IMultiDeviceNotifications) {
    return await firebaseMessaging.sendEachForMulticast({
      tokens,
      notification,
    });
  }

  async sendMultiNotificationsToSameDevice({
    token,
    notifications,
  }: IMultiMessagesTOOneDevive) {
    const messages = notifications.map((notif) => ({
      token,
      notifications: notif,
    }));
    return await firebaseMessaging.sendEach(messages);
  }
}

export default new NotificationServices();
