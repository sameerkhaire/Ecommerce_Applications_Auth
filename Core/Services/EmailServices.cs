using EcommerceSharedApplication.DTO.Account;
using Infrastructure.Entities;
using Mailjet.Client;
using Mailjet.Client.TransactionalEmails;
using Microsoft.Extensions.Configuration;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Core.Services
{
    public class EmailServices
    {
        private readonly IConfiguration _configuration;
        public EmailServices(IConfiguration configuration)
        {
            _configuration = configuration;
        }
        public async Task<bool> SendEmailasync(SendEmailDto sendEmailDto)
        {
            MailjetClient mailjetClient = new MailjetClient(_configuration["MailJet:ApiKey"], _configuration["MailJet:SecretKey"]);
            var email = new TransactionalEmailBuilder().WithFrom(new SendContact(_configuration["Email:From"], _configuration["Email:ApplicationName"]))
                        .WithSubject(sendEmailDto.Subject).WithHtmlPart(sendEmailDto.Body)
                        .WithTo(new SendContact(sendEmailDto.To)).Build();
            var resp = await mailjetClient.SendTransactionalEmailAsync(email);
            if (resp.Messages != null)
            {
                if (resp.Messages[0].Status == "success")
                {
                    return true;
                }
            }
            return false;
        }
    }
}
