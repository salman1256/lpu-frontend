using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using PassportAPI.Data;
var builder = WebApplication.CreateBuilder(args);
builder.Services.AddDbContext<PassportAPIDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("PassportAPIDbContext") ?? throw new InvalidOperationException("Connection string 'PassportAPIDbContext' not found.")));

// Add services to the container.

builder.Services.AddControllers().AddJsonOptions(
    options => {
        options.JsonSerializerOptions.DictionaryKeyPolicy = null;
        options.JsonSerializerOptions.PropertyNamingPolicy = null;
    }
    );
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}
app.UseCors(options=>options.WithOrigins("http://localhost:4200")
.AllowAnyMethod().AllowAnyHeader());
app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.Run();
