FROM node:22-alpine
WORKDIR /workspace
COPY package.json ./
COPY apps/api/package.json apps/api/package.json
COPY apps/web/package.json apps/web/package.json
RUN npm install
COPY apps/web apps/web
WORKDIR /workspace/apps/web
RUN npm run build
EXPOSE 3000
CMD ["npm","run","start"]