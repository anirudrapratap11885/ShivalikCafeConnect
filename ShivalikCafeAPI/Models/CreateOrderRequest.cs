namespace ShivalikCafeAPI.Models
{
    public class CreateOrderRequest
    {
        public int UserId { get; set; }

        public string StudentName { get; set; }

        public decimal TotalAmount { get; set; }

        public string PaymentMethod { get; set; }

        public string PaymentStatus { get; set; }

        public string UTR { get; set; }

        public string Status { get; set; }

        public List<CreateOrderItemRequest> Items { get; set; }
    }
}