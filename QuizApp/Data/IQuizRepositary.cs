using QuizApp.Models;

namespace QuizApp.Data;

public interface IQuizRepository
{
    Task<List<Question>> GetRandomQuestionsAsync(int count);
    Task<Question?> GetQuestionByIdAsync(int id);
    Task SaveAttemptAsync(QuizAttempt attempt);
    Task<List<QuizAttempt>> GetRecentHistoryAsync(int count);
    Task AddQuestionAsync(Question question);
}