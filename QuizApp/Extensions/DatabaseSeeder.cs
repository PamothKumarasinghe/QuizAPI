using Microsoft.EntityFrameworkCore;
using QuizApp.Data;
using QuizApp.Models;

namespace QuizApp.Extensions;

public static class DatabaseSeeder
{
    public static void SeedDatabase(this WebApplication app)
    {
        using var scope = app.Services.CreateScope();
        var db = scope.ServiceProvider.GetRequiredService<QuizDbContext>();
        
        // Use Migrate instead of EnsureCreated to support EF Migrations
        db.Database.Migrate();

        if (!db.Questions.Any())
        {
            db.Questions.AddRange(
                new Question { Text = "What is 2 + 2?", OptionA = "3", OptionB = "4", OptionC = "5", OptionD = "6", CorrectOption = "B", Category = "Math", Difficulty = "Easy" },
                new Question { Text = "What is the capital of France?", OptionA = "Berlin", OptionB = "Madrid", OptionC = "Paris", OptionD = "Rome", CorrectOption = "C", Category = "Geography", Difficulty = "Easy" }
            );
            db.SaveChanges();
        }
    }
}
