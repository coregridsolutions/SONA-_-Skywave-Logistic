import { Injectable } from '@angular/core';

export interface CompanyConfig {
  nameEn: string;
  nameAr: string;
  domain: string;
  commercialRegistration: string;
  sloganEn: string;
  sloganAr: string;
  supportingStatementEn: string;
  operatingRegionEn: string;
  operatingRegionAr: string;
  headOffice: string;
  majorHubs: string;
  contact: {
    phone: string;
    phoneFormatted: string;
    whatsapp: string;
    email: string;
    address: string;
    businessHours: string;
    googleMapsUrl: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class ConfigService {
  readonly config: CompanyConfig = {
    nameEn: 'SONA – Skywave Logistic Service',
    nameAr: 'سونا – سكاي ويف للخدمات اللوجستية',
    domain: 'skywave-logistics.com',
    commercialRegistration: '1010285681',
    sloganEn: 'Your Growth Is Our Mission',
    sloganAr: 'نموكم هو مهمتنا',
    supportingStatementEn: 'Together, We Move Forward',
    operatingRegionEn: 'Operating Across Saudi Arabia',
    operatingRegionAr: 'نعمل في جميع أنحاء المملكة العربية السعودية',
    headOffice: 'Riyadh, Malaz District',
    majorHubs: 'Dammam, Jeddah',
    contact: {
      phone: '+966 57 009 7287',
      phoneFormatted: '+966570097287',
      whatsapp: '+966 57 009 7287',
      email: 'info@skywave-logistics.com',
      address: 'Riyadh, Malaz District, Kingdom of Saudi Arabia',
      businessHours: 'Sunday – Thursday: 8:00 AM – 5:00 PM AST',
      googleMapsUrl: 'https://maps.google.com'
    }
  };
}
