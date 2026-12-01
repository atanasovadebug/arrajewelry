const baseSubcategories = [
  { value: 'rings', label: 'Пръстени' },
  { value: 'earrings', label: 'Обеци' },
  { value: 'necklaces', label: 'Колиета' },
  { value: 'bracelets', label: 'Гривни' },
];

export function getProductSubcategories(category: string) {
  return category === 'silver' || category === 'moissanite'
    ? [...baseSubcategories, { value: 'pendants', label: 'Висулки' }]
    : baseSubcategories;
}