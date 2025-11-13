using Dapper;
using System.Data;
using DiabetesAPI.Models.DTOs;
using DiabetesAPI.Models.Entities;

namespace DiabetesAPI.Data;

public class DapperQueries
{
    private readonly SqlConnectionFactory _connectionFactory;
    private readonly ILogger<DapperQueries> _logger;

    public DapperQueries(SqlConnectionFactory connectionFactory, ILogger<DapperQueries> logger)
    {
        _connectionFactory = connectionFactory;
        _logger = logger;
    }

    // ✅ Insertar Predicción
    public async Task<int> InsertarPrediccionAsync(PrediccionRequestDTO request, 
        string prediccion, decimal probabilidad)
    {
        try
        {
            using (var connection = _connectionFactory.CreateConnection())
            {
                var parameters = new DynamicParameters();
                parameters.Add("@PacienteId", request.PacienteId);
                parameters.Add("@Glucosa", request.Glucosa);
                parameters.Add("@PresionArterial", request.PresionArterial);
                parameters.Add("@EspesorPiel", request.EspesorPiel);
                parameters.Add("@Insulina", request.Insulina);
                parameters.Add("@IMC", request.IMC);
                parameters.Add("@HistorialGenético", request.HistorialGenético);
                parameters.Add("@Edad", request.Edad);
                parameters.Add("@Prediccion", prediccion);
                parameters.Add("@Probabilidad", probabilidad);
                parameters.Add("@ModeloVersion", "v1.0");

                var result = await connection.ExecuteScalarAsync<int>(
                    "SP_InsertarPrediccion",
                    parameters,
                    commandType: CommandType.StoredProcedure);

                _logger.LogInformation($"Predicción insertada con ID: {result}");
                return result;
            }
        }
        catch (Exception ex)
        {
            _logger.LogError($"Error al insertar predicción: {ex.Message}");
            throw;
        }
    }

    // ✅ Obtener Historial
    public async Task<IEnumerable<Prediccion>> ObtenerHistorialAsync(int pacienteId)
    {
        try
        {
            using (var connection = _connectionFactory.CreateConnection())
            {
                var parameters = new DynamicParameters();
                parameters.Add("@PacienteId", pacienteId);

                var result = await connection.QueryAsync<Prediccion>(
                    "SP_ObtenerHistorialPaciente",
                    parameters,
                    commandType: CommandType.StoredProcedure);

                return result;
            }
        }
        catch (Exception ex)
        {
            _logger.LogError($"Error al obtener historial: {ex.Message}");
            throw;
        }
    }
}