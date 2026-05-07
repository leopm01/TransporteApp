using Microsoft.AspNetCore.Mvc;
using TransporteApp.WebAPI.Data;
using TransporteApp.WebAPI.Entities;

namespace TransporteApp.WebAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class VehiculosController : ControllerBase
    {
        private readonly AppDbContext _context;

        public VehiculosController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public IActionResult Get()
        {
            return Ok(_context.Vehiculos.ToList());
        }

        [HttpGet("{id}")]
        public IActionResult GetById(int id)
        {
            var vehiculo = _context.Vehiculos.Find(id);

            if (vehiculo == null)
                return NotFound();

            return Ok(vehiculo);
        }

        [HttpPost]
        public IActionResult Post(Vehiculo vehiculo)
        {
            _context.Vehiculos.Add(vehiculo);
            _context.SaveChanges();

            return Ok(vehiculo);
        }

        [HttpPut("{id}")]
        public IActionResult Put(int id, Vehiculo vehiculo)
        {
            var existente = _context.Vehiculos.Find(id);

            if (existente == null)
                return NotFound();

            existente.Placa = vehiculo.Placa;
            existente.Marca = vehiculo.Marca;
            existente.Modelo = vehiculo.Modelo;

            _context.SaveChanges();

            return Ok(existente);
        }

        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            var vehiculo = _context.Vehiculos.Find(id);

            if (vehiculo == null)
                return NotFound();

            _context.Vehiculos.Remove(vehiculo);
            _context.SaveChanges();

            return Ok(new { mensaje = "Registro eliminado correctamente" });
        }
    }
}