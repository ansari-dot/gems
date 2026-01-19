import easyinvoice from 'easyinvoice';



export const generateRecipient = async (recipientData) => {
      recipientData = {
        ...recipientData,
        margin: 20,
        currency: 'USD',
        taxNotation: 'vat',
        tax: 20,
        columns: [
          {
            title: 'Item',
            quantity: 1,
            price: 100,
          },
        ],
        total: 100,
        totalTax: 20,
        footer: 'Thank you for your business!',
        footerText: 'Contact us for any questions or concerns.',
      };
  const invoice = await easyinvoice.createInvoice(recipientData);
  return invoice;
};
