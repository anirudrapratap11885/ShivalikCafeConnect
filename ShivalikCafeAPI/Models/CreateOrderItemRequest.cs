namespace ShivalikCafeAPI.Models
{
    public class CreateOrderItemRequest
    {
        public int MenuItemId { get; set; }

        public string ItemName { get; set; }

        public decimal Price { get; set; }

        public int Quantity { get; set; }
    }
}