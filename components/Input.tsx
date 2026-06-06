import React from 'react';
import { View, Text, TextInput, TextInputProps } from 'react-native';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  className?: string;
}

export const Input = React.forwardRef<TextInput, InputProps>(
  ({ label, error, className = '', ...props }, ref) => {
    return (
      <View className={`mb-4 ${className}`}>
        {label ? (
          <Text className="text-textDark font-medium mb-1.5 text-sm">{label}</Text>
        ) : null}
        <TextInput
          ref={ref}
          className={`bg-white border ${
            error ? 'border-red-500' : 'border-slate-200'
          } rounded-2xl px-4 py-3.5 text-textDark text-base focus:border-primary focus:bg-slate-50`}
          placeholderTextColor="#94A3B8"
          {...props}
        />
        {error ? (
          <Text className="text-red-500 text-xs mt-1.5 font-medium">{error}</Text>
        ) : null}
      </View>
    );
  }
);

Input.displayName = 'Input';
