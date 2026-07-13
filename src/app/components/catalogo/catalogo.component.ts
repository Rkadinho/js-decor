import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { MOCK_ITENS_FESTA } from '../../core/mocks/festas.mock';
import { ValoresService } from '../../core/services/valores.service';
import { TenantService } from '../../core/services/tenant.service';
import { CommonModule, CurrencyPipe, DecimalPipe } from '@angular/common';
import { AccordionComponent, AlertComponent, AvatarComponent, BadgeComponent, ButtonComponent, CardComponent, DividerComponent, InputComponent, ModalComponent, SkeletonComponent, TabsComponent } from 'design-system';
import { Router } from '@angular/router';
import { Temas } from '../../core/models/temas.model';
import { MOCK_TEMAS_HUB } from '../../core/mocks/temas.mocks';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [
    CommonModule,
    ButtonComponent,
    CardComponent,
  ],
  templateUrl: './catalogo.component.html',
  styleUrls: ['./catalogo.component.scss']
})
export class CatalogoComponent {
  private router = inject(Router);

  temas = signal<Temas[]>(MOCK_TEMAS_HUB);

  selecionarTema(tema: Temas) {
    if (tema.isCustomFlow) {
      this.router.navigate(['/catalogo/customizado']);
    } else {
      this.router.navigate(['/catalogo/produtos'], { queryParams: { tema: tema.routeParam } });
    }
  }

}
