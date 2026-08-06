import { QuoteFormData } from '../pages/RequestQuotePage';

/** valid payload covering every required field on the RFQ form. */
export const validQuoteRequest: QuoteFormData = {
  firstName: 'Ariel',
  lastName: 'Fuentes',
  email: 'ariel.test@example.com',
  phone: '+1 555-123-4567',
  companyName: 'Example CRLogistics Inc.',
  industry: 'Technology & Electronics',
  services: ['Warehousing & Storage', 'Transportation & Distribution'],
  timeline: '1-3 months',
  monthlyVolume: '10,000 units',
  projectDetails:
    'Testing Notes',
};
