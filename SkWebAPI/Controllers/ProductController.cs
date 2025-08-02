using Core.Entities;
using Core.Interface;
using EcommerceSharedApplication.DTO.Account;
using Infrastructure.Data;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace SkWebAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProductController : ControllerBase
    {
        private readonly IGenericRepo<Product> _prds;
        public ProductController(IGenericRepo<Product> prds)
        {
            _prds = prds;
        }

        [HttpGet("GetAllProducts")]
        public async Task<IReadOnlyList<Product>> GetAllProducts()
        {
            return await _prds.GetAllListAsync();
        }

        [HttpGet("GetProductById/{id:int}")]
        public async Task<ActionResult<Product>> GetProductById(int id)
        {
            var prds = await _prds.GetByIdAsync(id);
            if(prds == null) return NotFound();
            return Ok(prds);
        }

        [HttpPost("AddProducts")]
        public async Task<ActionResult<Product>> AddProducts([FromBody]ProductDto prds)
        {
            if (prds.name == null)
            {
                return BadRequest("please send valid object");
            }
            var product = new Product
            {
                Name = prds.name,
                Description = prds.description,
                Brand = prds.brand,
                Type = prds.type,
                PictureUrl = prds.pictureUrl,
                Price = prds.price,
                QuantityInStock = prds.quantityInStock,
            };
             _prds.Add(product);
            if(await _prds.SaveChangeAsync())
            {
                return Ok(prds);
            }
            return BadRequest("Problem to add product");
        }

        [HttpPut("UpdateProduct/{id:int}")]
        public async Task<ActionResult<Product>> UpdateProduct(int id, ProductDto product)
        {
            if (!ProductExists(id)) return BadRequest("Cannot update this Products..");
            var prds = await _prds.GetByIdAsync(id);
            if (prds != null)
            {
               var prdss = new Product
                {
                    Id=prds.Id,
                    Name=product.name,
                    Description=product.description,
                    Brand = product.brand,
                    Type = product.type,
                    PictureUrl = product.pictureUrl,
                    Price = product.price,
                    QuantityInStock = product.quantityInStock
                };
                _prds.Update(prdss);
                if (await _prds.SaveChangeAsync())
                {
                    return NoContent();
                }
            }
            else
            {
                return NotFound($"There is no product id exist:{id}");
            }
            return BadRequest("Problem to update Product");
            
        }

        [HttpDelete("DeleteProduct/{id:int}")]
        public async Task<ActionResult<Product>> DeleteProduct(int id)
        {
            var prds = await _prds.GetByIdAsync(id);
            if (prds == null) return NotFound();
             _prds.Delete(prds);
            if(await _prds.SaveChangeAsync())
                { return Ok(new { data = "Product deleted successfully.." }); }

            return BadRequest("Problem to delete Product");
        }

        private bool ProductExists(int id)
        {
            return _prds.Exist(id);
        }
        //[HttpGet("GetBrands")]
        //public async Task<ActionResult<IReadOnlyList<string>>> GetBrands()
        //{
        //    var data = await _prds.GetBrandsAsync();
        //    return Ok(data);
        //}
    }
}
