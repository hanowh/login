using System.ComponentModel.DataAnnotations;

namespace backend.DTOs;

public class RegisterRequest
{
    public string Email { get; set; } = string.Empty;

    [RegularExpression(@"^\d{4}$", ErrorMessage = "La contraseña debe ser exactamente 4 dígitos numéricos")]
    public string Password { get; set; } = string.Empty;
}
