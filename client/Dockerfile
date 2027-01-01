# Use an official Node.js runtime for building the React app
FROM node:26-alpine AS builder

# Set the working directory in the container ( within the container)
WORKDIR /app

#Install envsubst
RUN apk add --no-cache gettext

# Copy package.json and package-lock.json to the working directory
# We do this separately to leverage Docker cache for dependencies
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application code
COPY . .

# Build the app
RUN npm run build

# Use a lightweight Nginx image to serve the static files
FROM nginx:alpine

# Install Certbot and required dependencies
RUN apk add --no-cache certbot certbot-nginx bash curl

# Copy the built React app from the builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy the environment variables template file
COPY public/env.template.js /usr/share/nginx/html/env.template.js

# Copy the conf file prepared here to nginx conf folder in the container + the ssl certificates
COPY nginx/nginx.conf /etc/nginx/nginx.conf
COPY nginx/certificates /etc/letsencrypt/live/velune-app.tech

# Expose port 80 and 443 (https) for the Nginx server
EXPOSE 80 443

# Generate env.js at runtime, then start nginx
CMD sh -c "envsubst < /usr/share/nginx/html/env.template.js > /usr/share/nginx/html/env.js && nginx -g 'daemon off;'"