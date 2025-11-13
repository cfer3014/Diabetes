using DiabetesAPI.Models.DTOs;
using System.Text.Json;


namespace DiabetesAPI.Helpers;

public class PredictionClient
{
    private readonly HttpClient _httpClient;
    private readonly IConfiguration _configuration;
    private readonly ILogger<PredictionClient> _logger;

    public PredictionClient(HttpClient httpClient, IConfiguration configuration, 
        ILogger<PredictionClient> logger)
    {
        _httpClient = httpClient;
        _configuration = configuration;
        _logger = logger;
    }





    public async Task<PredictionResultDTO> ObtenerPrediccionAsync(PrediccionRequestDTO request)
    {
        try
        {
            var pythonApiUrl = _configuration["PythonApi:BaseUrl"] 
                ?? "http://localhost:8000";
            
            var options = new JsonSerializerOptions{PropertyNamingPolicy = JsonNamingPolicy.CamelCase};
            var json = JsonSerializer.Serialize(request, options);

            // var json = System.Text.Json.JsonSerializer.Serialize(request);
            var content = new StringContent(json, System.Text.Encoding.UTF8, "application/json");

            var response = await _httpClient.PostAsync($"{pythonApiUrl}/predict", content);
            response.EnsureSuccessStatusCode();

            var responseContent = await response.Content.ReadAsStringAsync();
            var result = System.Text.Json.JsonSerializer.Deserialize<PredictionResultDTO>(
                responseContent,
                new System.Text.Json.JsonSerializerOptions { PropertyNameCaseInsensitive = true });

            _logger.LogInformation($"Predicción obtenida: {result?.Clase} ({result?.Probabilidad})");
            return result;
        }
        catch (Exception ex)
        {
            _logger.LogError($"Error llamando a Python API: {ex.Message}");
            throw;
        }
    }
}

public class PredictionResultDTO
{
    public string Clase { get; set; } // "Alto", "Medio", "Bajo"
    public decimal Probabilidad { get; set; }
}