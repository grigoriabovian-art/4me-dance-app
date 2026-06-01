import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  StyleSheet,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');
const CARD_GAP = 12;
const CARD_WIDTH = (width - 20 * 2 - CARD_GAP) / 2;

const DIRECTIONS = [
  {
    id: '1',
    title: 'ХОРЕОГРАФИЯ НА КАБЛУКАХ',
    image: 'https://static.tildacdn.com/tild6663-3961-4265-b761-316661666631/6.png',
  },
  {
    id: '2',
    title: 'ТАНЦЫ НА ПИЛОНЕ',
    image: 'https://optim.tildacdn.com/tild6332-6636-4234-a435-366432336633/-/cover/604x604/center/center/-/format/webp/IMG_9719.png.webp',
  },
  {
    id: '3',
    title: 'ТРЮКИ НА ПИЛОНЕ',
    image: 'https://optim.tildacdn.com/tild3664-3638-4132-b534-323631393939/-/cover/604x604/center/center/-/format/webp/IMG_9704.JPG.webp',
  },
  {
    id: '4',
    title: 'ТАНЦЫ НА СТРИПАХ',
    image: 'https://optim.tildacdn.com/tild6639-6334-4534-b762-396634323432/-/cover/604x604/center/center/-/format/webp/strip_dance.png.webp',
  },
  {
    id: '5',
    title: 'РАСТЯЖКА',
    image: 'https://optim.tildacdn.com/tild3738-3634-4464-b336-633930336164/-/cover/604x604/center/center/-/format/webp/IMG_7567.png.webp',
  },
  {
    id: '6',
    title: 'ДЖАЗ ФАНК',
    image: 'https://optim.tildacdn.com/tild6665-6562-4335-b739-373165346637/-/cover/604x604/center/center/-/format/webp/jazz-funk.png.webp',
  },
];

export default function DirectionsScreen() {
  // Build rows of 2
  const rows = [];
  for (let i = 0; i < DIRECTIONS.length; i += 2) {
    rows.push(DIRECTIONS.slice(i, i + 2));
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>НАПРАВЛЕНИЯ</Text>
        <Text style={styles.headerSubtitle}>
          Выберите свой стиль танца и начните заниматься уже сегодня
        </Text>
      </View>

      {/* Grid */}
      <View style={styles.grid}>
        {rows.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.row}>
            {row.map((item) => (
              <View key={item.id} style={styles.card}>
                <Image
                  source={{ uri: item.image }}
                  style={styles.cardImage}
                  resizeMode="cover"
                />
                <View style={styles.cardOverlay} />
                <View style={styles.cardContent}>
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{item.title}</Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        ))}
      </View>

      <View style={{ height: 32 }} />
    </ScrollView>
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
    paddingBottom: 20,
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
  grid: {
    paddingHorizontal: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: CARD_GAP,
  },
  card: {
    width: CARD_WIDTH,
    height: CARD_WIDTH * 1.3,
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
  },
  cardImage: {
    width: CARD_WIDTH,
    height: CARD_WIDTH * 1.3,
  },
  cardOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
  },
  cardContent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 12,
  },
  badge: {
    backgroundColor: '#FF007F',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 7,
    alignSelf: 'flex-start',
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
});
