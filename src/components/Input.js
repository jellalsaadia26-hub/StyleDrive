import React from 'react';
import {
  StyleSheet,
  TextInput,
  View,
  TouchableOpacity,
  Text,
} from 'react-native';
import MaterialCommunityIcons from '@react-native-vector-icons/material-community';
import { colors, typography, spacing } from '../theme';

const Input = ({
  placeholder,
  value,
  onChangeText,
  onClearPress,
  icon,
  multiline = false,
  numberOfLines = 1,
  keyboardType = 'default',
  secureTextEntry = false,
  editable = true,
  rightElement,
  containerStyle,
  placeholderColor = colors.text.tertiary,
}) => {
  return (
    <View style={[styles.container, containerStyle]}>
      {icon && (
        <MaterialCommunityIcons
          name={icon}
          size={20}
          color={colors.text.secondary}
          style={styles.icon}
        />
      )}
      <TextInput
        style={[
          styles.input,
          { paddingLeft: icon ? spacing.lg : spacing.md },
        ]}
        placeholder={placeholder}
        placeholderTextColor={placeholderColor}
        value={value}
        onChangeText={onChangeText}
        multiline={multiline}
        numberOfLines={numberOfLines}
        keyboardType={keyboardType}
        secureTextEntry={secureTextEntry}
        editable={editable}
      />
      {value && onClearPress && (
        <TouchableOpacity onPress={onClearPress} style={styles.clearButton}>
          <MaterialCommunityIcons
            name="close-circle"
            size={18}
            color={colors.text.secondary}
          />
        </TouchableOpacity>
      )}
      {rightElement && <View style={styles.rightElement}>{rightElement}</View>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceLight,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    minHeight: 48,
  },
  icon: {
    marginRight: spacing.md,
  },
  input: {
    flex: 1,
    paddingVertical: spacing.md,
    color: colors.text.primary,
    ...typography.body,
  },
  clearButton: {
    padding: spacing.sm,
  },
  rightElement: {
    paddingLeft: spacing.md,
  },
});

export default Input;
