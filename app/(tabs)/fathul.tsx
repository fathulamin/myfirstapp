import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

const quickActions = [
  { label: 'Order Now', detail: 'Ready in 10 min', icon: 'bolt' },
  { label: 'Pickup', detail: 'Choose outlet', icon: 'shopping-bag' },
  { label: 'Delivery', detail: 'New promos', icon: 'motorcycle' },
  { label: 'Gift a Drink', detail: 'Share joy', icon: 'gift' },
];

const signatureDrinks = [
  {
    name: 'Brown Sugar Pearl',
    price: 'RM 12.90',
    notes: 'Rich, caramelized tea',
    icon: 'coffee',
    tone: '#CDE8DF',
  },
  {
    name: 'Cheesy Matcha',
    price: 'RM 13.50',
    notes: 'Creamy + bold',
    icon: 'leaf',
    tone: '#F0D9B5',
  },
  {
    name: 'Honey Dew Punch',
    price: 'RM 11.90',
    notes: 'Fresh & sparkling',
    icon: 'lemon',
    tone: '#E8C47C',
  },
];

const promos = [
  { title: 'Happy Hour', detail: '2-5 PM, 20% off Milk Tea' },
  { title: 'Bundle Deal', detail: '2 drinks + 1 snack for RM 25' },
];

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.glowTop} />
      <View style={styles.glowBottom} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.kicker}>Good afternoon</Text>
            <Text style={styles.brand}>Tealive</Text>
          </View>
          <View style={styles.locationPill}>
            <FontAwesome5 name="map-marker-alt" size={12} color="#0F3D2E" />
            <Text style={styles.locationText}>Sunway Pyramid</Text>
          </View>
        </View>

        <View style={styles.searchBar}>
          <FontAwesome5 name="search" size={14} color="#6F786F" />
          <Text style={styles.searchText}>Search drinks, toppings, outlets</Text>
        </View>

        <View style={styles.heroCard}>
          <View>
            <Text style={styles.heroTitle}>Tealive Club</Text>
            <Text style={styles.heroDetail}>188 points • Silver Tier</Text>
          </View>
          <Pressable style={styles.heroButton}>
            <Text style={styles.heroButtonText}>Scan</Text>
          </Pressable>
        </View>

        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionGrid}>
          {quickActions.map((action) => (
            <Pressable key={action.label} style={styles.actionCard}>
              <View style={styles.actionIcon}>
                <FontAwesome5 name={action.icon} size={16} color="#0F3D2E" />
              </View>
              <Text style={styles.actionLabel}>{action.label}</Text>
              <Text style={styles.actionDetail}>{action.detail}</Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>Signature Drinks</Text>
          <Text style={styles.sectionLink}>See all</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.drinkRow}>
          {signatureDrinks.map((drink) => (
            <View key={drink.name} style={styles.drinkCard}>
              <View style={[styles.drinkIcon, { backgroundColor: drink.tone }]}>
                <FontAwesome5 name={drink.icon} size={18} color="#0F3D2E" />
              </View>
              <Text style={styles.drinkName}>{drink.name}</Text>
              <Text style={styles.drinkNotes}>{drink.notes}</Text>
              <Text style={styles.drinkPrice}>{drink.price}</Text>
            </View>
          ))}
        </ScrollView>

        <Text style={styles.sectionTitle}>Today&apos;s Promos</Text>
        {promos.map((promo) => (
          <View key={promo.title} style={styles.promoCard}>
            <Text style={styles.promoTitle}>{promo.title}</Text>
            <Text style={styles.promoDetail}>{promo.detail}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F1E8',
  },
  glowTop: {
    position: 'absolute',
    top: -120,
    left: -60,
    width: 220,
    height: 220,
    borderRadius: 999,
    backgroundColor: '#CDE8DF',
    opacity: 0.6,
  },
  glowBottom: {
    position: 'absolute',
    bottom: -120,
    right: -80,
    width: 240,
    height: 240,
    borderRadius: 999,
    backgroundColor: '#F0D9B5',
    opacity: 0.6,
  },
  content: {
    padding: 24,
    paddingBottom: 40,
    gap: 18,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  kicker: {
    fontSize: 12,
    color: '#6F786F',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  brand: {
    fontSize: 32,
    fontFamily: 'SpaceMono',
    color: '#0F3D2E',
  },
  locationPill: {
    backgroundColor: '#FFF9F0',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#E7E1D4',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  locationText: {
    fontSize: 12,
    color: '#0F3D2E',
    fontFamily: 'SpaceMono',
  },
  searchBar: {
    backgroundColor: '#FFF9F0',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E7E1D4',
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  searchText: {
    fontSize: 12,
    color: '#6F786F',
  },
  heroCard: {
    backgroundColor: '#0F3D2E',
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: 18,
    fontFamily: 'SpaceMono',
    color: '#F4F1E8',
  },
  heroDetail: {
    fontSize: 12,
    color: '#BFD9CF',
    marginTop: 6,
  },
  heroButton: {
    backgroundColor: '#E8C47C',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 999,
  },
  heroButtonText: {
    fontSize: 12,
    fontFamily: 'SpaceMono',
    color: '#0F3D2E',
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: 'SpaceMono',
    color: '#0F3D2E',
  },
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  actionCard: {
    width: '48%',
    backgroundColor: '#FFF9F0',
    borderRadius: 16,
    padding: 14,
    gap: 6,
    borderWidth: 1,
    borderColor: '#E7E1D4',
    shadowColor: '#C6BDA8',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2,
  },
  actionIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#CDE8DF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1C3D33',
  },
  actionDetail: {
    fontSize: 11,
    color: '#6F786F',
  },
  sectionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionLink: {
    fontSize: 12,
    color: '#0F3D2E',
    fontFamily: 'SpaceMono',
  },
  drinkRow: {
    gap: 12,
    paddingRight: 24,
  },
  drinkCard: {
    width: 170,
    backgroundColor: '#FFF9F0',
    borderRadius: 18,
    padding: 16,
    gap: 8,
    borderWidth: 1,
    borderColor: '#E7E1D4',
    shadowColor: '#C6BDA8',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2,
  },
  drinkIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
  drinkName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1C3D33',
  },
  drinkNotes: {
    fontSize: 11,
    color: '#6F786F',
  },
  drinkPrice: {
    fontSize: 12,
    fontFamily: 'SpaceMono',
    color: '#0F3D2E',
  },
  promoCard: {
    backgroundColor: '#FFF9F0',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E7E1D4',
    gap: 6,
    shadowColor: '#C6BDA8',
    shadowOpacity: 0.18,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2,
  },
  promoTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1C3D33',
  },
  promoDetail: {
    fontSize: 12,
    color: '#6F786F',
  },
});
