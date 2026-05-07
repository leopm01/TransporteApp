import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { VehiculoService } from '../../services/vehiculo';
import Chart from 'chart.js/auto';

@Component({
  selector: 'app-vehiculos',
  imports: [FormsModule, CommonModule],
  templateUrl: './vehiculos.html',
  styleUrl: './vehiculos.css'
})
export class Vehiculos implements OnInit {

  vehiculos: any[] = [];

  map: any;
  L: any;

  modoEdicion = false;
  idEditando: number | null = null;

  nuevoVehiculo = {
  placa: '',
  marca: '',
  modelo: '',
  latitud: 0,
  longitud: 0,
  estado: 'Pendiente',
  fecha: new Date().toLocaleString()
};

  constructor(
    private vehiculoService: VehiculoService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {

    this.cargarVehiculos();

    setTimeout(() => {
      this.crearGrafico();
    }, 500);

    if (isPlatformBrowser(this.platformId)) {

      setTimeout(() => {
        this.inicializarMapa();
      }, 300);

    }

  }

  cargarVehiculos() {

    this.vehiculoService.getVehiculos().subscribe(data => {

      this.vehiculos = data;
      this.crearGrafico();

      setTimeout(() => {
        this.agregarMarcadores();
      }, 300);

    });

  }

  guardarVehiculo() {

    if (
      !this.nuevoVehiculo.placa.trim() ||
      !this.nuevoVehiculo.marca.trim() ||
      !this.nuevoVehiculo.modelo.trim()
    ) {
      alert('Por favor complete todos los campos del reporte.');
      return;
    }

    if (
      this.nuevoVehiculo.latitud === 0 ||
      this.nuevoVehiculo.longitud === 0
    ) {
      alert('Seleccione una ubicación en el mapa.');
      return;
    }

    if (this.modoEdicion && this.idEditando !== null) {

      this.vehiculoService
        .actualizarVehiculo(this.idEditando, this.nuevoVehiculo)
        .subscribe(() => {

          this.limpiarFormulario();
          this.cargarVehiculos();

        });

    } else {

      this.vehiculoService
        .crearVehiculo(this.nuevoVehiculo)
        .subscribe(() => {

          this.limpiarFormulario();
          this.cargarVehiculos();

        });

    }

  }

  editarVehiculo(v: any) {

  this.modoEdicion = true;

  this.idEditando = v.id || v.Id;

  this.nuevoVehiculo = {

  placa: v.placa || v.Placa,

  marca: v.marca || v.Marca,

  modelo: v.modelo || v.Modelo,

  latitud: v.latitud || v.Latitud,

  longitud: v.longitud || v.Longitud,

  estado: v.estado || v.Estado || 'Pendiente',

  fecha: v.fecha || v.Fecha || new Date().toLocaleString()

};

}

  

  eliminarVehiculo(id: number) {

    if (confirm('¿Seguro que deseas eliminar este reporte?')) {

      this.vehiculoService
        .eliminarVehiculo(id)
        .subscribe(() => {

          this.cargarVehiculos();

        });

    }

  }

 limpiarFormulario() {

  this.modoEdicion = false;

  this.idEditando = null;

  this.nuevoVehiculo = {

    placa: '',

    marca: '',

    modelo: '',

    latitud: 0,

    longitud: 0,

    estado: 'Pendiente',

    fecha: new Date().toLocaleString()

  };

}

  async inicializarMapa() {

    this.L = await import('leaflet');

    this.map = this.L
      .map('map')
      .setView([-16.5000, -68.1500], 13);

    this.L.tileLayer(
      'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
      {
        attribution: '&copy; OpenStreetMap contributors'
      }
    ).addTo(this.map);

    this.map.on('click', (e: any) => {

      const lat = e.latlng.lat;

      const lng = e.latlng.lng;

      this.nuevoVehiculo.modelo =
  `Lat: ${lat.toFixed(4)} | Lng: ${lng.toFixed(4)}`;

      this.nuevoVehiculo.latitud = lat;

      this.nuevoVehiculo.longitud = lng;

      this.L
        .marker([lat, lng])
        .addTo(this.map)
        .bindPopup('Nueva incidencia seleccionada')
        .openPopup();

    });

    this.agregarMarcadores();

    if (navigator.geolocation) {

      navigator.geolocation.getCurrentPosition((position) => {

        const lat = position.coords.latitude;

        const lng = position.coords.longitude;

        this.L
          .marker([lat, lng])
          .addTo(this.map)
          .bindPopup('Tu ubicación actual')
          .openPopup();

        this.map.setView([lat, lng], 14);

      });

    }

  }

  agregarMarcadores() {

    if (!this.map || !this.L) return;

    this.vehiculos.forEach((v: any) => {

      if (v.latitud && v.longitud) {

        this.L
          .marker([v.latitud, v.longitud])
          .addTo(this.map)
          .bindPopup(`
            <strong>${v.placa || v.Placa}</strong><br>
            ${v.marca || v.Marca}<br>
            ${v.modelo || v.Modelo}
          `);

      }

    });

  }

  crearGrafico() {

    new Chart('graficoFallas', {

      type: 'bar',

      data: {

        labels: [
          'Frenos',
          'Motor',
          'Llantas',
          'Energía'
        ],

        datasets: [{

          label: 'Cantidad de fallas',

          data: [

            this.vehiculos.filter(v =>
              (v.marca || v.Marca)
              ?.toLowerCase()
              .includes('freno')
            ).length,

            this.vehiculos.filter(v =>
              (v.marca || v.Marca)
              ?.toLowerCase()
              .includes('motor')
            ).length,

            this.vehiculos.filter(v =>
              (v.marca || v.Marca)
              ?.toLowerCase()
              .includes('llanta')
            ).length,

            this.vehiculos.filter(v =>
              (v.marca || v.Marca)
              ?.toLowerCase()
              .includes('energ')
            ).length

          ],

          borderWidth: 1

        }]

      },

      options: {

        responsive: true

      }

    });

  }

}