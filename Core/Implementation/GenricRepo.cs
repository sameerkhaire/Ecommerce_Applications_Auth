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
    public class GenricRepo<T>(StoreContext storeContext) : IGenericRepo<T> where T : BaseEntity
    {
        public async void Add(T entity)
        {
          storeContext.Set<T>().Add(entity);
        }

        public void Delete(T entity)
        {
            storeContext.Set<T>().Remove(entity);
        }

        public bool Exist(int id)
        {
           return  storeContext.Set<T>().Any(x => x.Id == id);
        }

        public async Task<IReadOnlyList<T>> GetAllListAsync()
        {
            return await storeContext.Set<T>().ToListAsync();
        }

        public async Task<T?> GetByIdAsync(int id)
        {
            return await storeContext.Set<T>().FindAsync(id);
        }

        public async Task<bool> SaveChangeAsync()
        {
            return await storeContext.SaveChangesAsync()>0;
        }

        public async void Update(T entity)
        {
            var entry = storeContext.Entry(entity);

            // Ensure the primary key (Id) is set and valid before updating
            if (entry.Property("Id").CurrentValue == null || (int)entry.Property("Id").CurrentValue == 0)
            {
                throw new InvalidOperationException("Entity Id is invalid or not set.");
            }

            // Check if the entity is already being tracked
            if (entry.State == EntityState.Detached)
            {
                // If the entity is not tracked, attempt to find it in the database and then attach
                var existingEntity = await storeContext.Set<T>().FindAsync(entry.Property("Id").CurrentValue);

                if (existingEntity != null)
                {
                    // If found, update its values
                    storeContext.Entry(existingEntity).CurrentValues.SetValues(entity);
                    storeContext.Entry(existingEntity).State = EntityState.Modified;
                }
                else
                {
                    throw new InvalidOperationException("Entity with the given Id does not exist in the database.");
                }
            }
            }
        }
}
