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

  it('should render hero, full-bleed food carousel with 8 real items, and clean copy', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const text = compiled.textContent ?? '';

    expect(compiled.querySelector('h1')?.textContent).toContain('Café feito na hora');
    expect(compiled.querySelector('app-food-carousel')).toBeTruthy();
    expect(compiled.querySelectorAll('app-food-carousel figure').length).toBe(8);
    expect(text).toContain('Pistacchioccino');
    expect(text).toContain('Torta Cookie com Nutella');
    expect(text).toContain('Tostado de Parma');
    expect(text.includes('\u00B7')).toBe(false);
    expect(text.includes('\u2022')).toBe(false);

    const doisPavimentosMatches = text.match(/dois pavimentos/gi) ?? [];
    expect(doisPavimentosMatches.length).toBe(1);

    const mapsLinks = Array.from(compiled.querySelectorAll('a[href*="google.com/maps"]')) as HTMLAnchorElement[];
    expect(mapsLinks.length).toBeGreaterThan(0);
    expect(mapsLinks.every((a) => a.href.includes('data=!3m1!4b1!4m6!3m5!1s0x94cef7f4ed1bdb69:0x142c132aa48e7271'))).toBe(true);
  });

  it('should expose accessible carousel controls', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const prevBtn = compiled.querySelector('button[aria-label="Prato anterior"]') as HTMLButtonElement;
    const nextBtn = compiled.querySelector('button[aria-label="Próximo prato"]') as HTMLButtonElement;
    expect(prevBtn).toBeTruthy();
    expect(nextBtn).toBeTruthy();
    expect(prevBtn.disabled).toBe(true);
  });
});
