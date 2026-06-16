// using Microsoft.AspNetCore.Mvc;
// using Microsoft.EntityFrameworkCore;
// using ShivalikCafeAPI.Data;
// using ShivalikCafeAPI.Models;

// namespace ShivalikCafeAPI.Controllers
// {
//     [ApiController]
//     [Route("api/[controller]")]
//     public class OrdersController : ControllerBase
//     {
//         private readonly AppDbContext _context;

//         public OrdersController(AppDbContext context)
//         {
//             _context = context;
//         }

//         [HttpGet]
//         public async Task<IActionResult> GetOrders()
//         {
//            var orders = await _context.Orders
//            .Include(o => o.Items)
//            .OrderByDescending(o => o.OrderTime)
//            .ToListAsync();

//            return Ok(orders);
//         }


//         [HttpPost]
// public async Task<IActionResult> CreateOrder(CreateOrderRequest request)
// {
//     var order = new Order
//     {
//         UserId = request.UserId,
//         StudentName = request.StudentName,
//         TotalAmount = request.TotalAmount,
//         PaymentMethod = request.PaymentMethod,
//         PaymentStatus = request.PaymentStatus,
//         UTR = request.UTR,
//         Status = request.Status,
//         OrderTime = DateTime.Now
//     };

//     _context.Orders.Add(order);

//     await _context.SaveChangesAsync();

//     foreach (var item in request.Items)
//     {
//         _context.OrderItems.Add(new OrderItem
//         {
//             OrderId = order.Id,
//             MenuItemId = item.MenuItemId,
//             ItemName = item.ItemName,
//             Price = item.Price,
//             Quantity = item.Quantity
//         });
//     }

//     await _context.SaveChangesAsync();

//     return Ok(new
//     {
//         success = true,
//         orderId = order.Id,
//         message = "Order placed successfully"
//     });
// }
//     }
// }

using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ShivalikCafeAPI.Data;
using ShivalikCafeAPI.Models;

namespace ShivalikCafeAPI.Controllers
{
[ApiController]
[Route("api/[controller]")]
public class OrdersController : ControllerBase
{
private readonly AppDbContext _context;


    public OrdersController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<IActionResult> GetOrders()
    {
        var orders = await _context.Orders
            .Include(o => o.Items)
            .OrderByDescending(o => o.OrderTime)
            .ToListAsync();

        return Ok(orders);
    }

    [HttpPost]
    public async Task<IActionResult> CreateOrder(CreateOrderRequest request)
    {
        var order = new Order
        {
            UserId = request.UserId,
            StudentName = request.StudentName,
            TotalAmount = request.TotalAmount,
            PaymentMethod = request.PaymentMethod,
            PaymentStatus = request.PaymentStatus,
            UTR = request.UTR,
            Status = request.Status,
            OrderTime = DateTime.Now
        };

        _context.Orders.Add(order);

        await _context.SaveChangesAsync();

        foreach (var item in request.Items)
        {
            _context.OrderItems.Add(new OrderItem
            {
                OrderId = order.Id,
                MenuItemId = item.MenuItemId,
                ItemName = item.ItemName,
                Price = item.Price,
                Quantity = item.Quantity
            });
        }

        await _context.SaveChangesAsync();

        return Ok(new
        {
            success = true,
            orderId = order.Id,
            message = "Order placed successfully"
        });
    }

    [HttpPut("{id}/verify-payment")]
    public async Task<IActionResult> VerifyPayment(int id)
    {
        var order = await _context.Orders.FindAsync(id);

        if (order == null)
            return NotFound();

        order.PaymentStatus = "Verified";

        await _context.SaveChangesAsync();

        return Ok(new
        {
            success = true,
            message = "Payment verified successfully"
        });
    }

    [HttpPut("{id}/status")]
    public async Task<IActionResult> UpdateStatus(
        int id,
        [FromBody] string status)
    {
        var order = await _context.Orders.FindAsync(id);

        if (order == null)
            return NotFound();

        order.Status = status;

        await _context.SaveChangesAsync();

        return Ok(new
        {
            success = true,
            message = "Status updated successfully"
        });
    }
}


}
