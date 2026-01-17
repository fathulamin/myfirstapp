import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

const categories = ['Milk Tea', 'Fruit Tea', 'Cheese Tea', 'Coffee', 'Smoothies'];

const popularItems = [
  { name: 'Signature Milk Tea', price: 'RM 10.90', tag: 'Best Seller' },
  { name: 'Jasmine Green Tea', price: 'RM 9.50', tag: 'Refreshing' },
  { name: 'Cheesy Mango', price: 'RM 12.50', tag: 'Creamy' },
  { name: 'Roasted Oolong', price: 'RM 11.20', tag: 'Bold' },
];

const addOns = ['Pearls', 'Oreo', 'Cheese Foam', 'Aloe Vera', 'Pudding'];

export default function MenuScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.glow} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.title}>Menu</Text>
            <Text style={styles.subtitle}>Mix, match, and customize</Text>
          </View>
          <Pressable style={styles.filterButton}>
            <Text style={styles.filterText}>Filter</Text>
          </Pressable>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryRow}>
          {categories.map((item, index) => (
            <View key={item} style={[styles.categoryChip, index === 0 && styles.categoryActive]}>
              <Text style={[styles.categoryText, index === 0 && styles.categoryTextActive]}>{item}</Text>
            </View>
          ))}
        </ScrollView>

        <Text style={styles.sectionTitle}>Popular Picks</Text>
        <View style={styles.grid}>
          {popularItems.map((drink) => (
            <View key={drink.name} style={styles.menuCard}>
              <View style={styles.menuIcon} />
              <Text style={styles.menuName}>{drink.name}</Text>
              <Text style={styles.menuTag}>{drink.tag}</Text>
              <View style={styles.menuRow}>
                <Text style={styles.menuPrice}>{drink.price}</Text>
                <Pressable style={styles.addButton}>
                  <Text style={styles.addText}>Add</Text>
                </Pressable>
              </View>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Add-on Toppings</Text>
        <View style={styles.addonRow}>
          {addOns.map((addOn) => (
            <View key={addOn} style={styles.addonChip}>
              <Text style={styles.addonText}>{addOn}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F1E8',
  },
  glow: {
    position: 'absolute',
    top: -100,
    right: -80,
    width: 200,
    height: 200,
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
  title: {
    fontSize: 28,
    fontFamily: 'SpaceMono',
    color: '#0F3D2E',
  },
  subtitle: {
    fontSize: 12,
    color: '#6F786F',
    marginTop: 4,
  },
  filterButton: {
    borderWidth: 1,
    borderColor: '#E7E1D4',
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: '#FFF9F0',
  },
  filterText: {
    fontSize: 12,
    fontFamily: 'SpaceMono',
    color: '#0F3D2E',
  },
  categoryRow: {
    gap: 10,
    paddingRight: 24,
  },
  categoryChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#E7E1D4',
    backgroundColor: '#FFF9F0',
  },
  categoryActive: {
    backgroundColor: '#0F3D2E',
    borderColor: '#0F3D2E',
  },
  categoryText: {
    fontSize: 12,
    color: '#6F786F',
  },
  categoryTextActive: {
    color: '#F4F1E8',
    fontFamily: 'SpaceMono',
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: 'SpaceMono',
    color: '#0F3D2E',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  menuCard: {
    width: '48%',
    backgroundColor: '#FFF9F0',
    borderRadius: 16,
    padding: 14,
    gap: 8,
    borderWidth: 1,
    borderColor: '#E7E1D4',
  },
  menuIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#CDE8DF',
  },
  menuName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1C3D33',
  },
  menuTag: {
    fontSize: 11,
    color: '#6F786F',
  },
  menuRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  menuPrice: {
    fontSize: 12,
    fontFamily: 'SpaceMono',
    color: '#0F3D2E',
  },
  addButton: {
    backgroundColor: '#E8C47C',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  addText: {
    fontSize: 11,
    fontFamily: 'SpaceMono',
    color: '#0F3D2E',
  },
  addonRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  addonChip: {
    backgroundColor: '#FFF9F0',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: '#E7E1D4',
  },
  addonText: {
    fontSize: 12,
    color: '#6F786F',
  },
});
