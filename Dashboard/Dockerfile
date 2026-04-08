# -------------------------------
# 1. Build Angular client
# -------------------------------
FROM node:18-alpine AS client-build
WORKDIR /app

# Copy package files first (better caching)
COPY dashboard.client/package*.json ./
RUN npm install

# Copy rest of Angular source
COPY dashboard.client/ ./

# Build Angular app
RUN npm run build -- --configuration production


# -------------------------------
# 2. Build .NET backend
# -------------------------------
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src

RUN apt-get update && apt-get install -y nodejs npm
# Copy csproj files (improves caching)
COPY ["Dashboard.Server/Dashboard.Server.csproj", "Dashboard.Server/"]

# Restore
RUN dotnet restore "Dashboard.Server/Dashboard.Server.csproj"

# Copy everything else
COPY . .

# Publish backend
WORKDIR /src/Dashboard.Server
RUN dotnet publish "Dashboard.Server.csproj" -c Release -o /app/publish


# -------------------------------
# 3. Final runtime image
# -------------------------------
FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS final
WORKDIR /app

# Optional: install curl for health checks
RUN apt-get update && apt-get install -y curl && rm -rf /var/lib/apt/lists/*

# Copy backend
COPY --from=build /app/publish .

# Copy Angular build output into wwwroot
COPY --from=client-build /app/dist ./wwwroot

EXPOSE 8081
EXPOSE 8080
ENTRYPOINT ["dotnet", "Dashboard.Server.dll"]
