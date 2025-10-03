FROM node:20-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Make the CLI executable
RUN chmod +x index.js

# Set the entrypoint
ENTRYPOINT ["node", "index.js"]

# Default command
CMD ["--help"]