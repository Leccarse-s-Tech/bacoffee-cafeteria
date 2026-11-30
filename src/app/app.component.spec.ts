import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
    }).compileComponents();
  });

  it('should create the application', () => {
    const fixture = TestBed.createComponent(AppComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render hero headline and all primary sections', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('micro lote');
    expect(compiled.querySelector('#cardapio')).toBeTruthy();
    expect(compiled.querySelector('#a-casa')).toBeTruthy();
    expect(compiled.querySelector('#brunch-eventos')).toBeTruthy();
    expect(compiled.querySelector('#avaliacoes')).toBeTruthy();
    expect(compiled.querySelector('#visite')).toBeTruthy();
  });

  it('should switch menu categories when a tab is clicked', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const brunchTab = compiled.querySelector('#tab-brunch-e-salgados') as HTMLButtonElement;
    expect(brunchTab).toBeTruthy();
    brunchTab.click();
    fixture.detectChanges();
    expect(compiled.querySelector('#panel-brunch-e-salgados')?.textContent).toContain('Avocado Toast');
    expect(compiled.querySelector('#panel-brunch-e-salgados')?.textContent).toContain('Tostado de Parma');
  });
});
