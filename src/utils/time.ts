export const getTimeText = (timestamp?: number): string => {
  if (!timestamp) return "";
  const now = Date.now();
  const diffInMs = now - timestamp;
  const diffInSeconds = Math.floor(diffInMs / 1000);
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  const diffInHours = Math.floor(diffInMinutes / 60);
  const diffInDays = Math.floor(diffInHours / 24);

  //   less than 1 minute
  if (diffInSeconds < 60) {
    return "Just now";
  }

  //  less than 1 hour
  if (diffInMinutes < 60) {
    return `${diffInMinutes} ${diffInMinutes === 1 ? "min" : "mins"} ago`;
  }

  //  less than 1 day
  if (diffInHours < 24) {
    return `${diffInHours} ${diffInHours === 1 ? "hr" : "hrs"} ago`;
  }

  const remainingHours = diffInHours % 24;

  if (remainingHours === 0) {
    return `${diffInDays}d ago`;
  }

  return `${diffInDays}d ${remainingHours}${
    remainingHours === 1 ? "hr" : "hrs"
  } ago`;
};
