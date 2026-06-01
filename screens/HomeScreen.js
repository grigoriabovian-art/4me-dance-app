import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  StyleSheet,
  Dimensions,
  FlatList,
} from 'react-native';

const { width } = Dimensions.get('window');

const BANNER_URI = 'https://static.tildacdn.com/tild6639-3633-4133-b730-653030663364/662.jpg';

const ADVANTAGES = [
  { id: '1', text: '90% учениц приходят без подготовки', color: '#FF007F' },
  { id: '2', text: 'Тренер все показывает и объясняет', color: '#00BFFF' },
  { id: '3', text: 'Не нужно успевать за всеми', color: '#FF007F' },
];

const EVENTS = [
  {
    id: '1',
    title: 'ДЕНЬ ОТКРЫТЫХ ДВЕРЕЙ',
    subtitle: 'Бесплатное пробное занятие для новых учениц',
    date: '7 июня',
  },
  {
    id: '2',
    title: 'МАСТЕР-КЛАСС',
    subtitle: 'Приглашенный хореограф из Москвы',
    date: '14 июня',
  },
  {
    id: '3',
    title: 'ОТЧЕТНЫЙ КОНЦЕРТ',
    subtitle: 'Выступление учениц на главной сцене',
    date: '28 июня',
  },
];

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Hero Banner */}
      <View style={styles.bannerContainer}>
        <Image
          source={{ uri: BANNER_URI }}
          style={styles.bannerImage}
          resizeMode="cover"
        />
        <View style={styles.bannerOverlay}>
          <View style={styles.bannerTextContainer}>
            <Text style={styles.studioName}>4ME</Text>
            <Text style={styles.bannerTitle}>
              ЛУЧШАЯ СТУДИЯ ДЛЯ ТЕХ, КТО НИКОГДА{' '}
            </Text>
            <Text style={styles.bannerTitlePink}>НЕ ТАНЦЕВАЛ</Text>
          </View>
        </View>
      </View>

      {/* Advantages Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>ПОЧЕМУ ИМЕННО МЫ</Text>
        {ADVANTAGES.map((item) => (
          <View key={item.id} style={styles.advantageRow}>
            <View style={[styles.indicator, { backgroundColor: item.color }]}>
              <View style={styles.indicatorInner} />
            </View>
            <Text style={styles.advantageText}>{item.text}</Text>
          </View>
        ))}
      </View>

      {/* Divider */}
      <View style={styles.divider} />

      {/* Events Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>ВАЖНЫЕ СОБЫТИЯ</Text>
      </View>
      <FlatList
        data={EVENTS}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.eventsContainer}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.eventCard}>
            <View style={styles.eventDateBadge}>
              <Text style={styles.eventDateText}>{item.date}</Text>
            </View>
            <Text style={styles.eventTitle}>{item.title}</Text>
            <Text style={styles.eventSubtitle}>{item.subtitle}</Text>
            <View style={styles.eventLine} />
          </View>
        )}
      />

      <View style={{ height: 32 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#050505',
  },
  bannerContainer: {
    width: width,
    height: 460,
    position: 'relative',
  },
  bannerImage: {
    width: width,
    height: 460,
  },
  bannerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    justifyContent: 'flex-end',
    padding: 24,
    paddingBottom: 36,
  },
  bannerTextContainer: {
    maxWidth: width * 0.85,
  },
  studioName: {
    fontSize: 18,
    fontWeight: '800',
    color: '#FF007F',
    letterSpacing: 6,
    marginBottom: 12,
  },
  bannerTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#FFFFFF',
    lineHeight: 34,
    letterSpacing: 1,
  },
  bannerTitlePink: {
    fontSize: 26,
    fontWeight: '800',
    color: '#FF007F',
    lineHeight: 34,
    letterSpacing: 1,
  },
  section: {
    paddingHorizontal: 20,
    paddingTop: 28,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 2,
    marginBottom: 20,
  },
  advantageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
    paddingRight: 12,
  },
  indicator: {
    width: 14,
    height: 14,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  indicatorInner: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  advantageText: {
    fontSize: 15,
    color: '#B3B3B3',
    lineHeight: 22,
    flex: 1,
  },
  divider: {
    height: 1,
    backgroundColor: '#1A1A1A',
    marginHorizontal: 20,
    marginTop: 12,
  },
  eventsContainer: {
    paddingHorizontal: 20,
    paddingBottom: 8,
  },
  eventCard: {
    width: 240,
    backgroundColor: '#1A1A1A',
    borderRadius: 16,
    padding: 20,
    marginRight: 14,
    borderWidth: 1,
    borderColor: '#2A2A2A',
  },
  eventDateBadge: {
    backgroundColor: 'rgba(255, 0, 127, 0.15)',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
    alignSelf: 'flex-start',
    marginBottom: 14,
  },
  eventDateText: {
    color: '#FF007F',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  eventTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.8,
    marginBottom: 8,
  },
  eventSubtitle: {
    fontSize: 13,
    color: '#B3B3B3',
    lineHeight: 19,
  },
  eventLine: {
    height: 2,
    width: 40,
    backgroundColor: '#FF007F',
    borderRadius: 1,
    marginTop: 16,
  },
});
