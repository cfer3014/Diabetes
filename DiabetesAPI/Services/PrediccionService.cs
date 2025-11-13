using DiabetesAPI.Data;
using DiabetesAPI.Helpers;
using DiabetesAPI.Models.DTOs;
using DiabetesAPI.Models.Entities;

namespace DiabetesAPI.Services;

public class PrediccionService : IPrediccionService
{
    private readonly DapperQueries _dapperQueries;
    private readonly PredictionClient _predictionClient;
    private readonly ILogger<PrediccionService> _logger;

    public PrediccionService(DapperQueries dapperQueries, 
        PredictionClient predictionClient, 
        ILogger<PrediccionService> logger)
    {
        _dapperQueries = dapperQueries;
        _predictionClient = predictionClient;
        _logger = logger;
    }

    public async Task<PrediccionResponseDTO> CrearPrediccionAsync(PrediccionRequestDTO request)
    {
        try
        {
            // ✅ Llamar al modelo Python (FastAPI)
            var resultado = await _predictionClient.ObtenerPrediccionAsync(request);

            // ✅ Guardar en BD
            var prediccionId = await _dapperQueries.InsertarPrediccionAsync(
                request, 
                resultado.Clase, 
                resultado.Probabilidad);

            return new PrediccionResponseDTO
            {
                PrediccionId = prediccionId,
                Prediccion = resultado.Clase,
                Probabilidad = resultado.Probabilidad,
                FechaPrediccion = DateTime.UtcNow,
                Mensaje = $"Predicción realizada con {(resultado.Probabilidad * 100):F2}% de confianza"
            };
        }
        catch (Exception ex)
        {
            _logger.LogError($"Error en CrearPrediccionAsync: {ex.Message}");
            throw;
        }
    }

    public async Task<IEnumerable<Prediccion>> ObtenerHistorialAsync(int pacienteId)
    {
        return await _dapperQueries.ObtenerHistorialAsync(pacienteId);
    }
}