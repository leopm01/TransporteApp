namespace TransporteApp.WebAPI.Entities
{
    public class Vehiculo
    {
        public int Id { get; set; }

        public string Placa { get; set; } = string.Empty;

        public string Marca { get; set; } = string.Empty;

        public string Modelo { get; set; } = string.Empty;

        public double Latitud { get; set; }

        public double Longitud { get; set; }
    }
}