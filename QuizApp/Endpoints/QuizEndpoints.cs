using QuizApp.Data;
using QuizApp.Models;
using QuizApp.Services;

namespace QuizApp.Endpoints;

public static class QuizEndpoints
{
    public static void MapQuizEndpoints(this IEndpointRouteBuilder app)
    {
        // start quiz
        app.MapGet("/quiz/start", async (IQuizRepository repo) =>
        {
            var questions = await repo.GetRandomQuestionsAsync(5);

            var dto = questions.Select(q => new { q.Id, q.Text, q.OptionA, q.OptionB, q.OptionC, q.OptionD, q.Category });

            return Results.Ok(dto);
        });

        // submit quiz
        app.MapPost("/quiz/submit", async (IQuizService service, QuizSubmissionDto submission) =>
        {
            var result = await service.GradeQuizAsync(submission);

            return Results.Ok(result);
        });

        // manage History
        app.MapGet("/quiz/history", async (IQuizRepository repo) =>
        {
            var history = await repo.GetRecentHistoryAsync(10);
            return Results.Ok(history);
        });

        // add question
        app.MapPost("/admin/questions", async (IQuizRepository repo, Question newQuestion) =>
        {
            // AddQuestionAsync method to repository
            await repo.AddQuestionAsync(newQuestion);
            return Results.Created($"/admin/questions/{newQuestion.Id}", newQuestion);
        });
    }
}
