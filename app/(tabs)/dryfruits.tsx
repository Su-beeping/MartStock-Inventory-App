import CategoryScreen from '../../components/CategoryScreen';

const dryFruitsItems = [
  { id: '1', name: 'Almonds', actualQty: 80, remainingQty: 55, unit: 'kg' },
  { id: '2', name: 'Cashews', actualQty: 60, remainingQty: 40, unit: 'kg' },
  { id: '3', name: 'Raisins', actualQty: 50, remainingQty: 10, unit: 'kg' },
  { id: '4', name: 'Walnuts', actualQty: 40, remainingQty: 28, unit: 'kg' },
  { id: '5', name: 'Pistachios', actualQty: 30, remainingQty: 22, unit: 'kg' },
  { id: '6', name: 'Dates', actualQty: 70, remainingQty: 50, unit: 'kg' },
];

export default function DryFruits() {
  return (
    <CategoryScreen
      title="Dry Fruits"
      color="#f59e0b"
      icon="leaf-outline"
      items={dryFruitsItems}
    />
  );
}
