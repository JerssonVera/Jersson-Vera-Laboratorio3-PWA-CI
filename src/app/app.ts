import { Component, OnInit, HostListener, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';

// Modelo simple para representar una tarea
interface Tarea {
  id: number;
  descripcion: string;
  completada: boolean;
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = signal('Mis Tareas - Jersson Vera');

  // Clave usada para guardar las tareas en LocalStorage
  private readonly CLAVE_STORAGE = 'pwa-tareas';

  // Estado de conexión del navegador
  protected online: boolean = navigator.onLine;

  // Datos fijos que se usan solo si no hay nada guardado en LocalStorage
  private tareasPorDefecto: Tarea[] = [
    { id: 1, descripcion: 'Revisar documentación de Angular', completada: false },
    { id: 2, descripcion: 'Configurar Service Worker', completada: false },
    { id: 3, descripcion: 'Probar la app en modo offline', completada: true }
  ];

  // Arreglo de tareas (se llena desde LocalStorage o desde los datos por defecto)
  protected tareas: Tarea[] = [];

  // Campo para la nueva tarea ingresada por el usuario
  protected nuevaTarea: string = '';

  private contadorId: number = 1;

  ngOnInit(): void {
    console.log('[APP] Aplicación iniciada');

    if ('serviceWorker' in navigator) {
      console.log('[APP] El navegador soporta Service Workers');
    } else {
      console.log('[APP] El navegador NO soporta Service Workers');
    }

    console.log('[APP] Estado inicial de conexión:', this.online ? 'En línea' : 'Sin conexión');

    // Cargar las tareas guardadas en LocalStorage al iniciar
    this.cargarTareas();
  }

  // Carga las tareas desde LocalStorage; si no hay nada guardado, usa los datos por defecto
  private cargarTareas(): void {
    const datosGuardados = localStorage.getItem(this.CLAVE_STORAGE);

    if (datosGuardados) {
      this.tareas = JSON.parse(datosGuardados);
      console.log('[APP] Tareas cargadas desde LocalStorage:', this.tareas.length);
    } else {
      this.tareas = this.tareasPorDefecto;
      console.log('[APP] No había datos en LocalStorage, se cargaron las tareas por defecto');
    }

    // Calcular el próximo id disponible según las tareas cargadas
    const idsExistentes = this.tareas.map(t => t.id);
    this.contadorId = idsExistentes.length > 0 ? Math.max(...idsExistentes) + 1 : 1;
  }

  // Guarda el arreglo actual de tareas en LocalStorage
  private guardarTareas(): void {
    localStorage.setItem(this.CLAVE_STORAGE, JSON.stringify(this.tareas));
    console.log('[APP] Tareas guardadas en LocalStorage');
  }

  // Se ejecuta cuando el navegador vuelve a tener conexión
  @HostListener('window:online')
  onOnline(): void {
    this.online = true;
    console.log('[APP] Conexión recuperada: el navegador está en línea');
  }

  // Se ejecuta cuando el navegador pierde conexión
  @HostListener('window:offline')
  onOffline(): void {
    this.online = false;
    console.log('[APP] Conexión perdida: el navegador está sin conexión');
  }

  // Agrega una nueva tarea al arreglo
  agregarTarea(): void {
    const texto = this.nuevaTarea.trim();

    if (texto.length === 0) {
      console.log('[APP] No se agregó la tarea: el campo está vacío');
      return;
    }

    const tarea: Tarea = {
      id: this.contadorId++,
      descripcion: texto,
      completada: false
    };

    this.tareas.push(tarea);
    this.nuevaTarea = '';
    this.guardarTareas();
    console.log('[APP] Tarea agregada:', tarea.descripcion);
  }

  // Cambia el estado de completada de una tarea
  cambiarEstado(tarea: Tarea): void {
    tarea.completada = !tarea.completada;
    this.guardarTareas();
    console.log('[APP] Estado cambiado de la tarea "' + tarea.descripcion + '":', tarea.completada ? 'Completada' : 'Pendiente');
  }

  // Elimina una tarea del arreglo
  eliminarTarea(tarea: Tarea): void {
    this.tareas = this.tareas.filter(t => t.id !== tarea.id);
    this.guardarTareas();
    console.log('[APP] Tarea eliminada:', tarea.descripcion);
  }
}