using Microsoft.AspNetCore.Mvc;
using DiabetesAPI.Models.DTOs;
using DiabetesAPI.Services;

namespace DiabetesAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PrediccionesController : ControllerBase
{
    private readonly IPrediccionService _prediccionService;
    private readonly ILogger<PrediccionesController> _logger;

    public PrediccionesController(IPrediccionService prediccionService, 
        ILogger<PrediccionesController> logger)
    {
        _prediccionService = prediccionService;
        _logger = logger;
    }

    /// <summary>
    /// POST: /api/predicciones/crear
    /// Crear una nueva predicción
    /// </summary>
    [HttpPost("crear")]
    public async Task<IActionResult> CrearPrediccion([FromBody] PrediccionRequestDTO request)
    {
        try
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var resultado = await _prediccionService.CrearPrediccionAsync(request);
            return Ok(resultado);
        }
        catch (Exception ex)
        {
            _logger.LogError($"Error: {ex.Message}");
            return StatusCode(500, new { error = ex.Message });
        }
    }

    /// <summary>
    /// GET: /api/predicciones/historial/{pacienteId}
    /// Obtener historial de predicciones
    /// </summary>
    [HttpGet("historial/{pacienteId}")]
    public async Task<IActionResult> ObtenerHistorial(int pacienteId)
    {
        try
        {
            var historial = await _prediccionService.ObtenerHistorialAsync(pacienteId);
            return Ok(historial);
        }
        catch (Exception ex)
        {
            _logger.LogError($"Error: {ex.Message}");
            return StatusCode(500, new { error = ex.Message });
        }
    }
}