import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator } from 'react-native';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'accent' | 'danger' | 'outline';
  isLoading?: boolean;
  disabled?: boolean;
  className?: string;
}

export function Button({
  title,
  onPress,
  variant = 'primary',
  isLoading = false,
  disabled = false,
  className = '',
}: ButtonProps) {
  let bgClass = 'bg-primary';
  let textClass = 'text-white font-semibold text-center';

  switch (variant) {
    case 'primary':
      bgClass = 'bg-primary';
      break;
    case 'secondary':
      bgClass = 'bg-secondary';
      break;
    case 'accent':
      bgClass = 'bg-accent';
      break;
    case 'danger':
      bgClass = 'bg-red-600';
      break;
    case 'outline':
      bgClass = 'bg-transparent border border-primary';
      textClass = 'text-primary font-semibold text-center';
      break;
  }

  if (disabled || isLoading) {
    bgClass += ' opacity-50';
  }

  return (
    <TouchableOpacity
      className={`py-4 px-6 rounded-2xl flex-row justify-center items-center shadow-sm active:scale-95 transition-all ${bgClass} ${className}`}
      onPress={onPress}
      disabled={disabled || isLoading}
    >
      {isLoading ? (
        <ActivityIndicator color={variant === 'outline' ? '#16A34A' : '#ffffff'} className="mr-2" />
      ) : null}
      <Text className={`${textClass} text-base`}>{title}</Text>
    </TouchableOpacity>
  );
}
