using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace EcommerceSharedApplication.DTO.Account
{
    public class RegisterDto
    {
        [Required]
        [StringLength(15,MinimumLength =3, ErrorMessage ="First Name must be at least {2}, and maximum {12} Characters")]
        public string FirstName { get; set; }
        [Required]
        [StringLength(15, MinimumLength = 3, ErrorMessage = "Last Name must be at least {2}, and maximum {12} Characters")]
        public string LastName { get; set; }
        [Required]
        [RegularExpression("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$", ErrorMessage ="Invalid Email Address")]
        public string Email { get; set; }
        [Required]
        [StringLength(15, MinimumLength = 6, ErrorMessage = "Password must be at least {2}, and maximum {12} Characters")]
        public string Password { get; set; }
    }
}
