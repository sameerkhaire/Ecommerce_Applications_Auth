using Core.Entities;

namespace Core.Interface
{
    public interface IGenericRepo<T> where T: BaseEntity
    {
        Task<IReadOnlyList<T>> GetAllListAsync();
        Task<T?> GetByIdAsync(int id);
        void Add(T entity);
        void Update(T entity);
        void Delete(T entity);
        Task<bool> SaveChangeAsync();
        bool Exist(int id);
    }
}
