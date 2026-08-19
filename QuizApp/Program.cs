// File cleared
using Microsoft.EntityFrameworkCore;
using QuizApp.Data;
using QuizApp.Models;
using QuizApp.Services;
using QuizApp.Endpoints;

var builder = WebApplication.CreateBuilder(args);

// Configure the database
builder.Services.AddDbContext<QuizDbContext>(options => options.UseSqlite("Data Source=quiz.db"));

// register for patterns
builder.Services.AddScoped<IQuizRepository, QuizRepositary>();
builder.Services.AddScoped<IQuizService, QuizService>();

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

app.UseSwagger();
app.UseSwaggerUI();

// 3. Database Seeding (unchanged)
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<QuizDbContext>();
    db.Database.EnsureCreated();
    if (!db.Questions.Any())
    {
        db.Questions.AddRange(
            new Question { Text = "What is 2 + 2?", OptionA = "3", OptionB = "4", OptionC = "5", OptionD = "6", CorrectOption = "B", Category = "Math", Difficulty = "Easy" },
            new Question { Text = "What is the capital of France?", OptionA = "Berlin", OptionB = "Madrid", OptionC = "Paris", OptionD = "Rome", CorrectOption = "C", Category = "Geography", Difficulty = "Easy" }
        );
        db.SaveChanges();
    }
}

// API Endpoints
app.MapQuizEndpoints();


app.Run();