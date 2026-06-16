using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ShivalikCafeAPI.Data;
using ShivalikCafeAPI.Models;

namespace ShivalikCafeAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _context;

        public AuthController(AppDbContext context)
        {
            _context = context;
        }

        [HttpPost("register")]
        public async Task<IActionResult> Register(RegisterRequest request)
        {
            bool exists = await _context.Users.AnyAsync(x =>
                x.Email == request.Email ||
                x.Phone == request.Phone);

            if (exists)
            {
                return BadRequest(new
                {
                    success = false,
                    message = "User already exists"
                });
            }

            string hash =
                BCrypt.Net.BCrypt.HashPassword(request.Password);

            User user = new User
            {
                Name = request.Name,
                Email = request.Email,
                Phone = request.Phone,
                PasswordHash = hash,
                Role = "student",
                CreatedAt = DateTime.Now
            };

            _context.Users.Add(user);
            await _context.SaveChangesAsync();

            return Ok(new
            {
                success = true,
                message = "Registration successful"
            });
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login(LoginRequest request)
        {
            var user = await _context.Users
                .FirstOrDefaultAsync(x =>
                    x.Email == request.Login ||
                    x.Phone == request.Login);

            if (user == null)
            {
                return Unauthorized(new
                {
                    success = false,
                    message = "Invalid credentials"
                });
            }

            bool valid =
                BCrypt.Net.BCrypt.Verify(
                    request.Password,
                    user.PasswordHash);

            if (!valid)
            {
                return Unauthorized(new
                {
                    success = false,
                    message = "Invalid credentials"
                });
            }

            return Ok(new
            {
                success = true,
                token = Guid.NewGuid().ToString(),
                role = user.Role,
                userId = user.Id,
                name = user.Name
            });
        }
    }
}