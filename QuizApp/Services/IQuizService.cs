using QuizApp.Models;

namespace QuizApp.Services;

public interface IQuizService
{
    Task<QuizResultDto> GradeQuizAsync(QuizSubmissionDto submission);
}