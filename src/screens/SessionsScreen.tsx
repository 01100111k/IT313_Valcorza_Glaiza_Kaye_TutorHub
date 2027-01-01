import {
  useMemo,
  useCallback,
} from 'react';

import {
  View,
  Text,
  TextInput,
  FlatList,
  ScrollView,
  Pressable,
  StyleSheet,
  type ListRenderItem,
} from 'react-native';

import SessionCard from '@/components/SessionCard';
import FilterChip from '@/components/FilterChip';
import StatusView from '@/components/StatusView';

import { useSessions } from '@/hooks/useSessions';
import { useBookings } from '@/hooks/useBookings';
import { useFilterStore } from '@/store/useFilterStore';

import { TutorSession } from '@/types/tutoring';

import {
  filterSessions,
  FilterCategory,
} from '@/utils/filterSessions';

import { hasConflict } from '@/utils/hasConflict';

const categories: FilterCategory[] = [
  'All',
  'Programming',
  'Math',
  'Science',
  'Languages',
  'Business',
];

type SessionsScreenProps = {
  onSelectSession: (sessionId: number) => void;
};

const sessionKey = (item: TutorSession) =>
  item.id.toString();

export default function SessionsScreen({
  onSelectSession,
}: SessionsScreenProps) {
  const query = useFilterStore(
    (state) => state.query
  );

  const category = useFilterStore(
    (state) => state.category
  );

  const setQuery = useFilterStore(
    (state) => state.setQuery
  );

  const setCategory = useFilterStore(
    (state) => state.setCategory
  );

  const clear = useFilterStore(
    (state) => state.clear
  );

  const {
    sessions,
    isLoading,
    isError,
    refreshing,
    refresh,
  } = useSessions();

  const { bookings } = useBookings();

  const bookedIds = useMemo(
    () =>
      new Set(
        bookings.map(
          (booking) => booking.session_id
        )
      ),
    [bookings]
  );

  const bookedSessions = useMemo(
    () =>
      sessions.filter(
        (item) => bookedIds.has(item.id)
      ),
    [sessions, bookedIds]
  );

  const filteredSessions = useMemo(
    () =>
      filterSessions(
        sessions,
        query,
        category
      ),
    [sessions, query, category]
  );

  const renderSession = useCallback<
    ListRenderItem<TutorSession>
  >(
    ({ item }) => (
      <SessionCard
        session={item}
        booked={bookedIds.has(item.id)}
        conflict={Boolean(
          hasConflict(item, bookedSessions)
        )}
        onPress={onSelectSession}
      />
    ),
    [
      bookedIds,
      bookedSessions,
      onSelectSession,
    ]
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>TutorHub</Text>

        <Text style={styles.subtitle}>
          Find your next tutoring session
        </Text>
      </View>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search subject or tutor..."
          placeholderTextColor="#94A3B8"
          value={query}
          onChangeText={setQuery}
          autoCapitalize="none"
          autoCorrect={false}
        />

        <Pressable
          style={styles.clearButton}
          onPress={clear}
        >
          <Text style={styles.clearText}>
            Clear
          </Text>
        </Pressable>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterScroll}
        contentContainerStyle={styles.filters}
        keyboardShouldPersistTaps="handled"
      >
        {categories.map((item) => (
          <FilterChip
            key={item}
            label={item}
            selected={category === item}
            onPress={() => setCategory(item)}
          />
        ))}
      </ScrollView>

      {isLoading ? (
        <StatusView
          type="loading"
          message="Loading tutoring sessions..."
        />
      ) : isError ? (
        <StatusView
          type="error"
          message="Unable to load sessions. Please check your connection."
          onRetry={refresh}
        />
      ) : (
        <FlatList
          style={styles.list}
          data={filteredSessions}
          keyExtractor={sessionKey}
          renderItem={renderSession}
          keyboardShouldPersistTaps="handled"
          refreshing={refreshing}
          onRefresh={refresh}
          contentContainerStyle={styles.listContent}
          ListHeaderComponent={
            <Text style={styles.count}>
              {filteredSessions.length} sessions available
            </Text>
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyTitle}>
                No sessions match your search.
              </Text>

              <Text style={styles.emptyText}>
                Try another subject or category.
              </Text>
            </View>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },

  header: {
    backgroundColor: '#0F172A',
    paddingTop: 60,
    paddingBottom: 24,
    paddingHorizontal: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  subtitle: {
    fontSize: 14,
    color: '#CBD5E1',
    marginTop: 5,
  },

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    gap: 10,
  },

  searchInput: {
    flex: 1,
    height: 48,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 15,
    fontSize: 14,
    color: '#0F172A',
  },

  clearButton: {
    paddingHorizontal: 14,
    height: 48,
    backgroundColor: '#E2E8F0',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  clearText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0F172A',
  },

  filterScroll: {
    flexGrow: 0,
  },

  filters: {
    paddingHorizontal: 16,
    paddingBottom: 12,
    gap: 8,
  },

  list: {
    flex: 1,
  },

  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },

  count: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748B',
    marginBottom: 12,
  },

  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 50,
    paddingHorizontal: 20,
  },

  emptyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0F172A',
    textAlign: 'center',
  },

  emptyText: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 8,
    textAlign: 'center',
  },
});