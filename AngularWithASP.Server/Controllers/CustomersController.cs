using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PizzaDeliveryAPI.Data;

namespace PizzaDeliveryAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CustomersController : ControllerBase
    {
        private readonly AppDbContext _context;

        public CustomersController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetCustomers()
        {
            var customers = await _context.Orders
                .GroupBy(o => new { o.CustomerName, o.Phone, o.Address })
                .Select(g => new
                {
                    customerName = g.Key.CustomerName,
                    phone = g.Key.Phone,
                    address = g.Key.Address,
                    totalOrders = g.Count(),
                    totalSpent = g.Sum(o => o.Total),
                    lastOrder = g.Max(o => o.CreatedAt)
                })
                .ToListAsync();

            return Ok(customers);
        }
    }
}