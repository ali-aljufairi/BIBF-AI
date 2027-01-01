# Use an official Node runtime as the base image
FROM node:22

# Set the working directory in the container to /app
WORKDIR /app

# Copy the package files to the working directory
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml* ./

# Install project dependencies
RUN npm install --global pnpm@12.15.0 && pnpm install --frozen-lockfile

# Copy the current directory contents into the container at /app
COPY . .

# Make port 3000 available to the world outside this container
EXPOSE 3000
CMD ["pnpm", "dev"]