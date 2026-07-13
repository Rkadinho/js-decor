import { Injectable, signal, computed } from '@angular/core';
export interface TenantInfo {
  companyName: string;
  slogan: string;
  instagramHandle: string;
  whatsappNumber: string;
  primaryColor: string;
}

@Injectable({
  providedIn: 'root'
})
export class TenantService {
  private _currentTenant = signal<TenantInfo>({
    companyName: 'Encanto & Magia Festas',
    slogan: 'Realizando decorações inesquecíveis ✨',
    instagramHandle: '@encantomagia.festas',
    whatsappNumber: '5511999999999',
    primaryColor: '#ff6b6b'
  });

  currentTenant = this._currentTenant.asReadonly();

  companyName = computed(() => this._currentTenant().companyName);
  slogan = computed(() => this._currentTenant().slogan);

  constructor() {
    this.applyDynamicBranding();
  }

  private applyDynamicBranding() {
    document.title = `${this.companyName()} | Orçamentos`;
  }
}
