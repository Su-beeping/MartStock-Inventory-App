import CategoryScreen from '../../components/CategoryScreen';

const cosmeticsItems = [
  { id: '1', name: 'Shampoo', actualQty: 120, remainingQty: 85, unit: 'pcs' },
  { id: '2', name: 'Face Wash', actualQty: 100, remainingQty: 60, unit: 'pcs' },
  { id: '3', name: 'Body Lotion', actualQty: 80, remainingQty: 18, unit: 'pcs' },
  { id: '4', name: 'Soap Bars', actualQty: 200, remainingQty: 155, unit: 'pcs' },
  { id: '5', name: 'Perfume', actualQty: 50, remainingQty: 30, unit: 'pcs' },
  { id: '6', name: 'Hair Cream', actualQty: 60, remainingQty: 12, unit: 'pcs' },
];

export default function Cosmetics() {
  return (
    <CategoryScreen
      title="Cosmetics"
      color="#a78bfa"
      icon="sparkles-outline"
      items={cosmeticsItems}
    />
  );
}
