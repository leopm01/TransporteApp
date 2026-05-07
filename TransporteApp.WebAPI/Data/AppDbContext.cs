using Microsoft.EntityFrameworkCore;
using TransporteApp.WebAPI.Entities; // 👈 IMPORTANTE

namespace TransporteApp.WebAPI.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public DbSet<Vehiculo> Vehiculos { get; set; }
    }
}