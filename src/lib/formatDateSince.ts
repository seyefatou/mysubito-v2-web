import { formatDistanceToNow } from "date-fns";
import { fr } from "date-fns/locale";

export const formatDateSince = (date: Date) => {
  return formatDistanceToNow(date, {
    addSuffix: true,
    locale: fr,
  });
};
