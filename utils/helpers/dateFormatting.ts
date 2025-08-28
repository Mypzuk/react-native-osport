import { format, differenceInHours, parseISO  } from 'date-fns';
import { ru } from 'date-fns/locale';

export const formatToISODate = (date: string) => {
  const [day, month, year] = date.split('.');
  return `${year}-${month}-${day}`;
};

export const parseDate = (dateStr: string) => {
  const [day, month, year] = dateStr.split('.');
  if (day && month && year) {
    return `${year}-${month}-${day}`;
  }
  return '';
};

export const formatDateRange = (startDate: string, endDate: string) => {
  const start = format(new Date(startDate), 'd MMMM', { locale: ru });
  const end = format(new Date(endDate), 'd MMMM', { locale: ru });
  return `${start} - ${end}`;
};


export const formatNumDateRange = (date: string, ) => {
  const newDate = format(new Date(date), 'dd-MM');
  return newDate;
};

export const formatTimeRemaining = (title: string, dateString: string) => {
  const targetDate = parseISO(dateString);
  const now = new Date(); 

  const totalHours = differenceInHours(targetDate, now); 
  const days = Math.floor(totalHours / 24); 
  const hours = totalHours % 24;

  return totalHours <= 0 ? 'Завершено' :`${title} ${days} дн. ${hours}ч.`;
};

