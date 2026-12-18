import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export const requestPermissions = async (): Promise<boolean> => {
try {
  // Android 8+ delivers notifications via a channel; on Android 13+ the
  // permission prompt only appears once a channel exists.
  // ## NOTE: change facilitated by Claude Code (Opus 5.5)
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'Meal reminders',
      importance: Notifications.AndroidImportance.DEFAULT,
    });
  }
  const { status } = await Notifications.requestPermissionsAsync();
  return status === 'granted';
}
// ## BAD: catch {
catch (exc) {
  console.log("Exception: " + exc);   	
  return false;
}
};

export const scheduleMealReminders = async () => {
try {
  await Notifications.cancelAllScheduledNotificationsAsync();

  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'MacroZone',
      body: "Don't forget to log your lunch!",
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour: 12,
      minute: 0,
    },
  });

  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'MacroZone',
      body: 'Time to log your dinner!',
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour: 18,
      minute: 0,
    },
  });
}
// ## BAD: catch {
catch (exc) {
    console.log("Exception: " + exc);   	
    }
};

export const cancelMealReminders = async () => {
try {
  await Notifications.cancelAllScheduledNotificationsAsync();
}
// ## BAD: catch {
catch (exc) {
  console.log("Exception: " + exc);   	
}
};

