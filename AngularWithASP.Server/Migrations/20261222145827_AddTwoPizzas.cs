using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace PizzaDeliveryAPI.Migrations
{
    /// <inheritdoc />
    public partial class AddTwoPizzas : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.InsertData(
                table: "Pizzas",
                columns: new[] { "Id", "Category", "Description", "IsAvailable", "Name", "Price", "Size", "Stock" },
                values: new object[,]
                {
                    { 1, "Veg", "Cheese Pizza", true, "Margherita", 299m, "Medium", 20 },
                    { 4, "Veg", "Veg Pizza", true, "Veggie", 399m, "Large", 15 },
                    { 5, "Veg", "Spicy paneer tikka with onion and capsicum", true, "Paneer Tikka", 349m, "Medium", 20 },
                    { 6, "Veg", "Loaded with fresh vegetables and cheese", true, "Farm House", 399m, "Medium", 20 }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "Pizzas",
                keyColumn: "Id",
                keyValue: 1);

            migrationBuilder.DeleteData(
                table: "Pizzas",
                keyColumn: "Id",
                keyValue: 4);

            migrationBuilder.DeleteData(
                table: "Pizzas",
                keyColumn: "Id",
                keyValue: 5);

            migrationBuilder.DeleteData(
                table: "Pizzas",
                keyColumn: "Id",
                keyValue: 6);
        }
    }
}
