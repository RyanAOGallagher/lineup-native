import { Text, StyleSheet, TextProps, TextStyle } from 'react-native';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/contexts/ColorSchemeContext';
import React from 'react';

interface TypographyProps extends TextProps {
  variant?:
    | 'h1'
    | 'h2'
    | 'h3'
    | 'h4'
    | 'body'
    | 'bodySmall'
    | 'caption'
    | 'button'
    | 'logo';
  color?: string;
  style?: TextStyle | TextStyle[];
  bold?: boolean;
  semibold?: boolean;
  medium?: boolean;
  align?: 'auto' | 'left' | 'right' | 'center' | 'justify';
}

export function Typography({
  variant = 'body',
  color,
  style,
  bold,
  semibold,
  medium,
  align = 'left',
  children,
  ...props
}: TypographyProps) {
  const { colorScheme } = useColorScheme();
  const defaultColor = Colors[colorScheme].text;

  let fontFamily = 'Inter-Regular';
  if (variant === 'logo') {
    fontFamily = 'OktahNeue-Bold';
  } else if (bold) {
    fontFamily = 'Inter-Bold';
  } else if (semibold) {
    fontFamily = 'Inter-SemiBold';
  } else if (medium) {
    fontFamily = 'Inter-Medium';
  } else {
    // Set defaults based on variant
    if (['h1', 'h2'].includes(variant)) {
      fontFamily = 'Inter-Bold';
    } else if (['h3', 'button'].includes(variant)) {
      fontFamily = 'Inter-SemiBold';
    } else if (['h4'].includes(variant)) {
      fontFamily = 'Inter-Medium';
    }
  }

  return (
    <Text
      style={[
        styles[variant],
        { color: color || defaultColor, fontFamily, textAlign: align },
        style,
      ]}
      {...props}
    >
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  h1: {
    fontSize: 32,
    lineHeight: 40,
  },
  h2: {
    fontSize: 24,
    lineHeight: 30,
  },
  h3: {
    fontSize: 20,
    lineHeight: 26,
  },
  h4: {
    fontSize: 18,
    lineHeight: 24,
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
  },
  bodySmall: {
    fontSize: 14,
    lineHeight: 20,
  },
  caption: {
    fontSize: 12,
    lineHeight: 16,
  },
  button: {
    fontSize: 16,
    lineHeight: 24,
  },
  logo: {
    fontSize: 36,
    lineHeight: 44,
    letterSpacing: -0.5,
  },
});
