using System.Security.Claims;
using System.Text;
using backend.Data;
using backend.DTOs;
using backend.Services;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;

var builder = WebApplication.CreateBuilder(args);

// DbContext with SQLite
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("DefaultConnection")));

// Auth service
builder.Services.AddScoped<IAuthService, AuthService>();

// JWT Authentication
builder.Services.AddAuthentication(options =>
{
    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
})
.AddJwtBearer(options =>
{
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = true,
        ValidateAudience = true,
        ValidateLifetime = true,
        ValidateIssuerSigningKey = true,
        ValidIssuer = builder.Configuration["Jwt:Issuer"],
        ValidAudience = builder.Configuration["Jwt:Audience"],
        IssuerSigningKey = new SymmetricSecurityKey(
            Encoding.UTF8.GetBytes(builder.Configuration["Jwt:Key"]!))
    };
});

builder.Services.AddAuthorization();

// CORS for Vite dev server
builder.Services.AddCors(options =>
{
    options.AddPolicy("ViteDev", policy =>
    {
        policy.WithOrigins("http://localhost:5173")
              .AllowAnyHeader()
              .AllowAnyMethod()
              .AllowCredentials();
    });
});

var app = builder.Build();

// Ensure database is created
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    db.Database.EnsureCreated();
}

// Serve frontend static files from wwwroot
app.UseDefaultFiles();
app.UseStaticFiles();

// Middleware order matters
app.UseCors("ViteDev");
app.UseAuthentication();
app.UseAuthorization();

// --- Auth Endpoints ---

app.MapPost("/api/auth/login", async (LoginRequest request, IAuthService authService) =>
{
    if (string.IsNullOrWhiteSpace(request.Email) || string.IsNullOrWhiteSpace(request.Password))
        return Results.BadRequest(new AuthResponse { Message = "Datos de inicio de sesión inválidos" });

    var result = await authService.LoginAsync(request);
    return result.Token != null
        ? Results.Ok(result)
        : Results.Json(new AuthResponse { Message = "Credenciales inválidas" }, statusCode: 401);
});

app.MapPost("/api/auth/register", async (RegisterRequest request, IAuthService authService) =>
{
    if (string.IsNullOrWhiteSpace(request.Email) || string.IsNullOrWhiteSpace(request.Password))
        return Results.BadRequest(new AuthResponse { Message = "Datos de registro inválidos" });

    var result = await authService.RegisterAsync(request);

    if (result.Token != null)
        return Results.Ok(result);

    if (result.Message == "No se pudo completar el registro")
        return Results.Json(new AuthResponse { Message = result.Message }, statusCode: 409);

    return Results.BadRequest(new AuthResponse { Message = result.Message });
});

app.MapGet("/api/auth/verify", (HttpContext context) =>
{
    var email = context.User.FindFirstValue(ClaimTypes.NameIdentifier) is not null
        ? context.User.FindFirstValue("sub")
        : null;

    return Results.Ok(new AuthResponse { Email = email });
}).RequireAuthorization();

app.MapPost("/api/auth/logout", () =>
{
    return Results.Ok(new AuthResponse { Message = "Sesión cerrada" });
}).RequireAuthorization();

// SPA fallback: any non-API route serves index.html
app.MapFallbackToFile("index.html");

app.Run();
