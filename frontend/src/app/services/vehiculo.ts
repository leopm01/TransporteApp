import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class VehiculoService {

  private apiUrl = 'http://localhost:5057/api/Vehiculos';

  constructor(private http: HttpClient) {}

  getVehiculos() {
    return this.http.get<any[]>(this.apiUrl);
  }

  crearVehiculo(vehiculo: any) {
    return this.http.post(this.apiUrl, vehiculo);
  }

  actualizarVehiculo(id: number, vehiculo: any) {
    return this.http.put(`${this.apiUrl}/${id}`, vehiculo);
  }

  eliminarVehiculo(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}