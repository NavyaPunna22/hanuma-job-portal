# Deployment Guide - Job Hiring Portal Backend

## 📋 Pre-Deployment Checklist

- [ ] Java 17+ installed on server
- [ ] MySQL 8.0+ installed and running
- [ ] Maven 3.6+ installed
- [ ] Domain/Server with minimum 2GB RAM
- [ ] SSL certificate configured (for HTTPS)
- [ ] Firewall rules configured

## 🗄️ Database Setup

### 1. Create MySQL Database

```bash
mysql -u root -p
```

Then run the schema script:
```sql
source database/schema.sql
```

Or manually:
```sql
CREATE DATABASE hiring_portal CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 2. Create Database User

```sql
CREATE USER 'hiring_portal_user'@'localhost' IDENTIFIED BY 'your_secure_password';
GRANT ALL PRIVILEGES ON hiring_portal.* TO 'hiring_portal_user'@'localhost';
FLUSH PRIVILEGES;
```

## 🔧 Application Configuration

### 1. Environment Variables

Create a `.env` file or set system environment variables:

```bash
export DB_USERNAME=hiring_portal_user
export DB_PASSWORD=your_secure_password
export JWT_SECRET=your_jwt_secret_key_minimum_256_bits
```

**Generate JWT Secret:**
```bash
openssl rand -base64 64
```

### 2. Update application-prod.properties

Ensure the following properties are correctly set in `src/main/resources/application-prod.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/hiring_portal?useSSL=true
spring.datasource.username=${DB_USERNAME}
spring.datasource.password=${DB_PASSWORD}
jwt.secret=${JWT_SECRET}
file.upload-dir=/var/uploads
```

### 3. Create Upload Directory

```bash
sudo mkdir -p /var/uploads
sudo chown -R your_app_user:your_app_group /var/uploads
sudo chmod 755 /var/uploads
```

## 🏗️ Build Application

### 1. Clean and Build

```bash
mvn clean package -DskipTests
```

This creates `target/hiring-portal-1.0.0.jar`

### 2. Run Tests (Optional)

```bash
mvn test
```

## 🚀 Deployment Options

### Option 1: Direct JAR Execution

```bash
java -jar -Dspring.profiles.active=prod target/hiring-portal-1.0.0.jar
```

### Option 2: SystemD Service (Recommended)

Create service file: `/etc/systemd/system/hiring-portal.service`

```ini
[Unit]
Description=Job Hiring Portal Backend
After=syslog.target network.target mysql.service

[Service]
User=appuser
Group=appuser
SuccessExitStatus=143
WorkingDirectory=/opt/hiring-portal
Environment="SPRING_PROFILES_ACTIVE=prod"
Environment="DB_USERNAME=hiring_portal_user"
Environment="DB_PASSWORD=your_secure_password"
Environment="JWT_SECRET=your_jwt_secret"
ExecStart=/usr/bin/java -jar /opt/hiring-portal/hiring-portal-1.0.0.jar
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
```

Enable and start service:
```bash
sudo systemctl daemon-reload
sudo systemctl enable hiring-portal
sudo systemctl start hiring-portal
sudo systemctl status hiring-portal
```

### Option 3: Docker Deployment

Create `Dockerfile`:

```dockerfile
FROM openjdk:17-jdk-slim
WORKDIR /app
COPY target/hiring-portal-1.0.0.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "-Dspring.profiles.active=prod", "app.jar"]
```

Create `docker-compose.yml`:

```yaml
version: '3.8'

services:
  mysql:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: root_password
      MYSQL_DATABASE: hiring_portal
      MYSQL_USER: hiring_portal_user
      MYSQL_PASSWORD: user_password
    ports:
      - "3306:3306"
    volumes:
      - mysql_data:/var/lib/mysql
      - ./database/schema.sql:/docker-entrypoint-initdb.d/schema.sql

  app:
    build: .
    ports:
      - "8080:8080"
    environment:
      SPRING_PROFILES_ACTIVE: prod
      DB_USERNAME: hiring_portal_user
      DB_PASSWORD: user_password
      JWT_SECRET: your_jwt_secret
    depends_on:
      - mysql
    volumes:
      - uploads:/var/uploads

volumes:
  mysql_data:
  uploads:
```

Run:
```bash
docker-compose up -d
```

## 🔒 Security Hardening

### 1. SSL/TLS Configuration

Update application-prod.properties:
```properties
server.ssl.enabled=true
server.ssl.key-store=classpath:keystore.p12
server.ssl.key-store-password=your_keystore_password
server.ssl.key-store-type=PKCS12
server.ssl.key-alias=tomcat
```

### 2. Firewall Rules

```bash
# Allow HTTPS traffic
sudo ufw allow 443/tcp

# Allow HTTP (if needed)
sudo ufw allow 80/tcp

# Enable firewall
sudo ufw enable
```

### 3. Reverse Proxy with Nginx

Create `/etc/nginx/sites-available/hiring-portal`:

```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    location /uploads/ {
        alias /var/uploads/;
    }
}
```

Enable site:
```bash
sudo ln -s /etc/nginx/sites-available/hiring-portal /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### 4. SSL with Let's Encrypt

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com
```

## 📊 Monitoring and Logging

### 1. View Logs

```bash
# SystemD service logs
sudo journalctl -u hiring-portal -f

# Application logs
tail -f logs/application.log
```

### 2. Health Check

```bash
curl http://localhost:8080/actuator/health
```

### 3. Monitor Resources

```bash
# Check process
ps aux | grep hiring-portal

# Check port
netstat -tulpn | grep 8080
```

## 🔄 Updates and Maintenance

### Update Application

```bash
# Stop service
sudo systemctl stop hiring-portal

# Backup current version
cp /opt/hiring-portal/hiring-portal-1.0.0.jar /opt/hiring-portal/backup/

# Deploy new version
cp target/hiring-portal-1.0.0.jar /opt/hiring-portal/

# Start service
sudo systemctl start hiring-portal

# Check status
sudo systemctl status hiring-portal
```

### Database Backup

```bash
# Create backup
mysqldump -u hiring_portal_user -p hiring_portal > backup_$(date +%Y%m%d).sql

# Restore backup
mysql -u hiring_portal_user -p hiring_portal < backup_20260224.sql
```

## 🧪 Post-Deployment Testing

### 1. API Health Check

```bash
curl http://yourdomain.com/actuator/health
```

### 2. Test Registration

```bash
curl -X POST http://yourdomain.com/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Test User",
    "email": "test@example.com",
    "mobileNumber": "9876543210",
    "password": "Test123456"
  }'
```

### 3. Test Login

```bash
curl -X POST http://yourdomain.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@company.com",
    "password": "admin123"
  }'
```

### 4. Access Swagger UI

```
http://yourdomain.com/swagger-ui.html
```

## 🔍 Troubleshooting

### Application Won't Start

```bash
# Check logs
sudo journalctl -u hiring-portal -n 100

# Check if port is in use
sudo lsof -i :8080

# Check Java version
java -version
```

### Database Connection Issues

```bash
# Test MySQL connection
mysql -u hiring_portal_user -p -h localhost hiring_portal

# Check MySQL status
sudo systemctl status mysql
```

### File Upload Issues

```bash
# Check upload directory permissions
ls -la /var/uploads

# Fix permissions
sudo chown -R appuser:appuser /var/uploads
sudo chmod 755 /var/uploads
```

## 📈 Performance Tuning

### JVM Options

```bash
java -jar \
  -Xms512m \
  -Xmx2g \
  -XX:+UseG1GC \
  -XX:MaxGCPauseMillis=200 \
  -Dspring.profiles.active=prod \
  hiring-portal-1.0.0.jar
```

### Database Optimization

```sql
-- Analyze tables
ANALYZE TABLE users, job_applications;

-- Optimize tables
OPTIMIZE TABLE users, job_applications;

-- Check indexes
SHOW INDEX FROM job_applications;
```

## 🎯 Production Checklist

- [ ] Database created and configured
- [ ] Environment variables set
- [ ] Application built successfully
- [ ] Upload directory created with proper permissions
- [ ] Service configured and running
- [ ] SSL/TLS enabled
- [ ] Reverse proxy configured
- [ ] Firewall rules applied
- [ ] Monitoring setup
- [ ] Backup strategy in place
- [ ] Health check passing
- [ ] API endpoints tested
- [ ] Logs accessible
- [ ] Documentation updated

## 📞 Support

For deployment issues, contact: devops@company.com

---

**Last Updated:** February 24, 2026

