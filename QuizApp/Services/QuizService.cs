using QuizApp.Data;
using QuizApp.Models;

namespace QuizApp.Services;

public class QuizService : IQuizService
{
    private readonly IQuizRepository _repo;


    public QuizService(IQuizRepository repo)
    {
        _repo = repo;
    }

    public async Task<QuizResultDto> GradeQuizAsync(QuizSubmissionDto submission)
    {
        int score = 0;

        // business logic for grading the answer
        foreach (var answer in submission.Answers)
        {
            var question = await _repo.GetQuestionByIdAsync(answer.QuestionId);

            if (question != null && question.CorrectOption == answer.SelectedOption)
            {
                score++;
            }
        }

        // business logic for recording the attempt
        var attempt = new QuizAttempt
        {
            UserId = submission.PlayerName,
            Score = score,
            CompletedAt = DateTime.Now
        };

        await _repo.SaveAttemptAsync(attempt);

        // preparing the result
        return new QuizResultDto {Score = score, TotalQuestions = submission.Answers.Count };
    }
}