
import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatNumber = (num: number) => {
  return new Intl.NumberFormat('ar-IQ').format(num);
};

export const formatCurrency = (amount: number) => {
  return formatNumber(amount) + ' د.ع';
};

export const timeAgo = (date: Date) => {
  const diff = Date.now() - new Date(date).getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return 'الآن';
  if (minutes < 60) return minutes + ' دقيقة';
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return hours + ' ساعة';
  const days = Math.floor(hours / 24);
  if (days < 30) return days + ' يوم';
  return new Date(date).toLocaleDateString('ar-IQ');
};

export const generateId = () => {
  return Math.random().toString(36).substring(2, 9);
};

export const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const truncate = (str: string, length: number = 50) => {
  if (str.length <= length) return str;
  return str.substring(0, length) + '...';
};
