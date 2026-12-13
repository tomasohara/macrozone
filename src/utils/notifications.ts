import * as Notifications from 'expo-notifications';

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
  const { status } = await Notifications.requestPermissionsAsync();
  return status === 'granted';
}
catch {
  console.log("Exception: " + exc);   	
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
catch {
    console.log("Exception: " + exc);   	
    }
};

export const cancelMealReminders = async () => {
try {
  await Notifications.cancelAllScheduledNotificationsAsync();
}
catch {
  console.log("Exception: " + exc);   	
}
};

