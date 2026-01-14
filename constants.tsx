
import React from 'react';
import { Product, NavItem } from './types';
import { 
  Stethoscope, 
  HeartPulse, 
  Activity, 
  Thermometer, 
  ShieldCheck, 
  Microscope 
} from 'lucide-react';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Products', href: '#products' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Advanced Patient Monitor X200',
    category: 'Diagnostic Equipment',
    description: 'High-precision monitoring for critical care environments with multi-parameter tracking.',
    image: 'https://picsum.photos/seed/med1/600/400',
    features: ['Real-time ECG', 'SPO2 Monitoring', 'Touchscreen Interface']
  },
  {
    id: '2',
    name: 'Mico-Digital X-Ray System',
    category: 'Imaging',
    description: 'Next-generation digital radiography providing high-resolution imaging with minimal dose.',
    image: 'https://picsum.photos/seed/med2/600/400',
    features: ['Low Radiation', 'Instant Cloud Upload', 'Auto-enhancement']
  },
  {
    id: '3',
    name: 'Surgical Laser Elite 5',
    category: 'Surgical Tools',
    description: 'Precision laser system for minimally invasive surgeries across multiple specialties.',
    image: 'https://picsum.photos/seed/med3/600/400',
    features: ['Variable Wavelength', 'Ergonomic Handpiece', 'Safety Interlock']
  },
  {
    id: '4',
    name: 'Laboratory Centrifuge Pro',
    category: 'Lab Equipment',
    description: 'Ultra-quiet, high-speed centrifuge for clinical diagnostics and research.',
    image: 'https://picsum.photos/seed/med4/600/400',
    features: ['15,000 RPM', 'Temperature Control', 'Microprocessor Logic']
  }
];

export const FEATURES = [
  {
    title: 'Certified Quality',
    description: 'All our equipment meets international ISO and FDA standards for medical safety.',
    icon: <ShieldCheck className="w-8 h-8 text-blue-600" />
  },
  {
    title: 'Precision Tech',
    description: 'State-of-the-art diagnostic tools designed for maximum accuracy and clinical reliability.',
    icon: <Activity className="w-8 h-8 text-blue-600" />
  },
  {
    title: 'Global Sourcing',
    description: 'We partner with leading manufacturers worldwide to bring the latest innovations home.',
    icon: <Microscope className="w-8 h-8 text-blue-600" />
  }
];
