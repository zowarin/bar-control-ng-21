import {Component, effect, ElementRef, inject, Input, signal, ViewChild} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';

@Component({
  selector: 'app-drawer',
  imports: [
  ],
  templateUrl: './drawer.component.html',
  standalone: true,
})
export class DrawerComponent {
  @Input({ required: true}) id!: string;
  @ViewChild('drawerCheckbox') drawerCheckbox!: ElementRef<HTMLInputElement>;
  protected isDrawerOpen = signal(false);
  private _route = inject(ActivatedRoute);
  private _router = inject(Router);
  private readonly childrenRoutes: string[]  = []
  @Input({ required: true}) close!: string;
  constructor() {
    this.childrenRoutes = this._route.routeConfig?.children?.map(r => r.path!) ?? [];
    effect(() => this.isDrawerOpenCall());
    const sub = this._router.events.subscribe(() => this.isDrawerOpenCall());
    addEventListener('beforeunload', () => sub.unsubscribe());
  }

  private isDrawerOpenCall() {
    const shouldOpen = this.childrenRoutes.includes(this.path);
    this.isDrawerOpen.set(shouldOpen);
    setTimeout(() => {
      if (this.drawerCheckbox) {
        this.drawerCheckbox.nativeElement.checked = shouldOpen;
      }
    });
  }

  private get path(){
    const child = this._route.firstChild?.snapshot ?? this._route.snapshot.firstChild;
    return child?.routeConfig?.path ?? '';
  }

  protected onDrawerToggle(checked: boolean){
    if(!checked){
      this._router.navigate([this.close], {queryParamsHandling: 'preserve'}).then();
    }
  }
}
