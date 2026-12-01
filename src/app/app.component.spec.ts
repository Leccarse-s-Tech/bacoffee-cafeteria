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

  it('should render hero without redundant blocks, middots, or repeated dois pavimentos', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const text = compiled.textContent ?? '';

    expect(compiled.querySelector('h1')?.textContent).toContain('Café feito na hora');
    expect(compiled.querySelector('app-pillars-strip')).toBeNull();
    expect(text.includes('\u00B7')).toBe(false);
    expect(text.includes('\u2022')).toBe(false);

    const doisPavimentosMatches = text.match(/dois pavimentos/gi) ?? [];
    expect(doisPavimentosMatches.length).toBe(1);

    const heroMetadataLabels = Array.from(compiled.querySelectorAll('app-hero dt')).map((dt) =>
      dt.textContent?.trim()
    );
    expect(heroMetadataLabels).toEqual(['Horários', 'Faixa de preço']);

    const navAnchors = compiled.querySelectorAll('header nav[aria-label="Navegação principal"] a');
    expect(navAnchors.length).toBe(2);

    const mapsLinks = Array.from(compiled.querySelectorAll('a[href*="google.com/maps"]')) as HTMLAnchorElement[];
    expect(mapsLinks.length).toBeGreaterThan(0);
    expect(mapsLinks.every((a) => a.href.includes('data=!3m1!4b1!4m6!3m5!1s0x94cef7f4ed1bdb69:0x142c132aa48e7271'))).toBe(true);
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
