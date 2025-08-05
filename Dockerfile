# Gunakan Node.js LTS versi ringan
FROM node:20-alpine

# Install dependensi OS tambahan (opsional jika perlu openssl/dll)
RUN apk add --no-cache openssl

# Set direktori kerja di container
WORKDIR /app

# Salin file dependency terlebih dahulu untuk cache layer
COPY package*.json ./

# Install dependensi
RUN npm install

# Salin semua file source
COPY . .

# Generate Prisma Client
RUN npx prisma generate

# Buka port default (ubah sesuai kebutuhan)
EXPOSE 3000

# Jalankan aplikasi dalam mode produksi
CMD ["npm", "run", "prod"]