import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from 'react-native';

const DAYS = [
  { key: 'mon', short: 'Пн', date: '25 мая' },
  { key: 'tue', short: 'Вт', date: '26 мая' },
  { key: 'wed', short: 'Ср', date: '27 мая' },
  { key: 'thu', short: 'Чт', date: '28 мая' },
  { key: 'fri', short: 'Пт', date: '29 мая' },
  { key: 'sat', short: 'Сб', date: '30 мая' },
  { key: 'sun', short: 'Вс', date: '31 мая' },
];

const SCHEDULE_DATA = {
  mon: [
    { id: '1', time: '10:00 - 11:00', style: 'Растяжка', teacher: 'Алена Go', type: 'По записи' },
    { id: '2', time: '11:30 - 12:30', style: 'Хореография на каблуках', teacher: 'Полина Верди', type: 'По записи' },
    { id: '3', time: '18:00 - 19:00', style: 'Танцы на пилоне', teacher: 'Даша Вдовина', type: 'По записи' },
    { id: '4', time: '19:30 - 20:30', style: 'Джаз фанк', teacher: 'Алена Go', type: 'По записи' },
  ],
  tue: [
    { id: '5', time: '10:00 - 11:00', style: 'Танцы на стрипах', teacher: 'Полина Верди', type: 'По записи' },
    { id: '6', time: '12:00 - 13:00', style: 'Трюки на пилоне', teacher: 'Даша Вдовина', type: 'По записи' },
    { id: '7', time: '18:30 - 19:30', style: 'Растяжка', teacher: 'Алена Go', type: 'По записи' },
  ],
  wed: [
    { id: '8', time: '10:00 - 11:00', style: 'Хореография на каблуках', teacher: 'Полина Верди', type: 'По записи' },
    { id: '9', time: '17:00 - 18:00', style: 'Танцы на пилоне', teacher: 'Даша Вдовина', type: 'По записи' },
    { id: '10', time: '19:00 - 20:00', style: 'Джаз фанк', teacher: 'Алена Go', type: 'По записи' },
    { id: '11', time: '20:30 - 21:30', style: 'Танцы на стрипах', teacher: 'Полина Верди', type: 'По записи' },
  ],
  thu: [
    { id: '12', time: '10:00 - 11:00', style: 'Растяжка', teacher: 'Алена Go', type: 'По записи' },
    { id: '13', time: '18:00 - 19:00', style: 'Трюки на пилоне', teacher: 'Даша Вдовина', type: 'По записи' },
    { id: '14', time: '19:30 - 20:30', style: 'Хореография на каблуках', teacher: 'Полина Верди', type: 'По записи' },
  ],
  fri: [
    { id: '15', time: '10:00 - 11:00', style: 'Джаз фанк', teacher: 'Алена Go', type: 'По записи' },
    { id: '16', time: '17:00 - 18:00', style: 'Танцы на пилоне', teacher: 'Даша Вдовина', type: 'По записи' },
    { id: '17', time: '18:30 - 19:30', style: 'Растяжка', teacher: 'Полина Верди', type: 'По записи' },
  ],
  sat: [
    { id: '18', time: '11:00 - 12:00', style: 'Хореография на каблуках', teacher: 'Алена Go', type: 'По записи' },
    { id: '19', time: '12:30 - 13:30', style: 'Танцы на стрипах', teacher: 'Полина Верди', type: 'По записи' },
    { id: '20', time: '14:00 - 15:00', style: 'Трюки на пилоне', teacher: 'Даша Вдовина', type: 'По записи' },
  ],
  sun: [
    { id: '21', time: '12:00 - 13:00', style: 'Растяжка', teacher: 'Алена Go', type: 'По записи' },
    { id: '22', time: '13:30 - 14:30', style: 'Джаз фанк', teacher: 'Полина Верди', type: 'По записи' },
  ],
};

export default function ScheduleScreen() {
  const [activeDay, setActiveDay] = useState('mon');
  const classes = SCHEDULE_DATA[activeDay] || [];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>РАСПИСАНИЕ</Text>
        <Text style={styles.headerSubtitle}>Выберите день для просмотра занятий</Text>
      </View>

      {/* Days Selector */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.daysContainer}
      >
        {DAYS.map((day) => {
          const isActive = activeDay === day.key;
          return (
            <TouchableOpacity
              key={day.key}
              onPress={() => setActiveDay(day.key)}
              style={[
                styles.dayCard,
                isActive && styles.dayCardActive,
              ]}
              activeOpacity={0.7}
            >
              <Text style={[styles.dayShort, isActive && styles.dayShortActive]}>
                {day.short}
              </Text>
              <Text style={[styles.dayDate, isActive && styles.dayDateActive]}>
                {day.date}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Classes List */}
      <FlatList
        data={classes}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.classesList}
        renderItem={({ item }) => (
          <View style={styles.classCard}>
            <View style={styles.classTimeContainer}>
              <View style={styles.timeDot} />
              <Text style={styles.classTime}>{item.time}</Text>
            </View>
            <View style={styles.classInfo}>
              <Text style={styles.classStyle}>{item.style}</Text>
              <Text style={styles.classTeacher}>{item.teacher}</Text>
            </View>
            <View style={styles.typeBadge}>
              <Text style={styles.typeText}>{item.type}</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#050505',
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 3,
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#B3B3B3',
    lineHeight: 20,
  },
  daysContainer: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 10,
  },
  dayCard: {
    backgroundColor: '#1A1A1A',
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 16,
    alignItems: 'center',
    minWidth: 72,
    borderWidth: 1.5,
    borderColor: '#2A2A2A',
  },
  dayCardActive: {
    borderColor: '#FF007F',
    backgroundColor: 'rgba(255, 0, 127, 0.08)',
  },
  dayShort: {
    fontSize: 15,
    fontWeight: '700',
    color: '#666666',
    marginBottom: 4,
  },
  dayShortActive: {
    color: '#FF007F',
  },
  dayDate: {
    fontSize: 11,
    color: '#555555',
    fontWeight: '500',
  },
  dayDateActive: {
    color: '#B3B3B3',
  },
  classesList: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 20,
  },
  classCard: {
    backgroundColor: '#1A1A1A',
    borderRadius: 16,
    padding: 18,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#2A2A2A',
  },
  classTimeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  timeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#00BFFF',
    marginRight: 10,
  },
  classTime: {
    fontSize: 14,
    fontWeight: '700',
    color: '#00BFFF',
    letterSpacing: 0.5,
  },
  classInfo: {
    marginBottom: 12,
    paddingLeft: 18,
  },
  classStyle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
    letterSpacing: 0.3,
  },
  classTeacher: {
    fontSize: 13,
    color: '#B3B3B3',
  },
  typeBadge: {
    backgroundColor: 'rgba(255, 0, 127, 0.12)',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 5,
    alignSelf: 'flex-start',
    marginLeft: 18,
  },
  typeText: {
    color: '#FF007F',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});
