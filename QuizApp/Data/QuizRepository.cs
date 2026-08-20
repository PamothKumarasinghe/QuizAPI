using Microsoft.EntityFrameworkCore;
using QuizApp.Models;

namespace QuizApp.Data;

public class QuizRepository : IQuizRepository
{
    private readonly QuizDbContext _db;

    public QuizRepository(QuizDbContext db)
    {
        _db = db;
    }
    
    // concrete implementation of the super interface(IQuizRepository)
    public async Task<List<Question>> GetRandomQuestionsAsync(int count)
    {
        return await _db.Questions.OrderBy(r => EF.Functions.Random()).Take(count).ToListAsync();
    }

    public async Task<Question?> GetQuestionByIdAsync(int id)
    {
        return await _db.Questions.FindAsync(id);
    }

    public async Task SaveAttemptAsync(QuizAttempt attempt)
    {
        _db.QuizAttempt.Add(attempt);
        await _db.SaveChangesAsync();
    }

    public async Task<List<QuizAttempt>> GetRecentHistoryAsync(int count)
    {
        return await _db.QuizAttempt.OrderByDescending(a => a.CompletedAt)
            .Take(count)
            .ToListAsync();
    }

    public async Task AddQuestionAsync(Question question)
    {
        _db.Questions.Add(question);
        await _db.SaveChangesAsync();
    }
}