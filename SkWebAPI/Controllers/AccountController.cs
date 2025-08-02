using Core.Services;
using EcommerceSharedApplication.DTO.Account;
using EcommerceSharedApplication.Utility;
using Infrastructure.Entities;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.WebUtilities;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using System.Text;

namespace SkWebAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AccountController : ControllerBase
    {
        private readonly JWTServices _jwtSer;
        private readonly SignInManager<User> _signInManager;
        private readonly UserManager<User> _userManager;
        private readonly EmailServices _emailServices;
        private readonly IConfiguration _configuration;
        public AccountController(JWTServices jWTServices,SignInManager<User> signInManager,UserManager<User> userManager,EmailServices emailServices,IConfiguration configuration)
        {
            _jwtSer = jWTServices;
            _signInManager = signInManager;
            _userManager = userManager;
            _emailServices = emailServices;
            _configuration = configuration;

        }

        [HttpPost("login")]
        public async Task<ActionResult<UserDto>> Login(LoginDto loginDto)
        {
            var user=await _userManager.FindByNameAsync(loginDto.UserName);
            if (user == null) return Unauthorized("Invalid Username or Password");
            if(await _userManager.IsEmailConfirmedAsync(user)==false) return Unauthorized("please confirm email..");
            var result = _signInManager.CheckPasswordSignInAsync(user,loginDto.Password,false);
            if (!result.IsCompletedSuccessfully) return Unauthorized("Invalid password..");
            return CreateApplicationDto(user);
        }
        [HttpPost("register")]
        public async Task<IActionResult> Register(RegisterDto registerDto)
        {
            if (await CheckEmailExistAsync(registerDto.Email)) { return BadRequest($"This email address already exist could you please try to login.."); }
            var usertoAdd = new User()
            {
                FirstName = registerDto.FirstName.ToLower(),
                LastName = registerDto.LastName.ToLower(),
                Email = registerDto.Email.ToLower(),
                UserName=registerDto.Email.ToLower(),
            };
            var result=await _userManager.CreateAsync(usertoAdd,registerDto.Password);
            if (!result.Succeeded) return BadRequest(result.Errors);
            try
            {
                if (await SendEmailConfirmation(usertoAdd))
                {
                    return Ok(new JsonResult(new { Title = "Account Created", Message = "Your account has created,please confirm your email." }));
                }
            }
            catch (Exception ex) { return BadRequest("Failed to send Email.please contact admin."); }
            return null;
          
        }
        [Authorize]
        [HttpPost("user-token-refresh")]
        public async Task<ActionResult<UserDto>> RefreshUserToken()
        {
            var user = await _userManager.FindByNameAsync(User.FindFirst(ClaimTypes.Email)?.Value);
            return CreateApplicationDto(user);
        }
        [HttpPut("confirm-email")]
        public async Task<IActionResult> ConfirmedEmail(ConfirmationEmailDto confirmationEmail)
        {
            var user= await _userManager.FindByEmailAsync(confirmationEmail.Email);
            if (user == null) return Unauthorized("Email Addressed has not been registered yet..");
            if (user.EmailConfirmed == true) return BadRequest("your email was confirmed before,please login to your account.");
            try
            {
                var decodetokenBytes = WebEncoders.Base64UrlDecode(confirmationEmail.token);
                //var decodetoken=Encoding.
            }
            catch (Exception ex) { }
            return null;
        }

        private async Task<bool> CheckEmailExistAsync(string Email)
        {
            return await _userManager.Users.AnyAsync(x => x.Email == Email.ToLower());
        }
        private UserDto CreateApplicationDto(User user)
        {
            return new UserDto
            {
                FirstName = user.FirstName,
                LastName = user.LastName,
                JwtToken = _jwtSer.CreateJWT(user)

            };
        }
        private async Task<bool> SendEmailConfirmation(User user)
        {
            var token=await _userManager.GenerateEmailConfirmationTokenAsync(user);
            token=WebEncoders.Base64UrlEncode(Encoding.UTF8.GetBytes(token));
            var url = $"{_configuration["JWT:ClientUrl"]}/{_configuration["Email:confirmation-EmailPath"]}?token={token}&email={user.Email}";
            var body = $"<p>Hello {user.FirstName} {user.LastName}</p>"+
                "<p>please confirm your email address by clicking on the following link.</p>"+
                $"<p><a href=\"{url}\">Click here</a></p>"
                +"<p>Thank you,</p>"
                + $"<br>{_configuration["Email:ApplicationName"]}</br>";
            var emailSend = new SendEmailDto(user.Email, "Confirm your email.", body);
            return await _emailServices.SendEmailasync(emailSend);
        }
    }
}
