import {
  Pressable,
  Text,
  StyleSheet,
} from 'react-native';

type FilterChipProps = {
  label: string;
  selected: boolean;
  onPress: () => void;
};

export default function FilterChip({
  label,
  selected,
  onPress,
}: FilterChipProps) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.chip,
        selected && styles.selectedChip,
      ]}
    >
      <Text
        style={[
          styles.label,
          selected && styles.selectedLabel,
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  selectedChip: {
    backgroundColor: '#0F172A',
    borderColor: '#0F172A',
  },

  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748B',
  },

  selectedLabel: {
    color: '#FFFFFF',
  },
});