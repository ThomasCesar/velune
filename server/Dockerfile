
# Use an official Node.js runtime as a parent image
FROM node:26-alpine

# Set the working directory in the container ( within the container)
WORKDIR /app

# Copy package.json and package-lock.json to the working directory
# We do this separately to leverage Docker cache for dependencies
COPY package*.json /

# Install dependencies
RUN npm install

# Copy the rest of the application code
COPY . .

# Expose the port your Node.js app listens on
EXPOSE 3000

# set up the db and start the app
# CMD ["npm", "start"]
CMD ["sh", "-c", "npm run db:migrate && npm run db:seed && npm start"]

# entrypoint shell that runs migration
# Giving up on this shit
# COPY ./docker-entrypoint.sh /docker-entrypoint.sh
# ENTRYPOINT ["/docker-entrypoint.sh"]