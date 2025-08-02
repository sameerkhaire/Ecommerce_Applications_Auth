using Core.Entities;
using Core.Interface;
using Infrastructure.Data;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Core.Implementation
{
    public class ProductRepo : IProductRepo
    {
        private readonly StoreContext _storeContext;
        public ProductRepo(StoreContext storeContext) 
        {
            _storeContext = storeContext;
        }
        public void AddProduct(Product product)
        {
            _storeContext.Add(product);
            _storeContext.SaveChanges();
        }

        public void DeleteProduct(Product product)
        {
            _storeContext.Remove(product);
             _storeContext.SaveChanges();
        }

        public async Task<IReadOnlyList<Product>> GetAllProductAsync()
        {
           return await _storeContext.Products.ToListAsync();
        }

        public async Task<IReadOnlyList<string>> GetBrandsAsync()
        {
           return await _storeContext.Products.Select(p => p.Brand).Distinct().ToListAsync();
        }

        public async Task<Product?> GetProductAsync(int id)
        {
            var prds= await _storeContext.Products.FindAsync(id);
            if (prds == null) return null;
            return prds;
        }

        public bool ProductExists(int id)
        {
            return _storeContext.Products.Any(p => p.Id == id);
        }

        public async Task<bool> SaveChangeAsync()
        {
           var result=await _storeContext.SaveChangesAsync();
            if (result > 0)
            {
                return true;
            }
            return false;
        }

        public void UpdateProduct(Product product)
        {
            _storeContext.Entry(product).State = EntityState.Modified;
             _storeContext.SaveChanges();
        }
    }
}
