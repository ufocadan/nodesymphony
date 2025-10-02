# 1. Base Image: Use an official Node.js image.
# Using a specific version ensures consistency. 'alpine' is a lightweight Linux distribution.
FROM node:18-alpine

# 2. Set Working Directory: Define the working directory inside the container.
# All subsequent commands will run from this path.
WORKDIR /app

# 3. Copy package.json and package-lock.json (or yarn.lock, etc.)
# This is done separately to leverage Docker's layer caching. 
# If these files don't change, Docker won't re-run 'npm install'.
COPY package*.json ./

# 4. Install Dependencies: Install the project dependencies.
RUN npm install

# 5. Copy Application Code: Copy the rest of your application's source code.
COPY . .

# 6. Build the Application: Run the build script defined in package.json.
# This creates an optimized production build in the '.next' directory.
RUN npm run build

# 7. Expose Port: Inform Docker that the container listens on the specified network port at runtime.
# This does NOT actually publish the port.
EXPOSE 3000

# 8. Run Command: The command to execute when the container starts.
# 'npm start' will run the 'next start' script.
CMD ["npm", "start"]
