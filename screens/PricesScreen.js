import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';

const SUBSCRIPTIONS = [
  {
    id: '1',
    count: '4 ЗАНЯТИЯ',
    price: '5 200 Р',
    perClass: '1 300 Р / занятие',
    saving: 'Выгода 1 200 Р',
    accent: '#FF007F',
  },
  {
    id: '2',
    count: '8 ЗАНЯТИЙ',
    price: '8 000 Р',
    perClass: '1 000 Р / занятие',
    saving: 'Выгода 4 800 Р',
    accent: '#00BFFF',
    featured: true,
  },
  {
    id: '3',
    count: '12 ЗАНЯТИЙ',
    price: '10 200 Р',
    perClass: '850 Р / занятие',
    saving: 'Выгода 9 000 Р',
    accent: '#FF007F',
  },
  {
    id: '4',
    count: '24 ЗАНЯТИЯ',
    price: '18 000 Р',
    perClass: '750 Р / занятие',
    saving: 'Выгода 20 400 Р',
    accent: '#00BFFF',
  },
];

export default function PricesScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>ЦЕНЫ</Text>
      </View>

      {/* Single class price */}
      <View style={styles.singlePriceBlock}>
        <Text style={styles.singlePriceLabel}>СТОИМОСТЬ ОДНОГО ЗАНЯТИЯ</Text>
        <Text style={styles.singlePrice}>1 600 Р</Text>
        <View style={styles.discountBadge}>
          <Text style={styles.discountText}>СКИДКА 50% ДЛЯ НОВЫХ КЛИЕНТОВ</Text>
        </View>
      </View>

      {/* Divider */}
      <View style={styles.divider} />

      {/* Subscriptions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>АБОНЕМЕНТЫ</Text>
      </View>

      {SUBSCRIPTIONS.map((item) => (
        <View
          key={item.id}
          style={[
            styles.card,
            { borderColor: item.featured ? item.accent : '#2A2A2A' },
            item.featured && { borderWidth: 1.5 },
          ]}
        >
          {item.featured && (
            <View style={[styles.featuredBadge, { backgroundColor: item.accent }]}>
              <Text style={styles.featuredText}>ЛУЧШЕЕ ПРЕДЛОЖЕНИЕ</Text>
            </View>
          )}
          <View style={styles.cardTop}>
            <Text style={[styles.cardCount, { color: item.accent }]}>{item.count}</Text>
            <Text style={styles.cardPrice}>{item.price}</Text>
          </View>
          <Text style={styles.cardPerClass}>{item.perClass}</Text>
          <View style={styles.cardBottom}>
            <View style={[styles.savingBadge, { backgroundColor: `${item.accent}18` }]}>
              <Text style={[styles.savingText, { color: item.accent }]}>{item.saving}</Text>
            </View>
          </View>
        </View>
      ))}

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
    paddingBottom: 8,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 3,
  },
  singlePriceBlock: {
    paddingHorizontal: 20,
    paddingVertical: 24,
    alignItems: 'center',
  },
  singlePriceLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#B3B3B3',
    letterSpacing: 2,
    marginBottom: 8,
  },
  singlePrice: {
    fontSize: 40,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 2,
    marginBottom: 16,
  },
  discountBadge: {
    backgroundColor: 'rgba(255, 0, 127, 0.12)',
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 0, 127, 0.25)',
  },
  discountText: {
    color: '#FF007F',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    textAlign: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: '#1A1A1A',
    marginHorizontal: 20,
  },
  section: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 2,
  },
  card: {
    backgroundColor: '#1A1A1A',
    borderRadius: 16,
    marginHorizontal: 20,
    marginBottom: 14,
    padding: 22,
    borderWidth: 1,
    borderColor: '#2A2A2A',
    overflow: 'hidden',
  },
  featuredBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    borderBottomLeftRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  featuredText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 8,
  },
  cardCount: {
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 1,
  },
  cardPrice: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  cardPerClass: {
    fontSize: 13,
    color: '#666666',
    marginBottom: 14,
  },
  cardBottom: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  savingBadge: {
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 5,
  },
  savingText: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});
