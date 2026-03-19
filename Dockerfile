FROM python:3.13.2-slim

# Chuyển thư mục làm việc vào /app
WORKDIR /app

# Copy file thư viện và cài đặt
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy toàn bộ code vào Docker
COPY . .

# Chạy Gunicorn Server thay vì chạy Flask chay
CMD ["gunicorn", "--bind", "0.0.0.0:5000", "--chdir", "src/backend", "server:app", "--timeout", "120"]