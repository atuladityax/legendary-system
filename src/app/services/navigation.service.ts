import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class NavigationService {
  private currentPage: string = 'home';

  constructor() { }

  navigateTo(page: string): void {
    this.currentPage = page;
  }

  getCurrentPage(): string {
    return this.currentPage;
  }
}