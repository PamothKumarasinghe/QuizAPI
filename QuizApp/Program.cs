using Microsoft.EntityFrameworkCore;
using QuizApp.Data;
using QuizApp.Models;
using QuizApp.Services;
using QuizApp.Endpoints;
using QuizApp.Extensions;

var builder = WebApplication.CreateBuilder(args);

// CORS policy
var MyAllowSpecificOrigins = "_myAllowSpecificOrigins";
var corsOrigins = builder.Configuration.GetSection("CorsOrigins").Get<string[]>() ?? Array.Empty<string>();

builder.Services.AddCors(options =>
{
    options.AddPolicy(name: MyAllowSpecificOrigins, policy =>
    {   
        policy.WithOrigins(corsOrigins)
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

// Configure the database
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection") ?? "Data Source=quiz.db";
builder.Services.AddDbContext<QuizDbContext>(options => options.UseSqlite(connectionString));

// register for patterns
builder.Services.AddScoped<IQuizRepository, QuizRepository>();
builder.Services.AddScoped<IQuizService, QuizService>();

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// Environment-specific configuration
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
    
    // use CORS
    app.UseCors(MyAllowSpecificOrigins);
}

// Database Seeding
app.SeedDatabase();

// API Endpoints
app.MapQuizEndpoints();

app.Run();