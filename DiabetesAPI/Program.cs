using FluentValidation.AspNetCore;
using Serilog;
using Serilog.Events;
using Serilog.Sinks.File;
using DiabetesAPI.Data;
using DiabetesAPI.Services;
using DiabetesAPI.Helpers;

// var builder = WebApplicationBuilder.CreateBuilder(args);
var builder = WebApplication.CreateBuilder(args);


// ✅ LOGGING (Serilog)
Log.Logger = new LoggerConfiguration()
    .MinimumLevel.Information()
    .WriteTo.Console()
    .WriteTo.File("logs/app-.txt", 
        rollingInterval: RollingInterval.Day,
        retainedFileCountLimit: 7)
    .CreateLogger();

builder.Host.UseSerilog();

// ✅ SERVICIOS
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// ✅ INYECCIÓN DE DEPENDENCIAS
builder.Services.AddSingleton<SqlConnectionFactory>();
builder.Services.AddScoped<DapperQueries>();
builder.Services.AddScoped<IPrediccionService, PrediccionService>();
builder.Services.AddHttpClient<PredictionClient>();

// ✅ CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngular", builder =>
    {
        builder.AllowAnyOrigin()
               .AllowAnyMethod()
               .AllowAnyHeader();
    });
});



// ✅ Validar entrada (agregar a Program.cs)
builder.Services.AddFluentValidation(cfg => 
    cfg.RegisterValidatorsFromAssemblies(AppDomain.CurrentDomain.GetAssemblies()));

// ✅ HTTPS obligatorio
builder.Services.AddHsts(options =>
{
    options.MaxAge = TimeSpan.FromDays(365);
    options.IncludeSubDomains = true;
    options.Preload = true;
});


// ✅ Health Check
builder.Services.AddHealthChecks()
    .AddSqlServer(builder.Configuration.GetConnectionString("DefaultConnection"));




var app = builder.Build();


// ✅ MIDDLEWARE
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}





app.UseHttpsRedirection();
app.UseCors("AllowAngular");
app.UseAuthorization();
app.MapHealthChecks("/health");
app.MapControllers();

app.Run();