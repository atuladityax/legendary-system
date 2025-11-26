import { Injectable } from '@angular/core';

export interface Service {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
}

@Injectable({
  providedIn: 'root'
})
export class DataService {
  getServices(): Service[] {
    return [
      {
        id: 'software-development',
        title: 'Software Development',
        subtitle: 'Custom software solutions',
        description: 'Custom software solutions tailored to your business needs',
        icon: 'fas fa-code'
      },
      {
        id: 'it-consulting', 
        title: 'IT Consulting',
        subtitle: 'Strategic technology guidance',
        description: 'Technology strategy and business process optimization',
        icon: 'fas fa-laptop-code'
      }
    ];
  }
}
