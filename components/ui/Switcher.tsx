import React from 'react';
import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { School, Palette, Calendar } from 'lucide-react-native';
import Colors from '@/constants/Colors';

interface SwitcherProps {
  selectedOption: 'University' | 'All' | 'Cultural';
  onOptionChange: (option: 'University' | 'All' | 'Cultural') => void;
}

export function Switcher({ selectedOption, onOptionChange }: SwitcherProps) {
  const colors = Colors.dark;

  return (
    <View style={[styles.container, { backgroundColor: colors.border }]}>
      <TouchableOpacity
        style={[
          styles.option,
          selectedOption === 'University' && {
            backgroundColor: colors.primary,
          },
        ]}
        onPress={() => onOptionChange('University')}
      >
        <School
          size={16}
          color={selectedOption === 'University' ? '#FFFFFF' : colors.text}
        />
      </TouchableOpacity>
      <TouchableOpacity
        style={[
          styles.option,
          selectedOption === 'All' && {
            backgroundColor: colors.primary,
          },
        ]}
        onPress={() => onOptionChange('All')}
      >
        <Calendar
          size={16}
          color={selectedOption === 'All' ? '#FFFFFF' : colors.text}
        />
      </TouchableOpacity>
      <TouchableOpacity
        style={[
          styles.option,
          selectedOption === 'Cultural' && {
            backgroundColor: colors.primary,
          },
        ]}
        onPress={() => onOptionChange('Cultural')}
      >
        <Palette
          size={16}
          color={selectedOption === 'Cultural' ? '#FFFFFF' : colors.text}
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderRadius: 20,
    padding: 2,
  },
  option: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 18,
  },
});
