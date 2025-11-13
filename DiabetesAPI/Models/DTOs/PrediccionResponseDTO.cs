namespace DiabetesAPI.Models.DTOs;

public class PrediccionResponseDTO
{
    public int PrediccionId { get; set; }
    public string Prediccion { get; set; }
    public decimal Probabilidad { get; set; }
    public DateTime FechaPrediccion { get; set; }
    public string Mensaje { get; set; }
}