using System.Text.Json.Serialization;

namespace ShivalikCafeAPI.Models
{
    public class OrderItem
    {
        public int Id { get; set; }

        public int OrderId { get; set; }

        public int MenuItemId { get; set; }

        public string ItemName { get; set; }

        public decimal Price { get; set; }

        public int Quantity { get; set; }

        [JsonIgnore]
        public Order Order { get; set; }
    }
}