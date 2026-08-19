// File cleared
using Microsoft.EntityFrameworkCore;
using QuizApp.Models;

namespace QuizApp.Data;

// in C# inheritance are shown as ':' instead of 'extends' or 'implements'
public class QuizDbContext : DbContext {
    public QuizDbContext(DbContextOptions<QuizDbContext> options) : base(options) {

    }
    public DbSet<Question> Questions => Set<Question>();
    public DbSet<QuizAttempt> QuizAttempt => Set<QuizAttempt>();
}
