export const businessConfig = {
  companyName: 'YES INDIA ENTERPRISES',
  primaryRegion: 'Delhi NCR',
  phone: '+91 9911091829',
  phoneHref: 'tel:+919911091829',
  email: 'yesindiaenterpriese@gmail.com',
  emailHref: 'mailto:yesindiaenterpriese@gmail.com',
  whatsappNumber: '+919911091829',
  whatsappPrefilledText: 'Hello YES INDIA ENTERPRISES, I would like to enquire about generator services.',
  whatsappUrl: `https://wa.me/919911091829?text=${encodeURIComponent(
    'Hello YES INDIA ENTERPRISES, I would like to enquire about generator services.'
  )}`,
  serviceAreas: [
    { name: 'Delhi', status: 'Active' as const },
    { name: 'Noida', status: 'High Demand' as const },
    { name: 'Greater Noida', status: 'Active' as const },
    { name: 'Gurugram', status: 'High Demand' as const },
    { name: 'Ghaziabad', status: 'Operational' as const },
    { name: 'Faridabad', status: 'Active' as const }
  ],
  navLinks: [
    { name: 'Services', id: 'services' },
    { name: 'Why Choose Us', id: 'why-choose-us' },
    { name: 'Process', id: 'process' },
    { name: 'Knowledge Center', id: 'knowledge-center' },
    { name: 'Contact', id: 'contact' }
  ],
  mainCtaLabel: 'Get Expert Consultation',
  ncrGridStatusLabel: 'Serving Delhi NCR'
};
export default businessConfig;
