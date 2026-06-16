using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ShivalikCafeAPI.Data;
using ShivalikCafeAPI.Models;   // <-- ADD THIS

namespace ShivalikCafeAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class MenuController : ControllerBase
    {
        private readonly AppDbContext _context;

        public MenuController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetMenu()
        {
            var items = await _context.MenuItems.ToListAsync();
            return Ok(items);
        }

        [HttpPost]
        public async Task<IActionResult> AddMenuItem(MenuItem item)
        {
            _context.MenuItems.Add(item);

            await _context.SaveChangesAsync();

            return Ok(new
            {
                success = true,
                message = "Menu item added successfully"
            });
        }
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteMenuItem(int id)
        {
           var item = await _context.MenuItems.FindAsync(id);

        if (item == null)
        {
            return NotFound();
        }

        _context.MenuItems.Remove(item);

         await _context.SaveChangesAsync();

        return Ok(new
        {
          success = true,
          message = "Menu item deleted successfully"
        });
        }
    }
}