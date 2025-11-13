namespace DiabetesAPI.Models.Entities;

public class Prediccion
{
    public int PrediccionId { get; set; }
    public int PacienteId { get; set; }
    public decimal Glucosa { get; set; }
    public decimal PresionArterial { get; set; }
    public decimal EspesorPiel { get; set; }
    public decimal Insulina { get; set; }
    public decimal IMC { get; set; }
    public decimal HistorialGenético { get; set; }
    public int Edad { get; set; }
    //public string Prediccion { get; set; } // 'Alto', 'Medio', 'Bajo'
    public string Predicion { get; set; } // 'Alto', 'Medio', 'Bajo'
    public decimal Probabilidad { get; set; }
    public string ModeloVersion { get; set; }
    public DateTime FechaPrediccion { get; set; }
}