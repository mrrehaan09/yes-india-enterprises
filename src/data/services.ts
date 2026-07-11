import type { Service } from '../types';

export const services: Service[] = [
  {
    id: 'sale-purchase',
    title: 'Generator Sale, Purchase & Sourcing',
    description: 'Dealers in pre-owned commercial and industrial diesel generators. We evaluate, purchase, refurbish, and source specific capacities for businesses.',
    bullets: [
      'Fair market value assessments for old units',
      'Refurbished commercial generators with test logs',
      'Sourcing of specific industrial configurations'
    ],
    number: '01',
    ctaText: 'Inquire Sourcing'
  },
  {
    id: 'rental-hire',
    title: 'Generator on Rent & Hire',
    description: 'Temporary power rentals with rapid deployment for industrial complexes, retail malls, infrastructure sites, and special events.',
    bullets: [
      'Capacity range from 15 kVA to 500+ kVA',
      'Soundproof canopy units for noise reduction',
      'Flexible daily, weekly, or monthly hire agreements'
    ],
    number: '02',
    ctaText: 'Check Fleet Rates'
  },
  {
    id: 'repair-service',
    title: 'Precision Repair & Servicing',
    description: 'Overhauls, alternator repairs, and diagnostics. Our mechanics troubleshoot governor faults, mechanical wear, and electrical failures.',
    bullets: [
      'Diagnostics and fuel system troubleshooting',
      'Engine overhauls and control panel calibrations',
      'Sourcing of operational replacement parts'
    ],
    number: '03',
    ctaText: 'Request Servicing'
  },
  {
    id: 'amc-maintenance',
    title: 'Generator AMC & Maintenance',
    description: 'Preventive maintenance programs and inspections to minimize runtime outages and maintain backup system readiness.',
    bullets: [
      'Regular scheduled physical safety inspections',
      'Lubricant, filter, and consumable replacements',
      'Operational health reports and log validation'
    ],
    number: '04',
    ctaText: 'View AMC Plans'
  },
  {
    id: 'emergency-breakdown',
    title: 'Emergency Breakdown Support',
    description: 'Response support for power failures. We dispatch support teams to diagnose and repair critical generator failures on-site.',
    bullets: [
      'Dedicated helpline for backup outages',
      'Support teams for Delhi NCR transit response',
      'Essential diagnostic spares stocked on dispatch'
    ],
    number: '05',
    ctaText: 'Request Dispatch'
  },
  {
    id: 'valuation',
    title: 'Asset Valuation & Tech Audits',
    description: 'Technical audits and life-expectancy reviews of existing backup infrastructure for corporate inventory or sales.',
    bullets: [
      'Physical inspection of alternator and block',
      'Component runtime and wear life estimation',
      'Detailed condition reports for backup inventory'
    ],
    number: '06',
    ctaText: 'Request Audit'
  }
];
