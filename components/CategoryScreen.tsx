import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity,
  TextInput, Dimensions, Alert, KeyboardAvoidingView, Platform
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';

const { width } = Dimensions.get('window');

interface StockItem {
  id: string;
  name: string;
  actualQty: number;
  remainingQty: number;
  unit: string;
}

interface Props {
  title: string;
  color: string;
  icon: string;
  items: StockItem[];
}

function StockBar({ actual, remaining, color }: { actual: number; remaining: number; color: string }) {
  const percent = Math.min((remaining / actual) * 100, 100);
  const barColor = percent > 50 ? color : percent > 25 ? '#f59e0b' : '#ff6b6b';
  return (
    <View style={styles.barBg}>
      <View style={[styles.barFill, { width: `${percent}%` as any, backgroundColor: barColor }]} />
    </View>
  );
}

export default function CategoryScreen({ title, color, icon, items: initialItems }: Props) {
  const [items, setItems] = useState<StockItem[]>(initialItems);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Add form state
  const [newName, setNewName] = useState('');
  const [newUnit, setNewUnit] = useState('');
  const [newActual, setNewActual] = useState('');
  const [newRemaining, setNewRemaining] = useState('');

  // Edit form state
  const [editActual, setEditActual] = useState('');
  const [editRemaining, setEditRemaining] = useState('');

  const totalActual = items.reduce((s, i) => s + i.actualQty, 0);
  const totalRemaining = items.reduce((s, i) => s + i.remainingQty, 0);
  const lowStock = items.filter(i => (i.remainingQty / i.actualQty) < 0.25).length;

  // ── Add Product ──────────────────────────────────────────────────
  const handleAdd = () => {
    if (!newName.trim()) return Alert.alert('Error', 'Please enter a product name');
    if (!newActual || !newRemaining) return Alert.alert('Error', 'Please enter quantities');
    if (Number(newRemaining) > Number(newActual)) return Alert.alert('Error', 'Remaining cannot exceed actual quantity');

    const newItem: StockItem = {
      id: Date.now().toString(),
      name: newName.trim(),
      unit: newUnit.trim() || 'pcs',
      actualQty: Number(newActual),
      remainingQty: Number(newRemaining),
    };
    setItems([...items, newItem]);
    setNewName(''); setNewUnit(''); setNewActual(''); setNewRemaining('');
    setShowAddForm(false);
    Alert.alert('✅ Success', `${newItem.name} added to ${title}`);
  };

  // ── Edit Product ─────────────────────────────────────────────────
  const startEdit = (item: StockItem) => {
    setEditingId(item.id);
    setEditActual(String(item.actualQty));
    setEditRemaining(String(item.remainingQty));
  };

  const handleSaveEdit = (id: string) => {
    if (!editActual || !editRemaining) return Alert.alert('Error', 'Please fill both quantities');
    if (Number(editRemaining) > Number(editActual)) return Alert.alert('Error', 'Remaining cannot exceed actual quantity');

    setItems(items.map(item =>
      item.id === id
        ? { ...item, actualQty: Number(editActual), remainingQty: Number(editRemaining) }
        : item
    ));
    setEditingId(null);
  };

  // ── Delete Product ───────────────────────────────────────────────
  const handleDelete = (id: string, name: string) => {
    Alert.alert('Delete Product', `Remove "${name}" from ${title}?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => setItems(items.filter(i => i.id !== id)) },
    ]);
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.container}>

        {/* Header */}
        <View style={[styles.header, { borderBottomColor: color }]}>
          <View style={[styles.iconCircle, { backgroundColor: color + '22' }]}>
            <Ionicons name={icon as any} size={24} color={color} />
          </View>
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.subtitle}>{items.length} products</Text>
          </View>
          <TouchableOpacity
            style={[styles.addBtn, { backgroundColor: showAddForm ? '#2a3a4a' : color }]}
            onPress={() => { setShowAddForm(!showAddForm); setEditingId(null); }}
          >
            <Ionicons name={showAddForm ? 'close' : 'add'} size={20} color="#fff" />
            <Text style={styles.addBtnText}>{showAddForm ? 'Cancel' : 'Add'}</Text>
          </TouchableOpacity>
        </View>

        {/* Summary Cards */}
        <View style={styles.summaryRow}>
          <View style={styles.summaryCard}>
            <Text style={[styles.summaryValue, { color }]}>{totalActual}</Text>
            <Text style={styles.summaryLabel}>Total Stock</Text>
          </View>
          <View style={styles.summaryCard}>
            <Text style={[styles.summaryValue, { color: '#34d399' }]}>{totalRemaining}</Text>
            <Text style={styles.summaryLabel}>Remaining</Text>
          </View>
          <View style={styles.summaryCard}>
            <Text style={[styles.summaryValue, { color: lowStock > 0 ? '#ff6b6b' : '#34d399' }]}>{lowStock}</Text>
            <Text style={styles.summaryLabel}>Low Stock</Text>
          </View>
        </View>

        {/* ── Add Form ── */}
        {showAddForm && (
          <View style={[styles.formCard, { borderColor: color }]}>
            <Text style={[styles.formTitle, { color }]}>➕ Add New Product</Text>

            <View style={styles.formRow}>
              <View style={{ flex: 2 }}>
                <Text style={styles.inputLabel}>Product Name *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g. Basmati Rice"
                  placeholderTextColor="#3a4a5a"
                  value={newName}
                  onChangeText={setNewName}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.inputLabel}>Unit</Text>
                <TextInput
                  style={styles.input}
                  placeholder="kg / pcs"
                  placeholderTextColor="#3a4a5a"
                  value={newUnit}
                  onChangeText={setNewUnit}
                />
              </View>
            </View>

            <View style={styles.formRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.inputLabel}>Actual Qty *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="0"
                  placeholderTextColor="#3a4a5a"
                  keyboardType="numeric"
                  value={newActual}
                  onChangeText={setNewActual}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.inputLabel}>Remaining Qty *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="0"
                  placeholderTextColor="#3a4a5a"
                  keyboardType="numeric"
                  value={newRemaining}
                  onChangeText={setNewRemaining}
                />
              </View>
            </View>

            <TouchableOpacity style={[styles.saveBtn, { backgroundColor: color }]} onPress={handleAdd}>
              <Text style={styles.saveBtnText}>Save Product</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Items List */}
        <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
          <View style={styles.listHeader}>
            <Text style={[styles.listHeadCell, { flex: 2 }]}>Product</Text>
            <Text style={[styles.listHeadCell, { flex: 1, textAlign: 'center' }]}>Actual</Text>
            <Text style={[styles.listHeadCell, { flex: 1, textAlign: 'center' }]}>Left</Text>
            <Text style={[styles.listHeadCell, { flex: 0.7, textAlign: 'right' }]}>Actions</Text>
          </View>

          {items.map((item) => {
            const pct = Math.round((item.remainingQty / item.actualQty) * 100);
            const statusColor = pct > 50 ? '#34d399' : pct > 25 ? '#f59e0b' : '#ff6b6b';
            const isEditing = editingId === item.id;

            return (
              <View key={item.id} style={[styles.itemCard, isEditing && { borderColor: color }]}>

                {/* Product name + bar */}
                <View style={{ flex: 2 }}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <StockBar actual={item.actualQty} remaining={item.remainingQty} color={color} />
                  <Text style={[styles.pctText, { color: statusColor }]}>{pct}% remaining</Text>
                </View>

                {/* Actual qty */}
                <View style={{ flex: 1, alignItems: 'center' }}>
                  {isEditing ? (
                    <TextInput
                      style={[styles.editInput, { borderColor: color }]}
                      keyboardType="numeric"
                      value={editActual}
                      onChangeText={setEditActual}
                    />
                  ) : (
                    <Text style={styles.qtyText}>{item.actualQty}{item.unit}</Text>
                  )}
                </View>

                {/* Remaining qty */}
                <View style={{ flex: 1, alignItems: 'center' }}>
                  {isEditing ? (
                    <TextInput
                      style={[styles.editInput, { borderColor: statusColor }]}
                      keyboardType="numeric"
                      value={editRemaining}
                      onChangeText={setEditRemaining}
                    />
                  ) : (
                    <Text style={[styles.qtyText, { color: statusColor }]}>{item.remainingQty}{item.unit}</Text>
                  )}
                </View>

                {/* Action buttons */}
                <View style={{ flex: 0.7, alignItems: 'flex-end', gap: 6 }}>
                  {isEditing ? (
                    <TouchableOpacity
                      style={[styles.actionBtn, { backgroundColor: color }]}
                      onPress={() => handleSaveEdit(item.id)}
                    >
                      <Ionicons name="checkmark" size={14} color="#fff" />
                    </TouchableOpacity>
                  ) : (
                    <TouchableOpacity
                      style={[styles.actionBtn, { backgroundColor: '#2a3a4a' }]}
                      onPress={() => startEdit(item)}
                    >
                      <Ionicons name="pencil-outline" size={14} color="#a0b0c0" />
                    </TouchableOpacity>
                  )}
                  <TouchableOpacity
                    style={[styles.actionBtn, { backgroundColor: '#ff6b6b22' }]}
                    onPress={() => handleDelete(item.id, item.name)}
                  >
                    <Ionicons name="trash-outline" size={14} color="#ff6b6b" />
                  </TouchableOpacity>
                </View>

              </View>
            );
          })}
          <View style={{ height: 30 }} />
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f1923' },
  header: {
    flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16,
    paddingTop: 56, paddingBottom: 16, borderBottomWidth: 2,
    backgroundColor: '#1a2332',
  },
  iconCircle: { width: 46, height: 46, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
  title: { color: '#fff', fontSize: 20, fontWeight: '700' },
  subtitle: { color: '#5a6a7a', fontSize: 13, marginTop: 2 },
  addBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10,
  },
  addBtnText: { color: '#fff', fontSize: 13, fontWeight: '600' },
  summaryRow: { flexDirection: 'row', padding: 12, gap: 10 },
  summaryCard: {
    flex: 1, backgroundColor: '#1a2332', borderRadius: 12,
    padding: 12, alignItems: 'center', borderWidth: 1, borderColor: '#2a3a4a',
  },
  summaryValue: { fontSize: 22, fontWeight: '700' },
  summaryLabel: { color: '#5a6a7a', fontSize: 11, marginTop: 3 },
  formCard: {
    margin: 12, backgroundColor: '#1a2332', borderRadius: 14,
    padding: 14, borderWidth: 1,
  },
  formTitle: { fontSize: 14, fontWeight: '700', marginBottom: 12 },
  formRow: { flexDirection: 'row', gap: 10, marginBottom: 10 },
  inputLabel: { color: '#5a6a7a', fontSize: 11, marginBottom: 5 },
  input: {
    backgroundColor: '#0f1923', borderRadius: 8, padding: 10,
    borderWidth: 1, borderColor: '#2a3a4a', color: '#ffffff', fontSize: 13,
  },
  saveBtn: { borderRadius: 10, padding: 12, alignItems: 'center', marginTop: 4 },
  saveBtnText: { color: '#fff', fontSize: 14, fontWeight: '700' },
  list: { flex: 1, paddingHorizontal: 12 },
  listHeader: {
    flexDirection: 'row', alignItems: 'center', paddingVertical: 10,
    borderBottomWidth: 1, borderBottomColor: '#2a3a4a', marginBottom: 4,
  },
  listHeadCell: { color: '#5a6a7a', fontSize: 12, fontWeight: '600' },
  itemCard: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#1a2332',
    borderRadius: 12, padding: 12, marginBottom: 8, gap: 6,
    borderWidth: 1, borderColor: '#2a3a4a',
  },
  itemName: { color: '#fff', fontSize: 13, fontWeight: '600', marginBottom: 6 },
  barBg: { height: 5, backgroundColor: '#2a3a4a', borderRadius: 3, marginBottom: 4 },
  barFill: { height: 5, borderRadius: 3 },
  pctText: { fontSize: 10 },
  qtyText: { color: '#a0b0c0', fontSize: 13, fontWeight: '600' },
  editInput: {
    backgroundColor: '#0f1923', borderRadius: 8, padding: 6,
    borderWidth: 1, color: '#ffffff', fontSize: 13,
    width: 60, textAlign: 'center',
  },
  actionBtn: {
    width: 28, height: 28, borderRadius: 8,
    justifyContent: 'center', alignItems: 'center',
  },
});
