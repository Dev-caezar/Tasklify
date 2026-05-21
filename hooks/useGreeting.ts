import { Greeting, GreetingType } from "@/types/user";

export const useGreeting = (): Greeting => {
  const hour: number = new Date().getHours();

  let type: GreetingType;

  if (hour >= 5 && hour < 12) {
    type = "morning";
  } else if (hour >= 12 && hour < 18) {
    type = "afternoon";
  } else if (hour >= 18 && hour < 22) {
    type = "evening";
  } else {
    type = "night";
  }

  return {
    text: `Good ${type}`,
    type,
    hour,
  };
};
