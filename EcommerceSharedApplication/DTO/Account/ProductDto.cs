using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace EcommerceSharedApplication.DTO.Account
{
    public class ProductDto
    {
        public string name { get; set; }
        public string description { get; set; }
        public decimal price { get; set; }
        public string pictureUrl { get; set; }
        public string type { get; set; }
        public string brand { get; set; }
        public int quantityInStock { get; set; }
    }
}
