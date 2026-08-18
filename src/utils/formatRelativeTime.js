import { formatDistanceToNow } from "date-fns";

function formatRelativeTime(date) {
  return formatDistanceToNow(new Date(date), {
    addSuffix: true,
  });
}

export default formatRelativeTime;
