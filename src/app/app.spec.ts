import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h4')?.textContent).toContain('Mis Tareas - Jersson Vera');
  });

  it('Debe tener el título correcto', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect((app as any).title()).toBe('Mis Tareas - Jersson Vera');
  });

  it('Debe agregar una nueva tarea correctamente', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance as any;

    const cantidadInicial = app.tareas.length;
    app.nuevaTarea = 'Tarea de prueba';
    app.agregarTarea();

    expect(app.tareas.length).toBe(cantidadInicial + 1);
    expect(app.tareas[app.tareas.length - 1].descripcion).toBe('Tarea de prueba');
  });
});