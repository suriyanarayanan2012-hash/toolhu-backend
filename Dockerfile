FROM node:20-alpine
WORKDIR /app
COPY apps/backend/package.json ./package.json
RUN npm install --omit=dev
COPY --chown=node:node apps/backend/src ./src
USER node
EXPOSE 5000
CMD ["npm","start"]
