import { useState, useRef, useEffect } from 'react';

import {
  View,
  Text,
  TextInput,
  FlatList,
  ScrollView,
  StyleSheet,
} from 'react-native';

import SessionCard from '../components/SessionCard';
import FilterChip from '../components/FilterChip';

import { sessions } from '../data/session';

import {
  filterSessions,
  FilterCategory,
} from '../utils/filterSessions';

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

export default function SessionsScreen({
  onSelectSession,
}: SessionsScreenProps) {
  const [query, setQuery] = useState('');

  const [category, setCategory] =
    useState<FilterCategory>('All');

  const [data, setData] = useState(sessions);
  const [refreshing, setRefreshing] = useState(false);

  const refreshTimer = useRef<
    ReturnType<typeof setTimeout> | null
  >(null);

  useEffect(() => {
    return () => {
      if (refreshTimer.current !== null) {
        clearTimeout(refreshTimer.current);
      }
    };
  }, []);

  const filteredSessions = filterSessions(
    data,
    query,
    category
  );

  const handleRefresh = () => {
    if (refreshTimer.current !== null) {
      clearTimeout(refreshTimer.current);
    }

    setRefreshing(true);

    refreshTimer.current = setTimeout(() => {
      setData([...sessions]);
      setRefreshing(false);
      refreshTimer.current = null;
    }, 400);
  };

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

      <FlatList
        style={styles.list}
        data={filteredSessions}
        keyExtractor={(item) => item.id.toString()}
        keyboardShouldPersistTaps="handled"
        refreshing={refreshing}
        onRefresh={handleRefresh}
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
        renderItem={({ item }) => (
          <SessionCard
            session={item}
            booked={false}
            onPress={() => onSelectSession(item.id)}
          />
        )}
      />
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
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
  },

  searchInput: {
    height: 48,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 15,
    fontSize: 14,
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