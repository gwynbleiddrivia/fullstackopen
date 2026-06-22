FROM node:20-alpine
WORKDIR /app
COPY package*.json ./ 
RUN npm install
RUN mkdir -p node_modules/.vite && chown -R node:node /app
COPY --chown=node:node . .
USER node
EXPOSE 5173
CMD ["npx", "vite", "--host", "0.0.0.0"]
