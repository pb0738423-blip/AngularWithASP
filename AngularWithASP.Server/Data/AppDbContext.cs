using Microsoft.EntityFrameworkCore;
using PizzaDeliveryAPI.Models;

namespace PizzaDeliveryAPI.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public DbSet<Pizza> Pizzas { get; set; }
        public DbSet<Order> Orders { get; set; }
        //public DbSet<Order> Orders { get; set; }
        public DbSet<OrderItem> OrderItems { get; set; }
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<Pizza>().HasData(
                            new Pizza
                           {
                                Id = 1,
                                Name = "Margherita",
                                Description = "Cheese Pizza",
                                Price = 299m,
                                Size = "Medium",
                                Category = "Veg",
                                Stock = 20,
                                IsAvailable = true
                            },
            new Pizza
            {
                Id = 4,
                Name = "Veggie",
                Description = "Veg Pizza",
                Price = 399m,
                Size = "Large",
                Category = "Veg",
                Stock = 15,
                IsAvailable = true
            },
                new Pizza
                {
                    Id = 5,
                    Name = "Paneer Tikka",
                    Description = "Spicy paneer tikka with onion and capsicum",
                    Price = 349m,
                    Size = "Medium",
                    Category = "Veg",
                    Stock = 20,
                    IsAvailable = true
                },
                new Pizza
                {
                    Id = 6,
                    Name = "Farm House",
                    Description = "Loaded with fresh vegetables and cheese",
                    Price = 399m,
                    Size = "Medium",
                    Category = "Veg",
                    Stock = 20,
                    IsAvailable = true
                }
            );
        }
    }
}