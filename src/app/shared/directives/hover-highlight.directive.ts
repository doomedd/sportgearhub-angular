import { Directive, ElementRef, HostListener, Input, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appHoverHighlight]',
  standalone: true
})
export class HoverHighlightDirective {
  @Input() appHoverHighlight: string = '#f0f8ff'; // Синій пастельний за замовчуванням
  @Input() transitionTime: string = '0.3s';
  
  private originalBackground: string = '';
  private originalTransition: string = '';

  constructor(private el: ElementRef, private renderer: Renderer2) {
    this.originalBackground = this.el.nativeElement.style.backgroundColor;
    this.originalTransition = this.el.nativeElement.style.transition;
  }

  @HostListener('mouseenter') onMouseEnter() {
    this.renderer.setStyle(this.el.nativeElement, 'transition', `background-color ${this.transitionTime} ease`);
    this.renderer.setStyle(this.el.nativeElement, 'backgroundColor', this.appHoverHighlight);
    this.renderer.setStyle(this.el.nativeElement, 'cursor', 'pointer');
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.renderer.setStyle(this.el.nativeElement, 'backgroundColor', this.originalBackground);
    // Повертаємо оригінальний transition через 50мс
    setTimeout(() => {
      this.renderer.setStyle(this.el.nativeElement, 'transition', this.originalTransition);
    }, 50);
  }
}
