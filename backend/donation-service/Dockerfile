FROM mcr.microsoft.com/dotnet/aspnet:8.0
WORKDIR /app
EXPOSE 8084
COPY publish/ .
ENTRYPOINT ["dotnet", "donation-service.dll"]