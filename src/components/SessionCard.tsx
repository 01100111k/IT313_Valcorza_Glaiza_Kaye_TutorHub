import { memo } from 'react';

import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Platform,
  type ViewStyle,
} from 'react-native';

import { TutorSession } from '@/types/tutoring';

type SessionCardProps = {
  session: TutorSession;
  booked: boolean;
  conflict?: boolean;
  onPress: (sessionId: number) => void;
};

function SessionCard({
  session,
  booked,
  conflict = false,
  onPress,
}: SessionCardProps) {
  return (
    <Pressable
      onPress={() => onPress(session.id)}
      style={({ pressed }) => [
        styles.card,
        pressed && styles.pressed,
      ]}
    >
      <View style={styles.header}>
        <View
          style={[
            styles.avatar,
            { backgroundColor: session.color },
          ]}
        >
          <Text style={styles.initial}>
            {session.subject.charAt(0)}
          </Text>
        </View>

        <View style={styles.information}>
          <Text style={styles.subject}>
            {session.subject}
          </Text>

          <Text style={styles.tutor}>
            {session.tutor}
          </Text>

          <View style={styles.badges}>
            <Text style={styles.category}>
              {session.category}
            </Text>

            {conflict && (
              <Text style={styles.conflict}>
                Conflict
              </Text>
            )}

            {booked && (
              <Text style={styles.booked}>
                Booked
              </Text>
            )}
          </View>
        </View>

        <Text style={styles.arrow}>›</Text>
      </View>

      <View style={styles.divider} />

      <Text style={styles.schedule}>
        {session.day} • {session.start_time} - {session.end_time}
      </Text>

      <Text style={styles.room}>
        {session.room}
      </Text>

      <Text
        style={styles.description}
        numberOfLines={2}
      >
        {session.description}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  conflict: {
    backgroundColor: '#FEF3C7',
    color: '#92400E',
    fontSize: 11,
    fontWeight: '600',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    ...Platform.select<ViewStyle>({
      ios: {
        shadowColor: '#0F172A',
        shadowOpacity: 0.08,
        shadowRadius: 6,
        shadowOffset: {
          width: 0,
          height: 3,
        },
      },
      android: {
        elevation: 3,
      },
      default: {},
    }),
  },

  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  initial: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },

  information: {
    flex: 1,
  },

  subject: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#0F172A',
  },

  tutor: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 4,
  },

  badges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 8,
  },

  category: {
    backgroundColor: '#DBEAFE',
    color: '#1D4ED8',
    fontSize: 11,
    fontWeight: '600',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },

  booked: {
    backgroundColor: '#DCFCE7',
    color: '#15803D',
    fontSize: 11,
    fontWeight: '600',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },

  arrow: {
    fontSize: 28,
    color: '#94A3B8',
    marginLeft: 8,
  },

  divider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 12,
  },

  schedule: {
    fontSize: 13,
    color: '#334155',
    fontWeight: '600',
    marginBottom: 5,
  },

  room: {
    fontSize: 13,
    color: '#64748B',
    marginBottom: 8,
  },

  description: {
    fontSize: 13,
    color: '#64748B',
    lineHeight: 19,
  },
});

export default memo(SessionCard);
