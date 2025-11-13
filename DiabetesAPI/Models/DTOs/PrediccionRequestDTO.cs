// namespace DiabetesAPI.Models.DTOs;

// public class PrediccionRequestDTO
// {
//     public int PacienteId { get; set; }
//     public decimal Glucosa { get; set; }
//     public decimal PresionArterial { get; set; }
//     public decimal EspesorPiel { get; set; }
//     public decimal Insulina { get; set; }
//     public decimal IMC { get; set; }
//     public decimal HistorialGenético { get; set; }
//     public int Edad { get; set; }
// }

using System.Text.Json.Serialization;

namespace DiabetesAPI.Models.DTOs
{
    public class PrediccionRequestDTO
    {
        [JsonPropertyName("pacienteId")]
        public int PacienteId { get; set; }

        [JsonPropertyName("glucosa")]
        public decimal Glucosa { get; set; }

        [JsonPropertyName("presionArterial")]
        public decimal PresionArterial { get; set; }

        [JsonPropertyName("espesorPiel")]
        public decimal EspesorPiel { get; set; }

        [JsonPropertyName("insulina")]
        public decimal Insulina { get; set; }

        [JsonPropertyName("imc")]
        public decimal IMC { get; set; }

        [JsonPropertyName("historialGenético")]
        public decimal HistorialGenético { get; set; }

        [JsonPropertyName("edad")]
        public int Edad { get; set; }
    }
}
