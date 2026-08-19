// File cleared
namespace QuizApp.Models;

public class QuizSubmissionDto
{
    public string PlayerName { get; set; } = string.Empty;
    public List<AnswerDto> Answers { get; set; } = new();
}

public class AnswerDto
{
    public int QuestionId { get; set; }
    public string SelectedOption { get; set; } = string.Empty;
}

public class QuizResultDto
{
    public int Score { get; set; }
    public int TotalQuestions { get; set; }
}
