const format = new Intl.NumberFormat('en-PK');
const rupees = (amount: number) => `Rs. ${format.format(amount)}`;

export const channelExample = { orders: 20, fixed: 3000, daraz: 500, store: 300 };

// Compare the same number of kept orders, with any shared costs excluded.
export function compareChannels({ orders, fixed, daraz, store }: typeof channelExample) {
  const darazTotal = orders * daraz;
  const storeTotal = orders * store + fixed;
  const difference = darazTotal - storeTotal;
  const saving = daraz - store;
  const summary = difference === 0
    ? 'Both channels cost the same'
    : `${difference > 0 ? 'Your store' : 'Daraz'} costs ${rupees(Math.abs(difference))} less`;

  let threshold: string;
  if (saving > 0 && fixed > 0) {
    const count = Math.ceil(fixed / saving);
    threshold = `At ${rupees(saving)} saved per order, ${format.format(count)} kept ${count === 1 ? 'order covers' : 'orders cover'} the extra monthly fee.`;
  } else if (fixed > 0) {
    threshold = 'There is no saving per order to cover the store’s extra monthly fee.';
  } else if (saving === 0) {
    threshold = 'Costs match at every order volume.';
  } else {
    threshold = `${saving > 0 ? 'Your store' : 'Daraz'} costs less from the first kept order.`;
  }
  return { summary, threshold, daraz: rupees(darazTotal), store: rupees(storeTotal) };
}
