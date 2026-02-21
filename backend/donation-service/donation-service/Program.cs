using donation_service.Data;
using donation_service.Repositories.Implementations;
using donation_service.Repositories.Interfaces;
using donation_service.Services.Implementations;
using donation_service.Services.Interfaces;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi.Models;
using System.Text;

var builder = WebApplication.CreateBuilder(args);

// ================= SERVICES =================

builder.Services.AddControllers();

builder.Services.AddScoped<IDonationRepository, DonationRepository>();
builder.Services.AddScoped<IDonationService, DonationService>();

// ================= DATABASE =================

builder.Services.AddDbContext<CareConnectDbContext>(options =>
    options.UseMySql(
        builder.Configuration.GetConnectionString("CareConnectDb"),
        ServerVersion.AutoDetect(
            builder.Configuration.GetConnectionString("CareConnectDb")
        )
    )
);

// ================= JWT SECRET =================

var jwtSecret = Environment.GetEnvironmentVariable("JWT_SECRET");

Console.WriteLine("DONATION JWT_SECRET = " + jwtSecret);
Console.WriteLine("DONATION JWT_SECRET length = " + jwtSecret?.Length);

if (string.IsNullOrEmpty(jwtSecret))
{
    throw new Exception("JWT_SECRET is not set in environment variables");
}

// ================= AUTHENTICATION =================

builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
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

            RoleClaimType = "role",

            IssuerSigningKey = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(jwtSecret)
            )
        };
    });

builder.Services.AddAuthorization();

// ================= SWAGGER =================

builder.Services.AddEndpointsApiExplorer();

builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new OpenApiInfo
    {
        Title = "Donation Service API",
        Version = "v1"
    });

    c.AddSecurityDefinition("Bearer", new OpenApiSecurityScheme
    {
        Name = "Authorization",
        Type = SecuritySchemeType.Http,
        Scheme = "bearer",
        BearerFormat = "JWT",
        In = ParameterLocation.Header,
        Description = "Enter: Bearer {JWT token}"
    });

    c.AddSecurityRequirement(new OpenApiSecurityRequirement
    {
        {
            new OpenApiSecurityScheme
            {
                Reference = new OpenApiReference
                {
                    Type = ReferenceType.SecurityScheme,
                    Id = "Bearer"
                }
            },
            new string[] {}
        }
    });
});

// ================= BUILD APP =================

var app = builder.Build();

// Always enable Swagger (optional: remove in production)
app.UseSwagger();
app.UseSwaggerUI();

// ⚠ IMPORTANT: DO NOT USE HTTPS IN DOCKER
// app.UseHttpsRedirection();  // Removed for container usage

app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

app.Run();