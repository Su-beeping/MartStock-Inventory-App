import CategoryScreen from '../../components/CategoryScreen';

const snacksItems = [
  { id: '1', name: 'Lays Chips', actualQty: 150, remainingQty: 95, unit: 'pcs' },
  { id: '2', name: 'Oreo Biscuits', actualQty: 200, remainingQty: 140, unit: 'pcs' },
  { id: '3', name: 'Popcorn', actualQty: 80, remainingQty: 15, unit: 'pcs' },
  { id: '4', name: 'Candy', actualQty: 300, remainingQty: 220, unit: 'pcs' },
  { id: '5', name: 'Crackers', actualQty: 100, remainingQty: 70, unit: 'pcs' },
  { id: '6', name: 'Wafers', actualQty: 120, remainingQty: 28, unit: 'pcs' },
];

export default function Snacks() {
  return (
    <CategoryScreen
      title="Snacks"
      color="#34d399"
      icon="fast-food-outline"
      items={snacksItems}
    />
  );
}
