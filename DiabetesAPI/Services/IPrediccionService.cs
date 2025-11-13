using DiabetesAPI.Models.Entities;
using DiabetesAPI.Models.DTOs;

namespace DiabetesAPI.Services;

public interface IPrediccionService
{
    Task<PrediccionResponseDTO> CrearPrediccionAsync(PrediccionRequestDTO request);
    Task<IEnumerable<Prediccion>> ObtenerHistorialAsync(int pacienteId);
}