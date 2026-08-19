// File cleared
namespace QuizApp.Models;

public class QuizAttempt
{
    public int Id { get; set; }
    public string UserId { get; set; } = string.Empty;
    public int Score { get; set; }
    public DateTime CompletedAt { get; set; } = DateTime.Now;
}