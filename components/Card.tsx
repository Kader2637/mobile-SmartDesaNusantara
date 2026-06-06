import React from 'react';
import { View, ViewProps } from 'react-native';

interface CardProps extends ViewProps {
  children: React.ReactNode;
  className?: string;
}

export function Card({ children, className = '', ...props }: CardProps) {
  return (
    <View
      className={`bg-white border border-slate-100/80 rounded-2xl p-5 shadow-sm ${className}`}
      {...props}
    >
      {children}
    </View>
  );
}
