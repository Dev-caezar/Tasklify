export interface NotificationData {
  id?: string;
  message: string;
  task: {
    _id: string;
    title: string;
  };
  createdAt?: string;
}

export type NotificationResponse = {
  message: string;
  data: NotificationData[];
};

export type UseNotificationProps = {
  userId: string;
  onTaskCreated: (data: any) => void;
  overdueTasks: (data: any) => void;
  upcomingTasks: (data: any) => void;
};
