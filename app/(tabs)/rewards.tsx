import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

const perks = [
  { title: 'Birthday Treat', detail: 'Free drink on your birthday month.' },
  { title: 'Double Points', detail: 'Earn 2x points every Friday.' },
  { title: 'Member Perks', detail: 'Priority queue at select outlets.' },
];

const history = [
  { title: 'Brown Sugar Pearl Milk Tea', points: '+24 pts', time: 'Today, 2:14 PM' },
  { title: 'Matcha Latte', points: '+18 pts', time: 'Yesterday, 5:02 PM' },
  { title: 'Rewards Redemption', points: '-60 pts', time: 'Jul 14, 9:45 AM' },
];

export default function RewardsScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.glow} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Tealive Rewards</Text>
          <Text style={styles.subtitle}>You are 42 points away from Gold</Text>
        </View>

        <View style={styles.progressCard}>
          <View>
            <Text style={styles.pointsLabel}>Current Points</Text>
            <Text style={styles.pointsValue}>188</Text>
          </View>
          <View style={styles.progressRing}>
            <Text style={styles.progressPercent}>68%</Text>
          </View>
        </View>

        <View style={styles.tierRow}>
          <View style={[styles.tierCard, styles.tierActive]}>
            <Text style={styles.tierTitle}>Silver</Text>
            <Text style={styles.tierDetail}>Free topping every 5 drinks</Text>
          </View>
          <View style={styles.tierCard}>
            <Text style={styles.tierTitle}>Gold</Text>
            <Text style={styles.tierDetail}>Priority queue + 10% off</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Member Perks</Text>
        {perks.map((perk) => (
          <View key={perk.title} style={styles.perkRow}>
            <View style={styles.perkDot} />
            <View>
              <Text style={styles.perkTitle}>{perk.title}</Text>
              <Text style={styles.perkDetail}>{perk.detail}</Text>
            </View>
          </View>
        ))}

        <Text style={styles.sectionTitle}>Recent Activity</Text>
        {history.map((item) => (
          <View key={item.title} style={styles.historyRow}>
            <View>
              <Text style={styles.historyTitle}>{item.title}</Text>
              <Text style={styles.historyTime}>{item.time}</Text>
            </View>
            <Text style={styles.historyPoints}>{item.points}</Text>
          </View>
        ))}

        <Pressable style={styles.ctaButton}>
          <Text style={styles.ctaText}>Redeem Rewards</Text>
        </Pressable>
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
    top: -120,
    right: -80,
    width: 220,
    height: 220,
    borderRadius: 999,
    backgroundColor: '#CDE8DF',
    opacity: 0.6,
  },
  content: {
    padding: 24,
    paddingBottom: 40,
    gap: 20,
  },
  header: {
    gap: 6,
  },
  title: {
    fontSize: 28,
    fontFamily: 'SpaceMono',
    color: '#0F3D2E',
  },
  subtitle: {
    fontSize: 14,
    color: '#6F786F',
  },
  progressCard: {
    backgroundColor: '#0F3D2E',
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  pointsLabel: {
    fontSize: 12,
    color: '#BFD9CF',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  pointsValue: {
    fontSize: 32,
    fontFamily: 'SpaceMono',
    color: '#F4F1E8',
  },
  progressRing: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 6,
    borderColor: '#E8C47C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressPercent: {
    color: '#F4F1E8',
    fontSize: 14,
    fontFamily: 'SpaceMono',
  },
  tierRow: {
    flexDirection: 'row',
    gap: 12,
  },
  tierCard: {
    flex: 1,
    backgroundColor: '#FFF9F0',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E7E1D4',
    gap: 6,
  },
  tierActive: {
    borderColor: '#E8C47C',
    shadowColor: '#E8C47C',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  tierTitle: {
    fontFamily: 'SpaceMono',
    fontSize: 16,
    color: '#0F3D2E',
  },
  tierDetail: {
    fontSize: 12,
    color: '#6F786F',
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: 'SpaceMono',
    color: '#0F3D2E',
  },
  perkRow: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start',
  },
  perkDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginTop: 6,
    backgroundColor: '#E8C47C',
  },
  perkTitle: {
    fontSize: 14,
    color: '#1C3D33',
    fontWeight: '600',
  },
  perkDetail: {
    fontSize: 12,
    color: '#6F786F',
  },
  historyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 14,
    borderRadius: 14,
    backgroundColor: '#FFF9F0',
  },
  historyTitle: {
    fontSize: 14,
    color: '#1C3D33',
  },
  historyTime: {
    fontSize: 11,
    color: '#6F786F',
    marginTop: 4,
  },
  historyPoints: {
    fontSize: 14,
    fontFamily: 'SpaceMono',
    color: '#0F3D2E',
  },
  ctaButton: {
    backgroundColor: '#E8C47C',
    paddingVertical: 14,
    borderRadius: 999,
    alignItems: 'center',
  },
  ctaText: {
    fontSize: 14,
    fontFamily: 'SpaceMono',
    color: '#0F3D2E',
  },
});
