import CategoryScreen from '../../components/CategoryScreen';

const groceryItems = [
  { id: '1', name: 'Basmati Rice', actualQty: 500, remainingQty: 320, unit: 'kg' },
  { id: '2', name: 'Wheat Flour', actualQty: 300, remainingQty: 210, unit: 'kg' },
  { id: '3', name: 'Cooking Oil', actualQty: 200, remainingQty: 45, unit: 'L' },
  { id: '4', name: 'Sugar', actualQty: 400, remainingQty: 280, unit: 'kg' },
  { id: '5', name: 'Salt', actualQty: 150, remainingQty: 130, unit: 'kg' },
  { id: '6', name: 'Red Lentils', actualQty: 100, remainingQty: 20, unit: 'kg' },
  { id: '7', name: 'Cumin Seeds', actualQty: 50, remainingQty: 38, unit: 'kg' },
];

export default function Grocery() {
  return (
    <CategoryScreen
      title="Grocery"
      color="#00d4ff"
      icon="basket-outline"
      items={groceryItems}
    />
  );
}
