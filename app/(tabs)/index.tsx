import { View, Text, ScrollView, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Circle, G } from 'react-native-svg';

const { width } = Dimensions.get('window');

// ── Dummy Data ──────────────────────────────────────────────────────
const statsCards = [
  { label: 'Total Products', value: '284', icon: 'cube-outline', color: '#00d4ff', sub: 'across all categories' },
  { label: 'Low Stock Items', value: '12', icon: 'warning-outline', color: '#ff6b6b', sub: 'need restocking' },
  { label: 'Categories', value: '4', icon: 'grid-outline', color: '#a78bfa', sub: 'active sections' },
  { label: 'Stock Health', value: '87%', icon: 'trending-up-outline', color: '#34d399', sub: 'overall remaining' },
];

const categoryData = [
  { name: 'Grocery', value: 40, color: '#00d4ff', items: 110 },
  { name: 'Cosmetics', value: 25, color: '#a78bfa', items: 72 },
  { name: 'Dry Fruits', value: 20, color: '#f59e0b', items: 56 },
  { name: 'Snacks', value: 15, color: '#34d399', items: 46 },
];

const topProducts = [
  { name: 'Basmati Rice', category: 'Grocery', sold: 320, color: '#00d4ff' },
  { name: 'Almond Oil', category: 'Cosmetics', sold: 210, color: '#a78bfa' },
  { name: 'Cashews', category: 'Dry Fruits', sold: 185, color: '#f59e0b' },
  { name: 'Lays Chips', category: 'Snacks', sold: 160, color: '#34d399' },
  { name: 'Sugar', category: 'Grocery', sold: 140, color: '#00d4ff' },
];

// ── Donut Chart ─────────────────────────────────────────────────────
function DonutChart() {
  const size = 180;
  const radius = 70;
  const strokeWidth = 28;
  const cx = size / 2;
  const cy = size / 2;
  const circumference = 2 * Math.PI * radius;

  let cumulativePercent = 0;
  const segments = categoryData.map((cat) => {
    const offset = circumference - (cat.value / 100) * circumference;
    const rotation = cumulativePercent * 3.6 - 90;
    cumulativePercent += cat.value;
    return { ...cat, offset, rotation };
  });

  return (
    <View style={styles.donutContainer}>
      <Svg width={size} height={size}>
        <G>
          {segments.map((seg, i) => (
            <Circle
              key={i}
              cx={cx}
              cy={cy}
              r={radius}
              fill="none"
              stroke={seg.color}
              strokeWidth={strokeWidth}
              strokeDasharray={`${circumference} ${circumference}`}
              strokeDashoffset={seg.offset}
              strokeLinecap="butt"
              transform={`rotate(${seg.rotation} ${cx} ${cy})`}
            />
          ))}
        </G>
      </Svg>
      <View style={styles.donutCenter}>
        <Text style={styles.donutTotal}>284</Text>
        <Text style={styles.donutLabel}>Products</Text>
      </View>
    </View>
  );
}

// ── Main Screen ─────────────────────────────────────────────────────
export default function Dashboard() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Good Morning 👋</Text>
          <Text style={styles.storeName}>MartStock Dashboard</Text>
        </View>
        <TouchableOpacity style={styles.notifBtn}>
          <Ionicons name="notifications-outline" size={22} color="#00d4ff" />
        </TouchableOpacity>
      </View>

      {/* Stats Cards */}
      <View style={styles.cardsGrid}>
        {statsCards.map((card, i) => (
          <View key={i} style={[styles.card, { borderLeftColor: card.color }]}>
            <View style={[styles.cardIcon, { backgroundColor: card.color + '22' }]}>
              <Ionicons name={card.icon as any} size={20} color={card.color} />
            </View>
            <Text style={styles.cardValue}>{card.value}</Text>
            <Text style={styles.cardLabel}>{card.label}</Text>
            <Text style={styles.cardSub}>{card.sub}</Text>
          </View>
        ))}
      </View>

      {/* Chart + Legend */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Stock by Category</Text>
        <View style={styles.chartRow}>
          <DonutChart />
          <View style={styles.legend}>
            {categoryData.map((cat, i) => (
              <View key={i} style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: cat.color }]} />
                <View>
                  <Text style={styles.legendName}>{cat.name}</Text>
                  <Text style={styles.legendSub}>{cat.items} items · {cat.value}%</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      </View>

      {/* Top Products This Month */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🔥 Top Sold This Month</Text>
        <View style={styles.tableHeader}>
          <Text style={[styles.tableHead, { flex: 2 }]}>Product</Text>
          <Text style={[styles.tableHead, { flex: 1.2 }]}>Category</Text>
          <Text style={[styles.tableHead, { flex: 0.8, textAlign: 'right' }]}>Sold</Text>
        </View>
        {topProducts.map((p, i) => (
          <View key={i} style={styles.tableRow}>
            <View style={{ flex: 2, flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <View style={[styles.rankBadge, { backgroundColor: i === 0 ? '#f59e0b' : '#2a3a4a' }]}>
                <Text style={styles.rankText}>{i + 1}</Text>
              </View>
              <Text style={styles.productName}>{p.name}</Text>
            </View>
            <View style={{ flex: 1.2, flexDirection: 'row', alignItems: 'center', gap: 5 }}>
              <View style={[styles.catDot, { backgroundColor: p.color }]} />
              <Text style={styles.categoryText}>{p.category}</Text>
            </View>
            <Text style={[styles.soldText, { flex: 0.8, textAlign: 'right', color: p.color }]}>{p.sold}</Text>
          </View>
        ))}
      </View>

      <View style={{ height: 20 }} />
    </ScrollView>
  );
}

// ── Styles ───────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f1923' },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 16, paddingTop: 56, paddingBottom: 16,
  },
  greeting: { color: '#5a6a7a', fontSize: 13 },
  storeName: { color: '#ffffff', fontSize: 22, fontWeight: '700', marginTop: 2 },
  notifBtn: {
    backgroundColor: '#1a2332', padding: 10, borderRadius: 12,
    borderWidth: 1, borderColor: '#2a3a4a',
  },
  cardsGrid: {
    flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 12, gap: 10,
  },
  card: {
    backgroundColor: '#1a2332', borderRadius: 14, padding: 14,
    width: (width - 44) / 2, borderLeftWidth: 3,
  },
  cardIcon: { width: 36, height: 36, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
  cardValue: { color: '#ffffff', fontSize: 24, fontWeight: '700' },
  cardLabel: { color: '#a0b0c0', fontSize: 12, fontWeight: '600', marginTop: 2 },
  cardSub: { color: '#5a6a7a', fontSize: 11, marginTop: 3 },
  section: {
    backgroundColor: '#1a2332', margin: 12, borderRadius: 16,
    padding: 16, borderWidth: 1, borderColor: '#2a3a4a',
  },
  sectionTitle: { color: '#ffffff', fontSize: 16, fontWeight: '700', marginBottom: 14 },
  chartRow: { flexDirection: 'row', alignItems: 'center' },
  donutContainer: { width: 180, height: 180, justifyContent: 'center', alignItems: 'center' },
  donutCenter: { position: 'absolute', alignItems: 'center' },
  donutTotal: { color: '#ffffff', fontSize: 22, fontWeight: '700' },
  donutLabel: { color: '#5a6a7a', fontSize: 12 },
  legend: { flex: 1, paddingLeft: 12, gap: 14 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  legendDot: { width: 10, height: 10, borderRadius: 5 },
  legendName: { color: '#ffffff', fontSize: 13, fontWeight: '600' },
  legendSub: { color: '#5a6a7a', fontSize: 11, marginTop: 1 },
  tableHeader: {
    flexDirection: 'row', paddingBottom: 10, borderBottomWidth: 1,
    borderBottomColor: '#2a3a4a', marginBottom: 6,
  },
  tableHead: { color: '#5a6a7a', fontSize: 12, fontWeight: '600' },
  tableRow: {
    flexDirection: 'row', alignItems: 'center', paddingVertical: 10,
    borderBottomWidth: 1, borderBottomColor: '#1a2332',
  },
  rankBadge: { width: 22, height: 22, borderRadius: 6, justifyContent: 'center', alignItems: 'center' },
  rankText: { color: '#fff', fontSize: 11, fontWeight: '700' },
  productName: { color: '#ffffff', fontSize: 13 },
  catDot: { width: 7, height: 7, borderRadius: 4 },
  categoryText: { color: '#a0b0c0', fontSize: 12 },
  soldText: { color: '#34d399', fontSize: 13, fontWeight: '700' },
});
